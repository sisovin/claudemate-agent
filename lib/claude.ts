import { Anthropic } from "@anthropic-ai/sdk";
import { z } from "zod";

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || "", // Fallback for type safety
});

// Define the Claude model to use
const CLAUDE_MODEL = "claude-3-7-sonnet-20240620";

// Tool schemas
const analyzeMessageToolSchema = z.object({
  text: z.string().describe("The text message to analyze"),
});

const writeEmailToolSchema = z.object({
  topic: z.string().describe("The topic or purpose of the email"),
  style: z
    .enum(["casual", "professional", "friendly"])
    .describe("The tone of the email"),
});

// Tool definitions
export const tools = [
  {
    name: "analyzeMessage",
    description:
      "Analyzes a message for sentiment, key topics, and language complexity",
    parameters: analyzeMessageToolSchema,
    execute: async ({ text }: { text: string }) => {
      // This would typically involve more sophisticated analysis
      // For demo purposes, we'll use a simple implementation
      return {
        sentiment:
          text.includes("love") || text.includes("happy")
            ? "positive"
            : "neutral",
        keyTopics: text
          .split(" ")
          .filter((word) => word.length > 5)
          .slice(0, 3),
        languageComplexity: text.length > 100 ? "high" : "medium",
      };
    },
  },
  {
    name: "writeEmail",
    description: "Drafts an email based on a topic and desired style",
    parameters: writeEmailToolSchema,
    execute: async ({ topic, style }: { topic: string; style: string }) => {
      // In a real implementation, we would call Claude to generate this email
      // For demo purposes, we'll return a simplified response
      const greeting = style === "casual" ? "Hey there," : "Dear recipient,";
      const closing = style === "casual" ? "Cheers," : "Best regards,";

      return {
        subject: `Regarding ${topic}`,
        body: `${greeting}\n\nI'm writing to you about ${topic}.\n\n${closing}\nClaude`,
      };
    },
  },
];

// Function to create a chat completion with Claude
export async function createChatCompletion(
  messages: any[],
  options: { temperature?: number; toolChoice?: string } = {}
) {
  try {
    // Convert our tools to the format expected by the Anthropic API
    const toolDefinitions = tools.map((tool) => ({
      name: tool.name,
      description: tool.description,
      input_schema: {
        type: "object",
        properties: tool.parameters.shape,
        required: Object.keys(tool.parameters.shape),
      },
    }));

    // Create the API parameters
    const params = {
      model: CLAUDE_MODEL,
      messages,
      temperature: options.temperature || 0.7,
      max_tokens: 4000,
      system:
        "You are Claude, an AI assistant created by Anthropic to be helpful, harmless, and honest. You're helping users with their tasks and answering their questions with a friendly, professional tone.",
    };

    // Use type assertion to add tools to params because the current SDK version's types don't include tools
    const response = await anthropic.messages.create({
      ...params,
      tools: toolDefinitions,
      tool_choice: options.toolChoice
        ? { type: "tool", name: options.toolChoice }
        : "auto",
    } as any);

    return response;
  } catch (error) {
    console.error("Error creating chat completion:", error);
    throw error;
  }
}

// Execute a tool based on tool calls from Claude
export async function executeTools(toolCalls: any[]) {
  const results = [];

  for (const toolCall of toolCalls) {
    const tool = tools.find((t) => t.name === toolCall.name);
    if (!tool) {
      results.push({
        toolName: toolCall.name,
        toolResult: { error: `Tool "${toolCall.name}" not found` },
      });
      continue;
    }

    try {
      const result = await tool.execute(toolCall.input);
      results.push({
        toolName: toolCall.name,
        toolResult: result,
      });
    } catch (error) {
      results.push({
        toolName: toolCall.name,
        toolResult: { error: `Error executing tool: ${error}` },
      });
    }
  }

  return results;
}
