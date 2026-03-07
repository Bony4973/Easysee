'use server';
/**
 * @fileOverview Provides AI-generated guidance on how to take an optimal eye image for analysis.
 *
 * - generateUploadGuidelines - A function that generates upload guidelines.
 * - GenerateUploadGuidelinesInput - The input type for the generateUploadGuidelines function.
 * - GenerateUploadGuidelinesOutput - The return type for the generateUploadGuidelines function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateUploadGuidelinesInputSchema = z.object({
  cameraDetails: z
    .string()
    .describe('The details of the camera being used to take the photo.')
    .optional(),
});
export type GenerateUploadGuidelinesInput = z.infer<
  typeof GenerateUploadGuidelinesInputSchema
>;

const GenerateUploadGuidelinesOutputSchema = z.object({
  guidelines: z.string().describe('The generated guidelines for taking an eye image.'),
});
export type GenerateUploadGuidelinesOutput = z.infer<
  typeof GenerateUploadGuidelinesOutputSchema
>;

const prompt = ai.definePrompt({
  name: 'generateUploadGuidelinesPrompt',
  input: {schema: GenerateUploadGuidelinesInputSchema},
  output: {schema: GenerateUploadGuidelinesOutputSchema},
  prompt: `You are an expert in generating guidelines for taking optimal eye images for AI analysis.
  
  Please provide a numbered list of clear and concise instructions for a user to take the best possible eye image.`,
});

const generateUploadGuidelinesFlow = ai.defineFlow(
  {
    name: 'generateUploadGuidelinesFlow',
    inputSchema: GenerateUploadGuidelinesInputSchema,
    outputSchema: GenerateUploadGuidelinesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate upload guidelines.');
    }
    return output;
  }
);

export async function generateUploadGuidelines(
  input: GenerateUploadGuidelinesInput
): Promise<GenerateUploadGuidelinesOutput> {
  return generateUploadGuidelinesFlow(input);
}
