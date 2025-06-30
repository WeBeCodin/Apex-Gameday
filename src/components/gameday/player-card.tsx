import Image from 'next/image';
import { cn } from "@/lib/utils";
import type { Player } from "@/lib/types";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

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
    <Card className="p-2.5 flex items-center gap-3 bg-card/70 transition-all hover:bg-card">
      <div className="relative">
        <Image
          src={player.headshot}
          alt={player.name}
          width={48}
          height={48}
          className="rounded-full"
          data-ai-hint="player headshot"
        />
        <Badge className="absolute -bottom-1 -right-1 px-1 py-0 text-xs font-bold border-0 bg-secondary text-secondary-foreground">{player.position}</Badge>
      </div>

      <div className="flex-1 grid gap-0.5">
        <p className="font-semibold leading-tight">{player.name}</p>
        <p className="text-xs text-muted-foreground">
          {player.team} <span className="mx-1">•</span> {player.opponent}
        </p>
      </div>
      
      {showGrades && player.grade && (
        <Badge variant="outline" className={cn("hidden sm:inline-flex text-base w-16 justify-center tabular-nums", getGradeColor(player.grade))}>
            {player.grade.toFixed(1)}
        </Badge>
      )}

      <div className="text-right">
        <p className="text-lg font-bold tabular-nums">{player.points.toFixed(1)}</p>
        <p className="text-xs text-muted-foreground tabular-nums">Proj. {player.projectedPoints.toFixed(1)}</p>
      </div>
    </Card>
  );
}
