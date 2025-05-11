"use client";

import { useToast } from "@/components/ui/use-toast";
import { useEffect, useRef, useState } from "react";
import InputBar from "./InputBar";
import MessageBubble from "./MessageBubble";

interface ChatWindowProps {
  userId: string;
}

export default function ChatWindow({ userId }: ChatWindowProps) {
  const [threadId, setThreadId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  // In a real app, we'd fetch the actual thread ID from Convex
  // For now, we'll use a mock ID
  useEffect(() => {
    // Mock thread creation/retrieval
    setThreadId("123456789");
  }, []);

  // Mock messages data
  const messages = [
    {
      _id: "1",
      role: "assistant",
      content: "Hello! How can I help you today?",
      createdAt: Date.now() - 1000 * 60 * 5,
    },
    {
      _id: "2",
      role: "user",
      content: "Can you help me analyze some text?",
      createdAt: Date.now() - 1000 * 60 * 4,
    },
    {
      _id: "3",
      role: "assistant",
      content:
        "I'd be happy to analyze text for you! Please share what you'd like me to analyze.",
      createdAt: Date.now() - 1000 * 60 * 3,
    },
  ];

  const [isProcessing, setIsProcessing] = useState(false);
  const [inputValue, setInputValue] = useState("");

  // Scroll to bottom when messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async (message: string) => {
    if (!threadId || !message.trim() || isProcessing) return;

    setIsProcessing(true);
    setInputValue("");

    try {
      // In a real app, we'd call Convex to process the message
      // api.agent.processMessage({ threadId, userId, message });

      // For now, just show a toast
      toast({
        title: "Message sent",
        description: "Claude is processing your message.",
      });

      // Simulate processing time
      setTimeout(() => {
        setIsProcessing(false);
      }, 2000);
    } catch (error) {
      console.error("Error sending message:", error);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b bg-muted/30">
        <h2 className="text-xl font-semibold">Chat with Claude</h2>
        <p className="text-sm text-muted-foreground">
          Claude is a helpful AI assistant powered by Claude 3.7 Sonnet
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 chat-window">
        {messages.map((message) => (
          <MessageBubble
            key={message._id}
            role={message.role}
            content={message.content}
            timestamp={new Date(message.createdAt)}
          />
        ))}
        {isProcessing && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="animate-pulse">Claude is thinking...</div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <InputBar
        onSubmit={handleSubmit}
        value={inputValue}
        onChange={setInputValue}
        disabled={isProcessing || !threadId}
      />
    </div>
  );
}
