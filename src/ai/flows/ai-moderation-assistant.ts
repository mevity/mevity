'use server';
/**
 * @fileOverview An AI moderation assistant flow.
 *
 * - moderateContent - A function that moderates content and flags potentially inappropriate content.
 * - ModerateContentInput - The input type for the moderateContent function.
 * - ModerateContentOutput - The return type for the moderateContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ModerateContentInputSchema = z.object({
  text: z.string().describe('The text content to be moderated.'),
});
export type ModerateContentInput = z.infer<typeof ModerateContentInputSchema>;

const ModerateContentOutputSchema = z.object({
  isFlagged: z.boolean().describe('Whether the content is flagged as inappropriate.'),
  reason: z.string().describe('The reason why the content was flagged as inappropriate, if applicable.'),
});
export type ModerateContentOutput = z.infer<typeof ModerateContentOutputSchema>;

export async function moderateContent(input: ModerateContentInput): Promise<ModerateContentOutput> {
  return moderateContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'moderateContentPrompt',
  input: {schema: ModerateContentInputSchema},
  output: {schema: ModerateContentOutputSchema},
  prompt: `You are an AI moderation assistant for Mevity, a platform for alternative health.

  Your task is to review the given text content and determine if it is inappropriate, containing hate speech, misinformation, harmful advice, or any other content that violates Mevity's community guidelines.

  Respond with a JSON object indicating whether the content should be flagged and, if so, the reason for flagging it.

  Content: {{{text}}}`,
});

const moderateContentFlow = ai.defineFlow(
  {
    name: 'moderateContentFlow',
    inputSchema: ModerateContentInputSchema,
    outputSchema: ModerateContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
