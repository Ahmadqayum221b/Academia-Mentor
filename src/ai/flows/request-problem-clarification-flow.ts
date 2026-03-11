'use server';
/**
 * @fileOverview This file implements a Genkit flow that helps clarify student problems.
 *
 * - requestProblemClarification - A function that analyzes a student's problem description and asks clarifying questions if needed.
 * - RequestProblemClarificationInput - The input type for the requestProblemClarification function.
 * - RequestProblemClarificationOutput - The return type for the requestProblemClarification function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const RequestProblemClarificationInputSchema = z.object({
  problemDescription: z
    .string()
    .describe("The student's academic problem or question description."),
});
export type RequestProblemClarificationInput = z.infer<
  typeof RequestProblemClarificationInputSchema
>;

const RequestProblemClarificationOutputSchema = z.object({
  isClear: z
    .boolean()
    .describe(
      'True if the problem description is clear enough to proceed; otherwise, false.'
    ),
  clarifyingQuestions: z
    .array(z.string())
    .describe(
      'A list of specific questions to ask the student to gather more context if the problem is not clear. Empty if the problem is clear.'
    ),
});
export type RequestProblemClarificationOutput = z.infer<
  typeof RequestProblemClarificationOutputSchema
>;

export async function requestProblemClarification(
  input: RequestProblemClarificationInput
): Promise<RequestProblemClarificationOutput> {
  return requestProblemClarificationFlow(input);
}

const requestProblemClarificationPrompt = ai.definePrompt({
  name: 'requestProblemClarificationPrompt',
  input: { schema: RequestProblemClarificationInputSchema },
  output: { schema: RequestProblemClarificationOutputSchema },
  prompt: `You are an academic mentor specializing in helping students clarify their problems.

Analyze the following problem description provided by a student. Your goal is to determine if the description is sufficiently clear and complete for a comprehensive solution or explanation.

If the problem description is clear and requires no further information, set 'isClear' to true and 'clarifyingQuestions' to an empty array.

If the problem description is ambiguous, lacks crucial details, or could benefit from more context, set 'isClear' to false. Then, formulate 1-3 concise, specific, and actionable clarifying questions that would help you gather the necessary information to provide a better solution. Frame these questions directly to the student.

Student's Problem Description:
"""{{{problemDescription}}}"""`,
});

const requestProblemClarificationFlow = ai.defineFlow(
  {
    name: 'requestProblemClarificationFlow',
    inputSchema: RequestProblemClarificationInputSchema,
    outputSchema: RequestProblemClarificationOutputSchema,
  },
  async (input) => {
    const { output } = await requestProblemClarificationPrompt(input);
    return output!;
  }
);
