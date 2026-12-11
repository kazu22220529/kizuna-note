
"use client";

import { useActionState } from "react";
import Link from "next/link";
import { signUp, type AuthActionState } from "../actions";
import {
  AuthField,
  AuthInput,
  AuthSubmitButton,
} from "@/components/auth/auth-ui";
import { PasswordInput } from "@/components/auth/password-input";

const initialState: AuthActionState = {};

export function SignupForm() {
  const [state, formAction, isPending] = useActionState(
    signUp,
    initialState
  );

  if (state.success) {
    return (
      <div className="space-y-5 text-center">
        <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-6 font-medium text-emerald-800">
          {state.success}
        </p>
        <Link
          href="/login"
          className="inline-flex min-h-11 items-center justify-center font-semibold text-brand underline-offset-4 hover:underline"
        >
          ログイン画面へ戻る
        </Link>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      <AuthField
        id="name"
        label="保護者の名前"
        error={state.fieldErrors?.name?.[0]}
      >
        <AuthInput
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder="山田 太郎"
          error={state.fieldErrors?.name?.[0]}
        />
      </AuthField>

      <AuthField
        id="childName"
        label="子どもの名前"
        error={state.fieldErrors?.childName?.[0]}
      >
        <AuthInput
          id="childName"
          name="childName"
          type="text"
          required
          placeholder="山田 花子"
          error={state.fieldErrors?.childName?.[0]}
        />
      </AuthField>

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
        label="パスワード（8文字以上）"
        error={state.fieldErrors?.password?.[0]}
      >
        <PasswordInput
          id="password"
          name="password"
          required
          minLength={8}
          autoComplete="new-password"
          placeholder="8文字以上で入力"
          error={state.fieldErrors?.password?.[0]}
        />
      </AuthField>

      <AuthField
        id="inviteCode"
        label="チーム招待コード"
        error={state.fieldErrors?.inviteCode?.[0]}
      >
        <AuthInput
          id="inviteCode"
          name="inviteCode"
          type="text"
          required
          placeholder="招待コードを入力"
          error={state.fieldErrors?.inviteCode?.[0]}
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

      <AuthSubmitButton pending={isPending} pendingLabel="登録中...">
        新規登録
      </AuthSubmitButton>

      <p className="text-center text-sm text-gray-600">
        すでにアカウントをお持ちの方は{" "}
        <Link
          href="/login"
          className="font-semibold text-brand underline-offset-4 hover:underline"
        >
          ログイン
        </Link>
      </p>
    </form>
  );
}
