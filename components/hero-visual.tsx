"use client";

import { Component, type ErrorInfo, type ReactNode, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Logo } from "@/components/logo";

function FlatHeroLogo() {
  return (
    <div className="flex size-full items-center justify-center">
      <Logo className="size-40 opacity-90 sm:size-48 lg:size-56" />
    </div>
  );
}

const HeroScene = dynamic(() => import("@/components/hero-scene").then((module) => module.HeroScene), {
  ssr: false,
  loading: FlatHeroLogo,
});

type SceneErrorBoundaryProps = {
  children: ReactNode;
};

type SceneErrorBoundaryState = {
  failed: boolean;
};

class SceneErrorBoundary extends Component<SceneErrorBoundaryProps, SceneErrorBoundaryState> {
  state: SceneErrorBoundaryState = { failed: false };

  static getDerivedStateFromError(): SceneErrorBoundaryState {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("The 3D hero could not be rendered.", error, info);
  }

  render() {
    return this.state.failed ? <FlatHeroLogo /> : this.props.children;
  }
}

type NavigatorWithPerformanceHints = Navigator & {
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
  };
};

type WindowWithIdleCallback = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
  cancelIdleCallback?: (handle: number) => void;
};

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    if (!context) return false;

    context.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function hasLowPowerHints(isNarrow: boolean): boolean {
  const device = navigator as NavigatorWithPerformanceHints;
  const fewCores = typeof device.hardwareConcurrency === "number" && device.hardwareConcurrency <= 4;
  const lowMemory = typeof device.deviceMemory === "number" && device.deviceMemory <= 4;
  return Boolean(device.connection?.saveData) || (isNarrow && (fewCores || lowMemory));
}

export function HeroVisual() {
  const visual = useRef<HTMLDivElement>(null);
  const [showScene, setShowScene] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const element = visual.current;
    if (!element || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin: "100px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrowScreen = window.matchMedia("(max-width: 48rem)");
    const idleWindow = window as WindowWithIdleCallback;
    let idleHandle: number | undefined;
    let timerHandle: number | undefined;

    const cancelPendingLoad = () => {
      if (idleHandle !== undefined) idleWindow.cancelIdleCallback?.(idleHandle);
      if (timerHandle !== undefined) window.clearTimeout(timerHandle);
      idleHandle = undefined;
      timerHandle = undefined;
    };

    const chooseVisual = () => {
      cancelPendingLoad();

      if (reducedMotion.matches || hasLowPowerHints(narrowScreen.matches) || !supportsWebGL()) {
        setShowScene(false);
        return;
      }

      if (idleWindow.requestIdleCallback) {
        idleHandle = idleWindow.requestIdleCallback(() => setShowScene(true), { timeout: 1200 });
      } else {
        timerHandle = window.setTimeout(() => setShowScene(true), 400);
      }
    };

    reducedMotion.addEventListener("change", chooseVisual);
    narrowScreen.addEventListener("change", chooseVisual);
    chooseVisual();

    return () => {
      cancelPendingLoad();
      reducedMotion.removeEventListener("change", chooseVisual);
      narrowScreen.removeEventListener("change", chooseVisual);
    };
  }, []);

  return (
    <div
      ref={visual}
      aria-hidden="true"
      data-hero-visual={showScene ? "3d" : "flat"}
      data-hero-active={isVisible ? "true" : "false"}
      className="relative mx-auto h-52 w-full max-w-sm sm:h-64 md:h-[22rem]"
    >
      {showScene ? (
        <SceneErrorBoundary>
          <HeroScene active={isVisible} />
        </SceneErrorBoundary>
      ) : (
        <FlatHeroLogo />
      )}
    </div>
  );
}
