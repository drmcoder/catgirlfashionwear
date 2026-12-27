"use client";

import type { ReactNode, SubmitEvent } from "react";
import { whatsapp, whatsappBase } from "./shop";

// Browsers send spaces in GET forms as "+", which some WhatsApp apps show literally.
// The handler builds a %20 link instead; without JavaScript the plain form still works.
export function MessageForm({ className, children }: { className?: string; children: ReactNode }) {
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = String(new FormData(event.currentTarget).get("text") ?? "").trim();
    window.location.assign(whatsapp(text));
  }

  return (
    <form action={whatsappBase} method="get" onSubmit={handleSubmit} className={className}>
      {children}
    </form>
  );
}
