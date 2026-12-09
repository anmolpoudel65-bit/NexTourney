'use client';

import { Activity } from 'lucide-react';
import { useEffect, useState } from 'react';

interface ApiHealthPayload {
  readonly status: 'ok';
  readonly db: 'connected' | 'disconnected';
  readonly timestamp: string;
}

type BadgeState =
  | { readonly kind: 'checking' }
  | { readonly kind: 'reachable'; readonly db: 'connected' | 'disconnected' }
  | { readonly kind: 'offline' };

export function HealthStatusBadge() {
  const [state, setState] = useState<BadgeState>({ kind: 'checking' });

  useEffect(() => {
    const controller = new AbortController();
    const apiBaseUrl =
      process.env.NEXT_PUBLIC_API_URL?.trim() || 'http://localhost:5000';

    async function checkServerHealth() {
      try {
        const response = await fetch(`${apiBaseUrl}/api/health`, {
          signal: controller.signal,
          cache: 'no-store',
        });
        if (!response.ok) {
          setState({ kind: 'offline' });
          return;
        }
        const data = (await response.json()) as Partial<ApiHealthPayload>;
        if (data.status === 'ok' && (data.db === 'connected' || data.db === 'disconnected')) {
          setState({ kind: 'reachable', db: data.db });
        } else {
          setState({ kind: 'offline' });
        }
      } catch {
        if (!controller.signal.aborted) {
          setState({ kind: 'offline' });
        }
      }
    }

    void checkServerHealth();
    return () => controller.abort();
  }, []);

  if (state.kind === 'checking') {
    return (
      <span className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-[#0F172A]/90 px-3 py-1 text-xs font-medium text-slate-300">
        <Activity className="h-3.5 w-3.5 animate-pulse text-[#3B82F6]" aria-hidden="true" />
        Checking API Telemetry...
      </span>
    );
  }

  if (state.kind === 'offline') {
    return (
      <span className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-[#0F172A]/90 px-3 py-1 text-xs font-medium text-slate-400">
        <span className="h-2 w-2 rounded-full bg-amber-400" aria-hidden="true" />
        API Standby (Start server on :5000)
      </span>
    );
  }

  const dbConnected = state.db === 'connected';
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${
        dbConnected
          ? 'border-[#0D9488]/40 bg-[#0D9488]/15 text-[#2DD4BF]'
          : 'border-[#2563EB]/40 bg-[#2563EB]/15 text-[#93C5FD]'
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          dbConnected ? 'bg-[#0D9488]' : 'bg-[#2563EB]'
        }`}
        aria-hidden="true"
      />
      API Online &bull; DB: {state.db}
    </span>
  );
}
