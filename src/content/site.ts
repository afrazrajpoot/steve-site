/**
 * All site copy lives here so Steve can approve or rewrite it in one place.
 *
 * Copy marked `draft: true` (or commented DRAFT) is the Draft copy from the
 * content doc and needs Steve's approval before launch.
 * Anything marked TODO is a placeholder waiting on an asset, link or decision.
 *
 * House rule from the content doc: first-person voice, no em dashes.
 */

export const site = {
  name: "Steve Tout",
  url: "https://www.stevetout.com",
  tagline: "AI Strategy · AI Governance · Executive Judgment",
  role: "AI governance advisor, author and keynote speaker",
  description:
    "Steve Tout helps leaders govern AI they can prove: AI governance advisory, executive workshops and keynotes from an author with 26+ years in enterprise IT, security and identity.",
  // TODO: replace with the Steve Bot Vercel URL (or the planned subdomain, e.g. https://bot.stevetout.com).
  steveBotUrl: process.env.NEXT_PUBLIC_STEVEBOT_URL ?? "",
};

export const links = {
  linkedin: "https://www.linkedin.com/in/stevetout/",
  substack: "https://stevetout.substack.com/",
  cio: "https://www.cio.com/profile/steve-tout-2/",
  // TODO: confirm book purchase link (taken from the current site).
  book: "https://a.co/d/4WFJ3uJ",
  // TODO: links still to be supplied (content doc, "Assets Steve supplies").
  razorsEdgeBlog: "https://stevetout.substack.com/",
  strategyLayer: "",
  podcastPage: "/#podcasts",
  candidCiso: "",
  strategyLayerLive: "",
};

export const nav = [
  { label: "About", href: "/#about" },
  { label: "Work With Me", href: "/#work" },
  { label: "Speaking", href: "/#speaking" },
  { label: "Writing", href: "/#writing" },
  { label: "Podcasts", href: "/#podcasts" },
  { label: "Contact", href: "/#contact" },
] as const;

export const hero = {
  headline: "Can you prove what your AI just did?",
  // DRAFT
  intro:
    "Most organizations can show what their AI produced. Few can prove how it got there, what it was allowed to touch, or whether it still behaves the way it did on day one. I help leaders close that gap, and turn AI from impressive into provable.",
  draft: true,
};

export const about = {
  eyebrow: "About",
  heading: "Making AI something leaders can trust, and prove",
  draft: true,
  blocks: [
    {
      title: "The Mission",
      body: "AI is being deployed faster than most organizations can govern it. My work helps leaders put the controls, accountability and judgment in place to trust what their AI does, and to prove it.",
    },
    {
      title: "The Journey",
      body: "I have spent 26+ years in enterprise IT, security and identity, the discipline of deciding who and what gets access to what. I led enterprise identity at VMware as it grew past $6B in revenue, served as CEO of VeriClouds through its acquisition by Enzoic, and advised Fortune 500 clients at PwC. At ISG, I co-led Washington State's $13M identity modernization program across 50+ agencies.",
    },
    {
      title: "In Practice",
      body: "Today I advise regulated and mid-market firms on AI governance as founder and CEO of Identient. In a recent engagement with a FINRA-regulated fintech, we stood up an AI Review Board, audit-ready guardrails and a risk register, then handed the program to client leadership. I also designed and taught a 10-session AI program for that firm's entire staff.",
    },
  ],
  quote: "Trust in AI is not a feeling. It is a property you can prove.",
  facts: [
    { label: "Current role", value: "Founder & CEO, Identient" },
    { label: "Focus areas", value: "AI governance, identity, agentic enterprise leadership" },
    { label: "Education", value: "MBA, cum laude, Santa Clara University" },
    { label: "Based in", value: "Kitsap County, Washington" },
  ],
};

export type EnquiryType = "advisory" | "workshop" | "speaking" | "media" | "other";

export const enquiryTypes: { value: EnquiryType; label: string }[] = [
  { value: "advisory", label: "Advisory" },
  { value: "workshop", label: "Workshop" },
  { value: "speaking", label: "Speaking" },
  { value: "media", label: "Media" },
  { value: "other", label: "Other" },
];

export const work = {
  eyebrow: "Work With Me",
  heading: "Three ways to work together",
  // GUESS: intro line is new, not in the content doc.
  intro:
    "Whether you need a governance program that survives an audit, a leadership team aligned on AI, or a room that leaves thinking differently, here is where I can help.",
  draft: true,
  cards: [
    {
      title: "Advisory",
      body: "I help regulated and mid-market firms build AI governance that holds up to an audit: review boards, guardrails and risk registers their leadership can own.",
      cta: "Discuss an engagement",
      enquiry: "advisory" as EnquiryType,
    },
    {
      title: "Executive Workshops",
      body: "A half-day AI strategy session for CEOs and leadership teams that ends in a shared plan, not a slide deck.",
      cta: "Book a workshop",
      enquiry: "workshop" as EnquiryType,
    },
    {
      title: "Keynotes",
      body: "Talks on AI governance, identity and leadership in the agentic enterprise.",
      cta: "Invite me to speak",
      enquiry: "speaking" as EnquiryType,
    },
  ],
  // TODO: decision pending (sell under Steve's name vs link to identient.com).
  smallPrint: "Advisory engagements are delivered through Identient.",
};

export const speaking = {
  eyebrow: "Speaking",
  heading: "Keynotes for leaders governing AI",
  intro:
    "I speak to leadership teams, boards and industry audiences about governing AI and leading in the agentic enterprise.",
  draft: true,
  featured: {
    event: "DAMA Day 2026",
    place: "Bellevue, WA",
    date: "May 2026",
    // GUESS: title read from the slide in the keynote photo. TODO: Steve to confirm title + one-liner.
    title: "From Artificial to Verified Intelligence",
    description: "Scaling human judgment in the age of the machine. (TODO: one-line description from Steve)",
  },
  appearances: [
    "Guest Speaker, Santa Clara University",
    "Host, virtual privacy, identity and CCPA summit (150+ attendees)",
    "Producer and moderator, panel on US privacy and AI regulation",
  ],
};

export const writing = {
  eyebrow: "Writing",
  heading: "Books, essays and newsletters",
  intro:
    "I write about AI governance, identity, and what it takes to lead when the stakes are high.",
  draft: true,
  book: {
    title: "The CISO on the Razor's Edge",
    year: "2025",
    subtitle: "An executive guide to cybersecurity leadership",
    foreword: "Foreword by Tony Scott",
    cta: "Get the book",
  },
  cards: [
    {
      title: "CIO Online",
      body: "Contributing writer on AI governance, identity and agentic enterprise leadership.",
      cta: "Read on CIO Online",
      href: links.cio,
    },
    {
      title: "The Razor's Edge",
      body: "My blog of long-form posts on high-stakes leadership, a companion to the book.",
      cta: "Read the blog",
      href: links.razorsEdgeBlog,
    },
    {
      title: "The Strategy Layer",
      body: "My Substack newsletter on AI strategy for executives.",
      cta: "Subscribe",
      href: links.strategyLayer,
    },
  ],
  // TODO: confirm essay links.
  essays: [
    "The End of the Org Chart: Leadership in an Agentic Enterprise",
    "We Are All AI Philosophers Now",
    "The Death of Identity As We Know It",
    "The Last Human Relationship in Cybersecurity",
  ],
};

export const podcasts = {
  eyebrow: "Podcasts",
  heading: "Conversations on leadership, security and AI",
  // GUESS: heading and intro are new, not in the content doc.
  intro: "Long-form conversations with the people building, securing and governing what comes next.",
  draft: true,
  shows: [
    {
      title: "Candid CISO",
      meta: "Co-hosted with John Donovan",
      body: "TODO: description to be supplied by Steve.",
      href: links.candidCiso,
    },
    {
      title: "The Strategy Layer Live",
      meta: "Podcast",
      body: "TODO: description to be supplied by Steve.",
      href: links.strategyLayerLive,
    },
  ],
};

export const contact = {
  eyebrow: "Contact",
  heading: "Get in Touch",
  intro: "Tell me a little about what you are working on and I will reply personally.",
  draft: true,
  blocks: [
    {
      title: "Advisory Enquiries",
      body: "AI governance programs, review boards and audit readiness for your organization.",
    },
    {
      title: "Speaking Invitations",
      body: "Keynotes, panels and executive sessions for leadership and industry audiences.",
    },
    {
      title: "Media Enquiries",
      body: "Interviews and commentary on AI governance, identity and security leadership.",
    },
  ],
};

export const steveBot = {
  heading: "Steve Bot",
  intro:
    "My AI digital twin, built on my book, essays and podcasts. Ask it what I think about cybersecurity leadership, AI governance and identity.",
  disclosure:
    "Steve Bot is an AI. It can be wrong, and it does not give advice for your specific situation. When it matters,",
  starters: [
    "What is Strategic Performance Intelligence?",
    "How should a CISO earn a seat at the board table?",
    "What does being on the razor's edge mean for a CISO?",
    "How do I move my team from reactive to strategic?",
  ],
  draft: true,
};
