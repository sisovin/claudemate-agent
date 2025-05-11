"use server";

import { WorkOS } from "@workos-inc/node";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// Initialize WorkOS client
const workos = new WorkOS(process.env.WORKOS_API_KEY || "");
const clientId = process.env.WORKOS_CLIENT_ID || "";

// Helper function to generate OAuth URL
export async function getAuthorizationUrl(
  provider: "GoogleOAuth" | "GitHubOAuth" = "GoogleOAuth",
  mode: "signup" | "login" = "signup"
) {
  const redirectUri =
    process.env.WORKOS_REDIRECT_URI || "http://localhost:3000/auth/callback";

  // Generate the base auth URL
  const authUrl = await workos.userManagement.getAuthorizationUrl({
    provider,
    clientId,
    redirectUri,
  });

  // Append the mode as a URL parameter to track intent
  return `${authUrl}&mode=${mode}`;
}

// Exchange authorization code for user profile
export async function authenticateUser(code: string) {
  try {
    const { user } = await workos.userManagement.authenticateWithCode({
      code,
      clientId,
    });

    return user;
  } catch (error) {
    console.error("Authentication error:", error);
    throw new Error("Failed to authenticate user");
  }
}

// Server-side functions for cookie management
export async function setUserSession(userId: string) {
  const cookiesStore = await cookies();
  cookiesStore.set("user_session", userId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7, // 1 week
    path: "/",
  });
}
// Get the current user session
export async function getUserSession() {
  const cookiesStore = await cookies();
  return cookiesStore.get("user_session")?.value;
}
// Clear user session on the server (for server actions)
export async function clearUserSessionServer() {
  const cookiesStore = await cookies();
  cookiesStore.delete("user_session");
}
// Middleware to protect routes
export async function requireAuth() {
  const session = await getUserSession();
  if (!session) {
    redirect("/");
  }
  return session;
}

// Redirect if user is already authenticated
export async function redirectIfAuthenticated() {
  const session = await getUserSession();
  if (session) {
    redirect("/dashboard");
  }
}
