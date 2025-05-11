"use client";

import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/ui/button";
import { Loader2, SendIcon } from "lucide-react";
import React, { useEffect, useRef } from "react";

interface InputBarProps {
  onSubmit: (message: string) => void;
  disabled?: boolean;
  value: string;
  onChange: (value: string) => void;
}

export default function InputBar({
  onSubmit,
  disabled = false,
  value,
  onChange,
}: InputBarProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim() && !disabled) {
      onSubmit(value.trim());
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [value]);

  return (
    <form onSubmit={handleSubmit} className="border-t p-4 bg-background">
      <div className="flex gap-2">
        <Textarea
          ref={textareaRef}
          className="flex-1 min-h-[40px] resize-none max-h-[200px] message-input"
          placeholder="Type your message..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          rows={1}
        />
        <Button type="submit" size="icon" disabled={disabled || !value.trim()}>
          {disabled ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <SendIcon className="h-4 w-4" />
          )}
        </Button>
      </div>
      <div className="text-xs text-center mt-2 text-muted-foreground">
        Claude 3.7 Sonnet can analyze text and write emails. Try asking about
        these capabilities!
      </div>
    </form>
  );
}
