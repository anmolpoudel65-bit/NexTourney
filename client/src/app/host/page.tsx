import type { Metadata } from 'next';
import Link from 'next/link';
import { BracketFormat } from '@/types/tournament';
import { FORMAT_LABELS } from '@/data/mockTournaments';
import { Layers, PlusCircle, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Host Tournament',
  description:
    'Create and manage competitive esports tournaments with automated brackets and eSewa/Khalti reconciliation.',
};

const SUPPORTED_FORMATS: ReadonlyArray<{
  readonly key: BracketFormat;
  readonly summary: string;
}> = [
  {
    key: 'SINGLE_ELIM',
    summary: 'Fast knockout bracket with instant winner advancement.',
  },
  {
    key: 'DOUBLE_ELIM',
    summary: 'Upper and lower brackets for high-stakes collegiate finals.',
  },
  {
    key: 'SWISS',
    summary: 'Score-paired multi-round qualifiers for large squad pools.',
  },
  {
    key: 'ROUND_ROBIN',
    summary: 'Every squad plays every group opponent with automated standings.',
  },
];

export default function HostTournamentPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-slate-800 bg-[#131F38]/90 p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/40 bg-[#2563EB]/15 px-3 py-1 text-xs font-semibold text-[#93C5FD]">
              <PlusCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Organizer Console • Sprint 2 Target
            </span>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-50">
              Host a Tournament on NexTourney
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
              Publish custom rulebooks, accept entry fees in NPR via eSewa or
              Khalti, auto-generate brackets, and resolve screenshot-backed
              disputes from one dashboard.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/register"
              className="rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
            >
              Register as Organizer
            </Link>
            <Link
              href="/login"
              className="rounded-xl border border-slate-700 bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-slate-800"
            >
              Organizer Login
            </Link>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SUPPORTED_FORMATS.map((item) => (
            <div
              key={item.key}
              className="rounded-xl border border-slate-800 bg-[#0F172A] p-4"
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-[#2DD4BF]">
                <Layers className="h-4 w-4" aria-hidden="true" />
                {item.key}
              </div>
              <h2 className="mt-2 text-sm font-bold text-slate-100">
                {FORMAT_LABELS[item.key]}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                {item.summary}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-[#0D9488]/30 bg-[#0D9488]/10 px-4 py-3 text-xs text-slate-200">
          <ShieldCheck
            className="h-4 w-4 shrink-0 text-[#2DD4BF]"
            aria-hidden="true"
          />
          PostgreSQL constraints for `tournaments`, `registrations`, `payments`,
          and `matches` are ready in `database/migrations/001_initial_schema.sql`.
        </div>
      </div>
    </div>
  );
}
