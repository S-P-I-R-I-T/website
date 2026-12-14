import { teamName } from "@/lib/site-data";

/** The team name set in type. */
export function Wordmark({ className = "" }: { className?: string }) {
  return <span className={`font-sans font-extrabold whitespace-nowrap ${className}`}>{teamName}</span>;
}
