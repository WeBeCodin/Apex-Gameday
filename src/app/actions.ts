"use server";

import { aiLineupOptimizer, type AiLineupOptimizerInput, type AiLineupOptimizerOutput } from "@/ai/flows/ai-lineup-optimizer";
import { generateGameRecap, type GameRecapInput, type GameRecapOutput } from "@/ai/flows/automated-game-recap";
import { generateTrashTalk, type TrashTalkInput, type TrashTalkOutput } from "@/ai/flows/trash-talk-generator";


export async function handleOptimizeLineup(
  input: AiLineupOptimizerInput
): Promise<AiLineupOptimizerOutput> {
  try {
    const output = await aiLineupOptimizer(input);
    return output;
  } catch (error) {
    console.error("Error in handleOptimizeLineup:", error);
    throw new Error("Failed to get lineup optimization from AI.");
  }
}

export async function handleGenerateRecap(
  input: GameRecapInput
): Promise<GameRecapOutput> {
  try {
    const output = await generateGameRecap(input);
    return output;
  } catch (error) {
    console.error("Error in handleGenerateRecap:", error);
    throw new Error("Failed to generate game recap from AI.");
  }
}

export async function handleGenerateTrashTalk(
  input: TrashTalkInput
): Promise<TrashTalkOutput> {
  try {
    const output = await generateTrashTalk(input);
    return output;
  } catch (error) {
    console.error("Error in handleGenerateTrashTalk:", error);
    throw new Error("Failed to generate trash talk from AI.");
  }
}
