import type { Team } from "@/lib/types";
import { PlayerCard } from "./player-card";

interface TeamRosterProps {
  team: Team;
  showGrades: boolean;
}

export function TeamRoster({ team, showGrades }: TeamRosterProps) {
  return (
    <div className="space-y-3">
      {team.players.map((player) => (
        <PlayerCard key={player.id} player={player} showGrades={showGrades} />
      ))}
    </div>
  );
}
