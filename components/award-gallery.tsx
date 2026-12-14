"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { AwardImage } from "@/lib/site-data";
import { CloseIcon } from "@/components/icons";

export function AwardGallery({ images }: { images: AwardImage[] }) {
  const [active, setActive] = useState<AwardImage | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (active && !element.open) element.showModal();
    if (!active && element.open) element.close();
  }, [active]);

  return (
    <>
      <ul className="grid grid-cols-2 gap-3">
        {images.map((image) => (
          <li key={image.src}>
            <button
              type="button"
              onClick={() => setActive(image)}
              className="group relative block aspect-square w-full overflow-hidden rounded-3xl"
              aria-label={`View ${image.alt} larger`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 280px, 45vw"
                className="object-cover grayscale contrast-110 transition-[transform,filter] duration-700 ease-(--ease-glass) group-hover:scale-105 group-hover:contrast-125"
              />
              <span className="pointer-events-none absolute inset-0 rounded-3xl shadow-[inset_0_0_0_1px_rgb(255_255_255/0.14),inset_0_1px_0_rgb(255_255_255/0.35)]" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setActive(null)}
        onClick={(event) => event.target === event.currentTarget && setActive(null)}
        className="m-auto max-h-none max-w-none bg-transparent p-4 backdrop:bg-black/70 backdrop:backdrop-blur-xl open:animate-[rise_500ms_var(--ease-glass)_both]"
      >
        {active ? (
          <figure className="glass glass-thick relative rounded-[28px] p-2">
            <Image
              src={active.src}
              alt={active.alt}
              width={1080}
              height={1080}
              sizes="90vw"
              className="max-h-[78dvh] w-auto max-w-[88vw] rounded-[20px] object-contain"
            />
            <figcaption className="text-dim px-3 pt-3 pb-1 text-sm">{active.alt}</figcaption>
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close"
              autoFocus
              className="glass glass-thick glass-press absolute top-4 right-4 grid size-10 place-items-center rounded-full"
            >
              <CloseIcon width={20} height={20} />
            </button>
          </figure>
        ) : null}
      </dialog>
    </>
  );
}
