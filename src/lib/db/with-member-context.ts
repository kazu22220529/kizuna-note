import "server-only";

import type { Member, Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";

const authUserIdPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export type MemberContextResult<Result> =
  | { status: "unauthenticated" }
  | { status: "member-not-found" }
  | { status: "success"; member: Member; result: Result };

export type MemberContextTransactionOptions = NonNullable<
  Prisma.PrismaClientOptions["transactionOptions"]
>;

/** Run database work only through the transaction client provided to the callback. */
export async function withMemberContext<Result>(
  callback: (
    transaction: Prisma.TransactionClient,
    member: Member
  ) => Promise<Result>,
  options?: MemberContextTransactionOptions
): Promise<MemberContextResult<Result>> {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  const authUserId = data?.claims?.sub;

  if (
    error ||
    typeof authUserId !== "string" ||
    !authUserIdPattern.test(authUserId)
  ) {
    return { status: "unauthenticated" };
  }

  return prisma.$transaction(
    async (transaction) => {
      const claimSettings = await transaction.$queryRaw<
        Array<{ claim_sub: string }>
      >`
        SELECT set_config(
          'request.jwt.claim.sub',
          ${authUserId},
          true
        ) AS claim_sub
      `;

      if (
        claimSettings.length !== 1 ||
        claimSettings[0].claim_sub !== authUserId
      ) {
        throw new Error("Failed to set the authenticated database context");
      }

      const member = await transaction.member.findUnique({
        where: { authUserId },
      });

      if (!member) {
        return { status: "member-not-found" };
      }

      const result = await callback(transaction, member);
      return { status: "success", member, result };
    },
    options
  );
}
