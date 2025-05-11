import { requireAuth } from "@/lib/auth";
import Header from "@/components/Header";
import ProfileClient from "./ProfileClient";

export default async function ProfilePage() {
  // Ensure user is authenticated
  const userId = await requireAuth();
  
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <ProfileClient userId={userId} />
      </main>
    </div>
  );
}
