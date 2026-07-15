"use client";

import { useEffect, useState } from "react";
import EmptyState from "@/components/EmptyState";
import TransactionItem from "@/components/TransactionItem";
import { useAuth } from "@/lib/auth";
import { BudgetTransaction, deleteTransaction, subscribeToTransactions, TransactionType } from "@/lib/transactions";

type Filter = "all" | TransactionType;
export default function TransactionsPage() {
  const { user } = useAuth(); const [items, setItems] = useState<BudgetTransaction[]>([]); const [filter, setFilter] = useState<Filter>("all"); const [loading, setLoading] = useState(true); const [error, setError] = useState("");
  useEffect(() => user ? subscribeToTransactions(user.uid, value => { setItems(value); setLoading(false); setError(""); }, (reason) => { setError(reason.message.includes("permission") ? "Firestore denied transaction access. Publish firestore.rules to the project configured in .env.local." : "Unable to load transactions. Check your connection and browser privacy settings."); setLoading(false); }) : undefined, [user]);
  async function remove(item: BudgetTransaction) { if (!user || !window.confirm(`Delete “${item.title}”? This cannot be undone.`)) return; try { await deleteTransaction(user.uid, item.id); } catch { setError("Unable to delete that transaction."); } }
  const shown = filter === "all" ? items : items.filter(item => item.type === filter);
  return <main className="min-h-screen bg-slate-100 text-slate-900"><section className="mx-auto min-h-screen max-w-md bg-white px-6 pb-28 pt-10"><header><p className="text-sm text-slate-500">Money activity</p><h1 className="text-2xl font-bold">Transactions</h1></header><div className="mt-6 flex gap-2">{(["all", "income", "expense"] as const).map(value => <button key={value} type="button" onClick={() => setFilter(value)} className={`rounded-full px-4 py-2 text-sm font-medium capitalize ${filter === value ? "bg-violet-600 text-white" : "bg-slate-100 text-slate-600"}`}>{value === "expense" ? "Expenses" : value}</button>)}</div>{error && <p className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}{loading ? <p className="mt-12 text-center text-sm text-slate-500">Loading transactions…</p> : shown.length === 0 ? <EmptyState title={filter === "all" ? undefined : `No ${filter} transactions`} /> : <div className="mt-6 space-y-3">{shown.map(item => <TransactionItem key={item.id} item={item} onDelete={() => remove(item)} />)}</div>}</section></main>;
}
