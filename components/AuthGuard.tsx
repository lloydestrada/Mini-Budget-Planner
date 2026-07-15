"use client";

import { useRouter } from "next/navigation";
import { ReactNode, useEffect } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import { useAuth } from "@/lib/auth";

export default function AuthGuard({ children }: { children: ReactNode }) {
  const { user, loading, configured } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!configured || !user)) router.replace("/login");
  }, [configured, loading, router, user]);

  if (!configured) return <LoadingScreen label="Opening Firebase setup…" />;
  if (loading || !user) return <LoadingScreen />;
  return children;
}
