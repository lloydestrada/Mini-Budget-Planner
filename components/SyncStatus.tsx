"use client";

import { useEffect, useState } from "react";

export default function SyncStatus() {
  const [online, setOnline] = useState(true);
  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    update(); window.addEventListener("online", update); window.addEventListener("offline", update);
    return () => { window.removeEventListener("online", update); window.removeEventListener("offline", update); };
  }, []);
  return <div role="status" className={`fixed left-1/2 top-[max(0.5rem,env(safe-area-inset-top))] z-50 -translate-x-1/2 rounded-full border border-white/70 px-3 py-1 text-xs font-medium shadow-sm backdrop-blur-md ${online ? "bg-emerald-50/90 text-emerald-700" : "bg-amber-50/90 text-amber-800"}`}>{online ? "Online · syncing automatically" : "Offline · changes saved locally"}</div>;
}
