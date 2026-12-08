"use client"

import { toGoogleConsent } from "@/lib/consent/store"
import { ConsentScript } from "./consent-script"
import { useConsent } from "./consent-provider"

/**
 * GA4 that loads only after analytics opt-in, with Google Consent Mode v2
 * signals set from the visitor's actual choices before the config call.
 */
export function GoogleAnalytics({ measurementId }: { measurementId: string }) {
  const { consent } = useConsent()
  const choices = consent && consent !== "unknown" ? consent.choices : { analytics: false, marketing: false }
  const defaults = JSON.stringify(toGoogleConsent(choices))
  return (
    <>
      <ConsentScript
        category="analytics"
        id="ga-init"
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('consent','default',${defaults});gtag('js',new Date());gtag('config',${JSON.stringify(measurementId)},{anonymize_ip:true});`,
        }}
      />
      <ConsentScript
        category="analytics"
        id="ga-lib"
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`}
      />
    </>
  )
}
