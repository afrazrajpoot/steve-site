import Image from "next/image";
import { ArrowRightIcon, CalendarIcon, MapPinIcon } from "lucide-react";
import { speaking } from "@/content/site";
import { Section, SectionHeader } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";
import { EnquiryLink } from "@/components/enquiry-link";
import keynote from "../../../public/images/steve-keynote.png";

export function Speaking() {
  const f = speaking.featured;
  return (
    <Section id="speaking" className="bg-navy text-white dark:bg-[#00142e]">
      <SectionHeader
        eyebrow={speaking.eyebrow}
        heading={speaking.heading}
        intro={speaking.intro}
        inverse
      />

      <article className="mt-14 grid overflow-hidden rounded-lg border border-sky/25 bg-white/[0.04] lg:grid-cols-[0.9fr_1.1fr]">
        {/* TODO: dedicated stage photo for the featured keynote card. */}
        <Image
          src={keynote}
          alt="Steve Tout on stage at DAMA Day"
          sizes="(min-width: 1024px) 480px, 100vw"
          className="aspect-[16/10] h-full w-full object-cover lg:aspect-auto"
        />
        <div className="flex flex-col justify-center p-8 sm:p-10">
          <p className="text-xs font-semibold tracking-[0.2em] text-sky uppercase">Featured keynote</p>
          <h3 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">{f.title}</h3>
          <p className="mt-4 text-white/80">{f.description}</p>
          <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
            <div className="flex items-center gap-2">
              <dt className="sr-only">Event</dt>
              <dd className="font-semibold text-cream">{f.event}</dd>
            </div>
            <div className="flex items-center gap-2">
              <MapPinIcon className="size-4 text-sky" aria-hidden="true" />
              <dt className="sr-only">Location</dt>
              <dd>{f.place}</dd>
            </div>
            <div className="flex items-center gap-2">
              <CalendarIcon className="size-4 text-sky" aria-hidden="true" />
              <dt className="sr-only">Date</dt>
              <dd>{f.date}</dd>
            </div>
          </dl>
        </div>
      </article>

      <div className="mt-12 grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <h3 className="text-sm font-semibold tracking-[0.18em] text-sky uppercase font-sans">
            Other appearances
          </h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {speaking.appearances.map((a) => (
              <li key={a} className="border-t border-sky/25 pt-3 text-[0.98rem] text-white/85">
                {a}
              </li>
            ))}
          </ul>
        </div>
        <EnquiryLink enquiry="speaking" className={buttonVariants({ variant: "inverse", size: "lg" })}>
          Speaking Enquiries
          <ArrowRightIcon />
        </EnquiryLink>
      </div>
    </Section>
  );
}
