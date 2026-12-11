
"use client";

import { useActionState } from "react";
import Link from "next/link";
import { signIn, type AuthActionState } from "../actions";
import {
  AuthField,
  AuthInput,
  AuthSubmitButton,
} from "@/components/auth/auth-ui";
import { PasswordInput } from "@/components/auth/password-input";

const initialState: AuthActionState = {};

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(
    signIn,
    initialState
  );

  return (
    <form action={formAction} className="space-y-5">
      <AuthField
        id="email"
        label="メールアドレス"
        error={state.fieldErrors?.email?.[0]}
      >
        <AuthInput
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="example@email.com"
          error={state.fieldErrors?.email?.[0]}
        />
      </AuthField>

      <AuthField
        id="password"
        label="パスワード"
        error={state.fieldErrors?.password?.[0]}
      >
        <PasswordInput
          id="password"
          name="password"
          required
          autoComplete="current-password"
          placeholder="パスワードを入力"
          error={state.fieldErrors?.password?.[0]}
        />
      </AuthField>

      {state.error && (
        <p
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
        >
          {state.error}
        </p>
      )}

      <AuthSubmitButton pending={isPending} pendingLabel="ログイン中...">
        ログイン
      </AuthSubmitButton>

      <p className="text-center text-sm text-gray-600">
        アカウントをお持ちでない方は{" "}
        <Link
          href="/signup"
          className="font-semibold text-brand underline-offset-4 hover:underline"
        >
          新規登録
        </Link>
      </p>
    </form>
  );
}
