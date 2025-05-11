"use client";

import * as ToastPrimitives from "@radix-ui/react-toast";
import { type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils";
import { toastVariants, ToastProvider, ToastViewport } from "./toast";

// Toaster component that wraps children with ToastProvider and renders ToastViewport
const Toaster = ({ children }: { children?: React.ReactNode }) => (
  <ToastProvider>
    {children}
    <ToastViewport />
  </ToastProvider>
);

export { Toaster };