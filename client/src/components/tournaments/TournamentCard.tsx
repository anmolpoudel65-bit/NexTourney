import Link from 'next/link';
import { Calendar, Coins, Radio, Users } from 'lucide-react';
import { FORMAT_LABELS } from '@/data/mockTournaments';
import { formatNpr } from '@/lib/tournamentFilters';
import type { TournamentSummary } from '@/types/tournament';

interface TournamentCardProps {
  readonly tournament: TournamentSummary;
}

export function TournamentCard({ tournament }: TournamentCardProps) {
  const isOngoing = tournament.status === 'Ongoing';
  const fillPercent = Math.min(
    100,
    Math.round((tournament.registeredTeams / tournament.maxTeams) * 100),
  );

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#131F38]/90 p-5 shadow-lg shadow-slate-950/40 transition hover:border-[#2563EB]/60 hover:bg-[#162442]">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-md border border-slate-700 bg-[#0F172A] px-2.5 py-1 text-xs font-semibold text-slate-200">
            {tournament.gameTitle}
          </span>

          {isOngoing ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0D9488]/40 bg-[#0D9488]/15 px-2.5 py-1 text-xs font-semibold text-[#2DD4BF]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0D9488] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0D9488]" />
              </span>
              Ongoing
            </span>
          ) : (
            <span className="inline-flex items-center rounded-full border border-[#2563EB]/40 bg-[#2563EB]/15 px-2.5 py-1 text-xs font-semibold text-[#93C5FD]">
              Upcoming
            </span>
          )}
        </div>

        <h3 className="mt-4 text-lg font-bold leading-snug text-slate-50 transition group-hover:text-[#60A5FA]">
          {tournament.title}
        </h3>
        <p className="mt-1 text-xs font-medium text-slate-400">
          Hosted by {tournament.organizerName} &bull; {tournament.region}
        </p>

        <dl className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-slate-800/80 bg-[#0F172A]/80 p-3 text-xs">
          <div>
            <dt className="flex items-center gap-1 text-slate-400">
              <Coins className="h-3.5 w-3.5 text-[#3B82F6]" aria-hidden="true" />
              Entry Fee
            </dt>
            <dd className="mt-0.5 font-semibold text-slate-100">
              {formatNpr(tournament.entryFeeNpr)}
            </dd>
          </div>
          <div>
            <dt className="text-slate-400">Prize Pool</dt>
            <dd className="mt-0.5 font-semibold text-[#2DD4BF]">
              NPR {tournament.prizePoolNpr.toLocaleString('en-US')}
            </dd>
          </div>
          <div>
            <dt className="text-slate-400">Format</dt>
            <dd className="mt-0.5 font-medium text-slate-200">
              {FORMAT_LABELS[tournament.format]}
            </dd>
          </div>
          <div>
            <dt className="flex items-center gap-1 text-slate-400">
              <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              Schedule
            </dt>
            <dd className="mt-0.5 font-medium text-slate-200">
              {tournament.startsAtLabel}
            </dd>
          </div>
        </dl>

        <div className="mt-4">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-300">
              <Users className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              Slots Filled
            </span>
            <span className="font-semibold text-slate-200">
              {tournament.registeredTeams} / {tournament.maxTeams} Teams
            </span>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className={`h-full rounded-full transition-all ${
                isOngoing ? 'bg-[#0D9488]' : 'bg-[#2563EB]'
              }`}
              style={{ width: `${fillPercent}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2 border-t border-slate-800/80 pt-4">
        {tournament.hasLiveWatchParty ? (
          <Link
            href="/watch-parties"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#0D9488]/40 bg-[#0D9488]/15 px-3 py-2 text-xs font-semibold text-[#2DD4BF] transition hover:bg-[#0D9488]/25"
          >
            <Radio className="h-3.5 w-3.5" aria-hidden="true" />
            Watch Party Live
          </Link>
        ) : (
          <Link
            href="/register"
            className="inline-flex flex-1 items-center justify-center rounded-lg bg-[#2563EB] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#1D4ED8]"
          >
            Register Squad
          </Link>
        )}
        <Link
          href={`/tournaments?game=${encodeURIComponent(tournament.gameTitle)}&status=${encodeURIComponent(tournament.status)}`}
          className="rounded-lg border border-slate-700 px-3 py-2 text-xs font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
        >
          Filter Similar
        </Link>
      </div>
    </article>
  );
}
