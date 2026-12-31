"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Logo, logoLetters } from "@/components/logo";

const accent = "#fb923c";
const foreground = "#e7e5e4";
const highlight = "#fbbf24";
const logoWidth = 52.5;
const logoHeight = 28;
const coordinateScale = 0.11;

function sampleLogoPath(pathData: string, sampleCount: number): THREE.Vector3[] {
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", pathData);
  const pathLength = path.getTotalLength();

  return Array.from({ length: sampleCount }, (_, index) => {
    const progress = index / (sampleCount - 1);
    const point = path.getPointAtLength(pathLength * progress);
    const depth = Math.sin(progress * Math.PI * 4 + point.x * 0.08) * 0.08;
    return new THREE.Vector3(
      (point.x - logoWidth / 2) * coordinateScale,
      -(point.y - logoHeight / 2) * coordinateScale,
      depth,
    );
  });
}

function NetworkLine({
  points,
  color,
  opacity,
}: {
  points: THREE.Vector3[];
  color: string;
  opacity: number;
}) {
  const geometry = useMemo(() => {
    const segmentPoints = points.flatMap((point, index) =>
      index < points.length - 1 ? [point, points[index + 1]] : [],
    );
    return new THREE.BufferGeometry().setFromPoints(segmentPoints);
  }, [points]);

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial color={color} transparent opacity={opacity} depthWrite={false} />
    </lineSegments>
  );
}

function NetworkNodes({ points }: { points: THREE.Vector3[] }) {
  const solidNodes = useRef<THREE.InstancedMesh>(null);
  const glowNodes = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const matrix = new THREE.Matrix4();

    points.forEach((point, index) => {
      matrix.makeTranslation(point.x, point.y, point.z);
      solidNodes.current?.setMatrixAt(index, matrix);
      glowNodes.current?.setMatrixAt(index, matrix);
    });

    if (solidNodes.current) solidNodes.current.instanceMatrix.needsUpdate = true;
    if (glowNodes.current) glowNodes.current.instanceMatrix.needsUpdate = true;
  }, [points]);

  return (
    <>
      <instancedMesh ref={glowNodes} args={[undefined, undefined, points.length]} frustumCulled={false}>
        <sphereGeometry args={[0.13, 8, 8]} />
        <meshBasicMaterial
          color={accent}
          transparent
          opacity={0.13}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </instancedMesh>
      <instancedMesh ref={solidNodes} args={[undefined, undefined, points.length]} frustumCulled={false}>
        <sphereGeometry args={[0.055, 10, 10]} />
        <meshBasicMaterial color={accent} toneMapped={false} />
      </instancedMesh>
    </>
  );
}

type Pulse = {
  points: THREE.Vector3[];
  offset: number;
  speed: number;
};

function setPointAlongPath(points: THREE.Vector3[], progress: number, target: THREE.Vector3) {
  const scaledPosition = progress * (points.length - 1);
  const startIndex = Math.floor(scaledPosition);
  const endIndex = Math.min(startIndex + 1, points.length - 1);
  target.lerpVectors(points[startIndex], points[endIndex], scaledPosition - startIndex);
}

function NetworkLogo() {
  const group = useRef<THREE.Group>(null);
  const pulseMeshes = useRef<Array<THREE.Mesh | null>>([]);
  const baseRotation = useRef(0);
  const viewportWidth = useThree((state) => state.viewport.width);
  const sPoints = useMemo(() => sampleLogoPath(logoLetters.s, 72), []);
  const gPoints = useMemo(() => sampleLogoPath(logoLetters.g, 84), []);
  const nodePoints = useMemo(
    () => [
      ...sPoints.filter((_, index) => index % 5 === 0 || index === sPoints.length - 1),
      ...gPoints.filter((_, index) => index % 5 === 0 || index === gPoints.length - 1),
    ],
    [gPoints, sPoints],
  );
  const pulses = useMemo<Pulse[]>(
    () => [
      { points: sPoints, offset: 0, speed: 0.12 },
      { points: sPoints, offset: 0.52, speed: 0.09 },
      { points: gPoints, offset: 0.18, speed: 0.1 },
      { points: gPoints, offset: 0.68, speed: 0.13 },
    ],
    [gPoints, sPoints],
  );
  const temporaryPosition = useMemo(() => new THREE.Vector3(), []);
  const sceneScale = Math.min(1, viewportWidth / 6.8);

  useFrame(({ clock, pointer }, delta) => {
    if (!group.current) return;

    baseRotation.current += delta * 0.08;
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      -pointer.y * 0.18 + 0.08,
      4,
      delta,
    );
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      baseRotation.current + pointer.x * 0.28 - 0.12,
      4,
      delta,
    );
    group.current.rotation.z = THREE.MathUtils.damp(
      group.current.rotation.z,
      -pointer.x * 0.035,
      4,
      delta,
    );

    pulses.forEach((pulse, index) => {
      const mesh = pulseMeshes.current[index];
      if (!mesh) return;

      const progress = (clock.elapsedTime * pulse.speed + pulse.offset) % 1;
      setPointAlongPath(pulse.points, progress, temporaryPosition);
      mesh.position.copy(temporaryPosition);
      const pulseScale = 0.85 + Math.sin(clock.elapsedTime * 4 + index) * 0.18;
      mesh.scale.setScalar(pulseScale);
    });
  });

  return (
    <group ref={group} scale={sceneScale}>
      <NetworkLine points={sPoints} color={foreground} opacity={0.52} />
      <NetworkLine points={gPoints} color={accent} opacity={0.68} />
      <NetworkNodes points={nodePoints} />
      {pulses.map((_, index) => (
        <mesh key={index} ref={(mesh) => void (pulseMeshes.current[index] = mesh)}>
          <sphereGeometry args={[0.105, 12, 12]} />
          <meshBasicMaterial color={highlight} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

export function HeroScene({ active }: { active: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 40, near: 0.1, far: 100 }}
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "demand"}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      performance={{ min: 0.6, debounce: 200 }}
      fallback={
        <div className="flex size-full items-center justify-center">
          <Logo className="size-40 opacity-90 sm:size-48 lg:size-56" />
        </div>
      }
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      style={{ position: "absolute", inset: 0 }}
    >
      <NetworkLogo />
    </Canvas>
  );
}
