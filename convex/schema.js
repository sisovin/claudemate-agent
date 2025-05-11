"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var server_1 = require("convex/server");
var values_1 = require("convex/values");
exports.default = (0, server_1.defineSchema)({
    users: (0, server_1.defineTable)({
        name: values_1.v.string(),
        email: values_1.v.string(),
        profileImage: values_1.v.optional(values_1.v.string()),
        workosId: values_1.v.string(),
        lastLogin: values_1.v.number(),
    }).index("by_workos_id", ["workosId"]),
    threads: (0, server_1.defineTable)({
        name: values_1.v.string(),
        userId: values_1.v.string(),
        createdAt: values_1.v.number(),
        updatedAt: values_1.v.number(),
    }).index("by_user", ["userId"]),
    messages: (0, server_1.defineTable)({
        threadId: values_1.v.id("threads"),
        userId: values_1.v.string(),
        content: values_1.v.string(),
        role: values_1.v.union(values_1.v.literal("user"), values_1.v.literal("assistant")),
        createdAt: values_1.v.number(),
        metadata: values_1.v.optional(values_1.v.any()),
        toolCalls: values_1.v.optional(values_1.v.array(values_1.v.any())),
        toolResults: values_1.v.optional(values_1.v.array(values_1.v.any())),
    })
        .index("by_thread", ["threadId"])
        .index("by_thread_and_timestamp", ["threadId", "createdAt"]),
});
