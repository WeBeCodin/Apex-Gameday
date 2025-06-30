"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Newspaper, Loader2, Share2, Trophy, Star, ListOrdered } from "lucide-react";
import { handleGenerateRecap } from "../actions";
import { GameRecapOutput } from "@/ai/flows/automated-game-recap";
import { team1, team2 } from "@/lib/mock-data";
import { useToast } from "@/hooks/use-toast";

const leagueName = "Titans of Industry League";
const weekNumber = 14;
const keyMatchups = [`${team1.owner} (${team1.score}) defeats ${team2.owner} (${team2.score})`];
const allPlayers = [...team1.players, ...team2.players];
const topPerformers = allPlayers.sort((a, b) => b.points - a.points).slice(0, 3).map(p => `${p.name} (${p.points.toFixed(1)} pts)`);
const leagueStandings = "1. Commissioner Chris (10-4)\n2. Analytical Amy (9-5)\n3. Social Sam (8-6)\n4. Invested Ian (7-7)";

export default function GameRecapsPage() {
  const [result, setResult] = useState<GameRecapOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  async function onGenerate() {
    setIsLoading(true);
    setResult(null);
    try {
      const recapInput = {
        leagueName,
        weekNumber,
        keyMatchups,
        topPerformers,
        leagueStandings,
      };
      const response = await handleGenerateRecap(recapInput);
      setResult(response);
    } catch (error) {
      console.error("Error generating recap:", error);
      toast({
        variant: "destructive",
        title: "Recap Failed",
        description: "The AI failed to generate a game recap. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary tracking-wide">RECAP GENERATOR</CardTitle>
          <CardDescription>Click the button to generate a recap for Week {weekNumber} based on the latest league data.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
           <div className="space-y-4 rounded-lg border bg-card/50 p-4">
            <div className="flex items-start gap-3">
                <Trophy className="h-5 w-5 mt-1 text-primary flex-shrink-0"/>
                <div>
                    <h3 className="font-semibold">Key Matchups</h3>
                    <p className="text-sm text-muted-foreground">{keyMatchups.join(', ')}</p>
                </div>
            </div>
            <div className="flex items-start gap-3">
                <Star className="h-5 w-5 mt-1 text-primary flex-shrink-0"/>
                <div>
                    <h3 className="font-semibold">Top Performers</h3>
                    <p className="text-sm text-muted-foreground">{topPerformers.join(', ')}</p>
                </div>
            </div>
             <div className="flex items-start gap-3">
                <ListOrdered className="h-5 w-5 mt-1 text-primary flex-shrink-0"/>
                <div>
                    <h3 className="font-semibold">League Standings</h3>
                    <pre className="text-sm text-muted-foreground font-sans whitespace-pre-wrap">{leagueStandings}</pre>
                </div>
            </div>
          </div>
          <Button onClick={onGenerate} disabled={isLoading} className="w-full">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Writing...
              </>
            ) : (
              <>
                <Newspaper className="mr-2 h-4 w-4" />
                Generate Game Recap
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary tracking-wide">WEEKLY RECAP</CardTitle>
          <CardDescription>Your AI-generated game recap. Ready to be shared for maximum bragging rights.</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col">
            {isLoading && (
                 <div className="m-auto text-center text-muted-foreground animate-pulse">
                    <Newspaper className="h-16 w-16 mx-auto mb-4" />
                    <p>The AI is analyzing the box scores...</p>
                 </div>
            )}
            {!isLoading && !result && (
                <div className="m-auto text-center text-muted-foreground">
                    <p>Your generated game recap will appear here.</p>
                </div>
            )}
            {result && (
                 <div className="space-y-4 text-sm bg-card p-4 rounded-md flex-1 prose prose-invert prose-sm max-w-none">
                    {result.recapAudio && (
                      <audio controls className="w-full">
                        <source src={result.recapAudio} type="audio/wav" />
                        Your browser does not support the audio element.
                      </audio>
                    )}
                    <pre className="whitespace-pre-wrap font-sans leading-relaxed">{result.recap}</pre>
                 </div>
            )}
        </CardContent>
        {result && (
            <div className="p-6 pt-0">
                <Button variant="outline" className="w-full">
                    <Share2 className="mr-2 h-4 w-4" />
                    Share Recap
                </Button>
            </div>
        )}
      </Card>
    </div>
  );
}
