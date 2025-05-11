"use client";

import { useAuthRedirect } from "@/lib/auth";
import { Button } from "@/ui/button";
import Link from "next/link";
import { ModeToggle } from "./ModeToggle";
import UserAvatar from "./UserAvatar";

export default function Header() {
  const { handleSignOut } = useAuthRedirect();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex">
          <Link href="/dashboard" className="flex items-center space-x-2">
            <span className="font-bold sm:inline-block">Claude Mate Agent</span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-2">
            <ModeToggle />
            <UserAvatar />
            <Button variant="outline" size="sm" onClick={handleSignOut}>
              Sign Out
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
