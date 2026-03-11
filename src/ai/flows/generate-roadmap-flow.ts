'use server';
/**
 * @fileOverview A Genkit flow that generates a personalized 7-day study roadmap.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const RoadmapStepSchema = z.object({
  day: z.string().describe('e.g., Day 1, Day 2, etc.'),
  focus: z.string().describe('The primary topic for this day.'),
  tasks: z.array(z.string()).describe('Specific actions the student should take.'),
});

const GenerateRoadmapInputSchema = z.object({
  topic: z.string().describe('The main topic or problem the student is learning.'),
});
export type GenerateRoadmapInput = z.infer<typeof GenerateRoadmapInputSchema>;

const GenerateRoadmapOutputSchema = z.object({
  title: z.string().describe('Title of the roadmap.'),
  description: z.string().describe('A brief encouraging introduction.'),
  roadmap: z.array(RoadmapStepSchema).length(7),
});
export type GenerateRoadmapOutput = z.infer<typeof GenerateRoadmapOutputSchema>;

export async function generateRoadmap(input: GenerateRoadmapInput): Promise<GenerateRoadmapOutput> {
  return generateRoadmapFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRoadmapPrompt',
  input: { schema: GenerateRoadmapInputSchema },
  output: { schema: GenerateRoadmapOutputSchema },
  prompt: `You are a high-performance study coach. Create a 7-day mastery roadmap for a student who wants to excel in the following area:
  
Topic: {{{topic}}}

The roadmap should be progressive, starting with fundamentals and moving to advanced application. Each day should have 2-3 specific, actionable tasks.`,
});

const generateRoadmapFlow = ai.defineFlow(
  {
    name: 'generateRoadmapFlow',
    inputSchema: GenerateRoadmapInputSchema,
    outputSchema: GenerateRoadmapOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);