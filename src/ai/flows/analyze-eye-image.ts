'use server';

/**
 * @fileOverview AI agent that analyzes an eye image to detect potential eye diseases.
 *
 * - analyzeEyeImage - A function that handles the eye image analysis process.
 * - AnalyzeEyeImageInput - The input type for the analyzeEyeImage function.
 * - AnalyzeEyeImageOutput - The return type for the analyzeEyeImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeEyeImageInputSchema = z.object({
  eyeImageDataUri: z
    .string()
    .describe(
      "An eye image, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzeEyeImageInput = z.infer<typeof AnalyzeEyeImageInputSchema>;

const AnalyzeEyeImageOutputSchema = z.object({
  diseaseDetected: z.boolean().describe('Whether any eye diseases are detected.'),
  diseaseDiagnosis: z.string().describe('The diagnosis of the detected eye diseases.'),
  confidenceLevel: z.number().describe('The confidence level of the diagnosis (0-1).'),
  recommendation: z.string().describe('Recommended next steps for the user.'),
});
export type AnalyzeEyeImageOutput = z.infer<typeof AnalyzeEyeImageOutputSchema>;

const prompt = ai.definePrompt({
  name: 'analyzeEyeImagePrompt',
  input: {schema: AnalyzeEyeImageInputSchema},
  output: {schema: AnalyzeEyeImageOutputSchema},
  prompt: `You are an expert ophthalmologist specializing in diagnosing eye diseases from images.

Your task is to analyze the provided eye image and determine if any common eye diseases are present. Your response must be a valid JSON object that strictly conforms to the defined output schema.

Here is the information to use for your analysis:
- Eye Image: {{media url=eyeImageDataUri}}

Based on the image, perform the following:
1.  **Detection**: Set 'diseaseDetected' to true if you find indicators of a disease, otherwise set it to false.
2.  **Diagnosis**: In 'diseaseDiagnosis', provide the name of the suspected condition (e.g., "Cataracts", "Conjunctivitis") or "No disease detected".
3.  **Confidence**: In 'confidenceLevel', provide a numerical value between 0.0 and 1.0 representing your confidence in the diagnosis.
4.  **Recommendation**: In 'recommendation', provide clear, actionable next steps for the user. If a disease is detected, recommend consulting a doctor. If not, suggest a routine check-up.`,
});

const analyzeEyeImageFlow = ai.defineFlow(
  {
    name: 'analyzeEyeImageFlow',
    inputSchema: AnalyzeEyeImageInputSchema,
    outputSchema: AnalyzeEyeImageOutputSchema,
  },
  async input => {
    // Explicitly call the prompt with the input to ensure valid generation
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('AI analysis failed to produce a valid output. Please try with a clearer image.');
    }
    return output;
  }
);

export async function analyzeEyeImage(input: AnalyzeEyeImageInput): Promise<AnalyzeEyeImageOutput> {
  return analyzeEyeImageFlow(input);
}
