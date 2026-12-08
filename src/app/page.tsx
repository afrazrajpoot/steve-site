import type { Metadata } from "next";
import { links, site } from "@/content/site";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Work } from "@/components/sections/work";
import { Speaking } from "@/components/sections/speaking";
import { Writing } from "@/components/sections/writing";
import { Podcasts } from "@/components/sections/podcasts";
import { Contact } from "@/components/sections/contact";

export const metadata: Metadata = {
  title: { absolute: "Steve Tout | AI Governance Advisor, Author and Keynote Speaker" },
  description: site.description,
  alternates: { canonical: "/" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  image: `${site.url}/images/steve-keynote.png`,
  jobTitle: "AI governance advisor, author and keynote speaker",
  worksFor: { "@type": "Organization", name: "Identient", url: "https://www.identient.com" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Santa Clara University" },
  address: { "@type": "PostalAddress", addressRegion: "WA", addressCountry: "US" },
  knowsAbout: ["AI governance", "AI strategy", "Identity and access management", "Cybersecurity leadership"],
  sameAs: [links.linkedin, links.substack, links.cio],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <About />
      <Work />
      <Speaking />
      <Writing />
      <Podcasts />
      <Contact />
    </>
  );
}
