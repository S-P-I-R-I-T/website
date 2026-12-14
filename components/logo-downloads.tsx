"use client";

import { useState } from "react";
import { T } from "@/components/t";
import { ArrowDownIcon } from "@/components/icons";

type Variant = "default" | "santa";
type Color = "white" | "black";
type Background = "transparent" | "solid";

/** Files live in /public/brand as spirit-{variant}-{color}-{background}.{svg,png}. */
function fileName(variant: Variant, color: Color, background: Background) {
  const bg = background === "transparent" ? "transparent" : color === "white" ? "black" : "white";
  return `spirit-${variant}-${color}-${bg}`;
}

function Choice<V extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: React.ReactNode;
  value: V;
  options: { value: V; en: string; ko: string }[];
  onChange: (value: V) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-dim text-sm">{label}</p>
      <div role="radiogroup" className="flex gap-1 rounded-full bg-white/[0.06] p-1">
        {options.map((option) => {
          const active = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(option.value)}
              className={`flex-1 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                active ? "bg-white/15 text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.2)]" : "text-dim hover:text-white"
              }`}
            >
              <T en={option.en} ko={option.ko} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function LogoDownloads() {
  const [variant, setVariant] = useState<Variant>("default");
  const [color, setColor] = useState<Color>("white");
  const [background, setBackground] = useState<Background>("transparent");
  const name = fileName(variant, color, background);

  return (
    <div className="glass grid gap-6 rounded-[28px] p-4 sm:p-6 lg:grid-cols-[1fr_1fr] lg:gap-8">
      {/* checkerboard behind transparent files, like an image editor */}
      <div
        className="grid aspect-square place-items-center overflow-hidden rounded-[20px] p-8"
        style={
          background === "transparent"
            ? {
                backgroundColor: "#8a8a8a",
                backgroundImage:
                  "conic-gradient(#a3a3a3 25%, transparent 25% 50%, #a3a3a3 50% 75%, transparent 75%)",
                backgroundSize: "24px 24px",
              }
            : { backgroundColor: color === "white" ? "#000" : "#fff" }
        }
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- show the exact file that downloads */}
        <img src={`/brand/${name}.svg`} alt="" className="max-h-full w-full object-contain" />
      </div>

      <div className="flex flex-col gap-5">
        <Choice
          label={<T en="Version" ko="버전" />}
          value={variant}
          onChange={setVariant}
          options={[
            { value: "default", en: "Default", ko: "기본" },
            { value: "santa", en: "Santa", ko: "산타" },
          ]}
        />
        <Choice
          label={<T en="Logo color" ko="로고 색" />}
          value={color}
          onChange={setColor}
          options={[
            { value: "white", en: "White", ko: "흰색" },
            { value: "black", en: "Black", ko: "검정" },
          ]}
        />
        <Choice
          label={<T en="Background" ko="배경" />}
          value={background}
          onChange={setBackground}
          options={[
            { value: "transparent", en: "Transparent", ko: "투명" },
            {
              value: "solid",
              en: color === "white" ? "Black" : "White",
              ko: color === "white" ? "검정" : "흰색",
            },
          ]}
        />

        <div className="mt-auto grid grid-cols-2 gap-2 pt-2">
          <a
            href={`/brand/${name}.svg`}
            download
            className="pill-solid glass-press flex items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold"
          >
            <ArrowDownIcon width={16} height={16} />
            SVG
          </a>
          <a
            href={`/brand/${name}.png`}
            download
            className="glass glass-press flex items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold"
          >
            <ArrowDownIcon width={16} height={16} />
            PNG
          </a>
        </div>
        <p className="text-faint text-xs">
          <T en="SVG: vector, any size · PNG: 2048 px" ko="SVG: 벡터, 크기 제한 없음 · PNG: 2048px" />
        </p>
      </div>
    </div>
  );
}
