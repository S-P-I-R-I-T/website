import Link from "next/link";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { applications, socialLinks, type Application } from "@/lib/site-data";
import { PageHeader } from "@/components/page-header";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Apply",
  description: "See which S.P.I.R.I.T applications are open and apply.",
};

// Re-render hourly so calls past their deadline move to "Closed" without a redeploy.
export const revalidate = 3600;

const DAY = 24 * 60 * 60 * 1000;

/** Today's date in Korea as "YYYY-MM-DD". */
function todayInSeoul() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul" }).format(new Date());
}

function daysLeft(deadline: string, today: string) {
  return Math.round((Date.parse(deadline) - Date.parse(today)) / DAY);
}

function isOpen(application: Application, today: string) {
  if (application.closed) return false;
  return !application.deadline || daysLeft(application.deadline, today) >= 0;
}

function formatDate(date: string) {
  const [year, month, day] = date.split("-");
  return `${year}. ${Number(month)}. ${Number(day)}.`;
}

function OpenCard({ application, today, index }: { application: Application; today: string; index: number }) {
  const left = application.deadline ? daysLeft(application.deadline, today) : null;

  return (
    <li
      className="rise glass flex flex-col gap-10 rounded-[36px] p-6 sm:p-8 lg:flex-row lg:items-end lg:justify-between"
      style={{ "--i": index } as CSSProperties}
    >
      <div className="flex flex-col gap-4">
        <p className="flex items-center gap-2 text-sm font-medium">
          <span className="size-2 rounded-full bg-white shadow-[0_0_12px_rgb(255_255_255/0.8)]" aria-hidden="true" />
          Open
          {application.team ? <span className="text-faint font-mono tabular-nums">· {application.team}</span> : null}
        </p>
        <h3 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{application.title}</h3>
        {application.description ? (
          <p className="text-dim max-w-xl text-lg leading-relaxed">{application.description}</p>
        ) : null}
        {application.roles?.length ? (
          <ul className="flex flex-wrap gap-2" aria-label="Roles">
            {application.roles.map((role) => (
              <li key={role} className="glass rounded-full px-3.5 py-1.5 text-sm">
                {role}
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:flex-col lg:items-end">
        <p className="flex items-baseline gap-3 lg:flex-col lg:items-end lg:gap-1">
          {application.deadline && left !== null ? (
            <>
              <span className="text-4xl font-semibold tracking-tight tabular-nums">
                {left === 0 ? "Closes today" : `D-${left}`}
              </span>
              <span className="text-dim text-sm tabular-nums">Closes {formatDate(application.deadline)}</span>
            </>
          ) : (
            <>
              <span className="text-2xl font-semibold tracking-tight">Rolling</span>
              <span className="text-dim text-sm">No deadline</span>
            </>
          )}
        </p>
        <a
          href={application.formUrl}
          target="_blank"
          rel="noreferrer"
          className="pill-solid glass-press group inline-flex items-center justify-center gap-2 rounded-full py-4 pr-6 pl-7 text-base font-semibold"
        >
          Apply now
          <ArrowUpRightIcon
            width={18}
            height={18}
            className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      </div>
    </li>
  );
}

export default function ApplyPage() {
  const today = todayInSeoul();
  const open = applications.filter((application) => isOpen(application, today));
  const closed = applications.filter((application) => !isOpen(application, today));
  const instagram = socialLinks.find((link) => link.id === "instagram");

  return (
    <>
      <PageHeader kicker="Apply" title="Join S.P.I.R.I.T">
        Check what is open right now and send in your application.
      </PageHeader>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-4 sm:px-6">
        <section aria-labelledby="open-title">
          <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-white/10 pb-4">
            <h2 id="open-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Open
            </h2>
            <p className="text-faint font-mono text-sm tabular-nums">{open.length} open</p>
          </div>

          {open.length ? (
            <ul className="flex flex-col gap-4">
              {open.map((application, index) => (
                <OpenCard key={application.id} application={application} today={today} index={index} />
              ))}
            </ul>
          ) : (
            <div className="glass flex flex-col items-start gap-6 rounded-[36px] p-8 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-2xl font-semibold tracking-tight">Nothing is open right now</p>
                <p className="text-dim mt-2">New calls are announced on Instagram first.</p>
              </div>
              {instagram ? (
                <a
                  href={instagram.href}
                  target="_blank"
                  rel="noreferrer"
                  className="glass glass-press inline-flex shrink-0 items-center gap-2 rounded-full py-3 pr-4 pl-5 text-sm font-medium"
                >
                  {instagram.handle}
                  <ArrowUpRightIcon width={16} height={16} />
                </a>
              ) : null}
            </div>
          )}
        </section>

        {closed.length ? (
          <section aria-labelledby="closed-title">
            <div className="mb-2 flex items-baseline justify-between gap-4 border-b border-white/10 pb-4">
              <h2 id="closed-title" className="text-dim text-xl font-semibold tracking-tight">
                Closed
              </h2>
              <p className="text-faint font-mono text-sm tabular-nums">{closed.length}</p>
            </div>
            <ul>
              {closed.map((application) => (
                <li
                  key={application.id}
                  className="text-faint flex items-baseline justify-between gap-4 border-b border-white/10 py-4"
                >
                  <span className="text-lg">{application.title}</span>
                  <span className="shrink-0 text-sm tabular-nums">
                    {application.deadline ? `Closed ${formatDate(application.deadline)}` : "Closed"}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <Link
          href="/contact"
          className="text-dim group inline-flex items-center gap-2 self-start text-sm hover:text-white"
        >
          Questions about applying? Contact us
          <ArrowRightIcon width={16} height={16} className="transition-transform duration-500 group-hover:translate-x-1" />
        </Link>
      </div>
    </>
  );
}
