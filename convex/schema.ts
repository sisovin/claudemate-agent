import { defineSchema, defineTable } from "./_generated/schema";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    name: v.string(),
    email: v.string(),
    profileImage: v.optional(v.string()),
    workosId: v.string(),
    lastLogin: v.number(),
  }).index("by_workos_id", ["workosId"]),

  threads: defineTable({
    name: v.string(),
    userId: v.string(),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_user", ["userId"]),

  messages: defineTable({
    threadId: v.id("threads"),
    userId: v.string(),
    content: v.string(),
    role: v.union(v.literal("user"), v.literal("assistant")),
    createdAt: v.number(),
    metadata: v.optional(v.any()),
    toolCalls: v.optional(v.array(v.any())),
    toolResults: v.optional(v.array(v.any())),
  })
    .index("by_thread", ["threadId"])
    .index("by_thread_and_timestamp", ["threadId", "createdAt"]),
});
