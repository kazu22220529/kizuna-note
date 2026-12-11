"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireOperator } from "@/lib/auth/authorization";

const memberRoleSchema = z.object({
  memberId: z.string().uuid(),
  role: z.enum(["operator", "parent"]),
});

type RoleUpdateResult =
  | "updated"
  | "unchanged"
  | "missing"
  | "last-operator"
  | "forbidden"
  | "conflict";

function isSerializationConflict(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === "P2034"
  );
}

export async function updateMemberRole(formData: FormData) {
  const operator = await requireOperator();
  const parsed = memberRoleSchema.safeParse({
    memberId: formData.get("memberId"),
    role: formData.get("role"),
  });

  if (!parsed.success) {
    redirect("/admin/members?notice=invalid");
  }

  const { memberId, role } = parsed.data;
  let result: RoleUpdateResult;

  try {
    result = await prisma.$transaction(
      async (transaction) => {
        const currentOperator = await transaction.member.findUnique({
          where: { id: operator.id },
          select: { role: true },
        });

        if (currentOperator?.role !== "operator") {
          return "forbidden";
        }

        const target = await transaction.member.findUnique({
          where: { id: memberId },
          select: { id: true, role: true },
        });

        if (!target) {
          return "missing";
        }

        if (target.role === role) {
          return "unchanged";
        }

        if (target.role === "operator" && role === "parent") {
          const operatorCount = await transaction.member.count({
            where: { role: "operator" },
          });

          if (operatorCount <= 1) {
            return "last-operator";
          }
        }

        const update = await transaction.member.updateMany({
          where: {
            id: target.id,
            role: target.role,
          },
          data: { role },
        });

        return update.count === 1 ? "updated" : "conflict";
      },
      { isolationLevel: "Serializable" }
    );
  } catch (error) {
    if (isSerializationConflict(error)) {
      redirect("/admin/members?notice=conflict");
    }

    throw error;
  }

  if (result === "updated") {
    revalidatePath("/admin/members");
    revalidatePath("/schedule");
    redirect("/admin/members?notice=updated");
  }

  if (result === "unchanged") {
    redirect("/admin/members?notice=unchanged");
  }

  if (result === "missing") {
    redirect("/admin/members?notice=missing");
  }

  if (result === "last-operator") {
    redirect("/admin/members?notice=last-operator");
  }

  if (result === "forbidden") {
    redirect("/admin/members?notice=forbidden");
  }

  redirect("/admin/members?notice=conflict");
}
