import { config } from 'dotenv';
config();

import '@/ai/flows/request-problem-clarification-flow.ts';
import '@/ai/flows/solve-academic-problem-flow.ts';
import '@/ai/flows/generate-quiz-flow.ts';
import '@/ai/flows/generate-roadmap-flow.ts';