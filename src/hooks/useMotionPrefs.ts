"use client";
import { useSyncExternalStore } from "react";

const REDUCED = "(prefers-reduced-motion: reduce)";
const COARSE = "(pointer: coarse)";

function subscribe(cb: () => void) {
  if (typeof window === "undefined" || !window.matchMedia) return () => {};
  const lists = [window.matchMedia(REDUCED), window.matchMedia(COARSE)];
  lists.forEach((l) => l.addEventListener?.("change", cb));
  return () => lists.forEach((l) => l.removeEventListener?.("change", cb));
}

function snapshot(): string {
  if (typeof window === "undefined" || !window.matchMedia) return "00";
  return `${+window.matchMedia(REDUCED).matches}${+window.matchMedia(COARSE).matches}`;
}

/** { reduced, coarse } — both false during SSR. */
export function useMotionPrefs(): { reduced: boolean; coarse: boolean } {
  const s = useSyncExternalStore(subscribe, snapshot, () => "00");
  return { reduced: s[0] === "1", coarse: s[1] === "1" };
}
