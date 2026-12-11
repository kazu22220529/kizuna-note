
"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import {
  signInSchema,
  signUpSchema,
} from "@/lib/validations/auth";

export type AuthActionState = {
  error?: string;
  success?: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

export async function signUp(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const parsed = signUpSchema.safeParse({
    name: formData.get("name"),
    childName: formData.get("childName"),
    email: formData.get("email"),
    password: formData.get("password"),
    inviteCode: formData.get("inviteCode"),
  });

  if (!parsed.success) {
    return {
      error: "入力内容を確認してください。",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const { name, childName, email, password, inviteCode } = parsed.data;

  if (!process.env.TEAM_INVITE_CODE) {
    return {
      error: "招待コードが設定されていません。管理者にお問い合わせください。",
    };
  }

  if (inviteCode !== process.env.TEAM_INVITE_CODE) {
    return {
      error: "招待コードが正しくありません。",
    };
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        name,
        child_name: childName,
      },
    },
  });

  if (error) {
    return {
      error: "新規登録に失敗しました。入力内容を確認してください。",
    };
  }

  return {
    success: "確認メールを送りました。メールのリンクを開くとログインできます。",
  };
}

export async function signIn(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const parsed = signInSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return {
      error: "メールアドレスとパスワードを確認してください。",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error) {
    if (error.code === "email_not_confirmed") {
      return {
        error: "メールアドレスの確認が完了していません。確認メールをご確認ください。",
      };
    }

    return {
      error: "ログインに失敗しました。入力内容を確認してください。",
    };
  }

  redirect("/");
}

export async function signOut() {
  const supabase = await createClient();

  await supabase.auth.signOut();

  redirect("/login");
}
