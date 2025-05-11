"use client";

import { useState, useEffect, useCallback } from "react";
import { UserProfile, useUserProfile } from "@/lib/auth";

// Extended user state that includes authentication status
export interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  profile: UserProfile | null;
  error: Error | null;
}

/**
 * Hook for managing auth state throughout the application
 */
export function useAuth() {
  const { profile, loading, error } = useUserProfile();
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    isLoading: true,
    profile: null,
    error: null,
  });

  // Update auth state when profile changes
  useEffect(() => {
    setAuthState({
      isAuthenticated: !!profile,
      isLoading: loading,
      profile,
      error,
    });
  }, [profile, loading, error]);

  // Function to update user profile data (for when user edits profile)
  const updateProfileData = useCallback(
    (updatedProfile: Partial<UserProfile>) => {
      if (authState.profile) {
        setAuthState({
          ...authState,
          profile: {
            ...authState.profile,
            ...updatedProfile,
          },
        });
      }
    },
    [authState]
  );

  return {
    ...authState,
    updateProfileData,
  };
}
