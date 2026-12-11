import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getCurrentMember } from "@/lib/supabase/auth";
import { prisma } from "@/lib/prisma";
import { ScheduleEditForm } from "./schedule-edit-form";

const uuidPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

type ScheduleEditPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ScheduleEditPage({
  params,
}: ScheduleEditPageProps) {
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
    },
  });

  if (!event) {
    notFound();
  }

  if (event.createdById !== member.id) {
    redirect(`/schedule/${id}`);
  }

  return (
    <section className="mx-auto w-full max-w-3xl">
      <header className="mb-8">
        <p className="text-sm font-medium text-brand">KizunaNote</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
          予定を編集
        </h1>
      </header>

      <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-8">
        <ScheduleEditForm
          event={{
            id: event.id,
            type: event.type,
            title: event.title,
            date: event.date.toISOString().slice(0, 10),
            startTime: event.startTime,
            endTime: event.endTime,
            location: event.location,
            notes: event.notes ?? "",
          }}
        />
      </div>

      <div className="mt-5">
        <Link
          href={`/schedule/${event.id}`}
          className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/15"
        >
          詳細へ戻る
        </Link>
      </div>
    </section>
  );
}
