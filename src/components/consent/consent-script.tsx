"use client"

import Script, { type ScriptProps } from "next/script"
import type { OptionalCategory } from "@/lib/consent/config"
import { useConsent } from "./consent-provider"

/**
 * Drop-in replacement for next/script that renders NOTHING until the visitor
 * has opted in to `category`. Because the <script> tag never reaches the DOM,
 * the browser never requests the file and no cookies are set.
 *
 *   <ConsentScript category="analytics" src="https://plausible.io/js/script.js" data-domain="stevetout.com" />
 *
 * Inline scripts need an `id`, same as next/script.
 */
export function ConsentScript({
  category,
  strategy = "afterInteractive",
  ...props
}: ScriptProps & { category: OptionalCategory }) {
  const { isGranted } = useConsent()
  if (!isGranted(category)) return null
  return <Script strategy={strategy} {...props} />
}
