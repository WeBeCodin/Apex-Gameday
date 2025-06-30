"use client";

import { useState } from "react";
import type { Team } from "@/lib/types";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { TeamRoster } from "./team-roster";
import { WinProbabilityChart } from "./win-probability-chart";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface MatchupDashboardProps {
  team1: Team;
  team2: Team;
}

export function MatchupDashboard({ team1, team2 }: MatchupDashboardProps) {
  const [gradeDisplay, setGradeDisplay] = useState("game");

  return (
    <Card className="bg-card/50">
      <CardHeader className="p-4 md:p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="grid gap-1">
            <h2 className="font-headline text-2xl text-primary tracking-wide">
              LIVE MATCHUP
            </h2>
            <p className="text-muted-foreground">Week 14</p>
          </div>
          <Tabs defaultValue="game" value={gradeDisplay} onValueChange={setGradeDisplay} className="w-full sm:w-auto">
            <TabsList className="w-full grid grid-cols-3">
              <TabsTrigger value="game">Game Grades</TabsTrigger>
              <TabsTrigger value="season">Season Grades</TabsTrigger>
              <TabsTrigger value="off">Off</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        <div className="grid grid-cols-2 gap-4 text-center mt-4">
          <div>
            <p className="text-lg font-bold">{team1.name}</p>
            <p className="text-sm text-muted-foreground">{team1.owner}</p>
          </div>
          <div>
            <p className="text-lg font-bold">{team2.name}</p>
            <p className="text-sm text-muted-foreground">{team2.owner}</p>
          </div>
        </div>
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4 mt-2">
           <p className="text-3xl sm:text-4xl font-bold text-right tabular-nums">{team1.score.toFixed(1)}</p>
           <p className="text-xl font-bold text-muted-foreground">SCORE</p>
           <p className="text-3xl sm:text-4xl font-bold text-left tabular-nums">{team2.score.toFixed(1)}</p>

           <p className="text-sm text-muted-foreground text-right tabular-nums">PROJ. {team1.projectedScore.toFixed(1)}</p>
           <p></p>
           <p className="text-sm text-muted-foreground text-left tabular-nums">PROJ. {team2.projectedScore.toFixed(1)}</p>
        </div>
      </CardHeader>
      <CardContent className="p-0 md:p-6 md:pt-0">
        <WinProbabilityChart />
        <Separator className="my-4" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
          <TeamRoster team={team1} gradeDisplay={gradeDisplay} />
          <TeamRoster team={team2} gradeDisplay={gradeDisplay} />
        </div>
      </CardContent>
    </Card>
  );
}
