"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type IconName = "home" | "transactions" | "budget" | "profile";

const items: { label: string; href: string; icon: IconName }[] = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Activity", href: "/transactions", icon: "transactions" },
  { label: "Budget", href: "/budget", icon: "budget" },
  { label: "Profile", href: "/profile", icon: "profile" },
];

function NavigationIcon({ name }: { name: IconName }) {
  const paths = {
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9" /><path d="M9 20v-6h6v6" /></>,
    transactions: <><path d="M4 7h12" /><path d="m13 4 3 3-3 3" /><path d="M20 17H8" /><path d="m11 14-3 3 3 3" /></>,
    budget: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M16 12h5" /><path d="M7 9h5" /></>,
    profile: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">{paths[name]}</svg>;
}

export default function BottomNavigation() {
  const pathname = usePathname();
  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href);
  const formOpen = pathname === "/transactions/new" || pathname.endsWith("/edit");

  return <>
    {!formOpen && <Link href="/transactions/new" aria-label="Add transaction" className="fixed bottom-[calc(5.4rem+env(safe-area-inset-bottom))] left-1/2 z-50 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-rose-600 text-3xl font-light text-white ring-4 ring-white hover:-translate-y-1">+</Link>}
    <nav aria-label="Main navigation" className="fixed bottom-0 left-1/2 z-40 flex h-[calc(4.5rem+env(safe-area-inset-bottom))] w-full max-w-md -translate-x-1/2 border-t border-pink-100/80 bg-white/90 px-2 pb-[env(safe-area-inset-bottom)] shadow-[0_-12px_35px_rgba(135,58,89,0.07)] backdrop-blur-2xl">
      {items.map((item) => {
        const selected = isActive(item.href);
        return <Link key={item.href} href={item.href} aria-current={selected ? "page" : undefined} className={`group relative flex flex-1 flex-col items-center justify-center gap-1 rounded-2xl text-[11px] ${selected ? "font-semibold text-pink-600" : "font-medium text-slate-400 hover:text-pink-500"}`}>
          <span className={`flex h-8 w-10 items-center justify-center rounded-xl ${selected ? "bg-pink-50 shadow-sm" : "group-hover:bg-pink-50/60"}`}><NavigationIcon name={item.icon} /></span>
          <span>{item.label}</span>
        </Link>;
      })}
    </nav>
  </>;
}
