"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Newspaper, Loader2, Share2 } from "lucide-react";
import { handleGenerateRecap } from "../actions";
import { GameRecapOutput } from "@/ai/flows/automated-game-recap";

const formSchema = z.object({
  leagueName: z.string().min(3, "Please provide a league name."),
  weekNumber: z.coerce.number().min(1).max(18),
  keyMatchups: z.string().min(10, "Provide summaries of key matchups."),
  topPerformers: z.string().min(10, "List the top performing players."),
  leagueStandings: z.string().min(10, "Provide the current league standings."),
});

const defaultValues = {
    leagueName: "Titans of Industry League",
    weekNumber: 14,
    keyMatchups: "Analytical Amy (124.5) defeats Social Sam (108.2) in a close one.\nCommissioner Chris (140.1) blows out Invested Ian (90.3).",
    topPerformers: "Christian McCaffrey (35.2 pts), Tyreek Hill (30.5 pts), Patrick Mahomes (28.5 pts)",
    leagueStandings: "1. Commissioner Chris (10-4)\n2. Analytical Amy (9-5)\n3. Social Sam (8-6)\n4. Invested Ian (7-7)"
}

export default function GameRecapsPage() {
  const [result, setResult] = useState<GameRecapOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
        const recapInput = {
            ...values,
            keyMatchups: values.keyMatchups.split('\n'),
            topPerformers: values.topPerformers.split(', '),
        }
      const response = await handleGenerateRecap(recapInput);
      setResult(response);
    } catch (error) {
      console.error("Error generating recap:", error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary tracking-wide">RECAP GENERATOR</CardTitle>
          <CardDescription>Enter the details from your league's week to generate a sports-journalist style recap.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                     <FormField
                        control={form.control}
                        name="leagueName"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>League Name</FormLabel>
                            <FormControl>
                            <Input placeholder="Your league's name" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="weekNumber"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Week</FormLabel>
                            <FormControl>
                            <Input type="number" placeholder="e.g., 14" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                </div>
              <FormField
                control={form.control}
                name="keyMatchups"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Key Matchups (one per line)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Team A (110.5) defeats Team B (98.2)" {...field} rows={3} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="topPerformers"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Top Performers (comma-separated)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Player A (30.2 pts), Player B (28.9 pts)..." {...field} rows={3} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="leagueStandings"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>League Standings</FormLabel>
                    <FormControl>
                      <Textarea placeholder="1. Team A (10-4) ..." {...field} rows={4}/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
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
            </form>
          </Form>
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
