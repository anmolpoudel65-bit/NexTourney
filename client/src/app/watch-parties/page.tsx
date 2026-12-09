import type { Metadata } from 'next';
import Link from 'next/link';
import { MessageSquare, Play, Radio, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Live Watch Parties',
  description:
    'Synchronized WebRTC & HLS esports watch party rooms with real-time match chat.',
};

export default function WatchPartiesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0D9488]/40 bg-[#0D9488]/15 px-3 py-1 text-xs font-semibold text-[#2DD4BF]">
            <Radio className="h-3.5 w-3.5" aria-hidden="true" />
            Watch Party Preview • Sprint 3 Module
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-50">
            Live Match Streams &amp; Watch Parties
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-400">
            Watch official match casts or host synchronized VOD review rooms
            powered by WebRTC one-to-many streaming, HLS playback sync, and
            Socket.io room chat.
          </p>
        </div>

        <Link
          href="/tournaments?status=Ongoing"
          className="rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
        >
          View Ongoing Tournaments
        </Link>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-800 bg-[#131F38] p-5 lg:col-span-2">
          <div className="flex aspect-video flex-col items-center justify-center rounded-xl border border-slate-800 bg-[#0B1120] p-6 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#0D9488]/40 bg-[#0D9488]/15 text-[#2DD4BF]">
              <Play className="h-6 w-6" aria-hidden="true" />
            </span>
            <p className="mt-4 text-base font-semibold text-slate-100">
              Kathmandu Valorant Open — Quarterfinal Stream Stage
            </p>
            <p className="mt-1 max-w-md text-xs text-slate-400">
              Socket.io `watch:sync_state` (play/pause/seek) and WebRTC/HLS
              player hooks arrive in Sprint 3. Schema table `watch_rooms` is
              already provisioned.
            </p>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5 text-[#2DD4BF]">
              <span className="h-2 w-2 rounded-full bg-[#0D9488]" />
              Stream Mode: LIVE_WEBRTC / HLS_VOD
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-4 w-4 text-slate-400" aria-hidden="true" />
              Host-authoritative sync enabled
            </span>
          </div>
        </div>

        <aside className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#131F38] p-5">
          <div>
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <MessageSquare
                className="h-4 w-4 text-[#60A5FA]"
                aria-hidden="true"
              />
              <h2 className="text-sm font-semibold text-slate-100">
                Room Chat &amp; AI Rulebook Dock
              </h2>
            </div>
            <ul className="mt-4 space-y-3 text-xs">
              <li className="rounded-lg border border-slate-800 bg-[#0F172A] p-3 text-slate-300">
                <span className="font-semibold text-[#2DD4BF]">CasterHost:</span>{' '}
                Welcome to Quarterfinals — Kathmandu Phantoms vs Pokhara Apex.
              </li>
              <li className="rounded-lg border border-slate-800 bg-[#0F172A] p-3 text-slate-300">
                <span className="font-semibold text-[#60A5FA]">Rulebook AI:</span>{' '}
                Technical pauses are capped at 3 minutes per half under Section
                4.2.
              </li>
            </ul>
          </div>
          <div className="mt-6 rounded-xl border border-slate-800 bg-[#0F172A] p-3 text-xs text-slate-400">
            Sign in on Sprint 2+ to join live Socket.io watch party chat.
          </div>
        </aside>
      </div>
    </div>
  );
}
