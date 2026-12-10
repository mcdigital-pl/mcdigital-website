import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className = "",
}: SectionHeadingProps) {
  const isLight = tone === "light";

  return (
    <div
      className={`${
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"
      } ${className}`}
    >
      {eyebrow ? (
        <div
          className={`mb-5 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] ${
            align === "center" ? "justify-center" : ""
          } ${isLight ? "text-foreground-100" : "text-foreground-600"}`}
        >
          <span className={`h-px w-8 ${isLight ? "bg-foreground-200/60" : "bg-background-400/60"}`} />
          <span>{eyebrow}</span>
        </div>
      ) : null}
      <h2
        className={`text-balance font-heading text-[26px] font-semibold leading-[1.15] tracking-[-0.03em] sm:text-[32px] lg:text-[42px] ${
          isLight ? "text-foreground-50" : "text-foreground-950"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 text-[15px] leading-relaxed lg:text-[16px] ${
            isLight ? "text-foreground-200" : "text-foreground-600"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}