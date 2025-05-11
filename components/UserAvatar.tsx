"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useEffect, useState } from "react";

export default function UserAvatar() {
  const [initials, setInitials] = useState("U");
  const [avatarUrl, setAvatarUrl] = useState("");

  // In a real app, we would fetch the user's profile from Convex
  useEffect(() => {
    // Mock user data
    setInitials("CM");
    setAvatarUrl(""); // No image, will use fallback
  }, []);

  return (
    <Avatar className="h-8 w-8">
      <AvatarImage src={avatarUrl} alt="User" />
      <AvatarFallback>{initials}</AvatarFallback>
    </Avatar>
  );
}
