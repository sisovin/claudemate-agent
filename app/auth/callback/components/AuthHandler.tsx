"use client";

import { authenticateUser, setUserSession } from "@/lib/auth";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function AuthHandler() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const code = searchParams.get("code");
  const [status, setStatus] = useState("Processing");
  useEffect(() => {
    async function processAuth() {
      if (!code) {
        router.push("/");
        return;
      }

      try {
        // Get the auth mode (signup or login) from URL parameters
        const mode = searchParams.get("mode") || "signup";

        setStatus(
          mode === "signup" ? "Creating your account..." : "Logging you in..."
        );

        // Exchange code for WorkOS user profile
        const user = await authenticateUser(code);

        if (!user || !user.id) {
          throw new Error("Failed to authenticate with WorkOS");
        }

        setStatus("Setting up your session...");
        // Store user info
        const workosId = user.id;

        // Set user session
        await setUserSession(workosId);

        // Redirect to dashboard
        setStatus("Redirecting to dashboard...");
        router.push("/dashboard");
      } catch (error) {
        console.error("Authentication error:", error);
        setStatus("Authentication failed. Redirecting...");
        router.push("/?error=authentication_failed");
      }
    }

    processAuth();
  }, [code, router]);

  return (
    <div className="text-center mt-4">
      <p>{status}</p>
    </div>
  );
}
