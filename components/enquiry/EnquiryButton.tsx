"use client";

import * as React from "react";
import { MessageCircle } from "lucide-react";
import { useEnquiry } from "./EnquiryProvider";
import { buttonStyles } from "../ui/Button";
import { EnquiryTiming, buildQuoteMessage } from "../../lib/enquiry";
import { buildWhatsAppUrl } from "../../lib/whatsapp";
import { trackEvent } from "../../lib/analytics";
import { cn } from "../../lib/utils";

interface EnquiryButtonProps {
  // The service or offer this is about (an enquiry choice id). Omit for a general one.
  choice?: string;
  timing?: EnquiryTiming;
  // "quote" (default): straight to WhatsApp with a written-out message, no form.
  // "book": the one-question-at-a-time booking form.
  mode?: "quote" | "book";
  variant?: "primary" | "secondary" | "ghost";
  // "plain" drops the button styling, for text links and whole-row buttons
  plain?: boolean;
  // Show the WhatsApp icon on a quote button
  icon?: boolean;
  className?: string;
  children?: React.ReactNode;
  "aria-label"?: string;
  onClickCapture?: React.MouseEventHandler;
}

export function EnquiryButton({ choice, timing, mode = "quote", variant = "primary", plain, icon, className, children, onClickCapture, ...props }: EnquiryButtonProps) {
  const { openEnquiry, choices } = useEnquiry();
  const styles = plain ? cn("cursor-pointer", className) : buttonStyles(variant, cn("cursor-pointer", className));

  if (mode === "quote") {
    const c = choice ? choices.find((x) => x.id === choice) : undefined;
    return (
      <a
        href={buildWhatsAppUrl(buildQuoteMessage(c))}
        target="_blank"
        rel="noopener noreferrer"
        onClickCapture={onClickCapture}
        onClick={() => trackEvent("whatsapp_click", { quote: choice ?? "general" })}
        className={styles}
        {...props}
      >
        {icon && <MessageCircle className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />}
        {children ?? "Get a quote"}
      </a>
    );
  }

  return (
    <button type="button" onClickCapture={onClickCapture} onClick={() => openEnquiry(choice, timing ? { timing } : undefined)} className={styles} {...props}>
      {children ?? "Book a visit"}
    </button>
  );
}
