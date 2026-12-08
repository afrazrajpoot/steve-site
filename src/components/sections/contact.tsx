import { BriefcaseIcon, MicIcon, NewspaperIcon } from "lucide-react";
import { contact } from "@/content/site";
import { Section, SectionHeader } from "@/components/section";
import { ContactForm } from "./contact-form";

const icons = [BriefcaseIcon, MicIcon, NewspaperIcon];

export function Contact() {
  return (
    <Section id="contact" alt>
      <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <SectionHeader eyebrow={contact.eyebrow} heading={contact.heading} intro={contact.intro} />
          <ul className="mt-10 space-y-7">
            {contact.blocks.map((b, i) => {
              const Icon = icons[i];
              return (
                <li key={b.title} className="flex gap-4">
                  <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full border border-sky text-link">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-sans text-base font-semibold">{b.title}</h3>
                    <p className="mt-1 text-[0.98rem] text-muted-foreground">{b.body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="rounded-lg border border-border bg-card p-6 sm:p-9">
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
