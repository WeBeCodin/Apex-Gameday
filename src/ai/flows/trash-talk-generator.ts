'use server';

/**
 * @fileOverview An AI-powered trash talk generator for fantasy football matchups.
 *
 * - generateTrashTalk - A function that creates a witty trash talk message.
 * - TrashTalkInput - The input type for the generateTrashTalk function.
 * - TrashTalkOutput - The return type for the generateTrashTalk function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TrashTalkInputSchema = z.object({
  winningTeamName: z.string().describe("The name of the team that is currently winning."),
  losingTeamName: z.string().describe("The name of the team that is currently losing."),
  winningScore: z.number().describe("The score of the winning team."),
  losingScore: z.number().describe("The score of the losing team."),
});
export type TrashTalkInput = z.infer<typeof TrashTalkInputSchema>;

const TrashTalkOutputSchema = z.object({
  trashTalk: z.string().describe('The generated trash talk message. It should be witty, cutting, and short.'),
});
export type TrashTalkOutput = z.infer<typeof TrashTalkOutputSchema>;

export async function generateTrashTalk(input: TrashTalkInput): Promise<TrashTalkOutput> {
  return trashTalkFlow(input);
}

const prompt = ai.definePrompt({
  name: 'trashTalkPrompt',
  input: {schema: TrashTalkInputSchema},
  output: {schema: TrashTalkOutputSchema},
  prompt: `You are a witty and sarcastic fantasy football commissioner.
  A user wants you to generate some trash talk for their league's chat.
  The message should be from the perspective of the winning team's owner, directed at the losing team's owner.
  Keep it short, funny, and creative.

  Matchup Details:
  - Winning Team: {{{winningTeamName}}} ({{winningScore}} points)
  - Losing Team: {{{losingTeamName}}} ({{losingScore}} points)

  Generate a single, witty trash talk message.`,
});

const trashTalkFlow = ai.defineFlow(
  {
    name: 'trashTalkFlow',
    inputSchema: TrashTalkInputSchema,
    outputSchema: TrashTalkOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
