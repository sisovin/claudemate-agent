import ChatWindow from "@/app/dashboard/components/ChatWindow";
import Header from "@/components/Header";
import { requireAuth } from "@/lib/auth";

export default async function DashboardPage() {
  // Make sure the user is authenticated and await the Promise
  const userId = await requireAuth();

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container max-w-6xl mx-auto p-4">
        <div className="rounded-lg border bg-card text-card-foreground shadow overflow-hidden">
          <ChatWindow userId={userId} />
        </div>
      </main>
      <footer className="border-t py-4 text-center text-sm text-gray-500">
        <div className="container mx-auto">© 2025 Claude Mate Agent</div>
      </footer>
    </div>
  );
}
