import { z } from "zod";

export const attendanceSchema = z.object({
  eventId: z.string().uuid("予定を確認できませんでした。"),
  status: z.enum(["attending", "absent", "undecided"], {
    error: "出欠状況を選択してください。",
  }),
  comment: z
    .string()
    .trim()
    .max(200, "コメントは200文字以内で入力してください。")
    .optional()
    .default(""),
});
