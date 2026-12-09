import type { Metadata } from 'next';
import { Suspense } from 'react';
import { TournamentHub } from '@/components/tournaments/TournamentHub';

export const metadata: Metadata = {
  title: 'Tournaments',
  description:
    'Explore active and upcoming Valorant, League of Legends, PUBG Mobile, and MLBB tournaments on NexTourney.',
};

export default function TournamentsPage() {
  return (
    <div className="bg-[radial-gradient(ellipse_at_top,_rgba(13,148,136,0.12),_#0F172A_55%)]">
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-slate-400 sm:px-6 lg:px-8">
            Loading tournaments...
          </div>
        }
      >
        <TournamentHub
          title="Unified Tournament Hub"
          subtitle="Filter by esports title and live status. URL query parameters (?game=&status=) update in real time for direct sharing."
        />
      </Suspense>
    </div>
  );
}
