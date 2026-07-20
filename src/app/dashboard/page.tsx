'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  CartesianGrid 
} from 'recharts';
import { 
  QrCode, 
  TrendingUp, 
  Users, 
  MessageSquareQuote, 
  MousePointerClick, 
  Star, 
  ArrowUpRight, 
  Printer, 
  Upload, 
  ShieldAlert, 
  Sparkles 
} from 'lucide-react';
import { getAnalytics, getActiveBusinessId, getBusinessById } from '@/lib/db';
import { AnalyticsSnapshot, Business } from '@/lib/types';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export default function DashboardOverview() {
  const [analytics, setAnalytics] = useState<AnalyticsSnapshot | null>(null);
  const [business, setBusiness] = useState<Business | null>(null);

  useEffect(() => {
    const activeId = getActiveBusinessId();
    const biz = getBusinessById(activeId);
    if (biz) setBusiness(biz);
    setAnalytics(getAnalytics(activeId));
  }, []);

  if (!analytics) {
    return <div className="text-slate-400">Loading metrics...</div>;
  }

  const kpis = [
    {
      title: 'Total Smart QR Scans',
      value: analytics.totalScans.toLocaleString(),
      change: '+24.8% this month',
      icon: <QrCode className="w-5 h-5 text-blue-400" />,
      color: 'blue'
    },
    {
      title: 'Unique Scan Visitors',
      value: analytics.uniqueVisitors.toLocaleString(),
      change: '+18.2% vs last month',
      icon: <Users className="w-5 h-5 text-indigo-400" />,
      color: 'indigo'
    },
    {
      title: 'Reviews Copied / Suggested',
      value: analytics.reviewsGenerated.toLocaleString(),
      change: '+31.4% conversion velocity',
      icon: <MessageSquareQuote className="w-5 h-5 text-emerald-400" />,
      color: 'emerald'
    },
    {
      title: 'Google Review Tab Clicks',
      value: analytics.googleClicks.toLocaleString(),
      change: `${analytics.conversionRate}% overall conversion`,
      icon: <MousePointerClick className="w-5 h-5 text-amber-400" />,
      color: 'amber'
    }
  ];

  return (
    <div className="flex flex-col gap-8">
      {/* Top Banner Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-blue-900/40 via-slate-900 to-indigo-950/40 border border-blue-500/30 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] pointer-events-none" />
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5 animate-pulse-subtle" />
            <span>AI Review Engine Active</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Welcome back, {business?.name || 'Business Owner'}! ⭐
          </h1>
          <p className="text-sm text-slate-300 mt-1 max-w-xl">
            Your Table Stand & Visiting Card QR codes generated <strong className="text-white">{analytics.reviewsGenerated} verified reviews</strong> recently. Keep encouraging customers to tap and share!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link href="/dashboard/qr">
            <Button size="md" glow icon={<Printer className="w-4 h-4" />}>
              Print QR Stand
            </Button>
          </Link>
          <Link href="/dashboard/reviews">
            <Button variant="secondary" size="md" icon={<Upload className="w-4 h-4" />}>
              Upload Excel Reviews
            </Button>
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {kpis.map((kpi, idx) => (
          <motion.div
            key={kpi.title}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.08 }}
          >
            <Card className="flex flex-col justify-between h-full hover:border-slate-700 transition-all">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-medium text-slate-400">{kpi.title}</span>
                <div className="w-10 h-10 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-center">
                  {kpi.icon}
                </div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">{kpi.value}</div>
                <div className="flex items-center gap-1 text-xs text-emerald-400 mt-2 font-semibold">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>{kpi.change}</span>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Scans & Clicks Trend Area Chart */}
        <Card className="lg:col-span-8 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-white tracking-tight">Weekly QR Scan vs Review Generation Trend</h3>
              <p className="text-xs text-slate-400 mt-0.5">Real-time engagement comparison over the past 7 days</p>
            </div>
            <div className="flex items-center gap-4 text-xs font-semibold">
              <span className="flex items-center gap-1.5 text-blue-400">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> QR Scans
              </span>
              <span className="flex items-center gap-1.5 text-emerald-400">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Reviews Copied
              </span>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analytics.dailyTrends}>
                <defs>
                  <linearGradient id="scansGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="reviewsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="date" stroke="#64748b" fontSize={12} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                  labelStyle={{ color: '#f8fafc', fontWeight: 'bold', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="scans" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#scansGrad)" />
                <Area type="monotone" dataKey="reviews" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#reviewsGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Category Performance Bar Chart */}
        <Card className="lg:col-span-4 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">Category Conversion</h3>
            <p className="text-xs text-slate-400 mt-0.5">Scans & reviews by business segment</p>
          </div>

          <div className="h-72 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.categoryPerformance} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                <XAxis type="number" stroke="#64748b" fontSize={10} />
                <YAxis dataKey="category" type="category" stroke="#94a3b8" fontSize={11} width={110} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                />
                <Bar dataKey="scans" fill="#3b82f6" radius={[0, 4, 4, 0]} name="Scans" />
                <Bar dataKey="reviews" fill="#10b981" radius={[0, 4, 4, 0]} name="Reviews" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Bottom Shortcuts / Negative Feedback Alert */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Card className="border-l-4 border-l-blue-500 bg-slate-900/80 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">Quick Print</span>
              <QrCode className="w-5 h-5 text-blue-400" />
            </div>
            <h4 className="text-base font-bold text-white">Table Stand & Visiting Card</h4>
            <p className="text-xs text-slate-400 mt-1">
              Download high-resolution print PDF with instructions for your counter staff.
            </p>
          </div>
          <Link href="/dashboard/qr" className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-blue-400 hover:text-blue-300">
            <span>Open Print Studio</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </Card>

        <Card className="border-l-4 border-l-emerald-500 bg-slate-900/80 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Review Database</span>
              <MessageSquareQuote className="w-5 h-5 text-emerald-400" />
            </div>
            <h4 className="text-base font-bold text-white">Excel & CSV Upload</h4>
            <p className="text-xs text-slate-400 mt-1">
              Upload custom customer review suggestions in bulk to prevent repetition.
            </p>
          </div>
          <Link href="/dashboard/reviews" className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-emerald-400 hover:text-emerald-300">
            <span>Manage Review Pool</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </Card>

        <Card className="border-l-4 border-l-rose-500 bg-slate-900/80 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-rose-400 uppercase tracking-wider">Reputation Shield</span>
              <ShieldAlert className="w-5 h-5 text-rose-400" />
            </div>
            <h4 className="text-base font-bold text-white">Private Feedback Inbox</h4>
            <p className="text-xs text-slate-400 mt-1">
              Check customer notes intercepted from 1-3 star assessments before they reach Google.
            </p>
          </div>
          <Link href="/dashboard/feedback" className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-rose-400 hover:text-rose-300">
            <span>View Intercepted Feedback</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </Card>
      </div>
    </div>
  );
}
