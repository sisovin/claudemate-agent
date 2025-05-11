import { getAuthorizationUrl, redirectIfAuthenticated } from "@/lib/auth";
import HomeClient from "./components/HomeClient";

export default async function Home() {
  // Redirect if user is already logged in
  await redirectIfAuthenticated();

  // Get the OAuth URLs for Google and GitHub Sign-In with signup mode
  const googleSignupUrl = await getAuthorizationUrl("GoogleOAuth", "signup");
  const githubSignupUrl = await getAuthorizationUrl("GitHubOAuth", "signup");

  // Get the OAuth URLs for Google and GitHub Sign-In with login mode
  const googleLoginUrl = await getAuthorizationUrl("GoogleOAuth", "login");
  const githubLoginUrl = await getAuthorizationUrl("GitHubOAuth", "login");

  return (
    <HomeClient
      googleAuthUrl={googleSignupUrl}
      githubAuthUrl={githubSignupUrl}
      googleLoginUrl={googleLoginUrl}
      githubLoginUrl={githubLoginUrl}
    />
  );
}
