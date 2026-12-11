import Link from "next/link";
import { ScheduleForm } from "./schedule-form";

export default function NewSchedulePage() {
  return (
    <section className="mx-auto w-full max-w-3xl">
      <header className="mb-8">
        <p className="text-sm font-medium text-brand">KizunaNote</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
          予定を登録
        </h1>
      </header>

      <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-8">
        <ScheduleForm />
      </div>

      <div className="mt-5">
        <Link
          href="/schedule"
          className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/15"
        >
          スケジュール一覧へ戻る
        </Link>
      </div>
    </section>
  );
}
