"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentMember } from "@/lib/supabase/auth";
import { prisma } from "@/lib/prisma";
import { eventSchema } from "@/lib/validations/event";

export type ScheduleActionState = {
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

const uuidPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function createSchedule(
  _previousState: ScheduleActionState,
  formData: FormData
): Promise<ScheduleActionState> {
  const member = await getCurrentMember();

  if (!member) {
    redirect("/member-required");
  }

  const parsed = eventSchema.safeParse({
    type: formData.get("type"),
    title: formData.get("title"),
    date: formData.get("date"),
    startTime: formData.get("startTime"),
    endTime: formData.get("endTime"),
    location: formData.get("location"),
    notes: formData.get("notes") ?? "",
  });

  if (!parsed.success) {
    return {
      error: "入力内容を確認してください。",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const { date, notes, ...eventData } = parsed.data;
  const eventDate = new Date(`${date}T00:00:00.000Z`);

  await prisma.event.create({
    data: {
      ...eventData,
      date: eventDate,
      notes: notes || null,
      createdById: member.id,
    },
  });

  revalidatePath("/schedule");
  redirect("/schedule");
}

export async function updateSchedule(
  _previousState: ScheduleActionState,
  formData: FormData
): Promise<ScheduleActionState> {
  const member = await getCurrentMember();

  if (!member) {
    redirect("/member-required");
  }

  const id = formData.get("id");

  if (typeof id !== "string" || !uuidPattern.test(id)) {
    return { error: "予定を更新できませんでした。入力内容を確認してください。" };
  }

  const parsed = eventSchema.safeParse({
    type: formData.get("type"),
    title: formData.get("title"),
    date: formData.get("date"),
    startTime: formData.get("startTime"),
    endTime: formData.get("endTime"),
    location: formData.get("location"),
    notes: formData.get("notes") ?? "",
  });

  if (!parsed.success) {
    return {
      error: "入力内容を確認してください。",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const { date, notes, ...eventData } = parsed.data;
  const result = await prisma.event.updateMany({
    where: {
      id,
      createdById: member.id,
    },
    data: {
      ...eventData,
      date: new Date(`${date}T00:00:00.000Z`),
      notes: notes || null,
    },
  });

  if (result.count !== 1) {
    return {
      error: "予定を更新できませんでした。権限または予定をご確認ください。",
    };
  }

  revalidatePath("/schedule");
  revalidatePath(`/schedule/${id}`);
  revalidatePath(`/schedule/${id}/edit`);
  redirect(`/schedule/${id}`);
}

export async function deleteSchedule(
  _previousState: ScheduleActionState,
  formData: FormData
): Promise<ScheduleActionState> {
  const member = await getCurrentMember();

  if (!member) {
    redirect("/member-required");
  }

  const id = formData.get("id");

  if (typeof id !== "string" || !uuidPattern.test(id)) {
    return {
      error: "予定を削除できませんでした。対象を確認してください。",
    };
  }

  const result = await prisma.event.deleteMany({
    where: {
      id,
      createdById: member.id,
    },
  });

  if (result.count !== 1) {
    return {
      error: "予定を削除できませんでした。権限または予定をご確認ください。",
    };
  }

  revalidatePath("/schedule");
  revalidatePath(`/schedule/${id}`);
  redirect("/schedule");
}
