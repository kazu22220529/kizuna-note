import { connection } from "next/server";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentMember } from "@/lib/supabase/auth";
import { signOut } from "@/app/(auth)/actions";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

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

export default function Home() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-4xl p-4 sm:p-6">
          読み込み中...
        </div>
      }
    >
      <HomeContent />
    </Suspense>
  );
}

async function HomeContent() {
  await connection();

  const member = await getCurrentMember();

  if (!member) {
    redirect("/member-required");
  }

  const now = new Date();
  const todayUtc = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  );
  const unansweredEvents = await prisma.event.findMany({
    where: {
      date: { gte: todayUtc },
      attendances: {
        none: { memberId: member.id },
      },
    },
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
    <div className="mx-auto w-full max-w-4xl">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          KizunaNote
        </h1>

        <form action={signOut}>
          <button
            type="submit"
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/15"
          >
            ログアウト
          </button>
        </form>
      </header>

      <section className="mt-8 rounded-2xl border border-border bg-surface p-6 shadow-sm sm:mt-10 sm:p-8">
        <h2 className="text-xl font-bold tracking-tight text-slate-900">
          こんにちは、{member.name} さん
        </h2>

        <p className="mt-2 text-slate-600">
          KizunaNoteへようこそ！
        </p>
      </section>

      <section className="mt-6 rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8">
        <div className="mb-5">
          <h2 className="text-lg font-bold tracking-tight text-slate-900">
            未回答の予定
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            出欠回答が必要な予定です。
          </p>
        </div>

        {unansweredEvents.length === 0 ? (
          <p
            role="status"
            className="rounded-xl bg-slate-50 px-4 py-6 text-center text-sm text-slate-600"
          >
            未回答の予定はありません。
          </p>
        ) : (
          <ul className="grid gap-3 md:grid-cols-2">
            {unansweredEvents.map((event) => {
              const dateTime = event.date.toISOString().slice(0, 10);

              return (
                <li key={event.id}>
                  <Link
                    href={`/schedule/${event.id}`}
                    className="block rounded-xl border border-border p-4 transition hover:border-brand/40 hover:shadow-sm focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/20"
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
                    <h3 className="mt-3 break-words font-bold text-slate-900">
                      {event.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600">
                      {event.startTime} - {event.endTime}
                    </p>
                    <p className="mt-1 break-words text-sm text-slate-600">
                      {event.location}
                    </p>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
