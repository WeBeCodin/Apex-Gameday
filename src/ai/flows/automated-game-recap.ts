'use server';

/**
 * @fileOverview A flow that generates automated weekly game recaps.
 *
 * - generateGameRecap - A function that generates the game recap.
 * - GameRecapInput - The input type for the generateGameRecap function.
 * - GameRecapOutput - The return type for the generateGameRecap function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { textToSpeech } from './tts';

const GameRecapInputSchema = z.object({
  leagueName: z.string().describe('The name of the fantasy football league.'),
  weekNumber: z.number().describe('The week number of the season.'),
  keyMatchups: z
    .array(z.string())
    .describe('Summaries of the key matchups of the week.'),
  topPerformers: z
    .array(z.string())
    .describe('Summaries of the top performing players of the week.'),
  leagueStandings: z.string().describe('The current league standings.'),
});
export type GameRecapInput = z.infer<typeof GameRecapInputSchema>;

const GameRecapOutputSchema = z.object({
  recap: z.string().describe('The generated game recap.'),
  recapAudio: z.string().describe("A data URI for the audio version of the recap.").optional(),
});
export type GameRecapOutput = z.infer<typeof GameRecapOutputSchema>;

export async function generateGameRecap(
  input: GameRecapInput
): Promise<GameRecapOutput> {
  return generateGameRecapFlow(input);
}

const prompt = ai.definePrompt({
  name: 'gameRecapPrompt',
  input: {schema: GameRecapInputSchema},
  output: {schema: z.object({recap: z.string()})},
  prompt: `You are a sports journalist specializing in fantasy football.
  You will generate a weekly game recap for a fantasy football league.
  The recap should be engaging and include information about key matchups, top performers, and league standings.

  League Name: {{{leagueName}}}
  Week Number: {{{weekNumber}}}
  Key Matchups:
  {{#each keyMatchups}}
  - {{{this}}}
  {{/each}}
  Top Performers:
  {{#each topPerformers}}
  - {{{this}}}
  {{/each}}
  League Standings: {{{leagueStandings}}}

  Write a compelling and shareable game recap based on the information above.
`,
});

const generateGameRecapFlow = ai.defineFlow(
  {
    name: 'generateGameRecapFlow',
    inputSchema: GameRecapInputSchema,
    outputSchema: GameRecapOutputSchema,
  },
  async input => {
    const {output: recapOutput} = await prompt(input);
    if (!recapOutput) {
      throw new Error("Failed to generate recap text.");
    }
    const audioOutput = await textToSpeech(recapOutput.recap);

    return {
      recap: recapOutput.recap,
      recapAudio: audioOutput.media,
    };
  }
);
