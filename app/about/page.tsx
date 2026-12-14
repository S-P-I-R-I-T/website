import Image from "next/image";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { teamSections, type Member } from "@/lib/site-data";
import { PageHeader } from "@/components/page-header";
import { LogoDownloads } from "@/components/logo-downloads";
import { T } from "@/components/t";

export const metadata: Metadata = { title: "About" };

function initials(nameEn: string) {
  return nameEn.replace(/[^A-Z]/g, "").slice(0, 2);
}

function MemberCard({ member, index }: { member: Member; index: number }) {
  return (
    <li className="rise glass group flex flex-col rounded-[20px] p-1.5" style={{ "--i": index } as CSSProperties}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] bg-white/[0.04]">
        {member.image ? (
          <Image
            src={member.image}
            alt={`Photo of ${member.nameEn}`}
            fill
            sizes="(min-width: 1024px) 160px, (min-width: 768px) 20vw, (min-width: 640px) 25vw, 33vw"
            className="object-cover object-top transition-transform duration-700 ease-(--ease-glass) group-hover:scale-[1.04]"
          />
        ) : (
          <div className="text-faint grid h-full place-items-center font-mono text-3xl tracking-tight" aria-hidden="true">
            {initials(member.nameEn)}
          </div>
        )}
      </div>
      <div className="flex flex-col gap-0.5 px-2 pt-2.5 pb-2">
        <p className="text-sm font-semibold sm:text-base"><T en={member.nameEn} ko={member.nameKo} /></p>
        <p className="text-dim text-xs leading-snug sm:text-sm"><T en={member.roleEn} ko={member.roleKo} /></p>
      </div>
    </li>
  );
}

const memberCount = teamSections.reduce((sum, section) => sum + section.members.length, 0);

export default function AboutPage() {
  return (
    <>
      <PageHeader
        kicker={<T en={`FTC 25324 · 25323 · ${memberCount} people`} ko={`FTC 25324 · 25323 · ${memberCount}명`} />}
        title={<T en="Team S.P.I.R.I.T" ko="S.P.I.R.I.T 팀" />}>
        <T
          en="A coach and two teams, 25324 and 25323, designing, building and programming robots together."
          ko="코치진과 25324, 25323 두 팀이 함께 로봇을 설계하고, 만들고, 프로그래밍합니다."
        />
      </PageHeader>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-4 sm:px-6">
        {teamSections.map((section) => (
          <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-28">
            <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-white/10 pb-4">
              <h2 id={`${section.id}-title`} className="text-2xl font-semibold tracking-tight sm:text-3xl">
                <T en={section.title} ko={section.titleKo} />
              </h2>
              <p className="text-faint font-mono text-sm tabular-nums">
                <T en={section.caption} ko={section.captionKo} /> · {section.members.length}
              </p>
            </div>
            <ul className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7">
              {section.members.map((member, index) => (
                <MemberCard key={member.nameEn} member={member} index={index} />
              ))}
            </ul>
          </section>
        ))}

        <section id="logo" aria-labelledby="logo-title" className="scroll-mt-28">
          <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-white/10 pb-4">
            <h2 id="logo-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">
              <T en="Logo" ko="로고" />
            </h2>
            <p className="text-faint font-mono text-sm tabular-nums">SVG · PNG</p>
          </div>
          <LogoDownloads />
        </section>
      </div>
    </>
  );
}
