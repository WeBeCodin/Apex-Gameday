import type { Team } from './types';

export const team1: Team = {
  name: 'Gridiron Goats',
  owner: 'Analytical Amy',
  score: 124.5,
  projectedScore: 135.2,
  players: [
    { id: 'p1', name: 'Patrick Mahomes', position: 'QB', team: 'KC', points: 28.5, projectedPoints: 25.5, stats: '320 Yds, 3 TD', grade: 92.1, headshot: 'https://sleepercdn.com/content/nfl/players/thumb/4881.jpg', teamLogo: 'https://sleepercdn.com/images/team_logos/nfl/kc.png', opponent: 'vs DEN' },
    { id: 'p2', name: 'Christian McCaffrey', position: 'RB', team: 'SF', points: 35.2, projectedPoints: 22.1, stats: '110 Yds, 2 TD, 5 Rec', grade: 95.5, headshot: 'https://sleepercdn.com/content/nfl/players/thumb/4017.jpg', teamLogo: 'https://sleepercdn.com/images/team_logos/nfl/sf.png', opponent: '@ LAR' },
    { id: 'p3', name: 'Bijan Robinson', position: 'RB', team: 'ATL', points: 18.9, projectedPoints: 17.8, stats: '85 Yds, 1 TD, 4 Rec', grade: 84.3, headshot: 'https://sleepercdn.com/content/nfl/players/thumb/9446.jpg', teamLogo: 'https://sleepercdn.com/images/team_logos/nfl/atl.png', opponent: 'vs CAR' },
    { id: 'p4', name: 'Justin Jefferson', position: 'WR', team: 'MIN', points: 22.4, projectedPoints: 21.0, stats: '8 Rec, 124 Yds, 1 TD', grade: 88.9, headshot: 'https://sleepercdn.com/content/nfl/players/thumb/6794.jpg', teamLogo: 'https://sleepercdn.com/images/team_logos/nfl/min.png', opponent: 'vs TB' },
    { id: 'p5', name: 'Amon-Ra St. Brown', position: 'WR', team: 'DET', points: 15.5, projectedPoints: 18.5, stats: '7 Rec, 85 Yds', grade: 78.0, headshot: 'https://sleepercdn.com/content/nfl/players/thumb/7557.jpg', teamLogo: 'https://sleepercdn.com/images/team_logos/nfl/det.png', opponent: '@ KC' },
    { id: 'p6', name: 'Travis Kelce', position: 'TE', team: 'KC', points: 4.0, projectedPoints: 16.3, stats: '2 Rec, 20 Yds', grade: 55.2, headshot: 'https://sleepercdn.com/content/nfl/players/thumb/2237.jpg', teamLogo: 'https://sleepercdn.com/images/team_logos/nfl/kc.png', opponent: 'vs DEN' },
  ]
};

export const team2: Team = {
  name: 'Touchdown Titans',
  owner: 'Social Sam',
  score: 108.2,
  projectedScore: 115.8,
  players: [
    { id: 'p7', name: 'Jalen Hurts', position: 'QB', team: 'PHI', points: 25.8, projectedPoints: 24.2, stats: '280 Yds, 2 TD, 35 Rush Yds', grade: 89.5, headshot: 'https://sleepercdn.com/content/nfl/players/thumb/6803.jpg', teamLogo: 'https://sleepercdn.com/images/team_logos/nfl/phi.png', opponent: '@ NE' },
    { id: 'p8', name: 'Saquon Barkley', position: 'RB', team: 'PHI', points: 12.3, projectedPoints: 15.5, stats: '60 Yds, 3 Rec', grade: 68.7, headshot: 'https://sleepercdn.com/content/nfl/players/thumb/4866.jpg', teamLogo: 'https://sleepercdn.com/images/team_logos/nfl/phi.png', opponent: 'vs DAL' },
    { id: 'p9', name: 'Derrick Henry', position: 'RB', team: 'BAL', points: 20.1, projectedPoints: 14.1, stats: '105 Yds, 1 TD', grade: 81.1, headshot: 'https://sleepercdn.com/content/nfl/players/thumb/3239.jpg', teamLogo: 'https://sleepercdn.com/images/team_logos/nfl/bal.png', opponent: '@ NO' },
    { id: 'p10', name: 'Tyreek Hill', position: 'WR', team: 'MIA', points: 30.5, projectedPoints: 20.2, stats: '10 Rec, 155 Yds, 1 TD', grade: 93.4, headshot: 'https://sleepercdn.com/content/nfl/players/thumb/3306.jpg', teamLogo: 'https://sleepercdn.com/images/team_logos/nfl/mia.png', opponent: '@ LAC' },
    { id: 'p11', name: 'Ja\'Marr Chase', position: 'WR', team: 'CIN', points: 19.5, projectedPoints: 19.8, stats: '9 Rec, 105 Yds', grade: 82.8, headshot: 'https://sleepercdn.com/content/nfl/players/thumb/7525.jpg', teamLogo: 'https://sleepercdn.com/images/team_logos/nfl/cin.png', opponent: 'vs CLE' },
    { id: 'p12', name: 'T.J. Hockenson', position: 'TE', team: 'MIN', points: 0, projectedPoints: 12.0, stats: 'DNP', grade: 40.0, headshot: 'https://sleepercdn.com/content/nfl/players/thumb/5884.jpg', teamLogo: 'https://sleepercdn.com/images/team_logos/nfl/min.png', opponent: 'vs TB' },
  ]
};
