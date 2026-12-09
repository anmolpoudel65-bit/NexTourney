'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Gamepad2, RotateCcw } from 'lucide-react';
import { TournamentCard } from '@/components/tournaments/TournamentCard';
import { MOCK_TOURNAMENTS } from '@/data/mockTournaments';
import {
  buildTournamentSearchParams,
  filterTournaments,
  parseGameFilter,
  parseStatusFilter,
} from '@/lib/tournamentFilters';
import {
  GAME_FILTERS,
  STATUS_FILTERS,
  type GameFilter,
  type StatusFilter,
} from '@/types/tournament';

interface TournamentHubProps {
  readonly title?: string;
  readonly subtitle?: string;
}

export function TournamentHub({
  title = 'Active & Upcoming Tournaments',
  subtitle = 'Filter regional esports brackets by title or lifecycle state. URL parameters stay synced for shareable views.',
}: TournamentHubProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const activeGame = parseGameFilter(searchParams.get('game'));
  const activeStatus = parseStatusFilter(searchParams.get('status'));

  const filteredTournaments = filterTournaments(
    MOCK_TOURNAMENTS,
    activeGame,
    activeStatus,
  );

  const updateFilters = (nextGame: GameFilter, nextStatus: StatusFilter) => {
    const query = buildTournamentSearchParams(
      searchParams.toString(),
      nextGame,
      nextStatus,
    );
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  };

  const hasActiveFilters = activeGame !== 'All' || activeStatus !== 'All';

  return (
    <section
      aria-labelledby="tournament-hub-heading"
      className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-6 md:flex-row md:items-end">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2DD4BF]">
            <Gamepad2 className="h-4 w-4" aria-hidden="true" />
            Tournament Discovery Hub
          </div>
          <h2
            id="tournament-hub-heading"
            className="mt-1.5 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl"
          >
            {title}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-400">{subtitle}</p>
        </div>

        <div
          role="tablist"
          aria-label="Tournament status filter"
          className="inline-flex self-start rounded-xl border border-slate-800 bg-[#0B1120] p-1"
        >
          {STATUS_FILTERS.map((statusOption) => {
            const selected = activeStatus === statusOption;
            return (
              <button
                key={statusOption}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => updateFilters(activeGame, statusOption)}
                className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  selected
                    ? statusOption === 'Ongoing'
                      ? 'bg-[#0D9488] text-white shadow-sm'
                      : 'bg-[#2563EB] text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {statusOption}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Filter tournaments by game"
          className="flex flex-wrap items-center gap-2"
        >
          {GAME_FILTERS.map((gameOption) => {
            const selected = activeGame === gameOption;
            return (
              <button
                key={gameOption}
                type="button"
                aria-pressed={selected}
                onClick={() => updateFilters(gameOption, activeStatus)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  selected
                    ? 'bg-[#2563EB] text-white shadow-md shadow-[#2563EB]/25'
                    : 'border border-slate-800 bg-[#131F38] text-slate-300 hover:border-slate-700 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {gameOption}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span>
            Showing{' '}
            <strong className="text-slate-200">
              {filteredTournaments.length}
            </strong>{' '}
            {filteredTournaments.length === 1 ? 'tournament' : 'tournaments'}
          </span>
          {hasActiveFilters ? (
            <button
              type="button"
              onClick={() => updateFilters('All', 'All')}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1 font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Reset
            </button>
          ) : null}
        </div>
      </div>

      {filteredTournaments.length > 0 ? (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTournaments.map((tournament) => (
            <TournamentCard key={tournament.id} tournament={tournament} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-800 bg-[#131F38]/50 px-6 py-12 text-center">
          <p className="text-base font-semibold text-slate-200">
            No tournaments match &ldquo;{activeGame}&rdquo; ({activeStatus}).
          </p>
          <p className="mt-1 text-sm text-slate-400">
            Try switching status tabs or resetting game filters to view all
            available competitions.
          </p>
          <button
            type="button"
            onClick={() => updateFilters('All', 'All')}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1D4ED8]"
          >
            Show All Tournaments
          </button>
        </div>
      )}
    </section>
  );
}
