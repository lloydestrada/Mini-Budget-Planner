import Link from "next/link";

export default function EmptyState({ title = "No transactions yet", message = "Add your first income or expense to get started." }) {
  return <div className="mt-8 rounded-3xl border border-dashed border-pink-200 bg-gradient-to-b from-pink-50/70 to-white px-6 py-10 text-center"><div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-2xl font-semibold text-pink-600 shadow-[0_10px_30px_rgba(219,39,119,0.12)] ring-1 ring-pink-100">₱</div><h2 className="mt-5 text-lg font-bold text-slate-900">{title}</h2><p className="mx-auto mt-2 max-w-xs text-sm text-slate-500">{message}</p><Link href="/transactions/new" className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-gradient-to-r from-pink-500 to-rose-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-pink-200">Add transaction</Link></div>;
}
