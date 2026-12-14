import Link from "next/link";
import type { CSSProperties } from "react";
import { announcement, awardSeasons, heroPhotos, school, seasonRange } from "@/lib/site-data";
import { HeroSlideshow } from "@/components/hero-slideshow";
import { Slogan } from "@/components/slogan";
import { Wordmark } from "@/components/wordmark";
import { SantaHat } from "@/components/santa-hat";
import { ArrowRightIcon, MapPinIcon } from "@/components/icons";
import { T } from "@/components/t";

const delay = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Home() {
  return (
    <>
      <section className="relative isolate flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 pt-28 pb-32">
        {/* the robots, in black and white, are what the glass bends */}
        <HeroSlideshow photos={heroPhotos} />

        {/* vector emblem used as a mask, so it takes the theme's text color and stays sharp at any size */}
        <div
          role="img"
          aria-label="S.P.I.R.I.T emblem"
          className="rise relative size-48 drop-shadow-[0_20px_60px_rgb(0_0_0/0.8)] light:drop-shadow-[0_20px_50px_rgb(255_255_255/0.9)] sm:size-72"
        >
          <span className="emblem block size-full bg-white" />
          <SantaHat />
        </div>
        <h1 className="rise mt-2 text-[clamp(3.25rem,13vw,8.5rem)] leading-none tracking-[-0.03em]" style={delay(1)}>
          <Wordmark />
        </h1>
        <p className="rise text-dim mt-6 font-mono text-sm tabular-nums sm:text-base" style={delay(2)}>
          <T en="FTC team" ko="FTC 팀" /> 25323 <span className="text-faint mx-2">/</span> <T en="team" ko="팀" /> 25324
        </p>
        <div className="rise mt-10" style={delay(3)}>
          <Slogan />
        </div>
      </section>

      <section className="mx-auto mt-16 grid w-full max-w-6xl gap-3 px-4 sm:mt-24 sm:grid-cols-3 sm:px-6">
        {announcement ? (
          <a
            href={announcement.href}
            target="_blank"
            rel="noreferrer"
            className="glass glass-press group flex items-center gap-3 rounded-full py-4 pr-6 pl-7 sm:col-span-3"
          >
            <span className="mr-auto truncate font-medium">{announcement.label}</span>
            <ArrowRightIcon
              className="text-dim shrink-0 transition-transform duration-500 group-hover:translate-x-1 group-hover:text-white"
            />
          </a>
        ) : null}
        <Link
          href="/about"
          className="glass glass-press group flex flex-col justify-between gap-12 rounded-[28px] p-7 sm:col-span-1"
        >
          <span className="text-dim text-sm"><T en="About" ko="소개" /></span>
          <span className="flex flex-col gap-3">
            <MapPinIcon className="text-dim" />
            <span className="text-4xl leading-[1.05] font-semibold tracking-[-0.03em] ko:leading-[1.2] ko:tracking-[-0.02em] sm:text-[2.6rem]">
              <T en={school.name} ko={school.nameKo} />
            </span>
            <span className="text-dim"><T en={school.region} ko={school.regionKo} /></span>
          </span>
          <span className="flex items-center justify-between text-lg">
            <T en="Meet the team" ko="팀 소개 보기" />
            <ArrowRightIcon className="transition-transform duration-500 group-hover:translate-x-1" />
          </span>
        </Link>

        <Link
          href="/awards"
          className="glass glass-press group flex flex-col justify-between gap-12 rounded-[28px] p-7 sm:col-span-2"
        >
          <span className="text-dim text-sm"><T en="Awards" ko="수상" /></span>
          <ul className="flex flex-col gap-3">
            {awardSeasons.map((season) => (
              <li key={season.year} className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3 last:border-0 last:pb-0">
                <span className="text-lg font-medium sm:text-xl">{season.season}</span>
                <span className="text-dim font-mono text-sm tabular-nums">
                  {seasonRange(season.year)} · {season.awards.length}
                </span>
              </li>
            ))}
          </ul>
          <span className="flex items-center justify-between text-lg">
            <T en="Awards by season" ko="시즌별 수상 기록" />
            <ArrowRightIcon className="transition-transform duration-500 group-hover:translate-x-1" />
          </span>
        </Link>
      </section>
    </>
  );
}
