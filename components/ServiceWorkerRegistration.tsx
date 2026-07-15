"use client";

import { useEffect } from "react";

export default function ServiceWorkerRegistration() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    if (process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js").catch(() => undefined);
      return;
    }

    // A production service worker can keep controlling localhost after switching
    // back to `next dev`, causing stale Turbopack chunks and a blank screen.
    navigator.serviceWorker
      .getRegistrations()
      .then((registrations) =>
        Promise.all(registrations.map((registration) => registration.unregister())),
      )
      .then(() => caches.keys())
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith("my-budget-shell-"))
            .map((key) => caches.delete(key)),
        ),
      )
      .catch(() => undefined);
  }, []);
  return null;
}
