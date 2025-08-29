
/**
 * @fileOverview Schemas and types for the support chatbot.
 * 
 * - ChatInputSchema - The Zod schema for the chat function's input.
 * - ChatInput - The TypeScript type for the chat function's input.
 * - ChatOutputSchema - The Zod schema for the chat function's output.
 * - ChatOutput - The TypeScript type for the chat function's output.
 */

import {z} from 'zod';

export const ChatInputSchema = z.object({
  message: z.string().describe("The user's message to the chatbot."),
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string(),
  })).optional().describe('The previous conversation history.'),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;

export const ChatOutputSchema = z.object({
  response: z.string().describe("The chatbot's response to the user."),
});
export type ChatOutput = z.infer<typeof ChatOutputSchema>;
