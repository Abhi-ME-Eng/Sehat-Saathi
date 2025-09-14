// Symptom checker flow that takes a description of symptoms as input and returns a preliminary analysis.
'use server';
/**
 * @fileOverview An AI-powered symptom checker flow.
 *
 * - symptomChecker - A function that processes user-provided symptoms and provides a preliminary analysis.
 * - SymptomCheckerInput - The input type for the symptomChecker function.
 * - SymptomCheckerOutput - The return type for the symptomChecker function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SymptomCheckerInputSchema = z.object({
  symptomsDescription: z
    .string()
    .describe('A detailed description of the symptoms experienced by the patient.'),
});
export type SymptomCheckerInput = z.infer<typeof SymptomCheckerInputSchema>;

const SymptomCheckerOutputSchema = z.object({
  preliminaryAnalysis: z
    .string()
    .describe(
      'A preliminary analysis of the symptoms, including possible conditions and recommendations for seeking medical help.'
    ),
});
export type SymptomCheckerOutput = z.infer<typeof SymptomCheckerOutputSchema>;

export async function symptomChecker(input: SymptomCheckerInput): Promise<SymptomCheckerOutput> {
  return symptomCheckerFlow(input);
}

const symptomCheckerPrompt = ai.definePrompt({
  name: 'symptomCheckerPrompt',
  input: {schema: SymptomCheckerInputSchema},
  output: {schema: SymptomCheckerOutputSchema},
  prompt: `You are an AI-powered symptom checker designed to provide a preliminary understanding of a patient's symptoms.

  Based on the following description of symptoms, provide a preliminary analysis, including possible conditions and recommendations for seeking medical help.

  Symptoms Description: {{{symptomsDescription}}}
  `,
});

const symptomCheckerFlow = ai.defineFlow(
  {
    name: 'symptomCheckerFlow',
    inputSchema: SymptomCheckerInputSchema,
    outputSchema: SymptomCheckerOutputSchema,
  },
  async input => {
    const {output} = await symptomCheckerPrompt(input);
    return output!;
  }
);
