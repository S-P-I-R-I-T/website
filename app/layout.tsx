import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Noto_Sans_KR } from "next/font/google";
import { Ambient, GlassEffects } from "@/components/glass-effects";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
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
 * Runs before first paint: applies the theme the visitor picked last time (saved by ThemeToggle).
 * Dark is the default. See node_modules/next/dist/docs/app/guides/preventing-flash-before-hydration.md
 */
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable} ${notoKr.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col font-sans">
        <ToastProvider>
          <Ambient />
          <GlassEffects />
          <SiteNav />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </ToastProvider>
      </body>
    </html>
  );
}
