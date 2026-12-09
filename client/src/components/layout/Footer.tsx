import Link from 'next/link';
import { ShieldCheck, Trophy } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-800/90 bg-[#0B1120] text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB]/20 text-[#60A5FA] ring-1 ring-[#2563EB]/40">
                <Trophy className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-base font-bold text-slate-100">
                NexTourney
              </span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              Real-time esports tournament orchestration with synchronized watch
              parties, screenshot-backed score verification, and localized
              eSewa/Khalti reconciliation.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Platform Navigation
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  href="/tournaments"
                  className="transition hover:text-white"
                >
                  Tournaments Hub
                </Link>
              </li>
              <li>
                <Link
                  href="/watch-parties"
                  className="transition hover:text-white"
                >
                  Live Watch Parties
                </Link>
              </li>
              <li>
                <Link href="/host" className="transition hover:text-white">
                  Host Tournament
                </Link>
              </li>
              <li>
                <Link href="/login" className="transition hover:text-white">
                  Player & Organizer Login
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Competitive Integrity
            </h2>
            <div className="flex items-start gap-2.5 rounded-xl border border-slate-800 bg-[#0F172A] p-3.5">
              <ShieldCheck
                className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]"
                aria-hidden="true"
              />
              <p className="text-xs leading-relaxed text-slate-400">
                Sprint 1 Foundation Active — PostgreSQL schema, Socket.io
                real-time transport, and responsive Next.js App Router shell
                initialized.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} NexTourney. Built for regional competitive esports.</p>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0D9488]/30 bg-[#0D9488]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#2DD4BF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" />
              Sprint 1 Ready
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
