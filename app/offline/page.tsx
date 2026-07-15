export default function OfflinePage() {
  return <main className="flex min-h-screen items-center justify-center bg-slate-100 px-6 text-center"><section className="max-w-sm rounded-3xl bg-white p-8"><div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-violet-100 text-2xl">₱</div><h1 className="mt-5 text-2xl font-bold">You’re offline</h1><p className="mt-2 text-sm text-slate-500">Open a page you previously visited to see cached budget data. Your Firestore changes will sync when the connection returns.</p></section></main>;
}
