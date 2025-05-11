"use client";

import { formatDate } from "@/lib/utils";
import React from "react";

interface MessageBubbleProps {
  role: string;
  content: string;
  timestamp: Date;
  toolCalls?: any[];
  toolResults?: any[];
}

export default function MessageBubble({
  role,
  content,
  timestamp,
  toolCalls,
  toolResults,
}: MessageBubbleProps) {
  const isAI = role === "assistant";

  return (
    <div className={`flex ${isAI ? "justify-start" : "justify-end"}`}>
      <div
        className={`max-w-[80%] rounded-lg p-4 ${
          isAI ? "ai-message" : "user-message"
        }`}
      >
        <div className="flex items-center mb-1 gap-2">
          <span className="font-medium">{isAI ? "Claude" : "You"}</span>
          <span className="text-xs text-gray-500">{formatDate(timestamp)}</span>
        </div>

        <div className="prose dark:prose-invert max-w-none">
          {content.split("\n").map((line, i) => (
            <React.Fragment key={i}>
              {line}
              <br />
            </React.Fragment>
          ))}
        </div>

        {toolResults && toolResults.length > 0 && (
          <div className="mt-2 pt-2 border-t border-border text-sm">
            <div className="text-xs text-gray-500 mb-1">Tool Results:</div>
            {toolResults.map((result, index) => (
              <div key={index} className="bg-background/50 p-2 rounded text-xs">
                <div>
                  <strong>{result.toolName}</strong>
                </div>
                <pre className="whitespace-pre-wrap overflow-auto">
                  {JSON.stringify(result.toolResult, null, 2)}
                </pre>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
