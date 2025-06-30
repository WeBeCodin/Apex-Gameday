"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { BrainCircuit, Loader2 } from "lucide-react";
import { handleOptimizeLineup } from "../actions";
import { AiLineupOptimizerOutput } from "@/ai/flows/ai-lineup-optimizer";

const formSchema = z.object({
  roster: z.string().min(10, "Please provide your team's roster."),
  playerPerformanceData: z.string().min(10, "Please provide player performance data."),
  matchupData: z.string().min(10, "Please provide matchup data."),
  scoringRules: z.string().min(10, "Please provide your league's scoring rules."),
});

const defaultValues = {
  roster: "QB: P. Mahomes, RB1: C. McCaffrey, RB2: B. Robinson, WR1: J. Jefferson, WR2: A. St. Brown, TE: T. Kelce, FLEX: D. Achane, BENCH: J. Fields, G. Wilson, I. Pacheco",
  playerPerformanceData: "P. Mahomes: 25.5 proj, C. McCaffrey: 22.1 proj, B. Robinson: 17.8 proj, J. Jefferson: 21.0 proj, A. St. Brown: 18.5 proj, T. Kelce: 16.3 proj, D. Achane: 15.1 proj, J. Fields: 19.8 proj, G. Wilson: 17.2 proj, I. Pacheco: 14.5 proj",
  matchupData: "Achane vs Raiders (28th vs RB), Pacheco vs Eagles (5th vs RB), Wilson vs Bills (T. White out).",
  scoringRules: "Full PPR, 1 point per 10 yards rushing/receiving, 4 points per passing TD."
};

export default function LineupOptimizerPage() {
  const [result, setResult] = useState<AiLineupOptimizerOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const response = await handleOptimizeLineup(values);
      setResult(response);
    } catch (error) {
      console.error("Error optimizing lineup:", error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary tracking-wide">OPTIMIZER INPUT</CardTitle>
          <CardDescription>Provide your league and roster details below. The more info, the better the analysis.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="roster"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Roster</FormLabel>
                    <FormControl>
                      <Textarea placeholder="List your players, positions, and who is on the bench..." {...field} rows={4} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="playerPerformanceData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Player Projections & Data</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Weekly projections, recent performance, etc." {...field} rows={4} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="matchupData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Matchup Data</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Opponent rankings, key injuries, weather..." {...field} rows={3}/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="scoringRules"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Scoring Rules</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Full PPR, 6-pt Passing TDs" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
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
            </form>
          </Form>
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
                 <div className="space-y-6 text-sm">
                    <div>
                        <h3 className="font-bold text-lg mb-2">Optimal Lineup:</h3>
                        <pre className="bg-card p-4 rounded-md whitespace-pre-wrap font-sans">{result.optimalLineup}</pre>
                    </div>
                     <div>
                        <h3 className="font-bold text-lg mb-2">AI Reasoning:</h3>
                        <p className="whitespace-pre-wrap font-sans leading-relaxed">{result.reasoning}</p>
                    </div>
                 </div>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
