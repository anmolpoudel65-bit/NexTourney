'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, PlusCircle, Radio, Trophy, X } from 'lucide-react';
import { useState } from 'react';

interface NavItem {
  readonly href: string;
  readonly label: string;
  readonly icon: 'tournaments' | 'watch' | 'host';
  readonly showLiveDot?: boolean;
}

const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { href: '/tournaments', label: 'Tournaments', icon: 'tournaments' },
  {
    href: '/watch-parties',
    label: 'Live Watch Parties',
    icon: 'watch',
    showLiveDot: true,
  },
  { href: '/host', label: 'Host Tournament', icon: 'host' },
];

function renderNavIcon(icon: NavItem['icon']) {
  switch (icon) {
    case 'tournaments':
      return <Trophy className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case 'watch':
      return <Radio className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case 'host':
      return <PlusCircle className="h-4 w-4 shrink-0" aria-hidden="true" />;
  }
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isRouteActive = (href: string): boolean => {
    if (href === '/tournaments') {
      return pathname === '/tournaments' || pathname === '/';
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/90 bg-[#0F172A]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus:outline-none"
          onClick={() => setMobileMenuOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563EB] text-white shadow-md shadow-[#2563EB]/30 transition group-hover:bg-[#1D4ED8]">
            <Trophy className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-slate-50">
              Nex<span className="text-[#3B82F6]">Tourney</span>
            </span>
            <span className="hidden text-[10px] font-medium uppercase tracking-widest text-[#14B8A6] sm:block">
              Esports Arena
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const active = isRouteActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                  active
                    ? 'bg-[#2563EB]/15 text-white ring-1 ring-[#2563EB]/50'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                }`}
              >
                {renderNavIcon(item.icon)}
                <span>{item.label}</span>
                {item.showLiveDot ? (
                  <span
                    className="h-2 w-2 rounded-full bg-[#0D9488] ring-2 ring-[#0D9488]/30"
                    aria-hidden="true"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <Link
            href="/login"
            className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${
              pathname === '/login'
                ? 'bg-slate-800 text-white'
                : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
            }`}
          >
            Login
          </Link>
          <Link
            href="/register"
            className="rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-[#2563EB]/30 transition hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            Register
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-slate-700/80 p-2 text-slate-300 transition hover:bg-slate-800 hover:text-white md:hidden"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileMenuOpen ? (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-slate-800 bg-[#0F172A] px-4 py-4 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition ${
                    active
                      ? 'bg-[#2563EB]/15 text-white ring-1 ring-[#2563EB]/50'
                      : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    {renderNavIcon(item.icon)}
                    {item.label}
                  </span>
                  {item.showLiveDot ? (
                    <span className="rounded-full bg-[#0D9488]/20 px-2 py-0.5 text-[11px] font-semibold text-[#2DD4BF]">
                      LIVE
                    </span>
                  ) : null}
                </Link>
              );
            })}
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-800 pt-3">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg border border-slate-700 px-3 py-2 text-center text-sm font-medium text-slate-200 transition hover:bg-slate-800"
              >
                Login
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg bg-[#2563EB] px-3 py-2 text-center text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
              >
                Register
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
