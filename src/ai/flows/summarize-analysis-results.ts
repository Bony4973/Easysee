'use server';

/**
 * @fileOverview Summarizes the analysis results of an eye disease detection AI.
 *
 * - summarizeAnalysisResults - A function that summarizes the analysis results.
 * - SummarizeAnalysisResultsInput - The input type for the summarizeAnalysisResults function.
 * - SummarizeAnalysisResultsOutput - The return type for the summarizeAnalysisResults function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeAnalysisResultsInputSchema = z.object({
  analysisReport: z
    .string()
    .describe('The detailed analysis report of the eye disease detection.'),
});
export type SummarizeAnalysisResultsInput = z.infer<typeof SummarizeAnalysisResultsInputSchema>;

const SummarizeAnalysisResultsOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the analysis results.'),
  areasOfInterest: z
    .string()
    .describe('Potential areas of concern highlighted in the analysis.'),
  nextStepsRecommendation:
    z.string().describe('Recommended next steps based on the analysis.'),
});
export type SummarizeAnalysisResultsOutput = z.infer<typeof SummarizeAnalysisResultsOutputSchema>;

const summarizeAnalysisResultsPrompt = ai.definePrompt({
  name: 'summarizeAnalysisResultsPrompt',
  input: {schema: SummarizeAnalysisResultsInputSchema},
  output: {schema: SummarizeAnalysisResultsOutputSchema},
  prompt: `You are an AI assistant specialized in summarizing medical analysis reports,
especially for eye disease detection. Your goal is to provide a clear and concise summary
of the analysis results, highlight any potential areas of concern,
and recommend appropriate next steps for the user. Please use language that is easy
for a non-expert to understand.

Analysis Report: {{{analysisReport}}}

Your output must be a valid JSON object that conforms to the output schema.`,
});

const summarizeAnalysisResultsFlow = ai.defineFlow(
  {
    name: 'summarizeAnalysisResultsFlow',
    inputSchema: SummarizeAnalysisResultsInputSchema,
    outputSchema: SummarizeAnalysisResultsOutputSchema,
  },
  async input => {
    const {output} = await summarizeAnalysisResultsPrompt(input);
    return output!;
  }
);

export async function summarizeAnalysisResults(
  input: SummarizeAnalysisResultsInput
): Promise<SummarizeAnalysisResultsOutput> {
  return summarizeAnalysisResultsFlow(input);
}
