import { requireOperator } from "@/lib/auth/authorization";
import { prisma } from "@/lib/prisma";
import { updateMemberRole } from "./actions";

const noticeMessages: Record<string, string> = {
  updated: "権限を更新しました。",
  unchanged: "この会員の権限に変更はありません。",
  invalid: "入力内容を確認してください。",
  missing: "対象の会員が見つかりません。",
  "last-operator": "最後の運営者は一般保護者に変更できません。",
  forbidden: "運営者権限を確認できませんでした。再度お試しください。",
  conflict: "権限が同時に変更されました。最新の状態を確認してください。",
};

type AdminMembersPageProps = {
  searchParams: Promise<{ notice?: string }>;
};

export default async function AdminMembersPage({
  searchParams,
}: AdminMembersPageProps) {
  await requireOperator();

  const [{ notice }, members] = await Promise.all([
    searchParams,
    prisma.member.findMany({
      orderBy: [{ name: "asc" }, { childName: "asc" }],
      select: {
        id: true,
        name: true,
        childName: true,
        role: true,
      },
    }),
  ]);
  const message = notice ? noticeMessages[notice] : undefined;

  return (
    <section className="mx-auto w-full max-w-4xl">
      <header className="mb-8">
        <p className="text-sm font-medium text-brand">KizunaNote</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
          会員権限の管理
        </h1>
      </header>

      {message && (
        <p
          role="status"
          className="mb-5 rounded-xl border border-border bg-surface px-4 py-3 text-sm text-slate-700"
        >
          {message}
        </p>
      )}

      <ul className="space-y-3">
        {members.map((member) => (
          <li
            key={member.id}
            className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <h2 className="break-words font-bold text-slate-900">
                  {member.name}
                </h2>
                <p className="mt-1 break-words text-sm text-slate-600">
                  お子様：{member.childName}
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  現在の権限：
                  <span className="font-semibold text-slate-800">
                    {member.role === "operator" ? "運営者" : "一般保護者"}
                  </span>
                </p>
              </div>

              <form
                action={updateMemberRole}
                className="flex flex-col gap-2 sm:min-w-64 sm:flex-row sm:items-end"
              >
                <input type="hidden" name="memberId" value={member.id} />
                <label className="flex-1 text-sm font-medium text-slate-700">
                  変更後の権限
                  <select
                    name="role"
                    defaultValue={member.role}
                    className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/15"
                  >
                    <option value="parent">一般保護者</option>
                    <option value="operator">運営者</option>
                  </select>
                </label>
                <button
                  type="submit"
                  className="inline-flex min-h-11 items-center justify-center rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-strong focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/20"
                >
                  更新
                </button>
              </form>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
