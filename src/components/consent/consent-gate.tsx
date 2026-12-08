"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { CATEGORY_COPY, type OptionalCategory } from "@/lib/consent/config"
import { useConsent } from "./consent-provider"

/**
 * Hides third-party embeds (YouTube, Calendly, LinkedIn posts…) behind consent
 * and shows a placeholder with a one-click opt-in instead.
 */
export function ConsentGate({
  category,
  children,
  fallback,
  className,
}: {
  category: OptionalCategory
  children: React.ReactNode
  fallback?: React.ReactNode
  className?: string
}) {
  const { isGranted, consent, save, openPreferences } = useConsent()
  if (isGranted(category)) return <>{children}</>
  if (fallback) return <>{fallback}</>

  const current = consent && consent !== "unknown" ? consent.choices : { analytics: false, marketing: false }
  return (
    <div
      className={
        className ??
        "flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed p-6 text-center"
      }
    >
      <p className="max-w-sm text-sm text-muted-foreground">
        This content is provided by a third party and needs {CATEGORY_COPY[category].title.toLowerCase()}{" "}
        cookies.
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        <Button size="sm" onClick={() => save({ ...current, [category]: true })}>
          Allow and show
        </Button>
        <Button size="sm" variant="ghost" onClick={openPreferences}>
          Preferences
        </Button>
      </div>
    </div>
  )
}
