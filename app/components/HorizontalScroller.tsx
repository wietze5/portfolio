"use client";

import { useRef, useEffect, type ReactNode } from "react";
import gsap from "gsap";

export default function HorizontalScroller({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const locked = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handler = (e: WheelEvent) => {
      e.preventDefault();
      if (locked.current) return;

      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(delta) < 5) return;

      const sectionWidth = el.clientWidth;
      const current = Math.round(el.scrollLeft / sectionWidth);
      const direction = delta > 0 ? 1 : -1;
      const next = Math.max(0, Math.min(current + direction, el.children.length - 1));

      if (next === current) return;

      locked.current = true;
      gsap.to(el, {
        scrollLeft: next * sectionWidth,
        duration: 0.9,
        ease: "power3.inOut",
        overwrite: true,
        onComplete: () => { locked.current = false; },
      });
    };

    el.addEventListener("wheel", handler, { passive: false });
    return () => el.removeEventListener("wheel", handler);
  }, []);

  return (
    <div
      ref={ref}
      id="scroll-container"
      className="relative z-10 flex overflow-x-auto overflow-y-hidden h-screen bg-transparent"
      style={{ scrollbarWidth: "none" }}
    >
      {children}
    </div>
  );
}
