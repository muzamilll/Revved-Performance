"use client";

import * as React from "react";
import { formatUkReg, isUkReg } from "./vehicle";

// The visitor's own reg, once they've typed a valid one anywhere on the site (the plate checker
// or the quote form). Kept for this visit only (sessionStorage), never sent anywhere by itself.
// Used to make the reveal on the remap pages about their car.
const KEY = "revved-my-reg";
const EVENT = "revved:my-reg";

export function rememberReg(reg: string) {
  if (typeof window === "undefined" || !isUkReg(reg)) return;
  try {
    const value = formatUkReg(reg);
    if (window.sessionStorage.getItem(KEY) === value) return;
    window.sessionStorage.setItem(KEY, value);
    window.dispatchEvent(new Event(EVENT));
  } catch {
    // storage can be unavailable (private modes); the page just stays general
  }
}

function read(): string {
  try {
    return window.sessionStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

export function useMyReg(): string {
  return React.useSyncExternalStore(subscribe, read, () => "");
}
