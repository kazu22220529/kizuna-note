"use client";

import { useActionState, type FormEvent } from "react";
import { deleteSchedule, type ScheduleActionState } from "../actions";

const initialState: ScheduleActionState = {};

type DeleteScheduleButtonProps = {
  eventId: string;
};

export function DeleteScheduleButton({
  eventId,
}: DeleteScheduleButtonProps) {
  const [state, formAction, isPending] = useActionState(
    deleteSchedule,
    initialState
  );

  function confirmDeletion(event: FormEvent<HTMLFormElement>) {
    if (!window.confirm("この予定を削除しますか？")) {
      event.preventDefault();
    }
  }

  return (
    <form action={formAction} onSubmit={confirmDeletion}>
      <input type="hidden" name="id" value={eventId} />
      <button
        type="submit"
        disabled={isPending}
        className="inline-flex min-h-11 items-center justify-center rounded-xl border border-rose-200 bg-white px-4 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-rose-200 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? "削除中..." : "削除"}
      </button>
      {state.error && (
        <p role="alert" className="mt-2 text-sm text-rose-700">
          {state.error}
        </p>
      )}
    </form>
  );
}
