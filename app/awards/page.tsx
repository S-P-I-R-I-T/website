import type { Metadata } from "next";
import { awardSeasons, seasonRange } from "@/lib/site-data";
import { PageHeader } from "@/components/page-header";
import { AwardGallery } from "@/components/award-gallery";
import { ArrowUpRightIcon, FileIcon } from "@/components/icons";
import { T } from "@/components/t";

export const metadata: Metadata = { title: "Awards" };

export default function AwardsPage() {
  return (
    <>
      <PageHeader kicker={<T en="Awards" ko="수상" />} title={<T en="Seasons" ko="시즌" />}>
        <T en="Every season’s robot, and what it won." ko="시즌마다 만든 로봇과 그 로봇이 받은 상." />
      </PageHeader>

      <ol className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 sm:px-6">
        {awardSeasons.map((season) => (
          <li
            key={season.year}
            id={`season-${season.year}`}
            className="glass grid scroll-mt-28 gap-8 rounded-[36px] p-6 sm:p-8 lg:grid-cols-[1fr_1.1fr]"
          >
            <div className="flex flex-col">
              <p className="text-dim font-mono text-sm tabular-nums">{seasonRange(season.year)}</p>
              <h2 className="mt-2 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">{season.season}</h2>

              <ul className="mt-8 flex flex-col">
                {season.awards.map((award, index) => {
                  const [event, ...rest] = award.split(" — ");
                  const [eventKo, ...restKo] = (season.awardsKo?.[index] ?? award).split(" — ");
                  return (
                    <li key={award} className="flex gap-4 border-t border-white/10 py-4">
                      <span className="text-faint w-6 shrink-0 font-mono text-sm tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="flex flex-col">
                        <span className="text-lg leading-snug font-medium">
                          <T
                            en={rest.length ? rest.join(" — ") : event}
                            ko={restKo.length ? restKo.join(" — ") : eventKo}
                          />
                        </span>
                        {rest.length ? (
                          <span className="text-dim text-sm">
                            <T en={event} ko={eventKo} />
                          </span>
                        ) : null}
                      </span>
                    </li>
                  );
                })}
              </ul>

              {season.notes.length ? (
                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  {season.notes.map((note) => (
                    <a
                      key={note.href}
                      href={note.href}
                      target="_blank"
                      rel="noreferrer"
                      className="glass glass-press inline-flex items-center gap-2 rounded-full py-2.5 pr-4 pl-3.5 text-sm font-medium"
                    >
                      <FileIcon width={18} height={18} />
                      <T en={note.label} ko={note.labelKo} />
                      <ArrowUpRightIcon width={16} height={16} className="text-dim" />
                    </a>
                  ))}
                </div>
              ) : null}
            </div>

            {season.images.length ? (
              <AwardGallery images={season.images} />
            ) : (
              <div className="text-faint hidden place-items-center rounded-3xl border border-dashed border-white/10 text-sm lg:grid">
                <T en="Photos coming soon" ko="사진 준비 중" />
              </div>
            )}
          </li>
        ))}
      </ol>
    </>
  );
}
