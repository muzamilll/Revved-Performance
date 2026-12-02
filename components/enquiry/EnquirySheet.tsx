"use client";

import * as React from "react";
import {
  ArrowLeft,
  ArrowRight,
  BatteryCharging,
  CircleDot,
  Gauge,
  HelpCircle,
  Check,
  Pencil,
  ScanLine,
  Tag,
  Wrench,
  X,
  ChevronDown,
} from "lucide-react";
import {
  EnquiryChoice,
  describeOptions,
  EnquiryValues,
  TIMING_OPTIONS,
  buildEnquiryMessage,
  describeTiming,
  formatPostcode,
  formatReg,
  isPlausiblePostcode,
  NOT_SURE_ID,
} from "../../lib/enquiry";
import { isPlausibleReg } from "../../lib/vehicle";
import { buildWhatsAppUrl, getPhoneUrl } from "../../lib/whatsapp";
import { trackEvent } from "../../lib/analytics";
import { lockScroll } from "../../lib/scroll-lock";
import { site } from "../../data/site";
import { buttonStyles } from "../ui/Button";
import { cn } from "../../lib/utils";

// The booking form, one question at a time: what, reg, postcode, when, anything else, then
// check and send on WhatsApp. Tapping an answer moves on; a progress bar shows how far along it is.
// Opened from a service, it starts at the reg (the job is already chosen).

export const STEPS = ["job", "reg", "postcode", "when", "notes", "review"] as const;
export type StepName = (typeof STEPS)[number];
const QUESTIONS = 5;   // the steps before review

const TITLES: Record<StepName, string> = {
  job: "What do you need?",
  reg: "What's the registration?",
  postcode: "Where's the car?",
  when: "When suits you?",
  notes: "Anything we should know?",
  review: "Check and send",
};

interface EnquirySheetProps {
  choices: EnquiryChoice[];
  visible: boolean;
  step: number;
  setStep: (step: number) => void;
  values: EnquiryValues;
  setValues: React.Dispatch<React.SetStateAction<EnquiryValues>>;
  onClose: () => void;
}

function todayIso(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function groupIcon(group: string) {
  const g = group.toLowerCase();
  if (g.includes("batter")) return BatteryCharging;
  if (g.includes("brake")) return CircleDot;
  if (g.includes("diagnos") || g.includes("inspect")) return ScanLine;
  if (g.includes("perform")) return Gauge;
  if (g.includes("offer")) return Tag;
  if (g.includes("servic")) return Wrench;
  return HelpCircle;
}

const errorClass = "mt-3 text-[15px] font-medium text-[#A4161A]";

export function EnquirySheet({ choices, visible, step, setStep, values, setValues, onClose }: EnquirySheetProps) {
  const panelRef = React.useRef<HTMLDivElement>(null);
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const headingRef = React.useRef<HTMLHeadingElement>(null);
  const [error, setError] = React.useState("");
  const [sent, setSent] = React.useState(false);
  // Start with the group of a job that's already chosen open, so it shows ticked
  const [openGroup, setOpenGroup] = React.useState<string | null>(
    () => choices.find((c) => c.id !== NOT_SURE_ID && values.choiceIds.includes(c.id))?.group ?? null
  );
  const id = React.useId();
  const name = STEPS[step] ?? "job";

  const selected = values.choiceIds.flatMap((cid) => choices.filter((c) => c.id === cid));
  const groups = React.useMemo(() => {
    const map = new Map<string, EnquiryChoice[]>();
    choices.filter((c) => c.id !== NOT_SURE_ID).forEach((c) => map.set(c.group, [...(map.get(c.group) ?? []), c]));
    return Array.from(map.entries());
  }, [choices]);

  const toggleJob = (cid: string) => {
    setValues((v) => (v.choiceIds.includes(cid) ? { ...v, choiceIds: v.choiceIds.filter((x) => x !== cid) } : { ...v, choiceIds: [...v.choiceIds, cid] }));
    setError("");
  };
  const toggleOption = (cid: string, option: string) => {
    setValues((v) => {
      const now = v.options[cid] ?? [];
      const next = now.includes(option) ? now.filter((o) => o !== option) : [...now, option];
      return { ...v, options: { ...v.options, [cid]: next } };
    });
    setError("");
  };
  const set = <K extends keyof EnquiryValues>(key: K, value: EnquiryValues[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    setError("");
  };

  const go = (to: number) => {
    setError("");
    setStep(to);
  };

  // Check the current answer; move on if it's fine
  const next = () => {
    if (name === "job") {
      if (!selected.length) return setError("Pick at least one job.");
      if (selected.some((c) => c.options && !(values.options[c.id]?.length))) return setError("Pick at least one add-on, or untick it.");
    }
    if (name === "reg") {
      if (!values.reg.trim()) return setError("Enter your registration.");
      if (!isPlausibleReg(values.reg)) return setError("That doesn't look like a registration. Letters and numbers only.");
      setValues((v) => ({ ...v, reg: formatReg(v.reg) }));
    }
    if (name === "postcode") {
      if (!values.postcode.trim()) return setError("Enter the postcode where the car will be.");
      if (!isPlausiblePostcode(values.postcode)) return setError("Enter a UK postcode, such as RM1 3AB.");
      setValues((v) => ({ ...v, postcode: formatPostcode(v.postcode) }));
    }
    if (name === "when") {
      if (!values.timing) return setError("Pick when you'd like us.");
      if (values.timing === "date") {
        if (!values.date) return setError("Choose a date.");
        if (values.date < todayIso()) return setError("Choose today or a later date.");
      }
    }
    if (name === "notes") setSent(false);
    go(step + 1);
  };

  // Lock the page behind the sheet; Escape closes it
  React.useEffect(() => {
    const unlock = lockScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      unlock();
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  // Keep the sheet above the on-screen keyboard
  React.useEffect(() => {
    const vv = window.visualViewport;
    const panel = panelRef.current;
    if (!vv || !panel) return;
    const sync = () => {
      const keyboard = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
      panel.style.setProperty("--kb", `${keyboard}px`);
      panel.style.setProperty("--vvh", `${vv.height}px`);
    };
    sync();
    vv.addEventListener("resize", sync);
    vv.addEventListener("scroll", sync);
    return () => {
      vv.removeEventListener("resize", sync);
      vv.removeEventListener("scroll", sync);
    };
  }, []);

  // Each question: focus its text field (reg, postcode, notes) or its heading
  React.useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
    const field = document.getElementById(`${id}-${STEPS[step]}`);
    if (field && step > 0 && field instanceof HTMLInputElement) field.focus({ preventScroll: true });
    else headingRef.current?.focus({ preventScroll: true });
  }, [step, id]);

  // Keep Tab inside the sheet
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "Tab" || !panelRef.current) return;
    const focusable = Array.from(
      panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled])')
    ).filter((el) => el.offsetParent !== null);
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;
    if (e.shiftKey && (active === first || active === headingRef.current)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && active === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const whatsappUrl = buildWhatsAppUrl(buildEnquiryMessage(values, selected));
  const tile = (on: boolean) =>
    cn(
      "flex w-full cursor-pointer items-center gap-3 rounded-xl border-[1.5px] px-4 text-left transition-colors duration-150",
      on ? "border-ink bg-plate text-ink" : "border-ink/15 bg-white text-ink hover:border-ink/60"
    );
  const nextButton = (label = "Next") => (
    <button type="submit" className={buttonStyles("primary", "mt-6 w-full min-h-[56px] cursor-pointer text-[16px]")}>
      {label}
      <ArrowRight className="h-5 w-5" aria-hidden="true" />
    </button>
  );

  return (
    <div className="fixed inset-0 z-[60]" onKeyDown={onKeyDown}>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={cn("absolute inset-0 bg-ink/65 transition-opacity duration-200 motion-reduce:transition-none", visible ? "opacity-100" : "opacity-0")}
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${id}-title`}
        className={cn(
          "absolute inset-x-0 bottom-[var(--kb,0px)] flex max-h-[calc(var(--vvh,100dvh)-0.75rem)] min-h-[min(34rem,calc(var(--vvh,100dvh)-0.75rem))] flex-col rounded-t-2xl bg-cream text-ink shadow-[0_-12px_48px_rgba(11,6,9,0.45)]",
          "md:inset-y-0 md:left-auto md:right-0 md:bottom-0 md:h-full md:max-h-none md:w-[480px] md:rounded-none md:shadow-[-12px_0_48px_rgba(11,6,9,0.45)]",
          "transition-transform duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          visible ? "translate-y-0 md:translate-x-0" : "translate-y-full md:translate-y-0 md:translate-x-full"
        )}
      >
        {/* Top: back, progress, close */}
        <div className="shrink-0 px-2 pt-2">
          <div className="flex items-center justify-between">
            {step > 0 ? (
              <button type="button" onClick={() => go(step - 1)} className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-md px-3 text-[15px] font-semibold hover:bg-ink/5">
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                Back
              </button>
            ) : (
              <span />
            )}
            <button type="button" onClick={onClose} aria-label="Close" className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-md hover:bg-ink/5">
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <div className="flex gap-1.5 px-3 pt-1" aria-hidden="true">
            {Array.from({ length: QUESTIONS }, (_, i) => (
              <span key={i} className={cn("h-1.5 flex-1 rounded-full transition-colors duration-300", i <= Math.min(step, QUESTIONS - 1) || name === "review" ? "bg-ink" : "bg-ink/10")} />
            ))}
          </div>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto overscroll-contain px-5 pb-[max(env(safe-area-inset-bottom),1.25rem)] pt-5">
          <p className="text-[13px] font-semibold text-ink-soft">{name === "review" ? "Last step" : `Question ${step + 1} of ${QUESTIONS}`}</p>
          <h2 id={`${id}-title`} ref={headingRef} tabIndex={-1} className="mt-1 text-[28px] font-semibold leading-tight tracking-[-0.02em] outline-hidden focus:outline-hidden">
            {TITLES[name]}
          </h2>

          <form
            key={name}
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              next();
            }}
            className="enq-step mt-5"
          >
            <style>{`.enq-step{animation:enq-in .28s cubic-bezier(.22,1,.36,1) both}@keyframes enq-in{from{opacity:0;transform:translateX(14px)}}@media (prefers-reduced-motion:reduce){.enq-step{animation:none}}`}</style>

            {name === "job" && (
              <>
                <p className="-mt-2 mb-4 text-[15px] text-ink-soft">Pick as many as you need.</p>
                <ul className="flex flex-col gap-2.5">
                  {groups.map(([group, items]) => {
                    const Icon = groupIcon(group);
                    const open = openGroup === group;
                    const count = items.filter((c) => values.choiceIds.includes(c.id)).length;
                    return (
                      <li key={group}>
                        <button type="button" aria-expanded={open} onClick={() => setOpenGroup(open ? null : group)} className={cn(tile(false), "min-h-[64px]", open && "border-ink")}>
                          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-plum/10 text-plum"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                          <span className="flex-1 text-[17px] font-semibold">{group}</span>
                          {count > 0 && <span className="rounded-full bg-plate px-2 py-0.5 text-[13px] font-bold">{count}</span>}
                          <ChevronDown className={cn("h-5 w-5 text-ink-soft transition-transform", open && "rotate-180")} aria-hidden="true" />
                        </button>
                        {open && (
                          <ul className="mt-2 flex flex-col gap-2 pl-3">
                            {items.map((c) => {
                              const on = values.choiceIds.includes(c.id);
                              return (
                                <li key={c.id}>
                                  <button type="button" aria-pressed={on} onClick={() => toggleJob(c.id)} className={cn(tile(on), "min-h-[56px] py-2")}>
                                    <span className={cn("grid h-6 w-6 shrink-0 place-items-center rounded-md border-[1.5px]", on ? "border-ink bg-ink text-plate" : "border-ink/30")}>
                                      {on && <Check className="h-4 w-4" aria-hidden="true" />}
                                    </span>
                                    <span className="flex-1">
                                      <span className="block text-[16px] font-semibold leading-snug">{c.label}</span>
                                      {c.price && <span className="block text-[14px] text-ink-soft">{describeOptions(c, values.options[c.id])}</span>}
                                    </span>
                                  </button>
                                  {on && c.options && (
                                    <span role="group" aria-label={`Which ${c.label.toLowerCase()}`} className="mt-2 flex flex-wrap gap-2 pl-2">
                                      {c.options.map((o) => {
                                        const picked = values.options[c.id]?.includes(o) ?? false;
                                        return (
                                          <button
                                            key={o}
                                            type="button"
                                            aria-pressed={picked}
                                            onClick={() => toggleOption(c.id, o)}
                                            className={cn(
                                              "inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border-[1.5px] px-3.5 text-[14px] font-semibold",
                                              picked ? "border-ink bg-plate" : "border-ink/25 bg-white hover:border-ink"
                                            )}
                                          >
                                            {picked && <Check className="h-4 w-4" aria-hidden="true" />}
                                            {o}
                                          </button>
                                        );
                                      })}
                                    </span>
                                  )}
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </li>
                    );
                  })}
                  <li>
                    <button
                      type="button"
                      aria-pressed={values.choiceIds.includes(NOT_SURE_ID)}
                      onClick={() => toggleJob(NOT_SURE_ID)}
                      className={cn(tile(values.choiceIds.includes(NOT_SURE_ID)), "min-h-[64px]")}
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-plum/10 text-plum"><HelpCircle className="h-5 w-5" aria-hidden="true" /></span>
                      <span className="flex-1 text-[17px] font-semibold">Not sure. I&apos;ll describe it</span>
                    </button>
                  </li>
                </ul>
                {error && <p className={errorClass}>{error}</p>}
                {nextButton(selected.length > 1 ? `Next (${selected.length} jobs)` : "Next")}
              </>
            )}

            {name === "reg" && (
              <>
                <label htmlFor={`${id}-reg`} className="sr-only">Registration</label>
                <input
                  id={`${id}-reg`}
                  type="text"
                  autoCapitalize="characters"
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="next"
                  maxLength={9}
                  placeholder="AB12 CDE"
                  value={values.reg}
                  onChange={(e) => set("reg", e.target.value.toUpperCase())}
                  aria-invalid={!!error}
                  className={cn(
                    "w-full min-h-[72px] rounded-lg border-[3px] border-ink bg-plate px-4 text-center text-[34px] font-bold uppercase tracking-[0.08em] text-ink placeholder:text-ink/25",
                    error && "border-[#A4161A]"
                  )}
                />
                <p className="mt-3 text-[15px] text-ink-soft">So we can check the right parts and price for your car.</p>
                {error && <p className={errorClass}>{error}</p>}
                {nextButton()}
              </>
            )}

            {name === "postcode" && (
              <>
                <label htmlFor={`${id}-postcode`} className="sr-only">Postcode</label>
                <input
                  id={`${id}-postcode`}
                  type="text"
                  autoCapitalize="characters"
                  autoComplete="postal-code"
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="next"
                  maxLength={9}
                  placeholder="RM1 3AB"
                  value={values.postcode}
                  onChange={(e) => set("postcode", e.target.value.toUpperCase())}
                  aria-invalid={!!error}
                  className={cn(
                    "w-full min-h-[64px] rounded-lg border-[1.5px] border-ink/35 bg-white px-4 text-[24px] font-semibold uppercase tracking-[0.04em] placeholder:text-ink-soft/50 focus:border-ink",
                    error && "border-[#A4161A]"
                  )}
                />
                <p className="mt-3 text-[15px] text-ink-soft">Home, work, or the seller&apos;s address.</p>
                {error && <p className={errorClass}>{error}</p>}
                {nextButton()}
              </>
            )}

            {name === "when" && (
              <>
                <div className="flex flex-col gap-2.5" role="radiogroup" aria-label="When suits you">
                  {TIMING_OPTIONS.map((o) => {
                    const on = values.timing === o.id;
                    return (
                      <button
                        key={o.id}
                        type="button"
                        role="radio"
                        aria-checked={on}
                        onClick={() => {
                          setValues((v) => ({ ...v, timing: o.id }));
                          setError("");
                          if (o.id !== "date") setTimeout(() => go(step + 1), 180);
                        }}
                        className={cn(tile(on), "min-h-[60px] text-[17px] font-semibold")}
                      >
                        {o.label}
                      </button>
                    );
                  })}
                </div>
                {values.timing === "date" && (
                  <>
                    <label htmlFor={`${id}-date`} className="mt-4 block text-[13px] font-bold uppercase tracking-[0.12em]">Date</label>
                    <input
                      id={`${id}-date`}
                      type="date"
                      min={todayIso()}
                      value={values.date}
                      onChange={(e) => set("date", e.target.value)}
                      className="mt-2 w-full min-h-[56px] rounded-lg border-[1.5px] border-ink/35 bg-white px-4 text-[17px]"
                    />
                    {nextButton()}
                  </>
                )}
                {error && <p className={errorClass}>{error}</p>}
              </>
            )}

            {name === "notes" && (
              <>
                <label htmlFor={`${id}-notes`} className="sr-only">Notes</label>
                <textarea
                  id={`${id}-notes`}
                  rows={4}
                  maxLength={500}
                  value={values.notes}
                  onChange={(e) => set("notes", e.target.value)}
                  placeholder="Warning lights, where it's parked, a time that suits."
                  className="w-full rounded-lg border-[1.5px] border-ink/35 bg-white px-4 py-3 text-[17px] leading-relaxed placeholder:text-ink-soft/60 focus:border-ink"
                />
                <p className="mt-3 text-[15px] text-ink-soft">Optional. Skip it if there&apos;s nothing to add.</p>
                {nextButton(values.notes.trim() ? "Next" : "Skip")}
              </>
            )}

            {name === "review" && (
              <div className="flex flex-col gap-5">
                <dl className="divide-y divide-line rounded-lg border border-line bg-white px-4 text-[15px]">
                  {[
                    { k: selected.length > 1 ? `Jobs (${selected.length})` : "Job", step: 0, v: (
                      <ul className="flex flex-col gap-1.5">
                        {selected.map((c) => (
                          <li key={c.id}>
                            <span className="font-semibold">{c.label}</span>
                            {c.options && values.options[c.id]?.length ? (
                              <span className="block text-[14px] text-ink-soft">{values.options[c.id].join(", ")}: {describeOptions(c, values.options[c.id])}</span>
                            ) : (
                              <span className="block text-[14px] text-ink-soft">{c.basis}</span>
                            )}
                          </li>
                        ))}
                      </ul>
                    ) },
                    { k: "Registration", step: 1, v: <span className="inline-block rounded border-2 border-ink bg-plate px-2.5 py-0.5 text-[17px] font-bold tracking-[0.06em]">{values.reg}</span> },
                    { k: "Postcode", step: 2, v: <span className="font-semibold">{values.postcode}</span> },
                    { k: "When", step: 3, v: <span className="font-semibold">{describeTiming(values)}</span> },
                    ...(values.notes.trim() ? [{ k: "Notes", step: 4, v: <span className="whitespace-pre-wrap break-words">{values.notes.trim()}</span> }] : []),
                  ].map((row) => (
                    <div key={row.k} className="flex items-start gap-3 py-3">
                      <dt className="w-24 shrink-0 pt-0.5 text-ink-soft">{row.k}</dt>
                      <dd className="min-w-0 flex-1">{row.v}</dd>
                      <button type="button" onClick={() => go(row.step)} aria-label={`Change ${row.k.toLowerCase()}`} className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-plum hover:bg-plum/10">
                        <Pencil className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </dl>

                <p className="text-[15px] leading-relaxed text-ink-soft">
                  WhatsApp opens with this written out. Press Send and we&apos;ll reply with the price for your car and a time.
                </p>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    trackEvent("whatsapp_click", { jobs: selected.map((c) => c.id).join(",") });
                    setSent(true);
                  }}
                  className={buttonStyles("primary", "w-full min-h-[56px] text-[16px]")}
                >
                  Send on WhatsApp
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </a>

                <p role="status" className="text-sm leading-relaxed text-ink-soft">
                  {sent ? (
                    <>
                      <strong className="font-semibold text-ink">WhatsApp has your request ready. Press Send there.</strong> Didn&apos;t open? Call{" "}
                    </>
                  ) : (
                    <>No WhatsApp? Call </>
                  )}
                  <a href={getPhoneUrl()} onClick={() => trackEvent("phone_click")} className="font-semibold text-plum underline underline-offset-2">
                    {site.phoneDisplay}
                  </a>
                  .
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
