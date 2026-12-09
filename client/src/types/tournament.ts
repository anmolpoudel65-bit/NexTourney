export const GAME_FILTERS = [
  'All',
  'Valorant',
  'League of Legends',
  'PUBG Mobile',
  'MLBB',
] as const;

export type GameFilter = (typeof GAME_FILTERS)[number];
export type GameTitle = Exclude<GameFilter, 'All'>;

export const STATUS_FILTERS = ['All', 'Ongoing', 'Upcoming'] as const;

export type StatusFilter = (typeof STATUS_FILTERS)[number];
export type TournamentLifecycleStatus = Exclude<StatusFilter, 'All'>;

export type BracketFormat =
  | 'SINGLE_ELIM'
  | 'DOUBLE_ELIM'
  | 'SWISS'
  | 'ROUND_ROBIN';

export interface TournamentSummary {
  readonly id: string;
  readonly title: string;
  readonly gameTitle: GameTitle;
  readonly format: BracketFormat;
  readonly status: TournamentLifecycleStatus;
  readonly entryFeeNpr: number;
  readonly prizePoolNpr: number;
  readonly registeredTeams: number;
  readonly maxTeams: number;
  readonly startsAtLabel: string;
  readonly organizerName: string;
  readonly region: string;
  readonly hasLiveWatchParty: boolean;
}
