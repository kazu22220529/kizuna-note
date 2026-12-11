
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

const expectedOperatorAuthUid = "639d372f-bbd6-4b5f-9632-311220b16f83";
const expectedProjectRef = "jcizlhxscmeymycmtboo";

function runtimeProjectMatchesExpected() {
  const environmentVariableName = "NEXT_PUBLIC_SUPABASE_URL";
  const supabaseUrl = process.env[environmentVariableName];

  if (!supabaseUrl) {
    return false;
  }

  try {
    const hostname = new URL(supabaseUrl).hostname;
    const projectRef = hostname.match(/^([a-z0-9]+)\.supabase\.co$/i)?.[1];
    return projectRef === expectedProjectRef;
  } catch {
    return false;
  }
}

export async function getCurrentMember() {
  console.info("[supabase-project-diagnostic]", {
    runtimeProjectMatchesExpected: runtimeProjectMatchesExpected(),
  });

  const supabase = await createClient();

  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims?.sub) {
    console.info("[auth-diagnostic] getCurrentMember", {
      claimsObtained: false,
      authUidMatchesExpected: false,
      memberFound: false,
      role: "unknown",
    });
    return null;
  }

  const authUserId = data.claims.sub;
  const authUidMatchesExpected =
    authUserId === expectedOperatorAuthUid;

  const member = await prisma.member.findUnique({
    where: {
      authUserId,
    },
  });

  const role =
    member?.role === "operator" || member?.role === "parent"
      ? member.role
      : "unknown";

  console.info("[auth-diagnostic] getCurrentMember", {
    claimsObtained: true,
    authUidMatchesExpected,
    memberFound: Boolean(member),
    role,
  });

  return member;
}
