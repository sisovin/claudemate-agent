import { redirectIfAuthenticated } from "@/lib/auth";
import ForgotPasswordClient from "./ForgotPasswordForm";

export default async function ForgotPasswordPage() {
  // Redirect to dashboard if already logged in
  await redirectIfAuthenticated();

  return (
    <div className="min-h-screen flex items-center justify-center">
      <ForgotPasswordClient />
    </div>
  );
}
