import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentMember } from "@/lib/supabase/auth";
import { prisma } from "@/lib/prisma";

const eventTypeLabels = {
  practice: "練習",
  match: "試合",
  meeting: "ミーティング",
} as const;

const dateFormatter = new Intl.DateTimeFormat("ja-JP", {
  year: "numeric",
  month: "long",
  day: "numeric",
  weekday: "short",
  timeZone: "UTC",
});

export default function SchedulePage() {
  return <ScheduleContent />;
}

async function ScheduleContent() {
  const member = await getCurrentMember();

  if (!member) {
    redirect("/member-required");
  }

  const events = await prisma.event.findMany({
    orderBy: [{ date: "asc" }, { startTime: "asc" }],
    select: {
      id: true,
      type: true,
      title: true,
      date: true,
      startTime: true,
      endTime: true,
      location: true,
    },
  });

  return (
    <section className="mx-auto w-full max-w-4xl">
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-brand">KizunaNote</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
            スケジュール
          </h1>
        </div>
        <Link
          href="/schedule/new"
          className="inline-flex min-h-11 items-center justify-center rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-brand/20 transition hover:bg-brand-strong focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/20"
        >
          予定を登録
        </Link>
      </header>

      {events.length === 0 ? (
        <div
          role="status"
          className="rounded-2xl border border-border bg-surface px-6 py-12 text-center"
        >
          <p className="font-semibold text-slate-800">
            予定はまだ登録されていません
          </p>
          <p className="mt-2 text-sm text-slate-500">
            新しい予定が登録されると、ここに表示されます。
          </p>
        </div>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {events.map((event) => {
            const dateTime = event.date.toISOString().slice(0, 10);

            return (
              <li key={event.id}>
                <Link
                  href={`/schedule/${event.id}`}
                  className="block rounded-2xl border border-border bg-surface p-5 shadow-sm transition hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/20 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
                      {eventTypeLabels[event.type]}
                    </span>
                    <time
                      dateTime={dateTime}
                      className="text-sm font-medium text-slate-600"
                    >
                      {dateFormatter.format(event.date)}
                    </time>
                  </div>

                  <h2 className="mt-4 break-words text-lg font-bold text-slate-900">
                    {event.title}
                  </h2>

                  <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
                    <p className="flex items-center gap-2">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        className="size-4 shrink-0 text-slate-400"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 7v5l3 2"
                        />
                      </svg>
                      <span>
                        {event.startTime} - {event.endTime}
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        className="size-4 shrink-0 text-slate-400"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1114 0z"
                        />
                        <circle cx="12" cy="10" r="2" />
                      </svg>
                      <span className="break-words">{event.location}</span>
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
