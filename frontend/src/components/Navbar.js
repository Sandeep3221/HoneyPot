'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Terminal, Activity, ShieldAlert, Menu, X, LogOut } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/lib/auth';

const navLinks = [
  { href: '/', label: 'Dashboard', icon: Terminal },
  { href: '/live', label: 'Live Feed', icon: Activity },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { admin, logout } = useAuth();

  // Don't show nav on the login page
  if (pathname === '/login') return null;

  // Don't show nav if not authenticated
  if (!admin) return null;

  return (
    <nav className="border-b border-green-900/60 bg-[#050505]/95 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <ShieldAlert className="w-6 h-6 text-green-500 transition-transform group-hover:scale-110" />
            <span className="text-green-500 text-base font-semibold tracking-widest">
              HONEYPOT
            </span>
          </Link>

          {/* Desktop links + logout */}
          <div className="hidden sm:flex items-center gap-1">
            {navLinks.map(({ href, label, icon: Icon }) => {
              const isActive = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-sm transition-colors ${
                    isActive
                      ? 'text-green-400 bg-green-500/10'
                      : 'text-green-500/60 hover:text-green-400 hover:bg-green-500/5'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </Link>
              );
            })}
            <button
              onClick={logout}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded text-sm text-green-500/40 hover:text-red-400 hover:bg-red-500/5 transition-colors ml-2"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="sm:hidden text-green-500/70 hover:text-green-400 transition-colors p-1"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="sm:hidden border-t border-green-900/40 bg-[#050505]/98 animate-fade-in">
          <div className="px-4 py-3 flex flex-col gap-1">
            {navLinks.map(({ href, label, icon: Icon }) => {
              const isActive = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded text-sm transition-colors ${
                    isActive
                      ? 'text-green-400 bg-green-500/10'
                      : 'text-green-500/60 hover:text-green-400'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                </Link>
              );
            })}
            <button
              onClick={() => { logout(); setMobileOpen(false); }}
              className="flex items-center gap-2 px-3 py-2.5 rounded text-sm text-green-500/40 hover:text-red-400 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
