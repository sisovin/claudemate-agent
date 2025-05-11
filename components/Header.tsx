"use client";

import { useLanguage } from "@/app/providers/LanguageProvider";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useAuthRedirect } from "@/lib/auth";
import Link from "next/link";
import { ModeToggle } from "./ModeToggle";
import UserAvatar from "./UserAvatar";

export default function Header() {
  const { handleSignOut } = useAuthRedirect();
  const { t } = useLanguage();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex">
          <Link href="/dashboard" className="flex items-center space-x-2">
            <span className="font-bold sm:inline-block">{t("app.title")}</span>
          </Link>
        </div>
        <div className="flex-1 flex items-center">
          <nav className="flex items-center gap-4 ml-6">
            <Link
              href="/dashboard"
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              {t("nav.dashboard")}
            </Link>
          </nav>
        </div>
        <div className="flex items-center space-x-1 md:space-x-4">
          <LanguageSwitcher />
          <ModeToggle />
          <UserAvatar />
        </div>
      </div>
    </header>
  );
}
