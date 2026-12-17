import type { ReactNode } from "react";

export function PageIntro({
  eyebrow,
  title,
  desc,
  right,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
  right?: ReactNode;
}) {
  return (
    <header className="anim-fade-up mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-2xl">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="font-display mt-1.5 text-2xl font-semibold tracking-tight md:text-3xl">
          {title}
        </h1>
        {desc && (
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">{desc}</p>
        )}
      </div>
      {right}
    </header>
  );
}
