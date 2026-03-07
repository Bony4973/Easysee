'use server';

import { analyzeEyeImage, type AnalyzeEyeImageInput, type AnalyzeEyeImageOutput } from '@/ai/flows/analyze-eye-image';
import { generateUploadGuidelines, type GenerateUploadGuidelinesInput, type GenerateUploadGuidelinesOutput } from '@/ai/flows/generate-upload-guidelines';
import { summarizeAnalysisResults, type SummarizeAnalysisResultsInput, type SummarizeAnalysisResultsOutput } from '@/ai/flows/summarize-analysis-results';

export async function performAnalysisAction(
  input: AnalyzeEyeImageInput
): Promise<AnalyzeEyeImageOutput | { error: string }> {
  try {
    const result = await analyzeEyeImage(input);
    return result;
  } catch (e: any) {
    console.error('Error in performAnalysisAction:', e);
    const errorMessage = e.message || 'Failed to analyze image due to an unexpected error.';
    return { error: errorMessage };
  }
}

export async function getUploadGuidelinesAction(
  input?: GenerateUploadGuidelinesInput
): Promise<GenerateUploadGuidelinesOutput | { error: string }> {
  try {
    const effectiveInput = input || {};
    const result = await generateUploadGuidelines(effectiveInput);
    return result;
  } catch (e: any) {
    console.error('Error in getUploadGuidelinesAction:', e);
    const errorMessage = e.message || 'Failed to generate upload guidelines.';
    return { error: errorMessage };
  }
}

export async function summarizeResultsAction(
  input: SummarizeAnalysisResultsInput
): Promise<SummarizeAnalysisResultsOutput | { error: string }> {
  try {
    const result = await summarizeAnalysisResults(input);
    return result;
  } catch (e: any) {
    console.error('Error in summarizeResultsAction:', e);
    const errorMessage = e.message || 'Failed to summarize analysis results.';
    return { error: errorMessage };
  }
}
