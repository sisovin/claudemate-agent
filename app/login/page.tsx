import { getAuthorizationUrl, redirectIfAuthenticated } from "@/lib/auth";
import LoginClient from "./LoginClient";

export default async function LoginPage() {
  // Redirect to dashboard if already logged in
  await redirectIfAuthenticated();

  // Get OAuth URLs
  const googleAuthUrl = await getAuthorizationUrl("GoogleOAuth", "login");
  const githubAuthUrl = await getAuthorizationUrl("GitHubOAuth", "login");

  return (
    <div className="min-h-screen flex items-center justify-center">
      <LoginClient 
        googleAuthUrl={googleAuthUrl} 
        githubAuthUrl={githubAuthUrl} 
      />
    </div>
  );
}
