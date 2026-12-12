import { sql } from 'drizzle-orm';
import { drizzle, type PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

export type DatabaseSchema = typeof schema;
export type DatabaseClient = PostgresJsDatabase<DatabaseSchema>;

export interface DatabaseClientOptions {
  url: string;
  ssl?: boolean;
  maxConnections?: number;
}

export interface DatabaseConnectionHandle {
  db: DatabaseClient;
  sqlClient: postgres.Sql;
  close: () => Promise<void>;
}

export interface DatabasePingResult {
  ok: boolean;
  latencyMs: number;
  error?: string;
}

function shouldUseSsl(url: string, explicitSsl?: boolean): boolean {
  if (explicitSsl !== undefined) {
    return explicitSsl;
  }
  return url.includes('neon.tech') || url.includes('sslmode=require');
}

/**
 * Creates a Drizzle ORM client backed by postgres-js, configured for both
 * local Docker PostgreSQL and serverless Neon PostgreSQL.
 */
export function createDatabaseClient(options: DatabaseClientOptions): DatabaseConnectionHandle {
  const useSsl = shouldUseSsl(options.url, options.ssl);

  const sqlClient = postgres(options.url, {
    max: options.maxConnections ?? 10,
    idle_timeout: 20,
    connect_timeout: 10,
    ssl: useSsl ? 'require' : false,
  });

  const db = drizzle(sqlClient, { schema });

  return {
    db,
    sqlClient,
    close: async () => {
      await sqlClient.end({ timeout: 5 });
    },
  };
}

/**
 * Performs a bounded SELECT 1 health probe against PostgreSQL.
 */
export async function checkDatabaseConnection(
  db: DatabaseClient,
  timeoutMs = 2000,
): Promise<DatabasePingResult> {
  const start = Date.now();
  let timer: ReturnType<typeof setTimeout> | undefined;

  try {
    const timeoutPromise = new Promise<never>((_resolve, reject) => {
      timer = setTimeout(() => {
        reject(new Error(`Database health check timed out after ${timeoutMs}ms`));
      }, timeoutMs);
    });

    await Promise.race([db.execute(sql`SELECT 1`), timeoutPromise]);

    return {
      ok: true,
      latencyMs: Date.now() - start,
    };
  } catch (error) {
    return {
      ok: false,
      latencyMs: Date.now() - start,
      error: error instanceof Error ? error.message : 'Unknown database connectivity error',
    };
  } finally {
    if (timer !== undefined) {
      clearTimeout(timer);
    }
  }
}
