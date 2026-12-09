import dotenv from 'dotenv';
import path from 'node:path';

// Load server/.env first, then allow root .env fallback without overriding explicit env vars
dotenv.config({ path: path.resolve(process.cwd(), '.env') });
dotenv.config({ path: path.resolve(process.cwd(), '../.env') });

export type NodeEnv = 'development' | 'test' | 'production';

export interface ServerConfig {
  readonly nodeEnv: NodeEnv;
  readonly port: number;
  readonly clientUrl: string;
  readonly databaseUrl: string | undefined;
  readonly dbSsl: boolean;
}

function parseNodeEnv(value: string | undefined): NodeEnv {
  if (value === 'production' || value === 'test') {
    return value;
  }
  return 'development';
}

function parsePort(value: string | undefined, fallback: number): number {
  if (!value) {
    return fallback;
  }
  const parsed = Number.parseInt(value, 10);
  if (Number.isNaN(parsed) || parsed <= 0 || parsed > 65535) {
    throw new Error(`Invalid PORT environment variable: "${value}"`);
  }
  return parsed;
}

function parseBoolean(value: string | undefined): boolean {
  return value?.toLowerCase() === 'true';
}

export const env: ServerConfig = {
  nodeEnv: parseNodeEnv(process.env.NODE_ENV),
  port: parsePort(process.env.PORT, 5000),
  clientUrl: process.env.CLIENT_URL?.trim() || 'http://localhost:3000',
  databaseUrl: process.env.DATABASE_URL?.trim() || undefined,
  dbSsl: parseBoolean(process.env.DB_SSL),
};
