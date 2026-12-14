"use client";

import { useEffect } from "react";

/**
 * Page-wide pieces of the liquid glass look:
 * - the SVG filter `.glass-refract` points at (Chromium can use SVG filters in backdrop-filter;
 *   Safari and Firefox keep the plain blurred glass)
 * - a specular highlight that follows the pointer across any `.glass` surface
 *   (opt out with `data-static-light`, as the nav bar does)
 */
export function GlassEffects() {
  useEffect(() => {
    const root = document.documentElement;
    if ("userAgentData" in navigator && CSS.supports("backdrop-filter", "url(#x) blur(1px)")) {
      root.dataset.refract = "";
    }

    if (!window.matchMedia("(hover: hover)").matches) return;

    let frame = 0;
    let last: HTMLElement | null = null;

    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const target = (event.target as Element | null)?.closest<HTMLElement>(".glass:not([data-static-light])");
        if (last && last !== target) {
          last.style.removeProperty("--mx");
          last.style.removeProperty("--my");
        }
        last = target ?? null;
        if (!target) return;
        const rect = target.getBoundingClientRect();
        target.style.setProperty("--mx", `${((event.clientX - rect.left) / rect.width) * 100}%`);
        target.style.setProperty("--my", `${((event.clientY - rect.top) / rect.height) * 100}%`);
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <svg aria-hidden="true" width="0" height="0" className="pointer-events-none absolute">
      <filter
        id="liquid-refract"
        x="0"
        y="0"
        width="100%"
        height="100%"
        colorInterpolationFilters="sRGB"
      >
        <feGaussianBlur in="SourceGraphic" stdDeviation="14" edgeMode="duplicate" result="frost" />
        <feTurbulence type="fractalNoise" baseFrequency="0.004 0.009" numOctaves="1" seed="11" result="noise" />
        <feGaussianBlur in="noise" stdDeviation="2.5" result="map" />
        <feDisplacementMap in="frost" in2="map" scale="46" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}

export function Ambient() {
  return (
    <div className="ambient" aria-hidden="true">
      <div className="ambient__orb" />
      <div className="ambient__orb" />
      <div className="ambient__orb" />
    </div>
  );
}
