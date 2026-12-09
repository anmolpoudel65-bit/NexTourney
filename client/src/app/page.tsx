import Link from 'next/link';
import { ArrowRight, Radio, ShieldCheck, Trophy, Zap } from 'lucide-react';
import { Suspense } from 'react';
import { HealthStatusBadge } from '@/components/home/HealthStatusBadge';
import { TournamentHub } from '@/components/tournaments/TournamentHub';

const PLATFORM_PILLARS = [
  {
    icon: Trophy,
    title: 'Dynamic Bracket Engine',
    description:
      'Single/Double Elimination, Swiss, and Round-Robin brackets synchronized over WebSockets.',
    accent: 'text-[#60A5FA] bg-[#2563EB]/15 border-[#2563EB]/30',
  },
  {
    icon: Radio,
    title: 'Synced Watch Parties',
    description:
      'One-to-many WebRTC live casts and HLS VOD watch rooms with play/pause/seek host sync.',
    accent: 'text-[#2DD4BF] bg-[#0D9488]/15 border-[#0D9488]/30',
  },
  {
    icon: ShieldCheck,
    title: 'eSewa, Khalti & Proof Audits',
    description:
      'Verified registration payouts and screenshot-backed score dispute resolution.',
    accent: 'text-[#60A5FA] bg-[#2563EB]/15 border-[#2563EB]/30',
  },
] as const;

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-slate-800/80 bg-[radial-gradient(ellipse_at_top,_rgba(37,99,235,0.22),_#0F172A_60%)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0D9488]/40 bg-[#0D9488]/15 px-3 py-1 text-xs font-semibold text-[#2DD4BF]">
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              Real-Time Esports Operations
            </span>
            <HealthStatusBadge />
          </div>

          <h1 className="mt-6 max-w-3xl text-3xl font-extrabold tracking-tight text-slate-50 sm:text-5xl">
            Run Live Esports Tournaments, Brackets &amp; Watch Parties in{' '}
            <span className="text-[#3B82F6]">One Arena</span>.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            NexTourney centralizes squad registration, automated bracket
            progression, synchronized live match watch rooms, and localized
            eSewa/Khalti entry verification for regional competitive gaming.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/tournaments"
              className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#2563EB]/30 transition hover:bg-[#1D4ED8]"
            >
              Browse Tournaments
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/host"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#131F38] px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-600 hover:bg-slate-800"
            >
              Host a Tournament
            </Link>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {PLATFORM_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-slate-800/90 bg-[#131F38]/80 p-5 backdrop-blur-sm"
                >
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${pillar.accent}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-3.5 text-base font-bold text-slate-100">
                    {pillar.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-slate-400 sm:px-6 lg:px-8">
            Loading tournament hub...
          </div>
        }
      >
        <TournamentHub />
      </Suspense>
    </div>
  );
}
