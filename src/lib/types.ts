import type { AnalyzeEyeImageOutput as AIAnalyzeOutput } from '@/ai/flows/analyze-eye-image';
import type { SummarizeAnalysisResultsOutput as AISummaryOutput } from '@/ai/flows/summarize-analysis-results';

export type AnalysisResult = AIAnalyzeOutput;
export type AnalysisSummary = AISummaryOutput;
