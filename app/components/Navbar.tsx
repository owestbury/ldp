'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/venue', label: 'Venue & Hotels' },
  { href: '/fixtures', label: 'Fixtures' },
  { href: '/videos', label: 'Videos' },
  { href: '/volunteer', label: 'Volunteers' },
  { href: '/players', label: 'Players' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const desktopLinkClass = (href: string) =>
    `text-sm font-medium transition-colors ${
      pathname === href
        ? 'text-emerald-400'
        : 'text-slate-300 hover:text-emerald-400'
    }`;

  const mobileLinkClass = (href: string) =>
    `block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
      pathname === href
        ? 'bg-emerald-500/10 text-emerald-400'
        : 'text-slate-300 hover:bg-slate-800/70 hover:text-emerald-400'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="px-6 py-4 flex justify-between items-center max-w-6xl mx-auto"
      >
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-3 font-extrabold text-lg sm:text-xl tracking-wider text-emerald-400 hover:text-emerald-300 transition-colors"
        >
          <Image
            src="/images/logo.jpg"
            alt="London Deaf Padel logo"
            width={40}
            height={40}
            className="rounded-lg object-cover"
            priority
          />
          <span>LONDON DEAF PADEL</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={desktopLinkClass(item.href)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/register"
            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm px-5 py-2.5 rounded-lg transition-colors"
          >
            Register Now
          </Link>
        </div>

        {/* Mobile 3-Line Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-800 bg-slate-900/90 text-slate-200 hover:border-emerald-500/50 hover:text-emerald-400 transition-colors"
        >
          {menuOpen ? (
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden border-t border-slate-800/80 bg-slate-950/95 backdrop-blur-md px-6 py-4 space-y-1"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className={mobileLinkClass(item.href)}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-3">
            <Link
              href="/register"
              onClick={() => setMenuOpen(false)}
              className="block w-full text-center bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm px-5 py-3 rounded-lg transition-colors"
            >
              Register Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
