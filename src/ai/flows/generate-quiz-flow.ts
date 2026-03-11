'use server';
/**
 * @fileOverview A Genkit flow that generates a multiple-choice quiz based on a solution.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const QuizQuestionSchema = z.object({
  question: z.string().describe('The question text.'),
  options: z.array(z.string()).length(4).describe('Exactly 4 multiple choice options.'),
  correctIndex: z.number().min(0).max(3).describe('The 0-based index of the correct option.'),
  explanation: z.string().describe('Brief explanation of why the answer is correct.'),
});

const GenerateQuizInputSchema = z.object({
  content: z.string().describe('The academic content or solution to base the quiz on.'),
});
export type GenerateQuizInput = z.infer<typeof GenerateQuizInputSchema>;

const GenerateQuizOutputSchema = z.object({
  title: z.string().describe('A catchy title for the quiz.'),
  questions: z.array(QuizQuestionSchema).min(3).max(5),
});
export type GenerateQuizOutput = z.infer<typeof GenerateQuizOutputSchema>;

export async function generateQuiz(input: GenerateQuizInput): Promise<GenerateQuizOutput> {
  return generateQuizFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateQuizPrompt',
  input: { schema: GenerateQuizInputSchema },
  output: { schema: GenerateQuizOutputSchema },
  prompt: `You are an expert educator. Based on the following academic content, generate a multiple-choice quiz to test the student's understanding.
  
Content:
{{{content}}}

Create 3 to 5 challenging but fair questions. Ensure the distractors (wrong options) are plausible.`,
});

const generateQuizFlow = ai.defineFlow(
  {
    name: 'generateQuizFlow',
    inputSchema: GenerateQuizInputSchema,
    outputSchema: GenerateQuizOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);