"use client";

import { useLanguage } from "@/app/providers/LanguageProvider";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { ModeToggle } from "@/components/ModeToggle";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import React, { useState } from "react";

export default function ForgotPasswordClient() {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // In a real app, you would handle the password reset request here
    setIsSubmitted(true);
    setIsSubmitting(false);
  };

  return (
    <div className="container flex flex-col items-center justify-center max-w-md py-12 space-y-6">
      <div className="flex items-center justify-end w-full gap-2">
        <LanguageSwitcher />
        <ModeToggle />
      </div>

      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-primary/90 rounded-full grid place-items-center">
          <span className="text-white font-bold">C</span>
        </div>
        <span className="font-semibold text-lg">{t("app.title")}</span>
      </div>

      <Card className="w-full">
        <CardHeader className="text-center">
          <CardTitle>{t("auth.forgotPassword") || "Forgot Password"}</CardTitle>
          <CardDescription>
            Enter your email address and we'll send you a link to reset your
            password
          </CardDescription>
        </CardHeader>

        {!isSubmitted ? (
          <>
            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email address</Label>{" "}
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setEmail(e.target.value)
                    }
                    required
                  />
                </div>
              </CardContent>
              <CardFooter className="flex flex-col space-y-4">
                <Button
                  type="submit"
                  className="w-full"
                  disabled={isSubmitting || !email}
                >
                  {isSubmitting ? "Sending..." : "Send Reset Link"}
                </Button>

                <div className="text-center text-sm">
                  <Link
                    href="/login"
                    className="text-muted-foreground hover:text-primary"
                  >
                    Back to login
                  </Link>
                </div>
              </CardFooter>
            </form>
          </>
        ) : (
          <CardContent className="space-y-4 text-center py-8">
            <div className="flex justify-center">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center text-green-500 dark:text-green-300 mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
              </div>
            </div>
            <p className="text-xl font-medium">Check your email</p>
            <p className="text-muted-foreground">
              We've sent a password reset link to{" "}
              <span className="font-medium">{email}</span>
            </p>
            <div className="mt-6">
              <Link
                href="/login"
                className="text-muted-foreground hover:text-primary"
              >
                Return to login
              </Link>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
