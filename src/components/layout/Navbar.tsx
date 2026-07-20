'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sparkles, QrCode, LayoutDashboard, ShieldCheck, LogIn, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  // Hide on dashboard or customer scan page
  if (pathname?.startsWith('/dashboard') || pathname?.startsWith('/r/') || pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/25 group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 animate-pulse-subtle" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
            ReviewHub <span className="text-blue-500 font-extrabold">AI</span>
          </span>
        </Link>

        {/* Desktop Nav links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <Link href="#features" className="hover:text-white transition-colors">Features</Link>
          <Link href="#how-it-works" className="hover:text-white transition-colors">How It Works</Link>
          <Link href="#qr-demo" className="hover:text-white transition-colors">Smart QR Demo</Link>
          <Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link>
        </nav>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/login">
            <Button variant="ghost" size="sm" icon={<LogIn className="w-4 h-4" />}>
              Sign In
            </Button>
          </Link>
          <Link href="/register">
            <Button variant="primary" size="sm" glow icon={<QrCode className="w-4 h-4" />}>
              Create Free QR
            </Button>
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-900 transition-colors"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900/95 border-b border-slate-800 px-4 py-6 flex flex-col gap-4 animate-in slide-in-from-top duration-200">
          <Link
            href="#features"
            onClick={() => setMobileMenuOpen(false)}
            className="text-slate-300 hover:text-white font-medium py-1"
          >
            Features
          </Link>
          <Link
            href="#how-it-works"
            onClick={() => setMobileMenuOpen(false)}
            className="text-slate-300 hover:text-white font-medium py-1"
          >
            How It Works
          </Link>
          <Link
            href="#qr-demo"
            onClick={() => setMobileMenuOpen(false)}
            className="text-slate-300 hover:text-white font-medium py-1"
          >
            Smart QR Demo
          </Link>
          <Link
            href="#pricing"
            onClick={() => setMobileMenuOpen(false)}
            className="text-slate-300 hover:text-white font-medium py-1"
          >
            Pricing
          </Link>
          <div className="pt-4 border-t border-slate-800 flex flex-col gap-2.5">
            <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="outline" className="w-full justify-center">Sign In</Button>
            </Link>
            <Link href="/register" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="primary" className="w-full justify-center" glow>Create Free QR</Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
