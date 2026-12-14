import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Noto_Sans_KR } from "next/font/google";
import { Ambient, GlassEffects } from "@/components/glass-effects";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { snow } from "@/lib/site-data";
import { Snowfall } from "@/components/snowfall";
import { ToastProvider } from "@/components/toast";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
const notoKr = Noto_Sans_KR({
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-noto-kr",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "S.P.I.R.I.T — FTC 25323 · 25324",
    template: "%s — S.P.I.R.I.T",
  },
  description: "A robot with a spirit. FIRST Tech Challenge teams 25323 and 25324 from Dongtan High School.",
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

/**
 * Runs before first paint: applies the theme and language the visitor picked last time (saved by
 * ThemeToggle and LangToggle). Dark is the default theme; the language defaults to Korean for
 * browsers set to Korean and English for everyone else.
 * See node_modules/next/dist/docs/app/guides/preventing-flash-before-hydration.md
 */
const prefsScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")d.setAttribute("data-theme",t)}catch(e){}var l;try{l=localStorage.getItem("lang")}catch(e){}if(l!=="ko"&&l!=="en")l=/^ko/i.test(navigator.language||"")?"ko":"en";d.setAttribute("data-lang",l);d.lang=l;var s=${JSON.stringify(snow)},m=+new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Seoul",month:"numeric"}).format(new Date());if(s==="on"||(s==="winter"&&(m===12||m<=2)))d.setAttribute("data-season","winter")})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-lang="en"
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable} ${notoKr.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: prefsScript }} />
      </head>
      <body className="flex min-h-dvh flex-col font-sans">
        <ToastProvider>
          <Ambient />
          <GlassEffects />
          <SiteNav />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <Snowfall />
        </ToastProvider>
      </body>
    </html>
  );
}
