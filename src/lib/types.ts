export type Player = {
  id: string;
  name: string;
  position: 'QB' | 'RB' | 'WR' | 'TE' | 'K' | 'DEF';
  team: string;
  points: number;
  projectedPoints: number;
  stats: string;
  grade?: number;
  seasonGrade?: number;
  headshot: string;
  teamLogo: string;
  opponent: string;
};

export type Team = {
  name:string;
  owner: string;
  players: Player[];
  score: number;
  projectedScore: number;
};
