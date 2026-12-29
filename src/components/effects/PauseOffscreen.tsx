"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { watchVisibility } from "@/lib/motion";

/** Holds the CSS animations inside it while they are off screen. */
export function PauseOffscreen({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return watchVisibility(el, (visible) => {
      el.dataset.offscreen = String(!visible);
    });
  }, []);
  return (
    <div ref={ref} data-offscreen="true" className={className}>
      {children}
    </div>
  );
}

/** Four large, soft colour blobs drifting behind a section. Transform only. */
export function MeshGradient() {
  return (
    <PauseOffscreen className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <span aria-hidden="true" className="mesh-blob mesh-a" />
      <span aria-hidden="true" className="mesh-blob mesh-b" />
      <span aria-hidden="true" className="mesh-blob mesh-c" />
      <span aria-hidden="true" className="mesh-blob mesh-d" />
    </PauseOffscreen>
  );
}
