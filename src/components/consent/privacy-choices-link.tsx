"use client"

import { cn } from "@/lib/utils"
import { useConsent } from "./consent-provider"

/** Footer link that reopens the preferences dialog. */
export function PrivacyChoicesLink({
  className,
  children = "Your Privacy Choices",
}: {
  className?: string
  children?: React.ReactNode
}) {
  const { openPreferences } = useConsent()
  return (
    <button
      type="button"
      onClick={openPreferences}
      className={cn(
        "text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline",
        className,
      )}
    >
      {children}
    </button>
  )
}
