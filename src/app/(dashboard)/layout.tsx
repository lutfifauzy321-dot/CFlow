import { Suspense, type ReactNode } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { UserCard } from "@/components/layout/UserCard";

function UserCardFallback() {
  return (
    <div className="flex items-center gap-3 px-1 py-1 animate-pulse">
      <div className="size-9.5 shrink-0 rounded-full bg-white/15" />
      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="h-3.5 w-24 rounded bg-white/20" />
        <div className="h-2.5 w-32 rounded bg-white/10" />
      </div>
    </div>
  );
}

export default function DashboardLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <DashboardShell
      userCard={
        <Suspense fallback={<UserCardFallback />}>
          <UserCard />
        </Suspense>
      }
    >
      {children}
    </DashboardShell>
  );
}
