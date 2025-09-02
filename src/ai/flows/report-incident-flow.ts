
'use server';
/**
 * @fileOverview An incident reporting AI agent for Voz.
 * 
 * - reportIncident - A function that handles the incident reporting conversation.
 * - ReportIncidentInput - The input type for the reportIncident function.
 * - ReportIncidentOutput - The return type for the reportIncident function.
 */

import { ai } from '@/ai/genkit';
import { createReport, type Report } from '@/lib/reports-service';
import { z } from 'zod';


// Input schema for the entire conversational flow
const ReportIncidentInputSchema = z.object({
  userId: z.string().describe("The user's unique ID."),
  message: z.string().describe("The user's message."),
  incidentType: z.enum(['Protest', 'ICE raid', 'Crime', 'Other']).describe("The type of incident being reported."),
  history: z.array(z.object({
    role: z.enum(['user', 'model', 'tool']),
    content: z.string(),
  })).optional().describe('The previous conversation history.'),
});
export type ReportIncidentInput = z.infer<typeof ReportIncidentInputSchema>;


// Output schema for each turn of the conversation
const ReportIncidentOutputSchema = z.object({
  response: z.string().describe("The chatbot's response to the user."),
});
type ReportIncidentOutput = z.infer<typeof ReportIncidentOutputSchema>;


// Tool schema for creating the report in the database
const CreateReportInputSchema = z.object({
    description: z.string().describe("A detailed description of the incident. This should be gathered from the user's conversation. It's important to have this before calling the tool."),
    location: z.string().describe("The location of the incident (e.g., address, cross-streets, or neighborhood). This should be gathered from the user's conversation. It's important to have this before calling the tool."),
});


const createIncidentReportTool = ai.defineTool(
    {
      name: 'createIncidentReport',
      description: 'Use this tool to finalize and save a user\'s incident report to the database. Only call this tool after you have collected a detailed description and a location for the incident from the user.',
      inputSchema: CreateReportInputSchema,
      outputSchema: z.string(),
    },
    async (input, context) => {
        const flowState = context.flow.state as ReportIncidentInput;
        
        const reportData: Omit<Report, 'id' | 'timestamp' | 'status'> = {
            userId: flowState.userId,
            type: flowState.incidentType,
            description: input.description,
            location: {
                address: input.location,
                // In a real app, we'd use a geocoding service here
                lat: 0, 
                lng: 0,
            },
        };

        const newReportId = await createReport(reportData);

        if (newReportId) {
            return `Report successfully filed with ID: ${newReportId}. Thank you for your contribution.`;
        }
        return 'There was an error saving the report. Please ask the user to try again.';
    }
);


const reportIncidentPrompt = ai.definePrompt({
    name: 'reportIncidentPrompt',
    system: `You are a calm, professional, and empathetic AI assistant for the Voz app, specializing in taking incident reports. Your goal is to guide the user through providing the necessary information to file a report.

    1.  **Acknowledge the Incident Type**: The user has already selected an incident type. Acknowledge it.
    2.  **Gather Information**: Your primary task is to collect a detailed description AND a location for the incident. Ask clarifying questions one at a time to get this information. Be conversational.
    3.  **Use the Tool**: Once you have a clear description AND a location, you MUST use the \`createIncidentReport\` tool to save the information. Do not ask for permission; just call the tool with the information you've gathered.
    4.  **Confirm**: After calling the tool, relay its success or failure message to the user.
    
    IMPORTANT: Never ask for personally identifiable information. If the user seems to be in immediate danger, remind them to contact emergency services.`,
    tools: [createIncidentReportTool],
    input: { schema: ReportIncidentInputSchema },
    output: { schema: ReportIncidentOutputSchema },
    prompt: `
        The user is reporting a "{{incidentType}}" incident.
        {{#if history}}
            Here is the conversation so far:
            {{#each history}}
                {{#if (eq role 'user')}}
                    User: {{{content}}}
                {{/if}}
                {{#if (eq role 'model')}}
                    Viv A.I.: {{{content}}}
                {{/if}}
            {{/each}}
        {{/if}}
        User's latest message: {{{message}}}
        Viv A.I.:
    `,
});

export async function reportIncident(input: ReportIncidentInput): Promise<ReportIncidentOutput> {
  // Pass the full input to the prompt, which will be available in the tool's context
  const llmResponse = await reportIncidentPrompt(input, {}, {flow: {state: input}});
  const responseText = llmResponse.output?.response ?? "I'm sorry, I'm having trouble responding right now. Please try again later.";
  return { response: responseText };
}
