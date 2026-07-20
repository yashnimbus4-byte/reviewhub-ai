'use client';

import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  QrCode, 
  CheckCircle2, 
  Sparkles, 
  ArrowUpRight 
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar, 
  CartesianGrid 
} from 'recharts';
import { getAnalytics, getActiveBusinessId, getReviewsByBusiness } from '@/lib/db';
import { AnalyticsSnapshot, ReviewItem } from '@/lib/types';
import { Card } from '@/components/ui/Card';

const DEVICE_DATA = [
  { name: 'Android Camera / Lens', value: 64, color: '#3b82f6' },
  { name: 'Apple iPhone iOS', value: 28, color: '#10b981' },
  { name: 'Scanner Apps / Tablets', value: 8, color: '#f59e0b' },
];

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState<AnalyticsSnapshot | null>(null);
  const [topReviews, setTopReviews] = useState<ReviewItem[]>([]);

  useEffect(() => {
    const activeId = getActiveBusinessId();
    setAnalytics(getAnalytics(activeId));
    const allReviews = getReviewsByBusiness(activeId);
    // Sort reviews by used_count descending
    const sorted = [...allReviews].sort((a, b) => (b.used_count || 0) - (a.used_count || 0)).slice(0, 6);
    setTopReviews(sorted);
  }, []);

  if (!analytics) {
    return <div className="text-slate-400">Loading analytics...</div>;
  }

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Deep-Dive Engagement & Conversion Analytics
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Detailed metrics tracking your QR code scans, AI review suggestion copies, and Google Maps clicks.
        </p>
      </div>

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Scans Velocity Chart */}
        <Card className="lg:col-span-8 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-white tracking-tight">30-Day Conversion Velocity</h3>
              <p className="text-xs text-slate-400 mt-0.5">Continuous QR scans vs verified review generation</p>
            </div>
            <span className="text-xs font-bold bg-blue-500/15 text-blue-400 border border-blue-500/30 px-3 py-1 rounded-full">
              {analytics.conversionRate}% Conversion Rate
            </span>
          </div>

          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analytics.dailyTrends}>
                <defs>
                  <linearGradient id="scansFull" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="date" stroke="#64748b" fontSize={12} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                />
                <Area type="monotone" dataKey="scans" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#scansFull)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Device Breakdown Donut */}
        <Card className="lg:col-span-4 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">Scanner OS Share</h3>
            <p className="text-xs text-slate-400 mt-0.5">Mobile device platforms</p>
          </div>

          <div className="h-64 w-full flex items-center justify-center relative mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={DEVICE_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {DEVICE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-black text-white">100%</span>
              <span className="text-[10px] text-slate-400 uppercase font-semibold tracking-wider">Mobile Camera</span>
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-4 border-t border-slate-800">
            {DEVICE_DATA.map(d => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-slate-300">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }} />
                  <span>{d.name}</span>
                </div>
                <span className="font-bold text-white">{d.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Most Used / Top Converting Review Templates */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" /> Top Performing AI Review Templates
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              These specific review variations have been copied and posted most frequently by your customers.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {topReviews.map((r, i) => (
            <div
              key={r.review_id}
              className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800 flex flex-col justify-between hover:border-blue-500/40 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-400">
                    #{i + 1} Most Copied
                  </span>
                  <span className="text-xs text-slate-400 font-semibold">{r.language}</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed italic mb-4">
                  &ldquo;{r.review_text}&rdquo;
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <span className="text-slate-400">Times Copied:</span>
                <span className="font-mono font-extrabold text-emerald-400">{r.used_count || 0} times</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
