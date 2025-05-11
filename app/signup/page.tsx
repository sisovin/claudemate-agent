import { getAuthorizationUrl, redirectIfAuthenticated } from "@/lib/auth";
import SignupClient from "./SignupClient";

export default async function SignupPage() {
  // Redirect to dashboard if already logged in
  await redirectIfAuthenticated();

  // Get OAuth URLs
  const googleAuthUrl = await getAuthorizationUrl("GoogleOAuth", "signup");
  const githubAuthUrl = await getAuthorizationUrl("GitHubOAuth", "signup");

  return (
    <div className="min-h-screen flex items-center justify-center">
      <SignupClient 
        googleAuthUrl={googleAuthUrl} 
        githubAuthUrl={githubAuthUrl} 
      />
    </div>
  );
}
