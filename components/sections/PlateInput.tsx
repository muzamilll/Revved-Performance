"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { buildWhatsAppUrl } from "../../lib/whatsapp";
import { cn } from "../../lib/utils";

// The reg typed straight into a UK rear plate. Sending opens WhatsApp with the reg filled in.
export function PlateInput({ className }: { className?: string }) {
  const [reg, setReg] = React.useState("");
  const clean = reg.replace(/[^A-Z0-9 ]/gi, "").toUpperCase().slice(0, 8);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = clean.trim()
      ? `Hi Revved, what would my car gain from a remap? My reg is ${clean.trim()}.`
      : "Hi Revved, what would my car gain from a remap? My reg is: ";
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener");
  };

  return (
    <form onSubmit={send} className={cn("flex flex-col gap-3 sm:flex-row sm:items-stretch", className)}>
      <label className="flex h-[68px] w-full max-w-[22rem] overflow-hidden rounded-[8px] border-[3px] border-ink bg-plate shadow-[0_14px_30px_-16px_rgba(0,0,0,0.7)] focus-within:ring-4 focus-within:ring-plate/40">
        <span aria-hidden="true" className="flex w-[42px] shrink-0 flex-col items-center justify-end bg-[#1E4FB0] pb-2 text-[13px] font-bold leading-none text-white">UK</span>
        <span className="sr-only">Your registration</span>
        <input
          value={clean}
          onChange={(e) => setReg(e.target.value)}
          placeholder="YOUR REG"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          inputMode="text"
          className="w-full min-w-0 bg-transparent text-center font-display text-[36px] uppercase leading-none tracking-[0.06em] text-ink outline-none placeholder:text-ink/30"
        />
      </label>
      <button type="submit" className="inline-flex min-h-[56px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-plate px-7 text-[16px] font-bold text-ink transition-transform hover:-translate-y-0.5 sm:min-h-[68px]">
        See my gains <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  );
}
