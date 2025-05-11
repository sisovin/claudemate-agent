"use client";

import { useAuth } from "@/hooks/use-auth";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect } from "react";

interface AuthGuardProps {
  children: React.ReactNode;
  fallbackUrl?: string;
}

/**
 * Client-side auth guard component
 * Redirects to login if user is not authenticated
 */
export default function AuthGuard({
  children,
  fallbackUrl = "/login",
}: AuthGuardProps) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Only redirect once the auth state is confirmed
    if (!isLoading && !isAuthenticated) {
      // Store the page they tried to visit
      sessionStorage.setItem("redirectAfterLogin", pathname);
      router.push(fallbackUrl);
    }
  }, [isAuthenticated, isLoading, router, fallbackUrl, pathname]);

  // Show nothing while loading
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  // If authenticated, show the protected content
  return isAuthenticated ? <>{children}</> : null;
}
