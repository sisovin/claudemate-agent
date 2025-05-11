import { z } from "zod";
import { createChatCompletion } from "./claude";

// Define tool schemas with Zod for type safety and validation
const analyzeMessageSchema = z.object({
  text: z.string().describe("The text to analyze"),
});

const writeEmailSchema = z.object({
  subject: z.string().describe("The subject of the email"),
  content: z.string().describe("The main content/purpose of the email"),
  tone: z.enum(["formal", "casual", "professional"]).default("professional"),
});

// Type definitions based on schemas
type AnalyzeMessageInput = z.infer<typeof analyzeMessageSchema>;
type WriteEmailInput = z.infer<typeof writeEmailSchema>;

// Tool implementations
export async function analyzeMessage(input: AnalyzeMessageInput) {
  try {
    const messages = [
      {
        role: "user",
        content: `Analyze the following text and provide insights about its sentiment, key topics, intent, and any actionable items:\n\n${input.text}`,
      },
    ];

    const response = await createChatCompletion(messages, { temperature: 0.1 });

    const firstContent = response.content[0];
    const analysis =
      firstContent &&
      typeof firstContent === "object" &&
      "text" in firstContent &&
      typeof firstContent.text === "string"
        ? firstContent.text
        : "";

    return {
      analysis,
      sentiment: determineSentiment(input.text),
      keyTopics: extractKeywords(input.text),
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    console.error("Error in analyzeMessage tool:", error);
    throw new Error(`Failed to analyze message: ${error}`);
  }
}

export async function writeEmail(input: WriteEmailInput) {
  try {
    const messages = [
      {
        role: "user",
        content: `Write a ${input.tone} email with the subject: "${input.subject}". 
        The email should cover the following content: ${input.content}
        Format the email with proper greeting, body paragraphs, and closing.`,
      },
    ];

    const response = await createChatCompletion(messages, { temperature: 0.7 });

    const firstContent = response.content[0];
    const emailText =
      firstContent &&
      typeof firstContent === "object" &&
      "text" in firstContent &&
      typeof firstContent.text === "string"
        ? firstContent.text
        : "";

    return {
      emailText,
      subject: input.subject,
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    console.error("Error in writeEmail tool:", error);
    throw new Error(`Failed to write email: ${error}`);
  }
}

// Helper functions
function determineSentiment(text: string): "positive" | "negative" | "neutral" {
  // Simple sentiment analysis - would be more sophisticated in production
  const positiveWords = [
    "great",
    "good",
    "excellent",
    "happy",
    "pleased",
    "wonderful",
    "awesome",
  ];
  const negativeWords = [
    "bad",
    "terrible",
    "awful",
    "sad",
    "unhappy",
    "disappointed",
    "frustrated",
  ];

  const lowerText = text.toLowerCase();
  let positiveCount = 0;
  let negativeCount = 0;

  positiveWords.forEach((word) => {
    if (lowerText.includes(word)) positiveCount++;
  });

  negativeWords.forEach((word) => {
    if (lowerText.includes(word)) negativeCount++;
  });

  if (positiveCount > negativeCount) return "positive";
  if (negativeCount > positiveCount) return "negative";
  return "neutral";
}

function extractKeywords(text: string): string[] {
  // Simple keyword extraction - would be more sophisticated in production
  const words = text
    .toLowerCase()
    .replace(/[^\w\s]/g, "")
    .split(/\s+/);

  // Filter out common stopwords
  const stopwords = [
    "the",
    "and",
    "a",
    "to",
    "of",
    "in",
    "is",
    "it",
    "you",
    "that",
    "was",
    "for",
  ];
  const filteredWords = words.filter(
    (word) => !stopwords.includes(word) && word.length > 3
  );

  // Get frequency of each word
  const frequency: Record<string, number> = {};
  filteredWords.forEach((word) => {
    frequency[word] = (frequency[word] || 0) + 1;
  });

  // Sort by frequency and take top 5
  const sorted = Object.entries(frequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([word]) => word);

  return sorted;
}
