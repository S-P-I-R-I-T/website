"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { HeroPhoto } from "@/lib/site-data";

const SLIDE_MS = 6000;

/**
 * Black-and-white photos crossfading behind the Home hero, with a glass slide bar.
 * The bar's progress animation is the timer: when it finishes, the next photo shows.
 * Hovering or focusing the bar pauses it; swiping on the hero changes photo on touch screens.
 */
export function HeroSlideshow({ photos }: { photos: HeroPhoto[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [autoplay, setAutoplay] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const count = photos.length;

  const go = (next: number) => setIndex(((next % count) + count) % count);

  // Autoplay only when the visitor hasn't asked for reduced motion; stop while the tab is hidden.
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setAutoplay(!motion.matches && document.visibilityState === "visible");
    update();
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  // Swipe left/right anywhere on the hero section.
  useEffect(() => {
    const section = stage.current?.parentElement;
    if (!section || count < 2) return;
    let startX = 0;
    let startY = 0;
    const onStart = (event: TouchEvent) => {
      startX = event.touches[0].clientX;
      startY = event.touches[0].clientY;
    };
    const onEnd = (event: TouchEvent) => {
      const dx = event.changedTouches[0].clientX - startX;
      const dy = event.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        setIndex((current) => (((current + (dx < 0 ? 1 : -1)) % count) + count) % count);
      }
    };
    section.addEventListener("touchstart", onStart, { passive: true });
    section.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      section.removeEventListener("touchstart", onStart);
      section.removeEventListener("touchend", onEnd);
    };
  }, [count]);

  if (count === 0) return null;

  return (
    <>
      <div
        ref={stage}
        aria-hidden="true"
        className="absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_95%_90%_at_50%_42%,#000_50%,transparent_100%),linear-gradient(to_bottom,#000_62%,transparent)] [mask-composite:intersect] [-webkit-mask-composite:source-in]"
      >
        {photos.map((photo, i) => (
          <Image
            key={photo.src}
            src={photo.src}
            alt=""
            fill
            sizes="100vw"
            preload={i === 0}
            loading={i === 0 ? undefined : "eager"}
            style={{ objectPosition: photo.position ?? "50% 50%" }}
            className={`object-cover grayscale contrast-125 transition-[opacity,scale] duration-[1400ms] ease-(--ease-glass) ${
              i === index ? "scale-105 opacity-55" : "scale-[1.12] opacity-0"
            }`}
          />
        ))}
      </div>

      {/* progressive blur: the photo softens as it fades out at the bottom of the hero */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[45%]">
        <div className="absolute inset-0 backdrop-blur-[3px] [mask-image:linear-gradient(to_bottom,transparent,#000_45%)]" />
        <div className="absolute inset-0 backdrop-blur-[10px] [mask-image:linear-gradient(to_bottom,transparent_35%,#000_85%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/35 to-transparent" />
      </div>

      {count > 1 ? (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 sm:bottom-8">
          <div
            role="group"
            aria-roledescription="carousel"
            aria-label="Robot photos"
            onPointerEnter={(event) => event.pointerType === "mouse" && setPaused(true)}
            onPointerLeave={(event) => event.pointerType === "mouse" && setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") go(index + 1);
              if (event.key === "ArrowLeft") go(index - 1);
            }}
            className="flex items-center drop-shadow-[0_1px_6px_rgb(0_0_0/0.6)] light:drop-shadow-[0_1px_6px_rgb(255_255_255/0.8)]"
          >
            <p className="sr-only" aria-live="polite">
              {photos[index].alt}
            </p>
            <ol className="flex items-center gap-1.5">
              {photos.map((photo, i) => {
                const active = i === index;
                return (
                  <li key={photo.src}>
                    <button
                      type="button"
                      onClick={() => go(i)}
                      aria-label={`Show photo ${i + 1} of ${count}: ${photo.alt}`}
                      aria-current={active ? "true" : undefined}
                      className="group grid h-6 place-items-center"
                    >
                      <span
                        className={`relative block h-1.5 overflow-hidden rounded-full bg-white/35 transition-[width,background-color] duration-500 ease-(--ease-glass) group-hover:bg-white/60 ${
                          active ? "w-12" : "w-5"
                        }`}
                      >
                        {active ? (
                          <span
                            key={`${index}-${autoplay}`}
                            className="absolute inset-0 origin-left rounded-full bg-white"
                            style={
                              autoplay
                                ? ({
                                    animation: `slide-progress ${SLIDE_MS}ms linear forwards`,
                                    animationPlayState: paused ? "paused" : "running",
                                  } as CSSProperties)
                                : undefined
                            }
                            onAnimationEnd={() => go(index + 1)}
                          />
                        ) : null}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      ) : null}
    </>
  );
}
