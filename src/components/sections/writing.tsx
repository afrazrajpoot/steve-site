import { ArrowUpRightIcon } from "lucide-react";
import { links, writing } from "@/content/site";
import { Section, SectionHeader } from "@/components/section";
import { Button } from "@/components/ui/button";
import { BookCover } from "./book-cover";

function ExternalButton({ href, children }: { href: string; children: React.ReactNode }) {
  if (!href) {
    // TODO: link not supplied yet.
    return (
      <Button variant="outline" disabled className="self-start" title="Link coming soon">
        {children}
      </Button>
    );
  }
  return (
    <Button asChild variant="outline" className="self-start">
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
        <ArrowUpRightIcon />
      </a>
    </Button>
  );
}

export function Writing() {
  const b = writing.book;
  return (
    <Section id="writing" alt>
      <SectionHeader eyebrow={writing.eyebrow} heading={writing.heading} intro={writing.intro} />

      <article className="mt-14 grid items-center gap-10 rounded-lg border border-border bg-card p-7 sm:p-10 md:grid-cols-[13rem_1fr] lg:grid-cols-[15rem_1fr] lg:gap-14">
        <div className="mx-auto w-44 md:w-full">
          <BookCover title={b.title} author="Steve Tout" />
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-eyebrow uppercase">
            The book · {b.year}
          </p>
          <h3 className="mt-3 text-3xl font-semibold italic sm:text-4xl">{b.title}</h3>
          <p className="mt-3 text-lg text-foreground/85">{b.subtitle}</p>
          <p className="mt-1 text-sm text-muted-foreground">{b.foreword}</p>
          <Button asChild size="lg" className="mt-8">
            <a href={links.book} target="_blank" rel="noopener noreferrer">
              {b.cta}
              <ArrowUpRightIcon />
            </a>
          </Button>
        </div>
      </article>

      <ul className="mt-6 grid gap-6 md:grid-cols-3">
        {writing.cards.map((c) => (
          <li key={c.title} className="flex flex-col rounded-lg border border-border bg-card p-7">
            <h3 className="text-2xl font-semibold">{c.title}</h3>
            <p className="mt-3 flex-1 text-[1rem] text-foreground/80">{c.body}</p>
            {c.title === "CIO Online" ? (
              <ul className="mt-5 space-y-2 border-t border-border pt-4 text-sm">
                {writing.essays.map((e) => (
                  <li key={e} className="text-foreground/75 before:mr-2 before:text-sky before:content-['/']">
                    {e}
                  </li>
                ))}
              </ul>
            ) : null}
            <div className="mt-6">
              <ExternalButton href={c.href}>{c.cta}</ExternalButton>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
