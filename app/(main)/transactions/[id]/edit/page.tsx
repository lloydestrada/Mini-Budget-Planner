"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import TransactionForm from "@/components/TransactionForm";
import { useAuth } from "@/lib/auth";
import { BudgetTransaction, subscribeToTransactions, TransactionInput, updateTransaction } from "@/lib/transactions";

export default function EditTransactionPage() {
  const { id } = useParams<{ id: string }>(); const { user } = useAuth(); const router = useRouter(); const [item, setItem] = useState<BudgetTransaction>(); const [saving, setSaving] = useState(false);
  useEffect(() => user ? subscribeToTransactions(user.uid, items => setItem(items.find(value => value.id === id)), () => undefined) : undefined, [id, user]);
  async function save(input: TransactionInput) { if (!user) return; setSaving(true); try { await updateTransaction(user.uid, id, input); router.push("/transactions"); } finally { setSaving(false); } }
  return <main className="min-h-screen bg-slate-100"><section className="mx-auto min-h-screen max-w-md bg-white px-6 pb-24 pt-10"><header className="flex items-center gap-4"><Link href="/transactions" aria-label="Back" className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-xl">←</Link><h1 className="text-2xl font-bold">Edit Transaction</h1></header>{item ? <TransactionForm initial={{ type: item.type, title: item.title, amount: item.amount, category: item.category, date: item.date, notes: item.notes }} submitting={saving} onSubmit={save} /> : <p className="mt-10 text-center text-sm text-slate-500">Loading transaction…</p>}</section></main>;
}
