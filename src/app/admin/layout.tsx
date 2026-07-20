'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShieldCheck, LayoutDashboard, Building2, CreditCard, Activity, ArrowLeft, Sparkles, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    { label: 'Platform Overview', href: '/admin', icon: <LayoutDashboard className="w-5 h-5" /> },
    { label: 'Tenants & Businesses', href: '/admin', icon: <Building2 className="w-5 h-5 text-blue-400" /> },
    { label: 'Platform MRR & Billing', href: '/admin', icon: <CreditCard className="w-5 h-5 text-emerald-400" /> },
    { label: 'AI Engine Health Check', href: '/admin', icon: <Activity className="w-5 h-5 text-amber-400" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* Admin Sidebar */}
      <aside className="w-72 bg-slate-900 border-r border-slate-800 p-5 flex flex-col justify-between fixed h-screen z-30">
        <div>
          <Link href="/admin" className="flex items-center gap-2.5 mb-8 px-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-rose-600 to-amber-500 flex items-center justify-center text-white shadow-lg shadow-rose-500/25">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-base font-extrabold text-white tracking-tight">ReviewHub AI</div>
              <div className="text-[10px] text-rose-400 font-bold uppercase tracking-wider">Super Admin Portal</div>
            </div>
          </Link>

          <div className="px-3 py-2 mb-6 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300 font-medium">
            ⚠️ Restricted Access — Global Management Console
          </div>

          <nav className="flex flex-col gap-1.5">
            {navItems.map((item, idx) => (
              <Link
                key={idx}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all',
                  idx === 0
                    ? 'bg-rose-600/20 text-white border border-rose-500/30 font-semibold shadow'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                )}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-3 pt-4 border-t border-slate-800">
          <Link
            href="/dashboard"
            className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-blue-400 font-bold hover:bg-slate-800/50 transition-colors"
          >
            <span className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" /> Switch to Tenant Dashboard
            </span>
          </Link>

          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-rose-500/20 text-rose-400 font-bold flex items-center justify-center">
                SA
              </div>
              <span className="font-bold text-white">Super Admin</span>
            </div>
            <Link href="/" className="hover:text-rose-400 p-1">
              <LogOut className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 pl-72 flex flex-col min-w-0">
        <header className="h-16 bg-slate-900/80 backdrop-blur-xl border-b border-slate-800 px-8 flex items-center justify-between sticky top-0 z-20">
          <h2 className="text-lg font-bold text-white tracking-tight">Global SaaS Command & Tenant Management</h2>
          <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>All AI Nodes Operational (gpt-4o-mini / Hybrid fallback)</span>
          </div>
        </header>

        <main className="flex-1 p-8 overflow-x-hidden">{children}</main>
      </div>
    </div>
  );
}
