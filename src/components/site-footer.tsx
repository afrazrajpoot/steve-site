import Link from "next/link";
import { BookOpenIcon, MicIcon } from "lucide-react";
import { links, nav, site } from "@/content/site";
import { LinkedInIcon, SubstackIcon } from "@/components/icons";
import { PrivacyChoicesLink } from "@/components/consent";

const social = [
  { label: "LinkedIn", href: links.linkedin, Icon: LinkedInIcon },
  { label: "Substack", href: links.substack, Icon: SubstackIcon },
  { label: "CIO Online author page", href: links.cio, Icon: BookOpenIcon },
  { label: "Podcasts", href: links.podcastPage, Icon: MicIcon },
];

const linkCls =
  "rounded-sm text-white/75 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-sky focus-visible:outline-none";

export function SiteFooter() {
  return (
    <footer className="bg-navy text-white dark:border-t dark:border-white/10 dark:bg-[#00142e]">
      <div className="container-site py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_auto] md:gap-16">
          <div>
            <Link href="/" className="font-serif text-2xl font-semibold text-white">
              {site.name}
            </Link>
            <p className="mt-3 text-sm tracking-wide text-sky">{site.tagline}</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-2.5 text-[0.9375rem]">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className={linkCls}>
                {n.label}
              </Link>
            ))}
          </nav>
          <ul className="flex gap-2 md:justify-end" aria-label="Social links">
            {social.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  title={label}
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex size-10 items-center justify-center rounded-full border border-sky/30 text-sky transition-colors hover:border-sky hover:bg-white/5 hover:text-white focus-visible:ring-2 focus-visible:ring-sky focus-visible:outline-none"
                >
                  <Icon className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-sky/20 pt-6 text-sm text-white/65 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/cv" className={linkCls}>
              CV
            </Link>
            <Link href="/privacy" className={linkCls}>
              Privacy Policy
            </Link>
            <PrivacyChoicesLink className={`${linkCls} cursor-pointer text-[0.875rem] hover:no-underline`} />
          </div>
        </div>
      </div>
    </footer>
  );
}
