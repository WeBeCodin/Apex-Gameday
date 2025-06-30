import { MatchupDashboard } from '@/components/gameday/matchup-dashboard';
import { VideoHighlights } from '@/components/gameday/video-highlights';
import { LiveChat } from '@/components/gameday/live-chat';
import { team1, team2 } from '@/lib/mock-data';

export default function Home() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 xl:gap-8">
      <div className="lg:col-span-3">
        <MatchupDashboard team1={team1} team2={team2} />
      </div>
      <div className="lg:col-span-2 flex flex-col gap-6 xl:gap-8">
        <VideoHighlights />
        <LiveChat team1={team1} team2={team2} />
      </div>
    </div>
  );
}
