import { teamName } from "@/lib/site-data";

/** The team name set in type. */
export function Wordmark({ className = "" }: { className?: string }) {
  return <span className={`font-sans font-extrabold tracking-[-0.03em] whitespace-nowrap ${className}`}>{teamName}</span>;
}
