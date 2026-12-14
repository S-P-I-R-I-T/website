import Image from "next/image";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { contactEmail, firstTeams, socialLinks } from "@/lib/site-data";
import { PageHeader } from "@/components/page-header";
import { CopyEmailButton } from "@/components/copy-email-button";
import { ArrowUpRightIcon, CopyIcon, InstagramIcon, MailIcon, YouTubeIcon } from "@/components/icons";
import { T } from "@/components/t";

export const metadata: Metadata = { title: "Contact" };

const tile =
  "glass glass-press group flex min-h-48 w-full flex-col justify-between gap-10 rounded-[28px] p-6 text-left";

function TileBody({ icon, label, value, action }: { icon: ReactNode; label: ReactNode; value: ReactNode; action: ReactNode }) {
  return (
    <>
      <span className="flex items-start justify-between">
        <span className="glass glass-thick grid size-12 place-items-center rounded-2xl">{icon}</span>
        <span className="text-dim transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white">
          {action}
        </span>
      </span>
      <span className="flex flex-col gap-1">
        <span className="text-dim text-sm">{label}</span>
        <span className="text-xl font-medium break-all sm:text-2xl">{value}</span>
      </span>
    </>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHeader title={<T en="Contact" ko="문의하기" />}>
        <T
          en="Scrims, joining the team or anything else about S.P.I.R.I.T. Email us or send a message on Instagram."
          ko="스크림, 팀원 모집, 그 밖에 스피릿에 관한 문의는 이메일이나 인스타그램으로 보내 주세요."
        />
      </PageHeader>

      <div className="mx-auto grid w-full max-w-6xl gap-3 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        <CopyEmailButton className={`${tile} sm:col-span-2 lg:col-span-1`}>
          <TileBody icon={<MailIcon />} label={<T en="Email · Click to copy" ko="이메일 · 클릭해서 복사" />} value={contactEmail} action={<CopyIcon />} />
        </CopyEmailButton>

        {socialLinks.map((link) => (
          <a key={link.id} href={link.href} target="_blank" rel="noreferrer" className={tile}>
            <TileBody
              icon={link.id === "instagram" ? <InstagramIcon /> : <YouTubeIcon />}
              label={link.label}
              value={link.handle}
              action={<ArrowUpRightIcon />}
            />
          </a>
        ))}

        {firstTeams.map((team) => (
          <a key={team.number} href={team.href} target="_blank" rel="noreferrer" className={tile}>
            <TileBody
              icon={
                <Image
                  src="/images/FIRST_Vertical_RGB.png"
                  alt=""
                  width={28}
                  height={21}
                  className="h-5 w-auto grayscale invert light:invert-0"
                />
              }
              label="FIRST Tech Challenge"
              value={<T en={`Team ${team.number}`} ko={`팀 ${team.number}`} />}
              action={<ArrowUpRightIcon />}
            />
          </a>
        ))}

        <Link
          href="/apply"
          className="pill-solid glass-press group flex min-h-48 flex-col justify-between gap-10 rounded-[28px] p-6"
        >
          <span className="flex justify-end">
            <ArrowUpRightIcon className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
          <span className="flex flex-col gap-1">
            <span className="text-sm text-black/55"><T en="Apply" ko="신청" /></span>
            <span className="text-2xl font-semibold"><T en="Work with S.P.I.R.I.T" ko="스피릿과 함께하기" /></span>
          </span>
        </Link>
      </div>
    </>
  );
}
