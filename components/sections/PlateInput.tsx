"use client";

import * as React from "react";
import { ArrowRight, Check } from "lucide-react";
import { buildWhatsAppUrl } from "../../lib/whatsapp";
import { formatUkReg, isUkReg, normaliseReg } from "../../lib/vehicle";
import { rememberReg } from "../../lib/my-reg";
import { cn } from "../../lib/utils";

// The reg typed straight into a UK rear plate, checked as it's typed.
// Only a reg that looks like a real UK plate can be sent; sending opens WhatsApp with it filled in.
export function PlateInput({ className }: { className?: string }) {
  const [raw, setRaw] = React.useState("");
  const [tried, setTried] = React.useState(false);
  const input = React.useRef<HTMLInputElement>(null);

  const reg = formatUkReg(raw);
  const len = normaliseReg(reg).length;
  const valid = isUkReg(reg);
  const showError = !valid && (tried || len >= 7);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) {
      setTried(true);
      input.current?.focus();
      return;
    }
    window.open(buildWhatsAppUrl(`Hi Revved, what would my car gain from a remap? My reg is ${reg}.`), "_blank", "noopener");
  };

  return (
    <form onSubmit={send} noValidate className={cn("flex flex-col gap-3", className)}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
        <label
          className={cn(
            "relative flex h-[68px] w-full max-w-[22rem] overflow-hidden rounded-[8px] border-[3px] bg-plate shadow-[0_14px_30px_-16px_rgba(0,0,0,0.7)] transition-colors",
            showError ? "border-[#E5484D]" : "border-ink"
          )}
        >
          <span aria-hidden="true" className="flex w-[42px] shrink-0 flex-col items-center justify-end bg-[#1E4FB0] pb-2 text-[13px] font-bold leading-none text-white">UK</span>
          <span className="sr-only">Your registration</span>
          <input
            ref={input}
            value={reg}
            onChange={(e) => { setRaw(e.target.value); setTried(false); rememberReg(e.target.value); }}
            placeholder="YOUR REG"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            aria-invalid={showError || undefined}
            aria-describedby="plate-status"
            className="w-full min-w-0 bg-transparent pr-9 text-center font-display text-[36px] uppercase leading-none tracking-[0.06em] text-ink outline-none placeholder:text-ink/30"
          />
          {valid && (
            <span aria-hidden="true" className="absolute right-2.5 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-ink text-plate">
              <Check className="h-4 w-4" strokeWidth={3} />
            </span>
          )}
        </label>
        <button
          type="submit"
          aria-disabled={!valid}
          className={cn(
            "inline-flex min-h-[56px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 text-[16px] font-bold transition-all sm:min-h-[68px]",
            valid ? "bg-plate text-ink hover:-translate-y-0.5" : "bg-white/10 text-white/50"
          )}
        >
          See my gains <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      <p id="plate-status" aria-live="polite" className={cn("min-h-[20px] text-[14px]", showError ? "text-[#FF8A8E]" : "text-white/60")}>
        {showError ? "That doesn't look like a UK reg. Check it and try again." : valid ? "Looks good. We'll reply with your car's figures." : "e.g. AB12 CDE"}
      </p>
    </form>
  );
}
