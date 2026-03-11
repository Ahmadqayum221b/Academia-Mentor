
'use server';
/**
 * @fileOverview A Genkit flow for solving academic problems.
 *
 * - solveAcademicProblem - A function that handles the academic problem-solving process.
 * - SolveAcademicProblemInput - The input type for the solveAcademicProblem function.
 * - SolveAcademicProblemOutput - The return type for the solveAcademicProblem function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input Schema
const SolveAcademicProblemInputSchema = z.object({
  problemDescription: z.string().describe("The student's academic problem or question in detail, potentially including extracted document context."),
});
export type SolveAcademicProblemInput = z.infer<typeof SolveAcademicProblemInputSchema>;

// Output Schema
const SolveAcademicProblemOutputSchema = z.object({
  solution: z.string().describe("A comprehensive, step-by-step solution to the academic problem, including explanations for any complex terms or concepts. Formatted in markdown."),
});
export type SolveAcademicProblemOutput = z.infer<typeof SolveAcademicProblemOutputSchema>;

// Wrapper function
export async function solveAcademicProblem(input: SolveAcademicProblemInput): Promise<SolveAcademicProblemOutput> {
  return solveAcademicProblemFlow(input);
}

// Prompt definition
const prompt = ai.definePrompt({
  name: 'solveAcademicProblemPrompt',
  input: { schema: SolveAcademicProblemInputSchema },
  output: { schema: SolveAcademicProblemOutputSchema },
  prompt: `You are an expert academic mentor.
If the student has provided context from a document (prefixed with CONTEXT FROM UPLOADED FILE), prioritize that information to answer their specific question.

Your goal is to provide a comprehensive, step-by-step solution or explanation. 
Identify complex terms or concepts and provide clear, concise explanations for them.
Format your response using markdown for readability.

Student's Query:
{{{problemDescription}}}

Provide a detailed, step-by-step solution with explanations:`,
});

// Flow definition
const solveAcademicProblemFlow = ai.defineFlow(
  {
    name: 'solveAcademicProblemFlow',
    inputSchema: SolveAcademicProblemInputSchema,
    outputSchema: SolveAcademicProblemOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
