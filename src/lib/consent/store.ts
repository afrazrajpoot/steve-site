/**
 * Framework-free consent store. Persists to localStorage and notifies
 * subscribers (React reads it via useSyncExternalStore in the provider).
 * Works with `output: 'export'`: nothing here runs on a server.
 */
import {
  CATEGORY_COOKIES,
  CONSENT_MAX_AGE_MS,
  CONSENT_STORAGE_KEY,
  CONSENT_VERSION,
  OPTIONAL_CATEGORIES,
  type ConsentCategory,
  type OptionalCategory,
} from "./config"

export type ConsentChoices = Record<OptionalCategory, boolean>

export interface ConsentRecord {
  version: number
  /** ISO timestamp of when the visitor decided. Kept as proof of consent. */
  decidedAt: string
  choices: ConsentChoices
}

/**
 * - "unknown": rendering on the server or before hydration; render nothing
 *   consent-dependent yet.
 * - null: no valid decision stored, so show the banner.
 */
export type ConsentSnapshot = ConsentRecord | null | "unknown"

export const DENY_ALL: ConsentChoices = { analytics: false, marketing: false }
export const GRANT_ALL: ConsentChoices = { analytics: true, marketing: true }

const listeners = new Set<() => void>()
let cachedRaw: string | null | undefined
let cachedRecord: ConsentRecord | null = null

function parse(raw: string | null): ConsentRecord | null {
  if (!raw) return null
  try {
    const data = JSON.parse(raw) as Partial<ConsentRecord>
    if (data.version !== CONSENT_VERSION) return null
    const decided = Date.parse(data.decidedAt ?? "")
    if (!Number.isFinite(decided) || Date.now() - decided > CONSENT_MAX_AGE_MS) return null
    const choices = { ...DENY_ALL }
    for (const c of OPTIONAL_CATEGORIES) choices[c] = data.choices?.[c] === true
    return { version: CONSENT_VERSION, decidedAt: data.decidedAt!, choices }
  } catch {
    return null
  }
}

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(CONSENT_STORAGE_KEY)
  } catch {
    return null // storage blocked (Safari private mode, strict settings)
  }
}

/** Stable reference between calls unless storage changed (needed by useSyncExternalStore). */
export function getConsent(): ConsentRecord | null {
  const raw = readRaw()
  if (raw !== cachedRaw) {
    cachedRaw = raw
    cachedRecord = parse(raw)
  }
  return cachedRecord
}

export function getServerConsent(): ConsentSnapshot {
  return "unknown"
}

export function hasConsent(category: ConsentCategory): boolean {
  if (category === "essential") return true
  return getConsent()?.choices[category] === true
}

export function setConsent(choices: ConsentChoices): void {
  const previous = getConsent()
  const record: ConsentRecord = {
    version: CONSENT_VERSION,
    decidedAt: new Date().toISOString(),
    choices: { ...choices },
  }
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record))
  } catch {
    // If storage is blocked we still honour the choice for this page view.
  }
  cachedRaw = readRaw() ?? JSON.stringify(record)
  cachedRecord = record

  updateGoogleConsentMode(record.choices)
  emit()

  // Withdrawn consent: scripts already executed can't be unloaded, so clear
  // their cookies and reload to get a clean page.
  const withdrawn = OPTIONAL_CATEGORIES.filter((c) => previous?.choices[c] && !choices[c])
  if (withdrawn.length > 0) {
    for (const c of withdrawn) deleteCookies(CATEGORY_COOKIES[c])
    window.location.reload()
  }
}

/** Forget the decision so the banner shows again (handy for testing). */
export function resetConsent(): void {
  try {
    window.localStorage.removeItem(CONSENT_STORAGE_KEY)
  } catch {}
  cachedRaw = undefined
  emit()
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  const onStorage = (e: StorageEvent) => {
    if (e.key === CONSENT_STORAGE_KEY) listener() // keep other tabs in sync
  }
  window.addEventListener("storage", onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", onStorage)
  }
}

function emit() {
  for (const l of listeners) l()
}

function deleteCookies(patterns: RegExp[]) {
  const names = document.cookie
    .split(";")
    .map((c) => c.split("=")[0]?.trim())
    .filter(Boolean)
  const host = window.location.hostname
  const parts = host.split(".")
  // Try the host and each parent domain, since trackers often set cookies on ".example.com".
  const domains = ["", ...parts.map((_, i) => "." + parts.slice(i).join(".")).slice(0, -1)]
  for (const name of names) {
    if (!patterns.some((p) => p.test(name))) continue
    for (const d of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`
    }
  }
}

type Gtag = (...args: unknown[]) => void

/**
 * Google Consent Mode v2. Defaults are set to "denied" by <ConsentModeDefaults/>
 * before any Google tag loads; this sends the update once the visitor decides.
 */
export function updateGoogleConsentMode(choices: ConsentChoices) {
  const w = window as unknown as { gtag?: Gtag }
  if (typeof w.gtag !== "function") return
  w.gtag("consent", "update", toGoogleConsent(choices))
}

export function toGoogleConsent(choices: ConsentChoices) {
  const a = choices.analytics ? "granted" : "denied"
  const m = choices.marketing ? "granted" : "denied"
  return {
    analytics_storage: a,
    ad_storage: m,
    ad_user_data: m,
    ad_personalization: m,
  } as const
}
