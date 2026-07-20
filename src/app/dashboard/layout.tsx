'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  QrCode, 
  MessageSquareQuote, 
  ShieldAlert, 
  BarChart3, 
  CreditCard, 
  Settings, 
  Sparkles, 
  Building2, 
  ChevronDown, 
  Bell, 
  LogOut, 
  Plus, 
  ShieldCheck,
  Menu,
  X
} from 'lucide-react';
import { getBusinesses, getActiveBusinessId, setActiveBusinessId } from '@/lib/db';
import { Business } from '@/lib/types';
import { cn } from '@/lib/utils';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [activeBiz, setActiveBiz] = useState<Business | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    const all = getBusinesses();
    setBusinesses(all);
    const activeId = getActiveBusinessId();
    const found = all.find(b => b.id === activeId) || all[0];
    if (found) {
      setActiveBiz(found);
    }
  }, [pathname]);

  const handleSwitchBusiness = (biz: Business) => {
    setActiveBusinessId(biz.id);
    setActiveBiz(biz);
    setDropdownOpen(false);
    window.location.reload();
  };

  const navItems = [
    { label: 'Overview', href: '/dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { label: 'Smart QR & Print Studio', href: '/dashboard/qr', icon: <QrCode className="w-5 h-5 text-blue-400" /> },
    { label: 'Review Database Pool', href: '/dashboard/reviews', icon: <MessageSquareQuote className="w-5 h-5 text-emerald-400" /> },
    { label: 'Negative Feedback Inbox', href: '/dashboard/feedback', icon: <ShieldAlert className="w-5 h-5 text-rose-400" /> },
    { label: 'Analytics & Charts', href: '/dashboard/analytics', icon: <BarChart3 className="w-5 h-5 text-purple-400" /> },
    { label: 'Subscription Plans', href: '/dashboard/billing', icon: <CreditCard className="w-5 h-5 text-amber-400" /> },
    { label: 'Business Profile & Setup', href: '/dashboard/settings', icon: <Settings className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-72 bg-slate-900/90 border-r border-slate-800/80 p-5 justify-between fixed h-screen z-30 no-print">
        <div>
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 mb-8 px-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/25">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="text-lg font-bold tracking-tight text-white">
              ReviewHub <span className="text-blue-500 font-extrabold">AI</span>
            </span>
          </Link>

          {/* Business Selector Dropdown */}
          <div className="relative mb-6">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-left hover:border-slate-700 transition-all group"
            >
              <div className="flex items-center gap-3 overflow-hidden">
                <img
                  src={activeBiz?.logo || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=150'}
                  alt={activeBiz?.name}
                  className="w-9 h-9 rounded-lg object-cover border border-slate-800 flex-shrink-0"
                />
                <div className="overflow-hidden">
                  <div className="text-xs font-bold text-white truncate">{activeBiz?.name || 'Loading...'}</div>
                  <div className="text-[10px] text-blue-400 font-medium truncate">{activeBiz?.category}</div>
                </div>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-white transition-transform flex-shrink-0" />
            </button>

            {dropdownOpen && (
              <div className="absolute top-full left-0 w-full mt-2 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-2 z-50 flex flex-col gap-1 max-h-64 overflow-y-auto">
                <div className="text-[10px] text-slate-500 font-semibold px-2 py-1 uppercase tracking-wider">Switch Branch / Business</div>
                {businesses.map(b => (
                  <button
                    key={b.id}
                    onClick={() => handleSwitchBusiness(b)}
                    className={cn(
                      'flex items-center gap-2.5 p-2 rounded-lg text-left text-xs font-medium transition-colors',
                      activeBiz?.id === b.id ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30' : 'text-slate-300 hover:bg-slate-800'
                    )}
                  >
                    <img src={b.logo} alt={b.name} className="w-6 h-6 rounded object-cover" />
                    <span className="truncate flex-1">{b.name}</span>
                  </button>
                ))}
                <div className="h-px bg-slate-800 my-1" />
                <Link
                  href="/register"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-2 p-2 rounded-lg text-xs font-bold text-blue-400 hover:bg-blue-500/10 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Branch / Profile</span>
                </Link>
              </div>
            )}
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-1.5">
            {navItems.map(item => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all',
                    isActive 
                      ? 'bg-gradient-to-r from-blue-600/20 to-indigo-600/10 text-white border border-blue-500/40 shadow-md shadow-blue-500/5 font-semibold' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                  )}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col gap-3 pt-4 border-t border-slate-800/80">
          <Link
            href="/admin"
            className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-300 hover:border-slate-700 transition-colors group"
          >
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="font-semibold">Super Admin Portal</span>
            </div>
            <span className="text-[10px] bg-slate-800 px-1.5 py-0.5 rounded text-slate-400 group-hover:text-white">Admin</span>
          </Link>

          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800/90 text-xs">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
                BO
              </div>
              <div>
                <div className="font-bold text-white">Business Owner</div>
                <div className="text-[10px] text-emerald-400 font-semibold">Pro AI Plan Active</div>
              </div>
            </div>
            <Link href="/login" className="text-slate-400 hover:text-rose-400 p-1">
              <LogOut className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col min-w-0">
        {/* Top Header Bar */}
        <header className="h-16 bg-slate-900/80 backdrop-blur-xl border-b border-slate-800/80 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-20 no-print">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
              className="lg:hidden p-2 text-slate-400 hover:text-white rounded-lg bg-slate-800/80"
            >
              {mobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
              {activeBiz ? `${activeBiz.name} — Dashboard` : 'Dashboard'}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {activeBiz && (
              <a
                href={`/r/${activeBiz.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold hover:bg-blue-500/20 transition-colors"
              >
                <QrCode className="w-3.5 h-3.5" />
                <span>Customer Scan Link (/r/{activeBiz.slug})</span>
              </a>
            )}

            <button className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 relative transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            </button>
          </div>
        </header>

        {/* Mobile Sidebar Overlay */}
        {mobileSidebarOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex no-print">
            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setMobileSidebarOpen(false)} />
            <div className="relative w-72 bg-slate-900 h-full p-5 flex flex-col justify-between z-10 border-r border-slate-800">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-lg font-bold text-white">ReviewHub AI</span>
                  <button onClick={() => setMobileSidebarOpen(false)} className="text-slate-400 hover:text-white p-1">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <nav className="flex flex-col gap-1.5">
                  {navItems.map(item => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileSidebarOpen(false)}
                      className={cn(
                        'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium',
                        pathname === item.href ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                      )}
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </Link>
                  ))}
                </nav>
              </div>
              <Link
                href="/register"
                onClick={() => setMobileSidebarOpen(false)}
                className="flex items-center justify-center gap-2 p-3 rounded-xl bg-blue-600 text-white text-xs font-bold"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Branch</span>
              </Link>
            </div>
          </div>
        )}

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-8 overflow-x-hidden">{children}</main>
      </div>
    </div>
  );
}
