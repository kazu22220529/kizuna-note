
import { LoginForm } from "./login-form";
import { AuthPageLayout } from "@/components/auth/auth-ui";

export default function LoginPage() {
  return (
    <AuthPageLayout
      title="おかえりなさい"
      description="チーム専用アプリにログイン"
    >
      <LoginForm />
    </AuthPageLayout>
  );
}
