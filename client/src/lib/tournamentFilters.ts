import {
  GAME_FILTERS,
  STATUS_FILTERS,
  type GameFilter,
  type StatusFilter,
  type TournamentSummary,
} from '@/types/tournament';

function matchFilterOption<T extends string>(
  rawValue: string | null,
  allowedOptions: readonly T[],
  fallback: T,
): T {
  if (!rawValue) {
    return fallback;
  }
  const normalized = rawValue.trim().toLowerCase();
  const matched = allowedOptions.find(
    (option) => option.toLowerCase() === normalized,
  );
  return matched ?? fallback;
}

export function parseGameFilter(rawValue: string | null): GameFilter {
  return matchFilterOption(rawValue, GAME_FILTERS, 'All');
}

export function parseStatusFilter(rawValue: string | null): StatusFilter {
  return matchFilterOption(rawValue, STATUS_FILTERS, 'All');
}

export function buildTournamentSearchParams(
  currentSearch: string,
  nextGame: GameFilter,
  nextStatus: StatusFilter,
): string {
  const params = new URLSearchParams(currentSearch);

  if (nextGame === 'All') {
    params.delete('game');
  } else {
    params.set('game', nextGame);
  }

  if (nextStatus === 'All') {
    params.delete('status');
  } else {
    params.set('status', nextStatus);
  }

  return params.toString();
}

export function filterTournaments(
  tournaments: readonly TournamentSummary[],
  game: GameFilter,
  status: StatusFilter,
): TournamentSummary[] {
  return tournaments.filter((item) => {
    const matchesGame = game === 'All' || item.gameTitle === game;
    const matchesStatus = status === 'All' || item.status === status;
    return matchesGame && matchesStatus;
  });
}

export function formatNpr(amount: number): string {
  if (amount <= 0) {
    return 'Free Entry';
  }
  return `NPR ${amount.toLocaleString('en-US')}`;
}
