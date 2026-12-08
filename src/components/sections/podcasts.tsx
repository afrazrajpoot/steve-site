import { ArrowUpRightIcon, HeadphonesIcon } from "lucide-react";
import { podcasts } from "@/content/site";
import { Section, SectionHeader } from "@/components/section";
import { Button } from "@/components/ui/button";

export function Podcasts() {
  return (
    <Section id="podcasts">
      <SectionHeader eyebrow={podcasts.eyebrow} heading={podcasts.heading} intro={podcasts.intro} />
      <ul className="mt-14 grid gap-6 md:grid-cols-2">
        {podcasts.shows.map((s) => (
          <li
            key={s.title}
            className="flex flex-col gap-6 rounded-lg border border-border bg-card p-7 sm:flex-row sm:p-8"
          >
            <span className="flex size-20 shrink-0 items-center justify-center rounded-md bg-navy text-cream ring-1 ring-sky/40 dark:bg-sky/10 dark:text-sky">
              <HeadphonesIcon className="size-8" aria-hidden="true" />
            </span>
            <div className="flex flex-1 flex-col">
              <h3 className="text-2xl font-semibold">{s.title}</h3>
              <p className="mt-1 text-sm font-medium text-eyebrow">{s.meta}</p>
              <p className="mt-3 flex-1 text-[1rem] text-foreground/80">{s.body}</p>
              <div className="mt-6">
                {s.href ? (
                  <Button asChild variant="outline">
                    <a href={s.href} target="_blank" rel="noopener noreferrer">
                      Listen
                      <ArrowUpRightIcon />
                    </a>
                  </Button>
                ) : (
                  <Button variant="outline" disabled title="Link coming soon">
                    Listen
                  </Button>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
