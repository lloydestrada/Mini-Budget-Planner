"use client";

import { FirebaseError } from "firebase/app";
import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";

export default function LoginPage() {
  const { user, loading, configured, login } = useAuth(); const router = useRouter(); const [busy, setBusy] = useState(false); const [error, setError] = useState("");
  useEffect(() => { if (!loading && user) router.replace("/"); }, [loading, router, user]);
  async function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setBusy(true); setError(""); const data = new FormData(event.currentTarget); try { await login(String(data.get("email")), String(data.get("password"))); router.replace("/"); } catch (reason) { setError(reason instanceof FirebaseError && reason.code === "auth/invalid-credential" ? "The email or password is incorrect." : "Unable to sign in. Check your connection and try again."); } finally { setBusy(false); } }
  return <main className="flex min-h-screen items-center justify-center bg-slate-100 px-6"><section className="w-full max-w-sm rounded-3xl bg-white p-7 shadow-sm"><div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-violet-100 text-2xl">₱</div><h1 className="mt-5 text-center text-2xl font-bold">Welcome to My Budget</h1><p className="mt-2 text-center text-sm text-slate-500">Sign in to see your private budget.</p>{!configured && <p className="mt-5 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">Firebase is not configured. Copy .env.example to .env.local and add your web app settings.</p>}<form className="mt-6 space-y-4" onSubmit={submit}><label className="block text-sm font-medium">Email<input name="email" type="email" autoComplete="email" required className="mt-2 w-full rounded-xl border px-4 py-3 focus:border-violet-500 focus:outline-none" /></label><label className="block text-sm font-medium">Password<input name="password" type="password" autoComplete="current-password" required className="mt-2 w-full rounded-xl border px-4 py-3 focus:border-violet-500 focus:outline-none" /></label>{error && <p role="alert" className="text-sm text-red-600">{error}</p>}<button type="submit" disabled={busy || !configured} className="w-full rounded-xl bg-violet-600 px-4 py-3 font-semibold text-white disabled:opacity-50">{busy ? "Signing in…" : "Sign in"}</button></form></section></main>;
}
