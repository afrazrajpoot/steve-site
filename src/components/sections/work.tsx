import { ArrowRightIcon, CompassIcon, MicIcon, UsersIcon } from "lucide-react";
import { work } from "@/content/site";
import { Section, SectionHeader } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";
import { EnquiryLink } from "@/components/enquiry-link";
import { cn } from "@/lib/utils";

const icons = [CompassIcon, UsersIcon, MicIcon];

export function Work() {
  return (
    <Section id="work">
      <SectionHeader eyebrow={work.eyebrow} heading={work.heading} intro={work.intro} />
      <ul className="mt-14 grid gap-6 md:grid-cols-3">
        {work.cards.map((card, i) => {
          const Icon = icons[i];
          return (
            <li
              key={card.title}
              className="group flex flex-col rounded-lg border border-sky bg-feature-card p-7 transition-transform duration-300 hover:-translate-y-1 dark:border-sky/30"
            >
              <span className="flex size-11 items-center justify-center rounded-full bg-navy text-cream dark:bg-sky/15 dark:text-sky">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-6 text-2xl font-semibold text-navy dark:text-white">{card.title}</h3>
              <p className="mt-3 flex-1 text-[1rem] text-ink/80 dark:text-white/80">{card.body}</p>
              <EnquiryLink
                enquiry={card.enquiry}
                className={cn(buttonVariants({ variant: "default" }), "mt-7 self-start")}
              >
                {card.cta}
                <ArrowRightIcon className="transition-transform group-hover:translate-x-0.5" />
              </EnquiryLink>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 text-sm text-muted-foreground">{work.smallPrint}</p>
    </Section>
  );
}
