import type { ReactNode } from "react";

// Small rounded label used for skills and (later) project tech stacks.
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-full border border-line bg-background px-3 py-1 text-sm text-foreground/90">
      {children}
    </span>
  );
}
