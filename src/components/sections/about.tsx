import { about } from "@/content/site";
import { Section, SectionHeader } from "@/components/section";

export function About() {
  const [mission, journey, practice] = about.blocks;
  return (
    <Section id="about" alt>
      <SectionHeader eyebrow={about.eyebrow} heading={about.heading} />
      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
        <div className="space-y-12">
          <Block {...mission} index="01" />
          <figure className="border-l-4 border-primary py-1 pl-6 dark:border-sky">
            <blockquote className="font-serif text-2xl leading-snug text-heading italic sm:text-3xl">
              &ldquo;{about.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-3 text-sm text-muted-foreground">Steve Tout</figcaption>
          </figure>
          <Block {...journey} index="02" />
          <Block {...practice} index="03" />
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start" aria-label="Quick facts">
          <dl className="divide-y divide-border rounded-lg border border-border bg-card">
            {about.facts.map((f) => (
              <div key={f.label} className="px-6 py-5">
                <dt className="text-xs font-semibold tracking-[0.16em] text-eyebrow uppercase">
                  {f.label}
                </dt>
                <dd className="mt-1.5 text-[0.98rem] font-medium text-heading">{f.value}</dd>
              </div>
            ))}
          </dl>
          {/* TODO: second photo of Steve for About (to be supplied). */}
        </aside>
      </div>
    </Section>
  );
}

function Block({ title, body, index }: { title: string; body: string; index: string }) {
  return (
    <div className="grid gap-3 sm:grid-cols-[4rem_1fr]">
      <span className="font-serif text-lg text-sky" aria-hidden="true">
        {index}
      </span>
      <div>
        <h3 className="text-2xl font-semibold">{title}</h3>
        <p className="mt-3 text-foreground/85">{body}</p>
      </div>
    </div>
  );
}
