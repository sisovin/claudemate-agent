import { ConvexReactClient } from "convex/react";

// Initialize the Convex client
export const convexClient = new ConvexReactClient(
  process.env.NEXT_PUBLIC_CONVEX_URL || ""
);

// Use this function to get the client in server components
export default function getConvexClient() {
  if (!convexClient) {
    throw new Error(
      "Convex client not initialized. Check NEXT_PUBLIC_CONVEX_URL in your .env.local"
    );
  }
  return convexClient;
}
