"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

// User profile type definition
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  initials: string;
}

// Client-side function to clear user session
export function clearUserSession() {
  // Using document.cookie to clear the cookie on the client side
  document.cookie =
    "user_session=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
}

// Hook to fetch the current user's profile
export function useUserProfile() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        // In a real app, this would be an API call to fetch the user's profile
        // For now, we'll mock the data
        await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate API delay

        // Mock user profile data
        const mockProfile: UserProfile = {
          id: "user-123",
          name: "Claude Mate",
          email: "user@claudemate.ai",
          avatarUrl: "",
          initials: "CM",
        };

        setProfile(mockProfile);
        setLoading(false);
      } catch (err) {
        setError(
          err instanceof Error ? err : new Error("Failed to fetch user profile")
        );
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  return { profile, loading, error };
}

// Client-side auth redirect
export function useAuthRedirect() {
  const router = useRouter();

  const handleSignOut = () => {
    clearUserSession();
    router.push("/");
  };

  return { handleSignOut };
}
