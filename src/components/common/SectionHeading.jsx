import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  actionLabel,
  actionTo,
  align = "left",
}) {
  const centered = align === "center";
  return (
    <div
      className={`mb-10 flex flex-col gap-4 ${
        centered ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between"
      }`}
    >
      <div className={centered ? "max-w-2xl" : "max-w-xl"}>
        {eyebrow && (
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1 text-xs font-medium text-accent-text">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
            {eyebrow}
          </span>
        )}
        <h2 className="text-2xl font-bold tracking-tight text-text sm:text-3xl lg:text-4xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2.5 text-sm leading-relaxed text-text-secondary sm:text-base">
            {subtitle}
          </p>
        )}
      </div>
      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="group inline-flex items-center gap-2 text-sm font-semibold text-accent-text transition hover:text-primary"
        >
          {actionLabel}
          <ArrowRight
            size={16}
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>
      )}
    </div>
  );
}
