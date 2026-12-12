'use client';

import type { ApiSuccessResponse, HealthCheckPayload } from '@luxenlo/types';
import { useEffect, useState } from 'react';
import { getWebEnv } from '../lib/env';

type ProbeState =
  | { kind: 'checking' }
  | { kind: 'reachable'; payload: HealthCheckPayload }
  | { kind: 'unreachable'; reason: string };

export function ApiHealthIndicator() {
  const [state, setState] = useState<ProbeState>({ kind: 'checking' });

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3500);
    const { NEXT_PUBLIC_API_URL } = getWebEnv();

    async function probe(): Promise<void> {
      try {
        const response = await fetch(`${NEXT_PUBLIC_API_URL}/api/v1/health`, {
          method: 'GET',
          headers: { Accept: 'application/json' },
          signal: controller.signal,
        });

        if (!response.ok) {
          setState({
            kind: 'unreachable',
            reason: `API responded with HTTP ${response.status}`,
          });
          return;
        }

        const json = (await response.json()) as ApiSuccessResponse<HealthCheckPayload>;
        setState({ kind: 'reachable', payload: json.data });
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') {
          setState({ kind: 'unreachable', reason: 'API health probe timed out' });
          return;
        }
        setState({
          kind: 'unreachable',
          reason: 'API endpoint not running or unreachable from browser',
        });
      } finally {
        clearTimeout(timeoutId);
      }
    }

    void probe();

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  if (state.kind === 'checking') {
    return (
      <div
        role="status"
        className="inline-flex items-center gap-3 border border-[#D6BF8B]/25 bg-[#101512]/55 px-4 py-2.5 text-xs tracking-wide text-[#F7F5EF]/80"
      >
        <span className="h-2 w-2 rounded-full bg-[#D6BF8B]/70" aria-hidden="true" />
        <span>Verifying @luxenlo/api live health...</span>
      </div>
    );
  }

  if (state.kind === 'reachable') {
    const dbStatus = state.payload.checks.database.status;
    return (
      <div
        role="status"
        className="inline-flex flex-wrap items-center gap-3 border border-[#D6BF8B]/40 bg-[#101512]/70 px-4 py-2.5 text-xs tracking-wide text-[#F7F5EF]"
      >
        <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
        <span>
          API Operational ({state.payload.apiVersion} · {state.payload.environment}) · Database:{' '}
          {dbStatus}
        </span>
      </div>
    );
  }

  return (
    <div
      role="status"
      className="inline-flex flex-wrap items-center gap-3 border border-[#D6BF8B]/25 bg-[#101512]/55 px-4 py-2.5 text-xs tracking-wide text-[#F7F5EF]/80"
    >
      <span className="h-2 w-2 rounded-full bg-[#D6BF8B]" aria-hidden="true" />
      <span>API Offline — {state.reason}</span>
    </div>
  );
}
