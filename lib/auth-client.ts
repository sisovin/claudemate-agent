"use client";

import { useRouter } from 'next/navigation';

// Client-side function to clear user session
export function clearUserSession() {
  // Using document.cookie to clear the cookie on the client side
  document.cookie = "user_session=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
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
