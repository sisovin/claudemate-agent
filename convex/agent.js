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
exports.processMessage = void 0;
var server_1 = require("./_generated/server");
var values_1 = require("convex/values");
// Agent action to process message with Claude
exports.processMessage = (0, server_1.action)({
    args: {
        threadId: values_1.v.id("threads"),
        userId: values_1.v.string(),
        message: values_1.v.string(),
    },
    handler: function (ctx, args) { return __awaiter(void 0, void 0, void 0, function () {
        var messages, userMessageId, apiKey, assistantMessageId, toolCalls, toolResults, finalResponse, error_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, ctx.runQuery("messages.getByThread", {
                        threadId: args.threadId,
                    })];
                case 1:
                    messages = _a.sent();
                    return [4 /*yield*/, ctx.runMutation("messages.create", {
                            threadId: args.threadId,
                            userId: args.userId,
                            content: args.message,
                            role: "user",
                        })];
                case 2:
                    userMessageId = _a.sent();
                    apiKey = process.env.ANTHROPIC_API_KEY;
                    if (!apiKey) {
                        throw new Error("ANTHROPIC_API_KEY is not set");
                    }
                    _a.label = 3;
                case 3:
                    _a.trys.push([3, 12, , 14]);
                    // We would use Anthropic SDK here but for now just simulate the response
                    // This would be replaced with actual Claude API call in production
                    // Simulate thinking time
                    return [4 /*yield*/, new Promise(function (resolve) { return setTimeout(resolve, 1000); })];
                case 4:
                    // We would use Anthropic SDK here but for now just simulate the response
                    // This would be replaced with actual Claude API call in production
                    // Simulate thinking time
                    _a.sent();
                    return [4 /*yield*/, ctx.runMutation("messages.create", {
                            threadId: args.threadId,
                            userId: args.userId,
                            content: "I'm processing your request...",
                            role: "assistant",
                        })];
                case 5:
                    assistantMessageId = _a.sent();
                    toolCalls = null;
                    toolResults = null;
                    if (!(args.message.toLowerCase().includes("analyze") ||
                        args.message.toLowerCase().includes("email"))) return [3 /*break*/, 9];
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
                    }
                    if (!(toolCalls && toolResults)) return [3 /*break*/, 8];
                    return [4 /*yield*/, ctx.runMutation("messages.updateWithToolResults", {
                            messageId: assistantMessageId,
                            toolResults: toolResults,
                        })];
                case 6:
                    _a.sent();
                    finalResponse = toolResults[0].toolName === "analyzeMessage"
                        ? "I've analyzed your message and found:\n- Sentiment: ".concat(toolResults[0].toolResult.sentiment, "\n- Key topics: ").concat(toolResults[0].toolResult.keyTopics.join(", "), "\n- Language complexity: ").concat(toolResults[0].toolResult.languageComplexity)
                        : "I've drafted an email for you:\n\n**Subject:** ".concat(toolResults[0].toolResult.subject, "\n\n").concat(toolResults[0].toolResult.body);
                    // Update the assistant message with the final response
                    return [4 /*yield*/, ctx.runMutation("messages.create", {
                            threadId: args.threadId,
                            userId: args.userId,
                            content: finalResponse,
                            role: "assistant",
                            toolCalls: toolCalls,
                            toolResults: toolResults,
                        })];
                case 7:
                    // Update the assistant message with the final response
                    _a.sent();
                    _a.label = 8;
                case 8: return [3 /*break*/, 11];
                case 9: 
                // Standard response without tool use
                return [4 /*yield*/, ctx.runMutation("messages.create", {
                        threadId: args.threadId,
                        userId: args.userId,
                        content: "I'm Claude, your intelligent assistant. How can I help you today?",
                        role: "assistant",
                    })];
                case 10:
                    // Standard response without tool use
                    _a.sent();
                    _a.label = 11;
                case 11: return [2 /*return*/, { success: true }];
                case 12:
                    error_1 = _a.sent();
                    console.error("Error processing message with Claude:", error_1);
                    // Create error message
                    return [4 /*yield*/, ctx.runMutation("messages.create", {
                            threadId: args.threadId,
                            userId: args.userId,
                            content: "I'm sorry, I encountered an error processing your request. Please try again later.",
                            role: "assistant",
                        })];
                case 13:
                    // Create error message
                    _a.sent();
                    return [2 /*return*/, { success: false, error: "Failed to process message with Claude" }];
                case 14: return [2 /*return*/];
            }
        });
    }); },
});
