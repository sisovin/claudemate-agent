"use client";

import { getUserSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import React from "react";

interface AuthGuardProps {
  children: React.ReactNode;
}

export default function AuthGuard({ children }: AuthGuardProps) {
  const session = getUserSession();

  // Check if user is logged in
  if (!session) {
    redirect("/");
  }

  return <>{children}</>;
}
