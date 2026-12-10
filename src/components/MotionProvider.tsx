"use client";

import { domAnimation, LazyMotion } from "motion/react";

/** Loads Motion's DOM animation features once, so components can use the lightweight `m` elements. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}
