import type { DatabaseConnectionState } from '../db';

export interface HealthResponse {
  readonly status: 'ok';
  readonly db: DatabaseConnectionState;
  readonly timestamp: string;
}
