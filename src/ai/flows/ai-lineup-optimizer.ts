'use server';

/**
 * @fileOverview An AI-powered lineup optimizer for fantasy football teams.
 *
 * - aiLineupOptimizer - A function that suggests optimal lineup decisions.
 * - AiLineupOptimizerInput - The input type for the aiLineupOptimizer function.
 * - AiLineupOptimizerOutput - The return type for the aiLineupOptimizer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiLineupOptimizerInputSchema = z.object({
  roster: z.string().describe('The current roster of the fantasy football team.'),
  playerPerformanceData: z.string().describe('Player performance data for the week.'),
  matchupData: z.string().describe('Matchup data for the week.'),
  scoringRules: z.string().describe('The league scoring rules.'),
});
export type AiLineupOptimizerInput = z.infer<typeof AiLineupOptimizerInputSchema>;

const AiLineupOptimizerOutputSchema = z.object({
  optimalLineup: z.string().describe('The suggested optimal lineup.'),
  reasoning: z.string().describe('The AI reasoning behind the lineup suggestions.'),
});
export type AiLineupOptimizerOutput = z.infer<typeof AiLineupOptimizerOutputSchema>;

export async function aiLineupOptimizer(input: AiLineupOptimizerInput): Promise<AiLineupOptimizerOutput> {
  return aiLineupOptimizerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiLineupOptimizerPrompt',
  input: {schema: AiLineupOptimizerInputSchema},
  output: {schema: AiLineupOptimizerOutputSchema},
  prompt: `You are an expert fantasy football analyst. Given the current roster, player performance data, matchup data, and scoring rules, you will suggest the optimal lineup for the week.

Current Roster: {{{roster}}}
Player Performance Data: {{{playerPerformanceData}}}
Matchup Data: {{{matchupData}}}
Scoring Rules: {{{scoringRules}}}

Based on this information, provide the optimal lineup and explain your reasoning.`,
});

const aiLineupOptimizerFlow = ai.defineFlow(
  {
    name: 'aiLineupOptimizerFlow',
    inputSchema: AiLineupOptimizerInputSchema,
    outputSchema: AiLineupOptimizerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
