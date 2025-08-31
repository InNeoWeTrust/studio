
'use server';
/**
 * @fileOverview An AI flow to find and rank educational opportunities.
 * 
 * - findOpportunities - A function that returns a personalized list of opportunities.
 * - FindOpportunitiesInput - The input type for the findOpportunities function.
 * - FindOpportunitiesOutput - The return type for the findOpportunities function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import type { Scholarship } from '@/lib/education-data';

// Using a simplified schema for the flow, as the full Scholarship type is complex
const OpportunitySchema = z.object({
    id: z.string(),
    title: z.string(),
    description: z.string(),
    category: z.string(),
    organization: z.string(),
    amount: z.number(),
    deadlineMonths: z.number(),
    tags: z.array(z.string()),
    url: z.string(),
    location: z.string(),
});

const FindOpportunitiesInputSchema = z.object({
  userProfile: z.object({
    educationLevel: z.string().optional().describe("The user's current education level (e.g., High School, Undergraduate, Graduate)."),
    fieldOfStudy: z.string().optional().describe("The user's field of study (e.g., Computer Science, Arts, Healthcare)."),
    location: z.string().optional().describe("The user's location (e.g., California, New York)."),
  }).describe("The user's profile information."),
  allOpportunities: z.array(OpportunitySchema).describe("The complete list of all available scholarships, grants, and other opportunities."),
});
export type FindOpportunitiesInput = z.infer<typeof FindOpportunitiesInputSchema>;

const FindOpportunitiesOutputSchema = z.object({
  recommended: z.array(OpportunitySchema).describe("A list of all provided opportunities, re-ranked by relevance to the user's profile. The full list must be returned, just in a different order."),
});
export type FindOpportunitiesOutput = z.infer<typeof FindOpportunitiesOutputSchema>;


const findOpportunitiesPrompt = ai.definePrompt({
    name: 'findOpportunitiesPrompt',
    system: `You are an expert AI guidance counselor for the Voz app. Your task is to help users find the most relevant educational opportunities based on their profile.

    1.  **Analyze the User Profile**: Review the user's education level, field of study, and location.
    2.  **Evaluate Opportunities**: Go through the entire list of provided opportunities.
    3.  **Rank by Relevance**: Your primary goal is to rank the opportunities from most to least relevant.
        *   **High Priority**: Opportunities that directly match the user's field of study, education level, and location should be ranked highest.
        *   **Medium Priority**: Opportunities that match some, but not all, of the user's criteria (e.g., correct field but different location, or correct location but broader field).
        *   **Low Priority**: General opportunities that are not specific to the user's profile but might still be of interest.
    4.  **Return the Ranked List**: Return the full list of opportunities, sorted according to your ranking. Do not filter any out, just reorder them. The most relevant items must come first.
    `,
    input: { schema: FindOpportunitiesInputSchema },
    output: { schema: FindOpportunitiesOutputSchema },
    prompt: `
        User Profile:
        - Education Level: {{{userProfile.educationLevel}}}
        - Field of Study: {{{userProfile.fieldOfStudy}}}
        - Location: {{{userProfile.location}}}

        All Available Opportunities (JSON):
        {{{json allOpportunities}}}

        Please re-rank these opportunities based on the user's profile and return the full, sorted list in the 'recommended' field.
    `,
});


export async function findOpportunities(input: FindOpportunitiesInput): Promise<FindOpportunitiesOutput> {
  const llmResponse = await findOpportunitiesPrompt(input);
  // Ensure we return the original data if the LLM fails or returns an empty list
  if (!llmResponse.output || llmResponse.output.recommended.length === 0) {
    return { recommended: input.allOpportunities as Scholarship[] };
  }
  return llmResponse.output as FindOpportunitiesOutput;
}
