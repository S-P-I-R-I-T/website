import { T } from "@/components/t";

/** The team slogan on a glass pill. */
export function Slogan() {
  return (
    <p className="glass glass-refract grid h-16 w-[min(22rem,88vw)] place-items-center rounded-full text-xl font-light tracking-tight sm:h-[4.5rem] sm:text-2xl">
      <span>
        <T
          en={
            <>
              A robot with a <strong className="font-semibold">spirit</strong>
            </>
          }
          ko={
            <>
              <strong className="font-semibold">혼</strong>을 담은 로봇
            </>
          }
        />
      </span>
    </p>
  );
}
