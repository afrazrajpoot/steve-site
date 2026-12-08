"use client"

import * as React from "react"
import type { ConsentCategory } from "@/lib/consent/config"
import {
  DENY_ALL,
  GRANT_ALL,
  getConsent,
  getServerConsent,
  resetConsent,
  setConsent,
  subscribe,
  type ConsentChoices,
  type ConsentSnapshot,
} from "@/lib/consent/store"

interface ConsentContextValue {
  /** "unknown" until hydrated, null if the visitor hasn't decided yet. */
  consent: ConsentSnapshot
  /** True once we know the visitor has made a valid choice. */
  hasDecided: boolean
  /** True only after hydration AND an explicit opt-in for that category. */
  isGranted: (category: ConsentCategory) => boolean
  acceptAll: () => void
  rejectAll: () => void
  save: (choices: ConsentChoices) => void
  reset: () => void
  preferencesOpen: boolean
  openPreferences: () => void
  setPreferencesOpen: (open: boolean) => void
}

const ConsentContext = React.createContext<ConsentContextValue | null>(null)

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const consent = React.useSyncExternalStore<ConsentSnapshot>(subscribe, getConsent, getServerConsent)
  const [preferencesOpen, setPreferencesOpen] = React.useState(false)

  const value = React.useMemo<ConsentContextValue>(() => {
    const record = consent === "unknown" ? null : consent
    return {
      consent,
      hasDecided: record !== null,
      isGranted: (c) => c === "essential" || record?.choices[c] === true,
      acceptAll: () => setConsent(GRANT_ALL),
      rejectAll: () => setConsent(DENY_ALL),
      save: (choices) => setConsent(choices),
      reset: resetConsent,
      preferencesOpen,
      openPreferences: () => setPreferencesOpen(true),
      setPreferencesOpen,
    }
  }, [consent, preferencesOpen])

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>
}

export function useConsent(): ConsentContextValue {
  const ctx = React.useContext(ConsentContext)
  if (!ctx) throw new Error("useConsent must be used inside <ConsentProvider>")
  return ctx
}
