"use client";

import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

interface GuestGuardProps {
  children: React.ReactNode;
  fallbackUrl?: string;
}

/**
 * Client-side guard for guest-only pages
 * Redirects to dashboard if user is already authenticated
 */
export default function GuestGuard({
  children,
  fallbackUrl = "/dashboard",
}: GuestGuardProps) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Redirect to dashboard if already authenticated
    if (!isLoading && isAuthenticated) {
      // Check if there's a stored redirect URL from a previous auth guard
      const redirectUrl = sessionStorage.getItem("redirectAfterLogin");
      if (redirectUrl) {
        sessionStorage.removeItem("redirectAfterLogin");
        router.push(redirectUrl);
      } else {
        router.push(fallbackUrl);
      }
    }
  }, [isAuthenticated, isLoading, router, fallbackUrl]);

  // Show nothing while loading
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  // If not authenticated, show the guest content
  return !isAuthenticated ? <>{children}</> : null;
}
