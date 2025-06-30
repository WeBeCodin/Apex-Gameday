"use client";

import { cn } from "@/lib/utils";
import type { Player } from "@/lib/types";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

interface PlayerCardProps {
  player: Player;
  gradeDisplay: string;
}

const getGradeColor = (grade: number) => {
  if (grade >= 90) return "bg-teal-500/20 text-teal-300 border-teal-500/30";
  if (grade >= 80) return "bg-green-500/20 text-green-300 border-green-500/30";
  if (grade >= 70) return "bg-yellow-500/20 text-yellow-300 border-yellow-500/30";
  if (grade >= 60) return "bg-orange-500/20 text-orange-300 border-orange-500/30";
  return "bg-red-500/20 text-red-300 border-red-500/30";
};

export function PlayerCard({ player, gradeDisplay }: PlayerCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const grade = gradeDisplay === 'game' ? player.grade : player.seasonGrade;

  return (
    <Card
      className="bg-card/70 transition-all hover:bg-card cursor-pointer relative overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setIsHovered(!isHovered)}
    >
      {/* Base player info */}
      <div className="relative w-full flex items-center justify-between p-3">
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <div className="w-8 flex-shrink-0 text-center">
            <p className="text-sm font-bold text-muted-foreground">{player.position}</p>
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-base leading-tight truncate">{player.name}</p>
            <p className="text-xs text-muted-foreground">
              {player.team} <span className="mx-1">•</span> {player.opponent}
            </p>
          </div>
        </div>
    
        {gradeDisplay !== 'off' && grade && (
          <div className="px-2">
            <Badge variant="outline" className={cn("text-base w-16 justify-center tabular-nums", getGradeColor(grade))}>
                {grade.toFixed(1)}
            </Badge>
          </div>
        )}

        <div className="text-right flex-shrink-0">
          <p className="text-2xl font-bold tabular-nums">{player.points.toFixed(1)}</p>
          <p className="text-xs text-muted-foreground tabular-nums">Proj. {player.projectedPoints.toFixed(1)}</p>
        </div>
      </div>

      {/* Sliding Overlay */}
      <div
        className={cn(
          "absolute inset-0 z-10 transition-transform duration-300 ease-in-out",
          isHovered ? "translate-y-0" : "translate-y-full"
        )}
      >
        <Image
          src={player.headshot}
          alt=""
          fill
          className="object-contain object-bottom sm:object-cover sm:object-top"
          data-ai-hint="player headshot"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
        <Image
          src={player.teamLogo}
          alt={`${player.team} logo`}
          width={40}
          height={40}
          className="absolute bottom-2 right-2 h-10 w-10 opacity-80"
          data-ai-hint={`${player.team} team logo`}
        />
      </div>
    </Card>
  );
}
