"use client";

import { useActionState } from "react";
import {
  AuthField,
  AuthSubmitButton,
  authInputClassName,
} from "@/components/auth/auth-ui";
import {
  saveAttendance,
  type AttendanceActionState,
} from "./attendance-actions";

const initialState: AttendanceActionState = {};

type AttendanceFormProps = {
  eventId: string;
  status: "attending" | "absent" | "undecided" | null;
  comment: string;
};

export function AttendanceForm({
  eventId,
  status,
  comment,
}: AttendanceFormProps) {
  const [state, formAction, isPending] = useActionState(
    saveAttendance,
    initialState
  );

  return (
    <form action={formAction} className="mt-5 space-y-5">
      <input type="hidden" name="eventId" value={eventId} />

      <AuthField
        id="attendance-status"
        label="出欠回答"
        error={state.fieldErrors?.status?.[0]}
      >
        <select
          id="attendance-status"
          name="status"
          required
          defaultValue={status ?? ""}
          aria-invalid={state.fieldErrors?.status?.[0] ? true : undefined}
          aria-describedby={
            state.fieldErrors?.status?.[0]
              ? "attendance-status-error"
              : undefined
          }
          className={authInputClassName}
        >
          <option value="" disabled>
            出欠状況を選択してください
          </option>
          <option value="attending">出席</option>
          <option value="absent">欠席</option>
          <option value="undecided">未定</option>
        </select>
      </AuthField>

      <AuthField
        id="attendance-comment"
        label="コメント（任意・200文字以内）"
        error={state.fieldErrors?.comment?.[0]}
      >
        <textarea
          id="attendance-comment"
          name="comment"
          rows={3}
          maxLength={200}
          defaultValue={comment}
          aria-invalid={state.fieldErrors?.comment?.[0] ? true : undefined}
          aria-describedby={
            state.fieldErrors?.comment?.[0]
              ? "attendance-comment-error"
              : undefined
          }
          className={`${authInputClassName} resize-y`}
          placeholder="必要であればコメントを入力してください"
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

      <div className="sm:w-48">
        <AuthSubmitButton pending={isPending} pendingLabel="保存中...">
          回答を保存
        </AuthSubmitButton>
      </div>
    </form>
  );
}
