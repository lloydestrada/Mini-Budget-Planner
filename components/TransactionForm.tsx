"use client";

import { FormEvent, useState } from "react";
import { FirebaseError } from "firebase/app";
import { categories } from "@/lib/categories";
import type { TransactionInput, TransactionType } from "@/lib/transactions";

type Props = { initial?: TransactionInput; submitting?: boolean; onSubmit: (input: TransactionInput) => Promise<void> };

export default function TransactionForm({ initial, submitting = false, onSubmit }: Props) {
  const [type, setType] = useState<TransactionType>(initial?.type ?? "expense");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError("");
    const data = new FormData(event.currentTarget);
    const title = String(data.get("title") ?? "").trim();
    const amount = Number(data.get("amount"));
    const category = String(data.get("category") ?? "");
    const date = String(data.get("date") ?? "");
    if (!title) return setError("Transaction name is required.");
    if (!Number.isFinite(amount) || amount <= 0) return setError("Amount must be greater than zero.");
    if (!category) return setError("Choose a category.");
    if (!date) return setError("Choose a date.");
    try { await onSubmit({ type, title, amount, category, date, notes: String(data.get("notes") ?? "").trim() }); }
    catch (reason) {
      if (reason instanceof FirebaseError && reason.code === "permission-denied") {
        setError("Firestore denied this transaction. Publish firestore.rules to the Firebase project configured in .env.local.");
      } else if (reason instanceof FirebaseError && (reason.code === "unavailable" || reason.code === "network-request-failed")) {
        setError("Firebase is being blocked or is unavailable. Disable privacy blocking for this site, then try again.");
      } else {
        setError("We could not save this transaction. Please try again.");
      }
    }
  }

  return <form className="mt-8 space-y-5" onSubmit={submit}>
    <fieldset><legend className="mb-2 text-sm font-medium">Type</legend><div className="grid grid-cols-2 gap-2">{(["expense", "income"] as const).map(value => <button key={value} type="button" onClick={() => setType(value)} className={`rounded-xl px-4 py-3 font-medium capitalize ${type === value ? "bg-violet-600 text-white" : "bg-slate-100 text-slate-600"}`}>{value}</button>)}</div></fieldset>
    <label className="block text-sm font-medium">Transaction name<input name="title" defaultValue={initial?.title} required maxLength={80} className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-violet-500 focus:outline-none" /></label>
    <label className="block text-sm font-medium">Amount<input name="amount" defaultValue={initial?.amount} required type="number" min="0.01" step="0.01" inputMode="decimal" className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-violet-500 focus:outline-none" /></label>
    <label className="block text-sm font-medium">Category<select name="category" defaultValue={initial?.category ?? ""} required className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 focus:border-violet-500 focus:outline-none"><option value="">Choose a category</option>{categories[type].map(category => <option key={category}>{category}</option>)}</select></label>
    <label className="block text-sm font-medium">Date<input name="date" defaultValue={initial?.date ?? new Date().toISOString().slice(0, 10)} required type="date" className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-violet-500 focus:outline-none" /></label>
    <label className="block text-sm font-medium">Notes <span className="font-normal text-slate-400">(optional)</span><textarea name="notes" defaultValue={initial?.notes} maxLength={200} rows={3} className="mt-2 w-full resize-none rounded-xl border border-slate-300 px-4 py-3 focus:border-violet-500 focus:outline-none" /></label>
    {error && <p role="alert" className="text-sm font-medium text-red-600">{error}</p>}
    <button disabled={submitting} type="submit" className="w-full rounded-xl bg-violet-600 px-4 py-3 font-semibold text-white disabled:opacity-60">{submitting ? "Saving…" : "Save transaction"}</button>
  </form>;
}
