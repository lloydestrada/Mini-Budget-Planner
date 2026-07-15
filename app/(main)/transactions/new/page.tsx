"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import TransactionForm from "@/components/TransactionForm";
import { useAuth } from "@/lib/auth";
import { addTransaction, TransactionInput } from "@/lib/transactions";

export default function NewTransactionPage() {
  const { user } = useAuth(); const router = useRouter(); const [saving, setSaving] = useState(false);
  async function save(input: TransactionInput) { if (!user) return; setSaving(true); try { await addTransaction(user.uid, input); router.push("/transactions"); } finally { setSaving(false); } }
  return <main className="min-h-screen bg-slate-100"><section className="mx-auto min-h-screen max-w-md bg-white px-6 pb-24 pt-10"><header className="flex items-center gap-4"><Link href="/transactions" aria-label="Back to transactions" className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-xl">←</Link><div><p className="text-sm text-slate-500">Record money activity</p><h1 className="text-2xl font-bold">Add Transaction</h1></div></header><TransactionForm submitting={saving} onSubmit={save} /></section></main>;
}
