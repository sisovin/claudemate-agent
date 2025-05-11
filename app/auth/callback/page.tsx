import { Metadata } from "next";
import AuthHandler from "./components/AuthHandler";

export const metadata: Metadata = {
  title: "Authentication Callback",
  description: "Processing your authentication",
};

// Simplest possible server component with no props - avoids PageProps type issue
export default function AuthCallback() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Processing your login...</h1>
        <p>Please wait while we authenticate you.</p>
        <AuthHandler />
      </div>
    </div>
  );
}
