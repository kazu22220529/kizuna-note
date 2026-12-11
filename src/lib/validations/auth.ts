
import { z } from "zod";

export const signUpSchema = z.object({
  name: z.string().min(1, "名前を入力してください"),
  childName: z.string().min(1, "お子さまの名前を入力してください"),
  email: z.email("正しいメールアドレスを入力してください"),
  password: z.string().min(8, "パスワードは8文字以上で入力してください"),
  inviteCode: z.string().min(1, "招待コードを入力してください"),
});

export const signInSchema = z.object({
  email: z.email("正しいメールアドレスを入力してください"),
  password: z.string().min(1, "パスワードを入力してください"),
});
