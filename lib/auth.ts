// This file re-exports functions from both server and client auth modules
// This helps maintain compatibility while separating server and client code

// Re-export server functions (these will only work in Server Components)
export {
  getAuthorizationUrl,
  authenticateUser,
  setUserSession,
  getUserSession,
  requireAuth,
  redirectIfAuthenticated,
} from "./auth-server";

// Re-export client functions (these will work in Client Components)
export {
  clearUserSession,
  useAuthRedirect,
  useUserProfile,
} from "./auth-client";

// Re-export types
export type { UserProfile } from "./auth-client";
