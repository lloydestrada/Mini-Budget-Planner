export default function LoadingScreen({ label = "Loading your budget…" }: { label?: string }) {
  return <div className="flex min-h-screen items-center justify-center bg-slate-100 p-6 text-sm font-medium text-violet-700">{label}</div>;
}
