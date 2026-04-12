import type { ReactNode } from "react";

type PageMessageProps = {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
};

export function PageMessage({
  eyebrow,
  title,
  description,
  action,
}: PageMessageProps) {
  return (
    <section className="surface-card rounded-4xl px-6 py-12 text-center sm:px-10">
      <p className="text-xs tracking-[0.26em] text-amber-100 uppercase">
        {eyebrow}
      </p>
      <h1 className="font-display mt-4 text-5xl leading-none text-white sm:text-6xl">
        {title}
      </h1>
      <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
        {description}
      </p>
      {action ? <div className="mt-8">{action}</div> : null}
    </section>
  );
}
