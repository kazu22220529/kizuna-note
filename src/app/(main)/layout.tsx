import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getCurrentMember } from "@/lib/supabase/auth";
import { BottomNav, SidebarNav } from "@/components/shell/navigation";

export default async function MainLayout({
  children,
}: {
  children: ReactNode;
}) {
  const member = await getCurrentMember();

  if (!member) {
    redirect("/member-required");
  }

  return (
    <div className="flex h-dvh overflow-hidden bg-background">
      <SidebarNav />
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <main className="min-h-0 flex-1 overflow-y-auto px-4 py-6 pb-24 sm:px-6 sm:py-8 md:pb-8">
          {children}
        </main>
      </div>
      <BottomNav />
    </div>
  );
}
