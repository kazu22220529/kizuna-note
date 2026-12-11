import "server-only";

import { redirect } from "next/navigation";
import { getCurrentMember } from "@/lib/supabase/auth";

export async function requireOperator() {
  const member = await getCurrentMember();

  if (!member) {
    redirect("/member-required");
  }

  if (member.role !== "operator") {
    redirect("/");
  }

  return member;
}
