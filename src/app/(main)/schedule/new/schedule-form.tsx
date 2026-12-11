"use client";

import { useActionState } from "react";
import Link from "next/link";
import {
  AuthField,
  AuthInput,
  AuthSubmitButton,
  authInputClassName,
} from "@/components/auth/auth-ui";
import {
  createSchedule,
  type ScheduleActionState,
} from "../actions";

const initialState: ScheduleActionState = {};

export function ScheduleForm() {
  const [state, formAction, isPending] = useActionState(
    createSchedule,
    initialState
  );

  return (
    <form action={formAction} className="space-y-5">
      <AuthField
        id="type"
        label="種別"
        error={state.fieldErrors?.type?.[0]}
      >
        <select
          id="type"
          name="type"
          required
          defaultValue=""
          aria-invalid={state.fieldErrors?.type?.[0] ? true : undefined}
          aria-describedby={
            state.fieldErrors?.type?.[0] ? "type-error" : undefined
          }
          className={authInputClassName}
        >
          <option value="" disabled>
            種別を選択してください
          </option>
          <option value="practice">練習</option>
          <option value="match">試合</option>
          <option value="meeting">ミーティング</option>
        </select>
      </AuthField>

      <AuthField
        id="title"
        label="タイトル"
        error={state.fieldErrors?.title?.[0]}
      >
        <AuthInput
          id="title"
          name="title"
          type="text"
          required
          placeholder="予定のタイトル"
          error={state.fieldErrors?.title?.[0]}
        />
      </AuthField>

      <AuthField
        id="date"
        label="日付"
        error={state.fieldErrors?.date?.[0]}
      >
        <AuthInput
          id="date"
          name="date"
          type="date"
          required
          error={state.fieldErrors?.date?.[0]}
        />
      </AuthField>

      <div className="grid gap-5 sm:grid-cols-2">
        <AuthField
          id="startTime"
          label="開始時刻"
          error={state.fieldErrors?.startTime?.[0]}
        >
          <AuthInput
            id="startTime"
            name="startTime"
            type="time"
            step={60}
            required
            error={state.fieldErrors?.startTime?.[0]}
          />
        </AuthField>

        <AuthField
          id="endTime"
          label="終了時刻"
          error={state.fieldErrors?.endTime?.[0]}
        >
          <AuthInput
            id="endTime"
            name="endTime"
            type="time"
            step={60}
            required
            error={state.fieldErrors?.endTime?.[0]}
          />
        </AuthField>
      </div>

      <AuthField
        id="location"
        label="場所"
        error={state.fieldErrors?.location?.[0]}
      >
        <AuthInput
          id="location"
          name="location"
          type="text"
          required
          placeholder="場所を入力"
          error={state.fieldErrors?.location?.[0]}
        />
      </AuthField>

      <AuthField
        id="notes"
        label="メモ（任意）"
        error={state.fieldErrors?.notes?.[0]}
      >
        <textarea
          id="notes"
          name="notes"
          rows={4}
          aria-invalid={state.fieldErrors?.notes?.[0] ? true : undefined}
          aria-describedby={
            state.fieldErrors?.notes?.[0] ? "notes-error" : undefined
          }
          className={`${authInputClassName} resize-y`}
          placeholder="補足があれば入力してください"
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

      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
        <Link
          href="/schedule"
          className="inline-flex min-h-11 items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/15"
        >
          キャンセル
        </Link>
        <div className="sm:w-48">
          <AuthSubmitButton pending={isPending} pendingLabel="登録中...">
            予定を登録
          </AuthSubmitButton>
        </div>
      </div>
    </form>
  );
}
