import { ReactNode } from "react";
import AuthGuard from "@/components/AuthGuard";
import BottomNavigation from "@/components/BottomNavigation";
import SyncStatus from "@/components/SyncStatus";

export default function MainLayout({ children }: { children: ReactNode }) {
  return <AuthGuard><SyncStatus />{children}<BottomNavigation /></AuthGuard>;
}
