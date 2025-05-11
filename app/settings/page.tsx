import Header from "@/components/Header";
import { requireAuth } from "@/lib/auth";
import SettingsClient from "./SettingsClient";

export default async function SettingsPage() {
  // Ensure user is authenticated
  const userId = await requireAuth();

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <SettingsClient userId={userId} />
      </main>
    </div>
  );
}
