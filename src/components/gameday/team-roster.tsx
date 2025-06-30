import type { Team } from "@/lib/types";
import { PlayerCard } from "./player-card";

interface TeamRosterProps {
  team: Team;
  gradeDisplay: string;
}

export function TeamRoster({ team, gradeDisplay }: TeamRosterProps) {
  return (
    <div className="space-y-3">
      {team.players.map((player) => (
        <PlayerCard key={player.id} player={player} gradeDisplay={gradeDisplay} />
      ))}
    </div>
  );
}
