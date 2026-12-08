"use client"

import Link from "next/link"
import { Cookie } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PRIVACY_POLICY_HREF } from "@/lib/consent/config"
import { useConsent } from "./consent-provider"
import { ConsentPreferencesDialog } from "./consent-preferences-dialog"

/**
 * Non-blocking banner pinned to the bottom of the viewport. Shows only after
 * hydration and only when there is no valid stored choice, so returning
 * visitors never see a flash of it.
 */
export function ConsentBanner() {
  const { consent, acceptAll, rejectAll, openPreferences, preferencesOpen } = useConsent()
  const show = consent === null && !preferencesOpen

  return (
    <>
      {show && (
        <section
          role="dialog"
          aria-modal="false"
          aria-labelledby="consent-banner-title"
          aria-describedby="consent-banner-desc"
          className="fixed inset-x-0 bottom-0 z-50 p-3 sm:p-4 md:bottom-4 md:left-1/2 md:right-auto md:w-[min(56rem,calc(100%-2rem))] md:-translate-x-1/2 md:p-0"
        >
          <div className="rounded-xl border bg-background/95 p-4 text-foreground shadow-2xl backdrop-blur supports-[backdrop-filter]:bg-background/85 sm:p-5 md:flex md:items-center md:gap-6">
            <div className="flex gap-3 md:flex-1">
              <Cookie aria-hidden className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
              <div className="space-y-1">
                <h2 id="consent-banner-title" className="text-sm font-semibold">
                  {/* GUESS: placeholder copy */}
                  Your privacy, your choice
                </h2>
                <p id="consent-banner-desc" className="text-sm leading-relaxed text-muted-foreground">
                  We use essential cookies to run this site. With your permission we&apos;d also like to use
                  analytics and marketing cookies. Nothing optional loads until you agree.{" "}
                  <Link
                    href={PRIVACY_POLICY_HREF}
                    className="font-medium text-foreground underline underline-offset-4"
                  >
                    Privacy policy
                  </Link>
                </p>
              </div>
            </div>
            {/* Three equal buttons, per the brief. Reject is as easy as Accept. */}
            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3 md:mt-0 md:w-auto md:shrink-0">
              <Button variant="outline" onClick={openPreferences}>
                Preferences
              </Button>
              <Button variant="outline" onClick={rejectAll}>
                Reject All
              </Button>
              <Button variant="outline" onClick={acceptAll}>
                Accept All
              </Button>
            </div>
          </div>
        </section>
      )}
      <ConsentPreferencesDialog />
    </>
  )
}
