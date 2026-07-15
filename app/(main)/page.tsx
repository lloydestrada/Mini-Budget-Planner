"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import EmptyState from "@/components/EmptyState";
import { useAuth } from "@/lib/auth";
import { formatCurrency } from "@/lib/currency";
import { BudgetTransaction, subscribeToTransactions } from "@/lib/transactions";

export default function Dashboard() {
  const { user } = useAuth();
  const [items, setItems] = useState<BudgetTransaction[]>([]);
  const [error, setError] = useState("");
  const month = new Date().toISOString().slice(0, 7);
  useEffect(() => user ? subscribeToTransactions(user.uid, setItems, () => setError("Unable to load your dashboard.")) : undefined, [user]);
  const current = useMemo(() => items.filter(item => item.date.startsWith(month)), [items, month]);
  const income = current.filter(item => item.type === "income").reduce((sum, item) => sum + item.amount, 0);
  const expenses = current.filter(item => item.type === "expense").reduce((sum, item) => sum + item.amount, 0);
  const spent = income > 0 ? Math.round((expenses / income) * 100) : 0;
  return <main className="min-h-screen bg-slate-100 text-slate-900"><section className="mx-auto min-h-screen max-w-md bg-white px-6 pb-28 pt-10">
    <header><p className="text-sm text-slate-500">Welcome back</p><h1 className="text-2xl font-bold">My Budget</h1><p className="text-sm text-slate-500">{new Intl.DateTimeFormat("en-PH", { month: "long", year: "numeric" }).format(new Date())}</p></header>
    {error && <p className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
    <section className="mt-6 rounded-3xl bg-violet-600 p-6 text-white shadow-lg"><p className="text-sm text-violet-100">Available balance</p><h2 className="mt-2 text-4xl font-bold">{formatCurrency(income - expenses)}</h2><div className="mt-6 flex justify-between border-t border-white/20 pt-4"><div><p className="text-xs text-violet-100">Monthly income</p><p className="font-semibold">{formatCurrency(income)}</p></div><div className="text-right"><p className="text-xs text-violet-100">Total expenses</p><p className="font-semibold">{formatCurrency(expenses)}</p></div></div></section>
    <section className="mt-7"><div className="flex justify-between"><h2 className="text-lg font-bold">Overview</h2><Link href="/budget" className="text-sm font-medium text-violet-600">View budget</Link></div><div className="mt-4 grid grid-cols-2 gap-3"><article className="rounded-2xl border p-4"><p className="text-sm text-slate-500">Spent</p><p className="mt-2 text-xl font-bold">{spent}%</p><p className="text-xs text-slate-400">of income</p></article><article className="rounded-2xl border p-4"><p className="text-sm text-slate-500">Remaining</p><p className="mt-2 text-xl font-bold">{formatCurrency(income - expenses)}</p></article></div></section>
    <section className="mt-7"><div className="flex justify-between"><h2 className="text-lg font-bold">Recent transactions</h2><Link href="/transactions" className="text-sm font-medium text-violet-600">See all</Link></div>{items.length === 0 ? <EmptyState /> : <div className="mt-4 space-y-3">{items.slice(0, 5).map(item => <article key={item.id} className="flex justify-between rounded-2xl border p-4"><div><h3 className="font-semibold">{item.title}</h3><p className="text-xs text-slate-500">{item.category} · {item.date}</p></div><p className={`font-bold ${item.type === "income" ? "text-emerald-600" : "text-slate-900"}`}>{item.type === "income" ? "+" : "−"}{formatCurrency(item.amount)}</p></article>)}</div>}</section>
  </section></main>;
}
