"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, Loader2 } from "lucide-react";
import { handleOptimizeLineup } from "../actions";
import { AiLineupOptimizerOutput } from "@/ai/flows/ai-lineup-optimizer";
import { team1 } from "@/lib/mock-data";
import type { Player } from "@/lib/types";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

function formatRoster(players: Player[]): string {
  const starters = players.map(p => `${p.position}: ${p.name}`).join(', ');
  // In a real app, we'd differentiate starters and bench. For now, all are starters.
  return `${starters}, BENCH: None`;
}

function formatPlayerData(players: Player[]): string {
    return players.map(p => `${p.name}: ${p.projectedPoints.toFixed(1)} proj`).join(', ');
}

function formatMatchupData(players: Player[]): string {
    return players.map(p => `${p.name} vs ${p.opponent.replace('@ ', '').replace('vs ', '')}`).join(', ');
}

const scoringRules = "Full PPR, 1 point per 10 yards rushing/receiving, 4 points per passing TD.";

export default function LineupOptimizerPage() {
  const [result, setResult] = useState<AiLineupOptimizerOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  async function onOptimize() {
    setIsLoading(true);
    setResult(null);
    try {
      const lineupInput = {
        roster: formatRoster(team1.players),
        playerPerformanceData: formatPlayerData(team1.players),
        matchupData: formatMatchupData(team1.players),
        scoringRules: scoringRules
      };
      const response = await handleOptimizeLineup(lineupInput);
      setResult(response);
    } catch (error) {
      console.error("Error optimizing lineup:", error);
      toast({
        variant: "destructive",
        title: "Optimization Failed",
        description: "The AI failed to generate a new lineup. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary tracking-wide">YOUR CURRENT LINEUP</CardTitle>
          <CardDescription>This is your starting roster for the week. Click the button below to get an AI-powered recommendation.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="space-y-2 rounded-lg border bg-card/50 p-3">
                 {team1.players.map(player => (
                    <div key={player.id} className="flex items-center gap-3 p-2 bg-card rounded-md">
                        <Image src={player.headshot} alt={player.name} width={40} height={40} className="rounded-full" data-ai-hint="player headshot" />
                        <div className="flex-1">
                            <p className="font-semibold">{player.name}</p>
                            <p className="text-xs text-muted-foreground">{player.position} <span className="mx-1">•</span> {player.team}</p>
                        </div>
                        <Badge variant="outline" className="font-mono">{player.projectedPoints.toFixed(1)}</Badge>
                    </div>
                ))}
            </div>
            <Button onClick={onOptimize} disabled={isLoading} className="w-full">
                {isLoading ? (
                <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                </>
                ) : (
                <>
                    <BrainCircuit className="mr-2 h-4 w-4" />
                    Optimize My Lineup
                </>
                )}
            </Button>
        </CardContent>
      </Card>

      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary tracking-wide">AI RECOMMENDATION</CardTitle>
          <CardDescription>The AI's suggested optimal lineup based on your provided data.</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col items-center justify-center">
            {isLoading && (
                 <div className="text-center text-muted-foreground animate-pulse">
                    <BrainCircuit className="h-16 w-16 mx-auto mb-4" />
                    <p>The AI is running millions of simulations...</p>
                    <p>(not really, but it sounds cool)</p>
                 </div>
            )}
            {!isLoading && !result && (
                <div className="text-center text-muted-foreground">
                    <p>Your optimized lineup will appear here.</p>
                </div>
            )}
            {result && (
                 <div className="space-y-6 text-sm w-full">
                    <div>
                        <h3 className="font-bold text-lg mb-2 text-primary">Optimal Lineup:</h3>
                        <pre className="bg-card p-4 rounded-md whitespace-pre-wrap font-sans">{result.optimalLineup}</pre>
                    </div>
                     <div>
                        <h3 className="font-bold text-lg mb-2 text-primary">AI Reasoning:</h3>
                        <p className="whitespace-pre-wrap font-sans leading-relaxed p-4 bg-card rounded-md">{result.reasoning}</p>
                    </div>
                 </div>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
