
import { SignupForm } from "./signup-form";
import { AuthPageLayout } from "@/components/auth/auth-ui";

export default function SignupPage() {
  return (
    <AuthPageLayout
      title="アカウントを作成"
      description="チーム専用アカウントを作成"
    >
      <SignupForm />
    </AuthPageLayout>
  );
}
