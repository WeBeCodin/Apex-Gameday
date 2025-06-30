import { cn } from "@/lib/utils";
import type { Player } from "@/lib/types";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";

interface PlayerCardProps {
  player: Player;
  showGrades: boolean;
}

const getGradeColor = (grade: number) => {
  if (grade >= 90) return "bg-teal-500/20 text-teal-300 border-teal-500/30";
  if (grade >= 80) return "bg-green-500/20 text-green-300 border-green-500/30";
  if (grade >= 70) return "bg-yellow-500/20 text-yellow-300 border-yellow-500/30";
  if (grade >= 60) return "bg-orange-500/20 text-orange-300 border-orange-500/30";
  return "bg-red-500/20 text-red-300 border-red-500/30";
};

export function PlayerCard({ player, showGrades }: PlayerCardProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Card className="bg-card/70 transition-all hover:bg-card cursor-pointer">
          <div className="w-full flex items-center justify-between p-3">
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
        
            {showGrades && player.grade && (
              <div className="px-2">
                <Badge variant="outline" className={cn("text-base w-16 justify-center tabular-nums", getGradeColor(player.grade))}>
                    {player.grade.toFixed(1)}
                </Badge>
              </div>
            )}

            <div className="text-right flex-shrink-0">
              <p className="text-2xl font-bold tabular-nums">{player.points.toFixed(1)}</p>
              <p className="text-xs text-muted-foreground tabular-nums">Proj. {player.projectedPoints.toFixed(1)}</p>
            </div>
          </div>
        </Card>
      </PopoverTrigger>
      <PopoverContent side="top" align="center" className="w-auto p-0 border-none bg-transparent shadow-none">
        <div className="relative h-48 w-48">
          <Image
            src={player.headshot}
            alt={player.name}
            fill
            className="object-cover rounded-lg"
            data-ai-hint="player headshot"
          />
          <div className="absolute bottom-1 right-1 bg-card/70 backdrop-blur-sm rounded-md p-1">
             <Image
              src={player.teamLogo}
              alt={`${player.team} logo`}
              width={32}
              height={32}
              data-ai-hint={`${player.team} team logo`}
            />
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
