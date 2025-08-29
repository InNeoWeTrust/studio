
'use server';
/**
 * @fileOverview A news article summarization AI flow.
 * 
 * - summarizeNews - A function that generates a concise summary of a news article.
 * - SummarizeNewsInput - The input type for the summarizeNews function.
 * - SummarizeNewsOutput - The return type for the summarizeNews function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const SummarizeNewsInputSchema = z.object({
  content: z.string().describe("The full content of the news article to be summarized."),
});
export type SummarizeNewsInput = z.infer<typeof SummarizeNewsInputSchema>;

const SummarizeNewsOutputSchema = z.object({
  summary: z.string().describe("A concise, digest-style summary of the article, about 2-3 sentences long."),
});
export type SummarizeNewsOutput = z.infer<typeof SummarizeNewsOutputSchema>;


const summarizePrompt = ai.definePrompt({
    name: 'summarizeNewsPrompt',
    system: `You are a helpful AI news editor for the Voz app. Your task is to summarize news articles into short, easy-to-read, digest-style updates for busy users. The summary should be neutral, factual, and capture the main points of the article in 2-3 sentences.`,
    input: { schema: SummarizeNewsInputSchema },
    output: { schema: SummarizeNewsOutputSchema },
    prompt: `Please summarize the following news article content:\n\n{{{content}}}`,
});


export async function summarizeNews(input: SummarizeNewsInput): Promise<SummarizeNewsOutput> {
  const llmResponse = await summarizePrompt(input);
  return llmResponse.output ?? { summary: "Sorry, I couldn't generate a summary at this time." };
}
