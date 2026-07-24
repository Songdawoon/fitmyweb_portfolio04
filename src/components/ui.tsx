import type { ReactNode } from "react";
import { Reveal } from "./motion/Reveal";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-leaf-deep">
      <span className="h-px w-6 bg-leaf-deep/50" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  desc,
  align = "left",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  desc?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal
      className={`flex max-w-2xl flex-col gap-4 ${
        align === "center" ? "mx-auto items-center text-center" : ""
      } ${className}`}
    >
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink md:text-[2.6rem]">
        {title}
      </h2>
      {desc && (
        <p className="max-w-[52ch] text-base leading-relaxed text-ink-soft">
          {desc}
        </p>
      )}
    </Reveal>
  );
}

export function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 px-5 py-20 md:px-8 md:py-28 ${className}`}
    >
      <div className="mx-auto max-w-[1400px]">{children}</div>
    </section>
  );
}
