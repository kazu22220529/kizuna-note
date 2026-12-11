"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentMember } from "@/lib/supabase/auth";
import { prisma } from "@/lib/prisma";
import { attendanceSchema } from "@/lib/validations/attendance";

export type AttendanceActionState = {
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

export async function saveAttendance(
  _previousState: AttendanceActionState,
  formData: FormData
): Promise<AttendanceActionState> {
  const member = await getCurrentMember();

  if (!member) {
    redirect("/member-required");
  }

  const parsed = attendanceSchema.safeParse({
    eventId: formData.get("eventId"),
    status: formData.get("status"),
    comment: formData.get("comment") ?? "",
  });

  if (!parsed.success) {
    return {
      error: "入力内容を確認してください。",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const { eventId, status, comment } = parsed.data;
  const event = await prisma.event.findUnique({
    where: { id: eventId },
    select: { id: true },
  });

  if (!event) {
    return { error: "予定が見つかりません。詳細画面から再度お試しください。" };
  }

  await prisma.attendance.upsert({
    where: {
      eventId_memberId: {
        eventId,
        memberId: member.id,
      },
    },
    create: {
      eventId,
      memberId: member.id,
      status,
      comment,
    },
    update: {
      status,
      comment,
    },
  });

  revalidatePath(`/schedule/${eventId}`);
  revalidatePath("/");
  redirect(`/schedule/${eventId}`);
}
