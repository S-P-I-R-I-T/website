import type { ReactNode } from "react";

/**
 * Text in both languages. Both are rendered and CSS shows the one picked with LangToggle
 * (data-lang on <html>), so pages stay static and the language is right before first paint.
 */
export function T({ en, ko }: { en: ReactNode; ko?: ReactNode }) {
  if (ko === undefined || ko === en) return <>{en}</>;
  return (
    <>
      <span lang="en" className="ko:hidden">
        {en}
      </span>
      <span lang="ko" className="hidden ko:inline">
        {ko}
      </span>
    </>
  );
}

/** The current language, for client code that builds strings at runtime (toasts and the like). */
export function currentLang(): "en" | "ko" {
  return typeof document !== "undefined" && document.documentElement.dataset.lang === "ko" ? "ko" : "en";
}
