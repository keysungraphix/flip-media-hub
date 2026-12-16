"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const buildYear = new Date().getFullYear();

/** Renders the year at build time, then the visitor's current year (static pages never go stale). */
export function CurrentYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => buildYear,
  );
  return <>{year}</>;
}
