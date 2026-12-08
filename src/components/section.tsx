import { cn } from "@/lib/utils";

/** Shared section rhythm from the doc: eyebrow, heading, one-paragraph intro, then content. */
export function Section({
  id,
  className,
  children,
  alt = false,
}: {
  id: string;
  className?: string;
  children: React.ReactNode;
  alt?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn("py-20 sm:py-24 lg:py-28", alt && "bg-surface-alt", className)}
    >
      <div className="container-site">{children}</div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  heading,
  intro,
  className,
  headingId,
  inverse = false,
}: {
  eyebrow: string;
  heading: string;
  intro?: string;
  className?: string;
  headingId?: string;
  inverse?: boolean;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p
        className={cn(
          "flex items-center gap-3 text-xs font-semibold tracking-[0.2em] uppercase",
          inverse ? "text-sky" : "text-eyebrow",
        )}
      >
        <span aria-hidden="true" className={cn("h-px w-8", inverse ? "bg-sky" : "bg-eyebrow")} />
        {eyebrow}
      </p>
      <h2
        id={headingId}
        className={cn(
          "mt-4 text-3xl leading-tight font-semibold sm:text-4xl lg:text-[2.75rem]",
          inverse && "text-white",
        )}
      >
        {heading}
      </h2>
      {intro ? (
        <p className={cn("mt-5", inverse ? "text-white/75" : "text-muted-foreground")}>{intro}</p>
      ) : null}
    </div>
  );
}

/** Visible-in-dev marker for copy that still needs Steve's approval. */
export function DraftBadge({ className }: { className?: string }) {
  if (process.env.NEXT_PUBLIC_SHOW_DRAFT_MARKERS !== "1") return null;
  return (
    <span
      className={cn(
        "ml-2 inline-flex rounded-full border border-dashed border-amber-500 px-2 py-0.5 align-middle font-sans text-[0.65rem] font-semibold tracking-wider text-amber-600 uppercase",
        className,
      )}
    >
      Draft
    </span>
  );
}
