'use server';

/**
 * @fileOverview A flow that translates complaint descriptions to English.
 *
 * - translateComplaintDescription - A function that translates a given text to English.
 * - TranslateComplaintDescriptionInput - The input type for the translateComplaintDescription function.
 * - TranslateComplaintDescriptionOutput - The return type for the translateComplaintDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranslateComplaintDescriptionInputSchema = z.object({
  text: z
    .string()
    .describe("The complaint description to translate to English."),
});
export type TranslateComplaintDescriptionInput = z.infer<typeof TranslateComplaintDescriptionInputSchema>;

const TranslateComplaintDescriptionOutputSchema = z.object({
  translatedText: z.string().describe("The translated complaint description in English."),
});
export type TranslateComplaintDescriptionOutput = z.infer<typeof TranslateComplaintDescriptionOutputSchema>;

export async function translateComplaintDescription(
  input: TranslateComplaintDescriptionInput
): Promise<TranslateComplaintDescriptionOutput> {
  return translateComplaintDescriptionFlow(input);
}

const translateComplaintDescriptionPrompt = ai.definePrompt({
  name: 'translateComplaintDescriptionPrompt',
  input: {schema: TranslateComplaintDescriptionInputSchema},
  output: {schema: TranslateComplaintDescriptionOutputSchema},
  prompt: `Translate the following text to English:\n\n{{text}}`,
});

const translateComplaintDescriptionFlow = ai.defineFlow(
  {
    name: 'translateComplaintDescriptionFlow',
    inputSchema: TranslateComplaintDescriptionInputSchema,
    outputSchema: TranslateComplaintDescriptionOutputSchema,
  },
  async input => {
    const {output} = await translateComplaintDescriptionPrompt(input);
    return output!;
  }
);
