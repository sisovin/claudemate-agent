"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateWithToolResults = exports.create = exports.getByThread = void 0;
var values_1 = require("convex/values");
var server_1 = require("./_generated/server");
var server_2 = require("convex/server");
// Get all messages for a thread
exports.getByThread = (0, server_1.query)({
    args: { threadId: values_1.v.id("threads") },
    handler: function (ctx, args) { return __awaiter(void 0, void 0, void 0, function () {
        var thread;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, ctx.db.get(args.threadId)];
                case 1:
                    thread = _a.sent();
                    if (!thread) {
                        throw new server_2.ConvexError("Thread not found");
                    }
                    return [4 /*yield*/, ctx.db
                            .query("messages")
                            .withIndex("by_thread_and_timestamp", function (q) {
                            return q.eq("threadId", args.threadId);
                        })
                            .order("asc")
                            .collect()];
                case 2: 
                // Get messages
                return [2 /*return*/, _a.sent()];
            }
        });
    }); },
});
// Create a new message in a thread
exports.create = (0, server_1.mutation)({
    args: {
        threadId: values_1.v.id("threads"),
        userId: values_1.v.string(),
        content: values_1.v.string(),
        role: values_1.v.union(values_1.v.literal("user"), values_1.v.literal("assistant")),
        metadata: values_1.v.optional(values_1.v.any()),
        toolCalls: values_1.v.optional(values_1.v.array(values_1.v.any())),
        toolResults: values_1.v.optional(values_1.v.array(values_1.v.any())),
    },
    handler: function (ctx, args) { return __awaiter(void 0, void 0, void 0, function () {
        var thread;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, ctx.db.get(args.threadId)];
                case 1:
                    thread = _a.sent();
                    if (!thread) {
                        throw new server_2.ConvexError("Thread not found");
                    }
                    // Update thread's updatedAt
                    return [4 /*yield*/, ctx.db.patch(args.threadId, { updatedAt: Date.now() })];
                case 2:
                    // Update thread's updatedAt
                    _a.sent();
                    return [4 /*yield*/, ctx.db.insert("messages", {
                            threadId: args.threadId,
                            userId: args.userId,
                            content: args.content,
                            role: args.role,
                            createdAt: Date.now(),
                            metadata: args.metadata,
                            toolCalls: args.toolCalls,
                            toolResults: args.toolResults,
                        })];
                case 3: 
                // Create new message
                return [2 /*return*/, _a.sent()];
            }
        });
    }); },
});
// Update a message with tool results
exports.updateWithToolResults = (0, server_1.mutation)({
    args: {
        messageId: values_1.v.id("messages"),
        toolResults: values_1.v.array(values_1.v.any()),
    },
    handler: function (ctx, args) { return __awaiter(void 0, void 0, void 0, function () {
        var message;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, ctx.db.get(args.messageId)];
                case 1:
                    message = _a.sent();
                    if (!message) {
                        throw new server_2.ConvexError("Message not found");
                    }
                    return [4 /*yield*/, ctx.db.patch(args.messageId, {
                            toolResults: args.toolResults,
                        })];
                case 2: 
                // Update the message with tool results
                return [2 /*return*/, _a.sent()];
            }
        });
    }); },
});
