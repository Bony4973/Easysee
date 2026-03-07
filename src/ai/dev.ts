import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-eye-image.ts';
import '@/ai/flows/generate-upload-guidelines.ts';
import '@/ai/flows/summarize-analysis-results.ts';
