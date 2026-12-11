import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getCurrentMember } from "@/lib/supabase/auth";
import { prisma } from "@/lib/prisma";
import { DeleteScheduleButton } from "./delete-schedule-button";
import { AttendanceForm } from "./attendance-form";
import { AttendanceSummary } from "@/components/attendance/attendance-summary";

const uuidPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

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

type ScheduleDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ScheduleDetailPage({
  params,
}: ScheduleDetailPageProps) {
  const member = await getCurrentMember();

  if (!member) {
    redirect("/member-required");
  }

  const { id } = await params;

  if (!uuidPattern.test(id)) {
    notFound();
  }

  const event = await prisma.event.findUnique({
    where: { id },
    select: {
      id: true,
      type: true,
      title: true,
      date: true,
      startTime: true,
      endTime: true,
      location: true,
      notes: true,
      createdById: true,
      attendances: {
        where: { memberId: member.id },
        select: {
          status: true,
          comment: true,
        },
        take: 1,
      },
    },
  });

  if (!event) {
    notFound();
  }

  const attendanceSummary =
    member.role === "operator"
      ? await prisma.member
          .findMany({
            orderBy: [{ name: "asc" }, { childName: "asc" }],
            select: {
              id: true,
              name: true,
              childName: true,
              attendances: {
                where: { eventId: event.id },
                select: { status: true },
                take: 1,
              },
            },
          })
          .then((members) =>
            members.map((member) => ({
              id: member.id,
              name: member.name,
              childName: member.childName,
              status: member.attendances[0]?.status ?? null,
            }))
          )
      : null;

  const dateTime = event.date.toISOString().slice(0, 10);
  const notes = event.notes?.trim();
  const attendance = event.attendances[0] ?? null;
  const attendanceStatusLabels = {
    attending: "出席",
    absent: "欠席",
    undecided: "未定",
  } as const;

  return (
    <section className="mx-auto w-full max-w-4xl">
      <header className="mb-8">
        <p className="text-sm font-medium text-brand">KizunaNote</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
          予定の詳細
        </h1>
      </header>

      <article className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <span className="inline-flex rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
              {eventTypeLabels[event.type]}
            </span>
            <h2 className="mt-4 break-words text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              {event.title}
            </h2>
          </div>
          <time
            dateTime={dateTime}
            className="shrink-0 rounded-lg bg-slate-50 px-3 py-2 text-sm font-medium text-slate-600"
          >
            {dateFormatter.format(event.date)}
          </time>
        </div>

        <dl className="mt-6 divide-y divide-slate-100 border-t border-slate-100">
          <div className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-4">
            <dt className="text-sm font-medium text-slate-500">時間</dt>
            <dd className="text-sm font-semibold text-slate-800">
              {event.startTime} - {event.endTime}
            </dd>
          </div>
          <div className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-4">
            <dt className="text-sm font-medium text-slate-500">場所</dt>
            <dd className="break-words text-sm font-semibold text-slate-800">
              {event.location}
            </dd>
          </div>
          {notes && (
            <div className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-4">
              <dt className="text-sm font-medium text-slate-500">メモ</dt>
              <dd className="whitespace-pre-wrap break-words text-sm leading-6 text-slate-700">
                {notes}
              </dd>
            </div>
          )}
        </dl>
      </article>

      <section
        aria-labelledby="attendance-heading"
        className="mt-6 rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-8"
      >
        <h2
          id="attendance-heading"
          className="text-lg font-bold text-slate-900"
        >
          あなたの出欠回答
        </h2>
        <p className="mt-3 text-sm text-slate-600">
          回答状況：
          <span className="font-semibold text-slate-800">
            {attendance
              ? attendanceStatusLabels[attendance.status]
              : "未回答"}
          </span>
        </p>
        {attendance?.comment && (
          <p className="mt-2 whitespace-pre-wrap break-words text-sm text-slate-600">
            コメント：{attendance.comment}
          </p>
        )}
        <AttendanceForm
          eventId={event.id}
          status={attendance?.status ?? null}
          comment={attendance?.comment ?? ""}
        />
      </section>

      {attendanceSummary && (
        <AttendanceSummary members={attendanceSummary} />
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        {event.createdById === member.id && (
          <>
            <Link
              href={`/schedule/${event.id}/edit`}
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-brand/20 transition hover:bg-brand-strong focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/20"
            >
              編集
            </Link>
            <DeleteScheduleButton eventId={event.id} />
          </>
        )}
        <Link
          href="/schedule"
          className="inline-flex min-h-11 items-center justify-center rounded-lg px-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/15"
        >
          スケジュール一覧へ戻る
        </Link>
      </div>
    </section>
  );
}
