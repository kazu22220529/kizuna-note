import { redirect } from "next/navigation";
import { signOut } from "@/app/(auth)/actions";
import { getCurrentMember } from "@/lib/supabase/auth";

export default async function MemberRequiredPage() {
  const member = await getCurrentMember();

  if (member) {
    redirect("/");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <section className="w-full max-w-md rounded-3xl border border-border bg-surface p-6 text-center shadow-sm sm:p-8">
        <div
          aria-hidden="true"
          className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-brand-soft text-lg font-bold text-brand"
        >
          K
        </div>
        <h1 className="mt-5 text-xl font-bold tracking-tight text-slate-900">
          会員情報を確認できません
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          ログインは確認できましたが、会員情報が見つかりませんでした。
          管理者にお問い合わせください。
        </p>
        <form action={signOut} className="mt-6">
          <button
            type="submit"
            className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-strong focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/20"
          >
            ログアウト
          </button>
        </form>
      </section>
    </main>
  );
}
