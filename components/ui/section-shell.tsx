import type { ReactNode } from "react";

interface SectionShellProps {
  id?: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}

export function SectionShell({
  id,
  title,
  subtitle,
  children,
  className = "",
}: SectionShellProps) {
  return (
    <section id={id} className={`w-full py-14 md:py-20 ${className}`.trim()}>
      <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
        {title ? <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</h2> : null}
        {subtitle ? <p className="mt-3 max-w-3xl text-zinc-600">{subtitle}</p> : null}
        <div className={title || subtitle ? "mt-8" : ""}>{children}</div>
      </div>
    </section>
  );
}
