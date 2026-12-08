"use client";

import * as React from "react";
import Link from "next/link";
import type { EnquiryType } from "@/content/site";

export const ENQUIRY_EVENT = "site:enquiry";

/**
 * Scrolls to the contact form and preselects the enquiry type.
 * Works without JS as a plain anchor to /#contact.
 */
export function EnquiryLink({
  enquiry,
  children,
  className,
}: {
  enquiry: EnquiryType;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href="/#contact"
      data-enquiry={enquiry}
      className={className}
      onClick={() => {
        window.dispatchEvent(new CustomEvent(ENQUIRY_EVENT, { detail: enquiry }));
      }}
    >
      {children}
    </Link>
  );
}
