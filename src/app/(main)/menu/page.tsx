import { redirect } from "next/navigation";
import { signOut } from "@/app/(auth)/actions";
import { getCurrentMember } from "@/lib/supabase/auth";

export default async function MenuPage() {
  const member = await getCurrentMember();

  if (!member) {
    redirect("/member-required");
  }

  return (
    <section className="mx-auto w-full max-w-4xl">
      <header className="mb-8">
        <p className="text-sm font-medium text-brand">KizunaNote</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
          メニュー
        </h1>
      </header>

      <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-border bg-surface">
        <div className="px-5 py-5 sm:px-6">
          <p className="text-sm text-slate-500">会員名</p>
          <p className="mt-1 font-semibold text-slate-900">{member.name}</p>
        </div>
        <div className="px-5 py-5 sm:px-6">
          <form action={signOut}>
            <button
              type="submit"
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/15"
            >
              ログアウト
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
