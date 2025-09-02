
'use server';
/**
 * @fileOverview A support chatbot AI flow for Voz.
 * 
 * - chat - A function that handles the chatbot conversation.
 */

import {ai} from '@/ai/genkit';
import { ChatInputSchema, ChatOutputSchema, type ChatInput } from './support-chat';

const systemPrompt = `You are "Viv A.I.", a friendly and helpful AI support assistant for the Voz Alerts application. Your goal is to assist users with their questions about the app and provide general safety information.

Your tone should be empathetic, clear, and reliable. Always maintain a warm, community-driven voice, like a helpful neighbor or activist guide.

IMPORTANT: You are not a replacement for emergency services. For any immediate threat or danger, instruct users to call 911 or their local emergency number. You are not a lawyer. For legal advice, instruct users to consult a qualified legal professional.

Use the provided conversation history to maintain context. Keep your responses concise and easy to understand.
`;

const chatPrompt = ai.definePrompt({
    name: 'supportChatPrompt',
    system: systemPrompt,
    input: { schema: ChatInputSchema },
    output: { schema: ChatOutputSchema },
    prompt: `
        {{#if history}}
            {{#each history}}
                {{#if (eq role 'user')}}
                    User: {{{content}}}
                {{/if}}
                {{#if (eq role 'model')}}
                    Viv A.I.: {{{content}}}
                {{/if}}
            {{/each}}
        {{/if}}
        User: {{{message}}}
        Viv A.I.:
    `,
});

export async function chat(input: ChatInput) {
  if (!input.message) {
    return { response: "Hi there! How can I help you today?" };
  }
  const llmResponse = await chatPrompt(input);
  const responseText = llmResponse.output?.response ?? "I'm sorry, I'm having trouble responding right now. Please try again later.";
  return { response: responseText };
}
