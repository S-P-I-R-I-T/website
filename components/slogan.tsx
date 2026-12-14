/**
 * The team slogan on a glass pill. English only for now; the Korean line
 * ("혼을 담은 로봇") can come back as a hover/tap swap when Korean is added.
 */
export function Slogan() {
  return (
    <p className="glass glass-refract grid h-16 w-[min(22rem,88vw)] place-items-center rounded-full text-xl font-light tracking-tight sm:h-[4.5rem] sm:text-2xl">
      <span>
        A robot with a <strong className="font-semibold">spirit</strong>
      </span>
    </p>
  );
}
