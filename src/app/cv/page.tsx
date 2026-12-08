import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CV",
  description: "Curriculum vitae of Steve Tout: AI governance advisor, founder and CEO of Identient, author and keynote speaker.",
  alternates: { canonical: "/cv/" },
};

// TODO: port the existing CV from stevetout.com/cv (not reachable from the build
// environment). Apply the two doc edits: "Contributing writer, CIO Online", and confirm the Syngress book year.
export default function CvPage() {
  return (
    <article className="container-site max-w-3xl py-16 lg:py-24">
      <p className="text-xs font-semibold tracking-[0.2em] text-eyebrow uppercase">Curriculum vitae</p>
      <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">Steve Tout</h1>
      <p className="mt-4 text-muted-foreground">
        AI governance advisor, author and keynote speaker. Founder &amp; CEO, Identient.
      </p>
      <div className="mt-12 rounded-lg border border-dashed border-sky p-8 text-muted-foreground">
        The full CV from the current site will be ported here.
      </div>
    </article>
  );
}
