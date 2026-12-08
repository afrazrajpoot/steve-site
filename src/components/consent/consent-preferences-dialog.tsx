"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Switch } from "@/components/ui/switch"
import { CATEGORY_COPY, OPTIONAL_CATEGORIES, type ConsentCategory } from "@/lib/consent/config"
import { DENY_ALL, type ConsentChoices } from "@/lib/consent/store"
import { useConsent } from "./consent-provider"

export function ConsentPreferencesDialog() {
  const { preferencesOpen, setPreferencesOpen } = useConsent()
  return (
    <Dialog open={preferencesOpen} onOpenChange={setPreferencesOpen}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-xl">
        {/* Radix unmounts content when closed, so the draft resets on every open. */}
        <PreferencesForm />
      </DialogContent>
    </Dialog>
  )
}

function PreferencesForm() {
  const { consent, setPreferencesOpen, save, acceptAll, rejectAll } = useConsent()
  const [draft, setDraft] = React.useState<ConsentChoices>(() =>
    consent && consent !== "unknown" ? consent.choices : DENY_ALL,
  )

  const finish = (fn: () => void) => {
    setPreferencesOpen(false)
    fn()
  }

  const rows: ConsentCategory[] = ["essential", ...OPTIONAL_CATEGORIES]

  return (
    <>
      <DialogHeader>
        <DialogTitle>Privacy preferences</DialogTitle>
        <DialogDescription>
          Choose which cookies and scripts this site may use. You can change this at any time from &ldquo;Your
          Privacy Choices&rdquo; in the footer.
        </DialogDescription>
      </DialogHeader>

      <ul className="divide-y rounded-lg border">
        {rows.map((category) => {
          const id = `consent-${category}`
          const locked = category === "essential"
          const checked = locked ? true : draft[category]
          return (
            <li key={category} className="flex items-start justify-between gap-4 p-4">
              <div className="space-y-1">
                <label htmlFor={id} className="text-sm font-medium">
                  {CATEGORY_COPY[category].title}
                  {locked && (
                    <span className="ml-2 text-xs font-normal text-muted-foreground">Always on</span>
                  )}
                </label>
                <p id={`${id}-desc`} className="text-sm text-muted-foreground">
                  {CATEGORY_COPY[category].description}
                </p>
              </div>
              <Switch
                id={id}
                aria-describedby={`${id}-desc`}
                checked={checked}
                disabled={locked}
                onCheckedChange={(v) => {
                  if (!locked) setDraft((d) => ({ ...d, [category]: v === true }))
                }}
                className="mt-0.5"
              />
            </li>
          )
        })}
      </ul>

      <DialogFooter className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <Button variant="outline" onClick={() => finish(rejectAll)}>
          Reject All
        </Button>
        <Button variant="outline" onClick={() => finish(() => save(draft))}>
          Save choices
        </Button>
        <Button onClick={() => finish(acceptAll)}>Accept All</Button>
      </DialogFooter>
    </>
  )
}
