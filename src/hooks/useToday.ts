"use client";

import { useSyncExternalStore } from "react";
import { toDateKey } from "@/lib/publishing/dates";

const REFRESH_INTERVAL = 60_000;

function subscribe(onChange: () => void) {
  const timer = window.setInterval(onChange, REFRESH_INTERVAL);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    window.clearInterval(timer);
    document.removeEventListener("visibilitychange", onChange);
  };
}

/**
 * Today's date in the given time zone, kept current while the page stays open.
 * `serverToday` is used for the server render and hydration, which avoids a
 * mismatch when a cached page was generated on an earlier day.
 */
export function useToday(timeZone: string, serverToday: string) {
  return useSyncExternalStore(
    subscribe,
    () => toDateKey(new Date(), timeZone),
    () => serverToday,
  );
}
