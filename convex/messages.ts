import { v, ConvexError } from "convex/values";// @ts-ignore
import { mutation, query, action, internalAction } from "./_generated/server.js";
import { Doc } from "./_generated/dataModel";

// Get all messages for a thread
export const getByThread = query({
  args: { threadId: v.id("threads") },
  // @ts-ignore - QueryCtx type cannot be directly imported
  handler: async (ctx, args) => {
    // Verify thread exists
    const thread = await ctx.db.get(args.threadId);
    if (!thread) {
      throw new ConvexError("Thread not found");
    } // Get messages
    return await ctx.db
      .query("messages")
      .withIndex(
        "by_thread_and_timestamp",
        (
          // @ts-ignore - Query builder parameter type
          q
        ) => q.eq("threadId", args.threadId)
      )
      .order("asc")
      .collect();
  },
});

// Create a new message in a thread
export const create = mutation({
  args: {
    threadId: v.id("threads"),
    userId: v.string(),
    content: v.string(),
    role: v.union(v.literal("user"), v.literal("assistant")),
    metadata: v.optional(v.any()),
    toolCalls: v.optional(v.array(v.any())),
    toolResults: v.optional(v.array(v.any())),
  },
  // @ts-ignore - MutationCtx type cannot be directly imported
  handler: async (ctx, args) => {
    // Verify thread exists
    const thread = await ctx.db.get(args.threadId);
    if (!thread) {
      throw new ConvexError("Thread not found");
    }

    // Update thread's updatedAt
    await ctx.db.patch(args.threadId, { updatedAt: Date.now() });

    // Create new message
    return await ctx.db.insert("messages", {
      threadId: args.threadId,
      userId: args.userId,
      content: args.content,
      role: args.role,
      createdAt: Date.now(),
      metadata: args.metadata,
      toolCalls: args.toolCalls,
      toolResults: args.toolResults,
    });
  },
});

// Update a message with tool results
export const updateWithToolResults = mutation({
  args: {
    messageId: v.id("messages"),
    toolResults: v.array(v.any()),
  },
  // @ts-ignore - MutationCtx type cannot be directly imported
  handler: async (ctx, args) => {
    // Get the message
    const message = await ctx.db.get(args.messageId);
    if (!message) {
      throw new ConvexError("Message not found");
    }

    // Update the message with tool results
    return await ctx.db.patch(args.messageId, {
      toolResults: args.toolResults,
    });
  },
});
