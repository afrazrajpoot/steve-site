import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, MessageCircleIcon } from "lucide-react";
import { hero, links, site } from "@/content/site";
import { Button } from "@/components/ui/button";
import { LinkedInIcon, SubstackIcon } from "@/components/icons";
import keynote from "../../../public/images/steve-keynote.png";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      {/* subtle brand wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_85%_10%,color-mix(in_srgb,var(--sky)_22%,transparent),transparent_70%)] dark:bg-[radial-gradient(60%_60%_at_85%_10%,color-mix(in_srgb,var(--signal)_35%,transparent),transparent_70%)]"
      />
      <div className="container-site grid items-center gap-12 pt-10 pb-20 sm:pt-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pt-20 lg:pb-28">
        <div className="order-2 lg:order-1">
          <p className="text-xs font-semibold tracking-[0.2em] text-eyebrow uppercase sm:text-sm">
            {site.tagline}
          </p>
          <h1 className="mt-5 text-[2.6rem] leading-[1.08] font-semibold sm:text-6xl lg:text-[4.25rem]">
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground lg:text-xl lg:leading-relaxed">
            {hero.intro}
          </p>

          <div className="mt-8 flex items-center gap-4 border-l-2 border-cream pl-4 dark:border-sky/50">
            <div>
              <p className="font-serif text-lg font-semibold text-heading">{site.name}</p>
              <p className="text-sm text-muted-foreground">{site.role}</p>
            </div>
            <div className="ml-auto flex gap-1 sm:ml-4">
              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Steve Tout on LinkedIn"
                className="flex size-9 items-center justify-center rounded-full text-link transition-colors hover:bg-muted"
              >
                <LinkedInIcon className="size-4" />
              </a>
              <a
                href={links.substack}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Steve Tout on Substack"
                className="flex size-9 items-center justify-center rounded-full text-link transition-colors hover:bg-muted"
              >
                <SubstackIcon className="size-4" />
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/#contact">
                Invite Me to Speak
                <ArrowRightIcon />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/stevebot">
                <MessageCircleIcon />
                Ask Steve Bot
              </Link>
            </Button>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <div className="relative mx-auto max-w-sm sm:max-w-md lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -right-3 -bottom-3 left-3 top-3 rounded-2xl border border-sky/70 sm:-right-4 sm:-bottom-4 sm:left-4 sm:top-4"
            />
            <div className="relative overflow-hidden rounded-2xl bg-navy shadow-[0_30px_60px_-30px_rgba(1,28,64,0.55)]">
              {/* TODO: swap for the full-resolution keynote photo (needs >= 1600px long side). */}
              <Image
                src={keynote}
                alt="Steve Tout delivering a keynote on AI governance at DAMA Day"
                priority
                placeholder="blur"
                sizes="(min-width: 1024px) 460px, (min-width: 640px) 448px, 90vw"
                className="aspect-[4/3] w-full object-cover object-[60%_25%] sm:aspect-[4/5] sm:object-[60%_center]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 via-navy/40 to-transparent p-5 pt-16">
                <p className="text-xs font-semibold tracking-[0.18em] text-sky uppercase">
                  Keynote
                </p>
                <p className="mt-1 text-sm text-white">DAMA Day, Bellevue, WA</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
