import type { ReactNode } from "react";

type PageHeaderProps = {
  title: ReactNode;
  kicker: ReactNode;
  children?: ReactNode;
};

export function PageHeader({ title, kicker, children }: PageHeaderProps) {
  return (
    <header className="mx-auto w-full max-w-6xl px-4 pt-36 pb-14 sm:px-6 sm:pt-44">
      <p className="rise text-dim text-sm">{kicker}</p>
      <h1
        className="rise mt-3 text-[clamp(3.25rem,11vw,8.5rem)] leading-[0.9] font-semibold tracking-[-0.045em]"
        style={{ "--i": 1 } as React.CSSProperties}
      >
        {title}
      </h1>
      {children ? (
        <div className="rise text-dim mt-6 max-w-xl text-lg leading-relaxed" style={{ "--i": 2 } as React.CSSProperties}>
          {children}
        </div>
      ) : null}
    </header>
  );
}
