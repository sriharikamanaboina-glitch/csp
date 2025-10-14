'use server';

/**
 * @fileOverview A flow for summarizing complaint data for admin notification.
 *
 * - summarizeComplaintData - A function that summarizes complaint data.
 * - ComplaintData - The input type for the summarizeComplaintData function.
 * - ComplaintSummary - The return type for the summarizeComplaintData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ComplaintDataSchema = z.object({
  name: z.string().describe('The full name of the person submitting the complaint.'),
  issueType: z.string().describe('The type of issue reported in the complaint.'),
  description: z.string().describe('A detailed description of the complaint.'),
  location: z.string().describe('The location where the issue occurred.'),
  photoUrl: z.string().optional().describe('URL of the photo uploaded with the complaint, if any.'),
});
export type ComplaintData = z.infer<typeof ComplaintDataSchema>;

const ComplaintSummarySchema = z.object({
  summary: z.string().describe('A concise summary of the complaint data.'),
});
export type ComplaintSummary = z.infer<typeof ComplaintSummarySchema>;

export async function summarizeComplaintData(complaintData: ComplaintData): Promise<ComplaintSummary> {
  return summarizeComplaintDataFlow(complaintData);
}

const summarizeComplaintPrompt = ai.definePrompt({
  name: 'summarizeComplaintPrompt',
  input: {schema: ComplaintDataSchema},
  output: {schema: ComplaintSummarySchema},
  prompt: `You are an AI assistant tasked with summarizing complaint data for administrators.

  Given the following complaint data, generate a short, concise summary that highlights the key details of the complaint.

  Submitted by: {{{name}}}
  Issue Type: {{{issueType}}}
  Description: {{{description}}}
  Location: {{{location}}}
  Photo URL: {{{photoUrl}}}

  Summary:`, // Requesting for 'Summary:' will make the model directly answer.
});

const summarizeComplaintDataFlow = ai.defineFlow(
  {
    name: 'summarizeComplaintDataFlow',
    inputSchema: ComplaintDataSchema,
    outputSchema: ComplaintSummarySchema,
  },
  async input => {
    const {output} = await summarizeComplaintPrompt(input);
    return output!;
  }
);
