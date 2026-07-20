'use client';

import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Building2, 
  QrCode, 
  TrendingUp, 
  CreditCard, 
  CheckCircle2, 
  AlertTriangle, 
  Search, 
  ExternalLink, 
  Plus, 
  MoreVertical 
} from 'lucide-react';
import { getBusinesses, saveBusiness } from '@/lib/db';
import { Business } from '@/lib/types';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';
import { formatCurrency } from '@/lib/utils';

export default function AdminDashboardPage() {
  const { toast } = useToast();
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setBusinesses(getBusinesses());
  }, []);

  const handleToggleStatus = (biz: Business) => {
    const isSuspended = (biz as any).status === 'suspended';
    const updated = {
      ...biz,
      status: isSuspended ? 'active' : 'suspended'
    } as any;
    saveBusiness(updated);
    setBusinesses(getBusinesses());
    toast(`Business tenant ${biz.name} status updated to ${updated.status}`, 'info');
  };

  const filteredBusinesses = businesses.filter(b => 
    b.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    b.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-8">
      {/* KPI Overview Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <Card className="p-5 flex flex-col justify-between bg-slate-900 border-l-4 border-l-blue-500">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Total Registered Tenants</span>
            <Building2 className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-3xl font-extrabold text-white font-mono">{businesses.length}</div>
          <span className="text-xs text-emerald-400 mt-2 font-semibold flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> +12 businesses joined this week
          </span>
        </Card>

        <Card className="p-5 flex flex-col justify-between bg-slate-900 border-l-4 border-l-indigo-500">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Platform Monthly Scans</span>
            <QrCode className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-3xl font-extrabold text-white font-mono">18,492</div>
          <span className="text-xs text-emerald-400 mt-2 font-semibold">Across all QR table stands</span>
        </Card>

        <Card className="p-5 flex flex-col justify-between bg-slate-900 border-l-4 border-l-emerald-500">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Estimated Monthly Recurring Revenue</span>
            <CreditCard className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-extrabold text-white font-mono">{formatCurrency(84500)}</div>
          <span className="text-xs text-emerald-400 mt-2 font-semibold">+32% MoM growth</span>
        </Card>

        <Card className="p-5 flex flex-col justify-between bg-slate-900 border-l-4 border-l-amber-500">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>AI Review Pool Capacity</span>
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-3xl font-extrabold text-white font-mono">99.9%</div>
          <span className="text-xs text-slate-400 mt-2">Zero duplicate fatigue reported</span>
        </Card>
      </div>

      {/* Tenants Table Section */}
      <Card className="p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-lg font-bold text-white">Registered Business Tenants Console</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Monitor active SaaS clients, their categories, and subscription status across India & globally.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search tenants or categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl bg-slate-950 border border-slate-800 pl-10 pr-4 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/80 text-[11px] uppercase tracking-wider text-slate-400">
                <th className="py-3.5 px-5 font-bold">Business Tenant Name</th>
                <th className="py-3.5 px-4 font-bold">Category</th>
                <th className="py-3.5 px-4 font-bold">Scan URL Slug</th>
                <th className="py-3.5 px-4 font-bold">Subscription Plan</th>
                <th className="py-3.5 px-4 font-bold">Status</th>
                <th className="py-3.5 px-4 font-bold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-sm">
              {filteredBusinesses.map((biz) => {
                const planName = biz.id === 'biz_rajgharana' ? 'Professional (₹999)' : 'Starter (₹299)';
                const status = (biz as any).status || 'active';

                return (
                  <tr key={biz.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3">
                        <img src={biz.logo} alt={biz.name} className="w-9 h-9 rounded-lg object-cover border border-slate-700" />
                        <div>
                          <div className="font-bold text-white">{biz.name}</div>
                          <div className="text-xs text-slate-400 truncate max-w-xs">{biz.address.split(',')[0]}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-xs font-semibold px-2.5 py-1 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                        {biz.category}
                      </span>
                    </td>
                    <td className="py-4 px-4 font-mono text-xs text-slate-300">
                      /r/{biz.slug}
                    </td>
                    <td className="py-4 px-4 font-medium text-xs text-emerald-400">
                      {planName}
                    </td>
                    <td className="py-4 px-4">
                      <Badge variant={status === 'active' ? 'success' : 'danger'}>
                        {status === 'active' ? 'Active Tenant' : 'Suspended'}
                      </Badge>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <a
                          href={`/r/${biz.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 text-slate-400 hover:text-white rounded bg-slate-800"
                          title="Open Customer Scan Flow"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                        <button
                          onClick={() => handleToggleStatus(biz)}
                          className="px-2.5 py-1 text-xs font-bold rounded bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors"
                        >
                          {status === 'active' ? 'Suspend' : 'Activate'}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
