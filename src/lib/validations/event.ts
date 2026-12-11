import { z } from "zod";

const dateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "日付を入力してください")
  .refine((value) => {
    const date = new Date(`${value}T00:00:00.000Z`);
    return (
      Number.isFinite(date.getTime()) &&
      date.toISOString().slice(0, 10) === value
    );
  }, "実在する日付を入力してください");

const timeSchema = z
  .string()
  .regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/, "時刻を正しく入力してください");

export const eventSchema = z
  .object({
    type: z.enum(["practice", "match", "meeting"], {
      error: "種別を選択してください",
    }),
    title: z.string().trim().min(1, "タイトルを入力してください"),
    date: dateSchema,
    startTime: timeSchema,
    endTime: timeSchema,
    location: z.string().trim().min(1, "場所を入力してください"),
    notes: z.string().trim().optional(),
  })
  .superRefine(({ startTime, endTime }, context) => {
    if (startTime >= endTime) {
      context.addIssue({
        code: "custom",
        path: ["endTime"],
        message: "終了時刻は開始時刻より後にしてください",
      });
    }
  });
