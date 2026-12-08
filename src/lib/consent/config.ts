/**
 * Consent configuration. Edit this file to change categories, copy, or policy.
 *
 * Bump CONSENT_VERSION whenever you add a category or materially change what a
 * category covers: every visitor is asked again on their next visit.
 */

export const CONSENT_VERSION = 1

/** localStorage key that holds the visitor's choice. */
export const CONSENT_STORAGE_KEY = "st-consent"

/** How long a choice is honoured before we ask again (12 months, per the brief). */
export const CONSENT_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000

export type ConsentCategory = "essential" | "analytics" | "marketing"

/** Categories the visitor can toggle. Essential is always on. */
export type OptionalCategory = Exclude<ConsentCategory, "essential">

export const OPTIONAL_CATEGORIES: readonly OptionalCategory[] = ["analytics", "marketing"]

export const CATEGORY_COPY: Record<ConsentCategory, { title: string; description: string }> = {
  // GUESS: placeholder copy, replace with final wording from the Google Doc.
  essential: {
    title: "Essential",
    description:
      "Needed for the site to work, such as remembering your theme and this privacy choice. These can't be switched off.",
  },
  analytics: {
    title: "Analytics",
    description:
      "Help us understand how visitors use the site so we can improve it. Data is aggregated and not used to identify you.",
  },
  marketing: {
    title: "Marketing",
    description: "Used to measure campaigns and show relevant content on other platforms such as LinkedIn.",
  },
}

/**
 * Cookie name patterns set by third-party scripts in each category. When a
 * visitor withdraws consent we delete matching first-party cookies, then reload
 * so scripts already running are gone too.
 * GUESS: covers GA4, LinkedIn Insight and Meta Pixel. Adjust to the tags you use.
 */
export const CATEGORY_COOKIES: Record<OptionalCategory, RegExp[]> = {
  analytics: [/^_ga($|_)/, /^_gid$/, /^_gat/],
  marketing: [/^_fbp$/, /^_fbc$/, /^li_/, /^_gcl_/, /^lms_/, /^AnalyticsSyncHistory$/],
}

/** Where the "Privacy policy" link in the banner points. */
export const PRIVACY_POLICY_HREF = "/privacy" // GUESS: confirm the real path.
