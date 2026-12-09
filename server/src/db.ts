import { Pool, type QueryResult, type QueryResultRow } from 'pg';
import { env } from './config/env';

export type DatabaseConnectionState = 'connected' | 'disconnected';

let poolInstance: Pool | null = null;

function createPool(connectionString: string): Pool {
  const pool = new Pool({
    connectionString,
    max: 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 3_000,
    ...(env.dbSsl ? { ssl: { rejectUnauthorized: false } } : {}),
  });

  pool.on('error', (err) => {
    console.error('[DB] Unexpected idle client error:', err.message);
  });

  return pool;
}

/**
 * Returns the shared PostgreSQL connection pool when DATABASE_URL is configured.
 */
export function getPool(): Pool | null {
  if (!env.databaseUrl) {
    return null;
  }
  if (!poolInstance) {
    poolInstance = createPool(env.databaseUrl);
  }
  return poolInstance;
}

/**
 * Executes a parameterized SQL query against the shared PostgreSQL pool.
 */
export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params?: readonly unknown[],
): Promise<QueryResult<T>> {
  const pool = getPool();
  if (!pool) {
    throw new Error('DATABASE_URL is not configured; cannot execute SQL query.');
  }
  return params ? pool.query<T>(text, [...params]) : pool.query<T>(text);
}

function formatDatabaseError(error: unknown): string {
  if (error instanceof AggregateError) {
    const innerMessages = error.errors
      .map((inner) => (inner instanceof Error ? inner.message || inner.name : String(inner)))
      .filter(Boolean);
    if (innerMessages.length > 0) {
      return innerMessages.join('; ');
    }
  }

  if (error instanceof Error) {
    if (error.message) {
      return error.message;
    }
    if ('code' in error && typeof error.code === 'string') {
      return error.code;
    }
    return error.name;
  }

  return 'Unknown database error';
}

/**
 * Verifies live database connectivity by running SELECT 1.
 */
export async function checkDatabaseHealth(): Promise<DatabaseConnectionState> {
  const pool = getPool();
  if (!pool) {
    return 'disconnected';
  }

  try {
    await pool.query('SELECT 1 AS ok');
    return 'connected';
  } catch (error) {
    console.warn(`[DB] Health check SELECT 1 failed: ${formatDatabaseError(error)}`);
    return 'disconnected';
  }
}

/**
 * Gracefully drains and closes the PostgreSQL pool on server shutdown.
 */
export async function closeDatabasePool(): Promise<void> {
  if (poolInstance) {
    await poolInstance.end();
    poolInstance = null;
  }
}
