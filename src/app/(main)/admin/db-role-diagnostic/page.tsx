import { requireOperator } from "@/lib/auth/authorization";
import { prisma } from "@/lib/prisma";

type DbRoleDiagnostic = {
  current_user: string;
  session_user: string;
  rolsuper: boolean;
  rolbypassrls: boolean;
};

export default async function DbRoleDiagnosticPage() {
  await requireOperator();

  let diagnostic: DbRoleDiagnostic | undefined;

  try {
    const rows = await prisma.$queryRaw<DbRoleDiagnostic[]>`
      SELECT
        current_user,
        session_user,
        r.rolsuper,
        r.rolbypassrls
      FROM pg_roles AS r
      WHERE r.rolname = current_user;
    `;
    diagnostic = rows[0];
  } catch {
    return (
      <section className="mx-auto w-full max-w-2xl rounded-2xl border border-rose-200 bg-rose-50 p-6">
        <h1 className="text-xl font-bold text-rose-900">
          DBロール診断に失敗しました
        </h1>
        <p role="alert" className="mt-2 text-sm text-rose-800">
          診断結果を取得できませんでした。接続情報は表示していません。
        </p>
      </section>
    );
  }

  if (!diagnostic) {
    return (
      <section className="mx-auto w-full max-w-2xl rounded-2xl border border-rose-200 bg-rose-50 p-6">
        <h1 className="text-xl font-bold text-rose-900">
          DBロール診断に失敗しました
        </h1>
        <p role="alert" className="mt-2 text-sm text-rose-800">
          診断結果がありません。接続情報は表示していません。
        </p>
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-2xl rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8">
      <h1 className="text-2xl font-bold tracking-tight text-slate-900">
        Prisma実行時DBロール
      </h1>
      <dl className="mt-6 divide-y divide-slate-100 border-t border-slate-100">
        <div className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-4">
          <dt className="text-sm font-medium text-slate-500">current_user</dt>
          <dd className="break-all text-sm font-semibold text-slate-800">
            {diagnostic.current_user}
          </dd>
        </div>
        <div className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-4">
          <dt className="text-sm font-medium text-slate-500">session_user</dt>
          <dd className="break-all text-sm font-semibold text-slate-800">
            {diagnostic.session_user}
          </dd>
        </div>
        <div className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-4">
          <dt className="text-sm font-medium text-slate-500">rolsuper</dt>
          <dd className="text-sm font-semibold text-slate-800">
            {String(diagnostic.rolsuper)}
          </dd>
        </div>
        <div className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-4">
          <dt className="text-sm font-medium text-slate-500">rolbypassrls</dt>
          <dd className="text-sm font-semibold text-slate-800">
            {String(diagnostic.rolbypassrls)}
          </dd>
        </div>
      </dl>
    </section>
  );
}
