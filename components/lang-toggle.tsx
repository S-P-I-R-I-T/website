"use client";

/**
 * Switches the site between Korean and English and remembers the choice (localStorage "lang",
 * read back before paint by the script in app/layout.tsx). Which label is lit is pure CSS.
 */
export function LangToggle({ className = "" }: { className?: string }) {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.lang === "ko" ? "en" : "ko";
    root.dataset.lang = next;
    root.lang = next;
    try {
      localStorage.setItem("lang", next);
    } catch {
      // storage unavailable: the switch still works for this visit
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="한국어 / English"
      title="한국어 / English"
      className={`flex h-10 shrink-0 items-center gap-1 rounded-full px-2.5 font-mono text-xs font-medium tracking-wide transition-colors hover:bg-white/10 ${className}`}
    >
      <span className="text-faint ko:text-white">KR</span>
      <span className="text-faint" aria-hidden>
        /
      </span>
      <span className="text-white ko:text-faint">EN</span>
    </button>
  );
}
