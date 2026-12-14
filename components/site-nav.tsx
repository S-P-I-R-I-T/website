"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigationLinks } from "@/lib/site-data";
import { ArrowRightIcon } from "@/components/icons";
import { Wordmark } from "@/components/wordmark";
import { ThemeToggle } from "@/components/theme-toggle";
import { LangToggle } from "@/components/lang-toggle";
import { T } from "@/components/t";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // close the sheet whenever the route changes
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-5">
      <div className="relative w-full max-w-3xl">
        <nav
          aria-label="Main"
          data-static-light
          className="glass glass-thick glass-refract flex w-full max-w-3xl items-center gap-1 rounded-full py-2 pr-3 pl-5"
        >
          <Link href="/" aria-label="S.P.I.R.I.T home" className="mr-auto flex shrink-0 items-center gap-2 rounded-full py-1 pr-2">
            <Wordmark className="text-[17px]" />
          </Link>

          <ul className="hidden items-center gap-0.5 md:flex">
            {navigationLinks.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                      active ? "bg-white/15 text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.3)]" : "text-white/60 hover:text-white"
                    }`}
                  >
                    <T en={link.label} ko={link.labelKo} />
                  </Link>
                </li>
              );
            })}
          </ul>

          <LangToggle className="ml-1" />
          <ThemeToggle />

          <Link
            href="/apply"
            aria-current={isActive(pathname, "/apply") ? "page" : undefined}
            className="pill-solid glass-press ml-1 hidden items-center gap-1 rounded-full py-2 pr-3 pl-4 text-sm font-semibold sm:flex"
          >
            <T en="Apply" ko="신청하기" />
            <ArrowRightIcon width={16} height={16} />
          </Link>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
            className="relative grid size-10 place-items-center rounded-full transition-colors hover:bg-white/10 md:hidden"
          >
            <span
              className={`absolute h-px w-4 bg-white transition-transform duration-500 ease-(--ease-glass) ${
                open ? "rotate-45" : "-translate-y-[3px]"
              }`}
            />
            <span
              className={`absolute h-px w-4 bg-white transition-transform duration-500 ease-(--ease-glass) ${
                open ? "-rotate-45" : "translate-y-[3px]"
              }`}
            />
          </button>
        </nav>

        <div
          id="mobile-menu"
          className={`absolute inset-x-0 top-[calc(100%+0.5rem)] z-10 md:hidden ${open ? "" : "pointer-events-none"}`}
        >
          {/* Animate the glass element itself: opacity or filter on an ancestor would switch the
              backdrop blur off until the transition ends, so it would pop in at the last frame. */}
          <ul
            className={`glass glass-thick origin-top rounded-[28px] p-2 transition-[opacity,scale,translate] duration-500 ease-(--ease-glass) ${
              open ? "opacity-100" : "-translate-y-2 scale-95 opacity-0"
            }`}
          >
            {navigationLinks.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    tabIndex={open ? undefined : -1}
                    className={`flex items-center justify-between rounded-[20px] px-5 py-4 text-lg font-medium ${
                      active ? "bg-white/12 text-white" : "text-white/70"
                    }`}
                  >
                    <T en={link.label} ko={link.labelKo} />
                  </Link>
                </li>
              );
            })}
            <li className="p-1 pt-2 sm:hidden">
              <Link
                href="/apply"
                aria-current={isActive(pathname, "/apply") ? "page" : undefined}
                tabIndex={open ? undefined : -1}
                className="pill-solid flex items-center justify-center gap-1 rounded-[18px] py-4 text-base font-semibold"
              >
                <T en="Apply" ko="신청하기" />
                <ArrowRightIcon width={18} height={18} />
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
