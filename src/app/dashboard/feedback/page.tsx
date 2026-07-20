'use client';

import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  Phone, 
  Mail, 
  Star, 
  Filter, 
  Search, 
  Calendar 
} from 'lucide-react';
import { getFeedbackByBusiness, updateFeedbackStatus, getActiveBusinessId } from '@/lib/db';
import { NegativeFeedback } from '@/lib/types';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { useToast } from '@/components/ui/Toast';

export default function FeedbackInboxPage() {
  const { toast } = useToast();
  const [feedbacks, setFeedbacks] = useState<NegativeFeedback[]>([]);
  const [filterRating, setFilterRating] = useState<string>('All');
  const [filterStatus, setFilterStatus] = useState<string>('All');

  const loadFeedbacks = () => {
    const activeId = getActiveBusinessId();
    setFeedbacks(getFeedbackByBusiness(activeId));
  };

  useEffect(() => {
    loadFeedbacks();
  }, []);

  const handleStatusUpdate = (id: string, status: 'new' | 'in_progress' | 'resolved') => {
    updateFeedbackStatus(id, status);
    loadFeedbacks();
    toast(`Feedback status updated to ${status.replace('_', ' ')}`, 'success');
  };

  const filteredFeedbacks = feedbacks.filter(fb => {
    const matchesRating = filterRating === 'All' || fb.rating.toString() === filterRating;
    const matchesStatus = filterStatus === 'All' || fb.status === filterStatus;
    return matchesRating && matchesStatus;
  });

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-rose-400" />
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Negative Feedback Shield Inbox
            </h1>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            These 1-3 star assessments were intercepted and routed here instead of being posted on Google Maps.
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <Card className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 py-4 px-5">
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-rose-400" />
            <span>Filter by Rating:</span>
          </div>
          <div className="flex gap-1.5">
            {['All', '1', '2', '3'].map((r) => (
              <button
                key={r}
                onClick={() => setFilterRating(r)}
                className={`px-3 py-1.5 rounded-lg font-bold transition-colors ${
                  filterRating === r ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' : 'bg-slate-900 text-slate-400 hover:text-white'
                }`}
              >
                {r === 'All' ? 'All Ratings' : `${r} ⭐`}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 ml-0 sm:ml-4">
            <span>Status:</span>
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="rounded-xl bg-slate-950 border border-slate-800 px-3 py-1.5 text-xs text-white focus:outline-none focus:border-rose-500"
          >
            <option value="All">All Statuses</option>
            <option value="new">New / Unread</option>
            <option value="in_progress">In Progress</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>
      </Card>

      {/* Feedback List */}
      <div className="flex flex-col gap-4">
        {filteredFeedbacks.length === 0 ? (
          <Card className="py-16 text-center">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-3" />
            <h3 className="text-base font-bold text-white">No Intercepted Feedback Found</h3>
            <p className="text-xs text-slate-400 mt-1">
              Your customers are satisfied or no feedback matches your current status filters.
            </p>
          </Card>
        ) : (
          filteredFeedbacks.map((fb) => (
            <Card key={fb.id} className="p-6 border-l-4 border-l-rose-500 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 hover:bg-slate-900/90 transition-all">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < fb.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-800'}`}
                      />
                    ))}
                  </div>
                  <Badge variant={fb.rating === 1 ? 'danger' : fb.rating === 2 ? 'warning' : 'info'}>
                    {fb.rating} Star Intercepted
                  </Badge>
                  <span className="text-xs text-slate-500 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(fb.createdAt).toLocaleDateString()} at {new Date(fb.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                <p className="text-sm text-slate-100 font-medium leading-relaxed mb-4 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
                  &ldquo;{fb.comments}&rdquo;
                </p>

                {(fb.phone || fb.email) && (
                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                    {fb.phone && (
                      <span className="flex items-center gap-1.5 text-slate-300">
                        <Phone className="w-3.5 h-3.5 text-blue-400" />
                        {fb.phone}
                      </span>
                    )}
                    {fb.email && (
                      <span className="flex items-center gap-1.5 text-slate-300">
                        <Mail className="w-3.5 h-3.5 text-indigo-400" />
                        {fb.email}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Status Actions */}
              <div className="flex sm:flex-col items-center sm:items-end gap-2 w-full sm:w-auto pt-4 sm:pt-0 border-t sm:border-t-0 border-slate-800">
                <span className="text-xs text-slate-400 font-semibold mb-1">Resolution Status:</span>
                <div className="flex gap-1.5">
                  <button
                    onClick={() => handleStatusUpdate(fb.id, 'new')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                      fb.status === 'new' ? 'bg-rose-500 text-white shadow' : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    New
                  </button>
                  <button
                    onClick={() => handleStatusUpdate(fb.id, 'in_progress')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                      fb.status === 'in_progress' ? 'bg-amber-500 text-slate-950 shadow' : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    In Progress
                  </button>
                  <button
                    onClick={() => handleStatusUpdate(fb.id, 'resolved')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                      fb.status === 'resolved' ? 'bg-emerald-500 text-slate-950 shadow' : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    Resolved
                  </button>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
