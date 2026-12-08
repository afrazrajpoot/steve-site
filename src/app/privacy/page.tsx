import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How stevetout.com handles personal data, cookies and contact form submissions.",
  alternates: { canonical: "/privacy/" },
};

// TODO: Steve supplies the Privacy Policy text.
export default function PrivacyPage() {
  return (
    <article className="container-site max-w-3xl py-16 lg:py-24">
      <p className="text-xs font-semibold tracking-[0.2em] text-eyebrow uppercase">Legal</p>
      <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">Privacy Policy</h1>
      <div className="mt-10 space-y-5 text-foreground/85">
        <p>Placeholder. The final Privacy Policy text will be supplied by Steve before launch.</p>
      </div>
    </article>
  );
}
