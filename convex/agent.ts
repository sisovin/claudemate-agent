// @ts-ignore
import { mutation, query, action } from "./_generated/server.js";
import { v, ConvexError } from "convex/values";
import { Doc } from "./_generated/dataModel";
import { makeFunctionReference } from "convex/server";

// Create properly typed function references for the messages module
const api = {
  messages: {
    getByThread: makeFunctionReference<"query">("messages:getByThread"),
    create: makeFunctionReference<"mutation">("messages:create"),
    updateWithToolResults: makeFunctionReference<"mutation">(
      "messages:updateWithToolResults"
    ),
  },
};

// Define the agent types and tools
type ToolResult = {
  toolName: string;
  toolResult: any;
};

// Agent action to process message with Claude
export const processMessage = action({
  args: {
    threadId: v.id("threads"),
    userId: v.string(),
    message: v.string(),
  },
  // @ts-ignore - TypeScript has trouble with the ActionCtx type
  handler: async (ctx, args) => {
    // Get thread messages for context
    const messages = await ctx.runQuery(api.messages.getByThread, {
      threadId: args.threadId,
    });

    // Save the user message first
    const userMessageId = await ctx.runMutation(api.messages.create, {
      threadId: args.threadId,
      userId: args.userId,
      content: args.message,
      role: "user",
    });

    // Get the Claude API key from environment
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      throw new Error("ANTHROPIC_API_KEY is not set");
    }

    try {
      // We would use Anthropic SDK here but for now just simulate the response
      // This would be replaced with actual Claude API call in production

      // Simulate thinking time
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Generate an initial response
      const assistantMessageId = await ctx.runMutation(api.messages.create, {
        threadId: args.threadId,
        userId: args.userId,
        content: "I'm processing your request...",
        role: "assistant",
      });

      // Check if we need to use tools
      let toolCalls = null;
      let toolResults = null;

      if (
        args.message.toLowerCase().includes("analyze") ||
        args.message.toLowerCase().includes("email")
      ) {
        // Simulate tool call
        if (args.message.toLowerCase().includes("analyze")) {
          toolCalls = [
            {
              name: "analyzeMessage",
              input: { text: args.message },
            },
          ];

          // Simulate tool execution
          toolResults = [
            {
              toolName: "analyzeMessage",
              toolResult: {
                sentiment: "positive",
                keyTopics: ["Claude", "agent", "analysis"],
                languageComplexity: "medium",
              },
            },
          ];
        }

        if (args.message.toLowerCase().includes("email")) {
          toolCalls = [
            {
              name: "writeEmail",
              input: {
                topic: args.message,
                style: "professional",
              },
            },
          ];

          // Simulate tool execution
          toolResults = [
            {
              toolName: "writeEmail",
              toolResult: {
                subject: "Regarding Your Request",
                body: "Dear recipient,\n\nThank you for your message. I've prepared this email based on your request.\n\nBest regards,\nClaude",
              },
            },
          ];
        } // Update the message with tool calls and results
        if (toolCalls && toolResults) {
          await ctx.runMutation(api.messages.updateWithToolResults, {
            messageId: assistantMessageId,
            toolResults: toolResults,
          });

          // Generate final response with tool results
          const finalResponse =
            toolResults && toolResults[0]?.toolName === "analyzeMessage"
              ? `I've analyzed your message and found:\n- Sentiment: ${
                  toolResults[0]?.toolResult?.sentiment || "unknown"
                }\n- Key topics: ${
                  toolResults[0]?.toolResult?.keyTopics?.join(", ") || "none"
                }\n- Language complexity: ${
                  toolResults[0]?.toolResult?.languageComplexity || "unknown"
                }`
              : `I've drafted an email for you:\n\n**Subject:** ${toolResults?.[0]?.toolResult?.subject || "No Subject"}\n\n${toolResults?.[0]?.toolResult?.body || ""}`; // Update the assistant message with the final response
          await ctx.runMutation(api.messages.create, {
            threadId: args.threadId,
            userId: args.userId,
            content: finalResponse,
            role: "assistant",
            toolCalls: toolCalls,
            toolResults: toolResults,
          });
        }
      } else {
        // Standard response without tool use
        await ctx.runMutation(api.messages.create, {
          threadId: args.threadId,
          userId: args.userId,
          content:
            "I'm Claude, your intelligent assistant. How can I help you today?",
          role: "assistant",
        });
      }

      return { success: true };
    } catch (error) {
      console.error("Error processing message with Claude:", error); // Create error message
      await ctx.runMutation(api.messages.create, {
        threadId: args.threadId,
        userId: args.userId,
        content:
          "I'm sorry, I encountered an error processing your request. Please try again later.",
        role: "assistant",
      });

      return { success: false, error: "Failed to process message with Claude" };
    }
  },
});
