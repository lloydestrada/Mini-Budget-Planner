"use client";

import { FormEvent, useEffect, useState } from "react";
import { doc, onSnapshot, serverTimestamp, setDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { db } from "@/lib/firebase";

export default function ProfilePage() {
  const { user, logout } = useAuth(); const router = useRouter(); const [name, setName] = useState(""); const [income, setIncome] = useState(""); const [saved, setSaved] = useState(false); const [error, setError] = useState("");
  useEffect(() => {
    if (!db || !user) return;
    return onSnapshot(
      doc(db, "users", user.uid, "settings", "profile"),
      (value) => {
        const data = value.data();
        setName(data?.displayName ?? "");
        setIncome(data?.monthlyIncome?.toString() ?? "");
        setError("");
      },
      (reason) => {
        setError(reason.code === "permission-denied" ? "Profile access is blocked by your deployed Firestore rules. Publish the project's firestore.rules file in Firebase Console." : "Unable to load your profile. Please try again.");
      },
    );
  }, [user]);
  async function submit(event: FormEvent) {
    event.preventDefault(); if (!db || !user) return; setError("");
    try {
      await setDoc(doc(db, "users", user.uid, "settings", "profile"), { displayName: name.trim(), currency: "PHP", monthlyIncome: income ? Number(income) : null, updatedAt: serverTimestamp(), createdAt: serverTimestamp() }, { merge: true });
      setSaved(true);
    } catch {
      setError("Unable to save the profile. Check that the project's Firestore rules are published.");
    }
  }
  async function signOut() { await logout(); router.replace("/login"); }
  return <main className="min-h-screen bg-slate-100"><section className="mx-auto min-h-screen max-w-md bg-white px-6 pb-28 pt-10"><header><p className="text-sm text-slate-500">Account and preferences</p><h1 className="text-2xl font-bold">Profile</h1></header>{error && <p role="alert" className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}<div className="mt-8 text-center"><div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-violet-100 text-2xl font-bold text-violet-700">{(name || user?.email || "M")[0].toUpperCase()}</div><p className="mt-3 text-sm text-slate-500">{user?.email}</p></div><form onSubmit={submit} className="mt-8 space-y-4"><label className="block text-sm font-medium">Display name<input value={name} onChange={event => { setName(event.target.value); setSaved(false); }} className="mt-2 w-full rounded-xl border px-4 py-3" /></label><label className="block text-sm font-medium">Currency<input value="PHP" disabled className="mt-2 w-full rounded-xl border bg-slate-50 px-4 py-3" /></label><label className="block text-sm font-medium">Monthly income <span className="font-normal text-slate-400">(optional)</span><input value={income} onChange={event => { setIncome(event.target.value); setSaved(false); }} type="number" min="0" step="0.01" className="mt-2 w-full rounded-xl border px-4 py-3" /></label><button className="w-full rounded-xl bg-violet-600 px-4 py-3 font-semibold text-white">Save profile</button>{saved && <p className="text-center text-sm text-emerald-600">Profile saved.</p>}</form><div className="mt-6 rounded-2xl bg-slate-50 p-4"><h2 className="font-semibold">Backup and sync</h2><p className="mt-1 text-sm text-slate-500">Firestore keeps cached data on this device and syncs changes when online.</p></div><button type="button" onClick={signOut} className="mt-6 w-full rounded-xl border border-red-200 px-4 py-3 font-semibold text-red-600">Log out</button></section></main>;
}
