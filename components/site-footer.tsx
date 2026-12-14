import Image from "next/image";
import { contactEmail, firstTeams, school, socialLinks, teamName } from "@/lib/site-data";
import { CopyEmailButton } from "@/components/copy-email-button";
import { Wordmark } from "@/components/wordmark";
import { InstagramIcon, MailIcon, YouTubeIcon } from "@/components/icons";
import { T } from "@/components/t";

const iconButton =
  "glass glass-press grid size-11 place-items-center rounded-full text-white/80 hover:text-white";

export function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-6xl px-4 pt-24 pb-10 sm:px-6">
      <div className="flex flex-col items-center justify-between gap-8 border-t border-white/10 pt-8 sm:flex-row">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <Wordmark className="text-xl tracking-[-0.01em]" />
          <p className="text-faint text-sm">
            <T en={school.name} ko={school.nameKo} /> · FTC 25323 · 25324
          </p>
        </div>

        <ul className="flex items-center gap-2">
          {firstTeams.map((team) => (
            <li key={team.number}>
              <a
                href={team.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`FIRST team ${team.number}`}
                className="glass glass-press flex h-11 items-center gap-2 rounded-full pr-4 pl-3 text-sm text-white/80 hover:text-white"
              >
                <Image
                  src="/images/FIRST_Vertical_RGB.png"
                  alt=""
                  width={24}
                  height={18}
                  className="h-4.5 w-auto grayscale invert light:invert-0"
                />
                <span className="font-mono tabular-nums">{team.number}</span>
              </a>
            </li>
          ))}
          {socialLinks.map((link) => (
            <li key={link.id}>
              <a href={link.href} target="_blank" rel="noreferrer" aria-label={link.label} className={iconButton}>
                {link.id === "instagram" ? <InstagramIcon /> : <YouTubeIcon />}
              </a>
            </li>
          ))}
          <li>
            <CopyEmailButton aria-label={`Copy email address (${contactEmail})`} className={iconButton}>
              <MailIcon />
            </CopyEmailButton>
          </li>
        </ul>
      </div>
      <p className="text-faint mt-8 text-center text-xs sm:text-left">© {new Date().getFullYear()} {teamName}</p>
    </footer>
  );
}
