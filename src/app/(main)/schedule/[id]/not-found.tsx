import Link from "next/link";

export default function ScheduleNotFound() {
  return (
    <section className="mx-auto flex min-h-[50vh] w-full max-w-2xl flex-col items-center justify-center text-center">
      <p className="text-sm font-semibold text-brand">404</p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
        予定が見つかりません
      </h1>
      <p className="mt-3 text-sm leading-6 text-slate-600">
        指定された予定は存在しないか、削除された可能性があります。
      </p>
      <Link
        href="/schedule"
        className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-strong focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/20"
      >
        スケジュール一覧へ戻る
      </Link>
    </section>
  );
}
