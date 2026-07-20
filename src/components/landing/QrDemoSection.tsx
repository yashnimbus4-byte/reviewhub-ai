'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Star, Copy, RefreshCw, CheckCircle2, MapPin, Globe, ShieldAlert } from 'lucide-react';
import { SEED_BUSINESSES } from '@/data/seed';
import { generateAIReviewSuggestion } from '@/lib/ai';
import { useToast } from '@/components/ui/Toast';
import { Button } from '@/components/ui/Button';

export const QrDemoSection: React.FC = () => {
  const { toast } = useToast();
  const [selectedBizIndex, setSelectedBizIndex] = useState(0);
  const [rating, setRating] = useState<number>(5);
  const [language, setLanguage] = useState<'English' | 'Hindi' | 'Hinglish'>('English');
  const [reviewText, setReviewText] = useState<string>(
    'Premium collection with amazing fabric quality and very helpful staff. Best place for family shopping in Delhi!'
  );
  const [loading, setLoading] = useState(false);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [feedbackComment, setFeedbackComment] = useState('');

  const currentBiz = SEED_BUSINESSES[selectedBizIndex] || SEED_BUSINESSES[0];

  const handleGenerateSuggestion = async (lang: 'English' | 'Hindi' | 'Hinglish' = language) => {
    setLoading(true);
    try {
      const suggestion = await generateAIReviewSuggestion({
        businessName: currentBiz.name,
        category: currentBiz.category,
        language: lang
      });
      setReviewText(suggestion);
    } catch {
      setReviewText(`Great experience at ${currentBiz.name}! Excellent service and high quality.`);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyAndGoogle = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(reviewText);
    }
    toast('Review copied to clipboard! Opening Google Maps tab...', 'success');
    window.open(currentBiz.googleReviewLink, '_blank');
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackSubmitted(true);
    toast('Private feedback submitted to dashboard shield. Thank you!', 'info');
  };

  return (
    <section id="qr-demo" className="py-20 bg-slate-950/90 border-t border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-500/10 px-3 py-1.5 rounded-full border border-amber-500/20">
            Interactive Sandbox
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Test the <span className="text-gradient-blue">Customer Scanning Experience</span> Right Now
          </h2>
          <p className="mt-4 text-base text-slate-400">
            Select a sample business below, choose your star rating, test language translations, and experience how our AI suggestion engine prevents review fatigue.
          </p>
        </div>

        {/* Business Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {SEED_BUSINESSES.map((b, idx) => (
            <button
              key={b.id}
              onClick={() => {
                setSelectedBizIndex(idx);
                setRating(5);
                setFeedbackSubmitted(false);
                setLanguage('English');
              }}
              className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                selectedBizIndex === idx
                  ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/25 scale-105'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              <img src={b.logo} alt={b.name} className="w-5 h-5 rounded-full object-cover" />
              <span>{b.name}</span>
              <span className="text-[10px] bg-black/30 px-2 py-0.5 rounded-full opacity-80">{b.category}</span>
            </button>
          ))}
        </div>

        {/* Simulated Customer Landing Interface */}
        <div className="max-w-xl mx-auto bg-slate-900/90 border-2 border-slate-800/90 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden backdrop-blur-xl">
          <div className="flex items-center gap-4 border-b border-slate-800 pb-6 mb-6">
            <img
              src={currentBiz.logo}
              alt={currentBiz.name}
              className="w-16 h-16 rounded-2xl object-cover border border-slate-700 shadow-md flex-shrink-0"
            />
            <div>
              <h3 className="text-xl font-bold text-white tracking-tight">{currentBiz.name}</h3>
              <div className="flex items-center gap-2 text-xs text-slate-400 mt-1">
                <span className="text-blue-400 font-semibold">{currentBiz.category}</span>
                <span>•</span>
                <span>{currentBiz.address.split(',')[0]}</span>
              </div>
            </div>
          </div>

          <div className="text-center mb-6">
            <p className="text-sm font-medium text-slate-300 mb-3">How was your experience today?</p>
            <div className="flex items-center justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => {
                    setRating(star);
                    if (star >= 4) {
                      handleGenerateSuggestion();
                    }
                  }}
                  className="p-1 hover:scale-125 transition-transform"
                >
                  <Star
                    className={`w-8 h-8 ${
                      star <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-700'
                    }`}
                  />
                </button>
              ))}
            </div>
            <span className="text-xs text-slate-400 mt-2 block font-medium">
              {rating === 5 && '⭐⭐⭐⭐⭐ Superb! Share your feedback on Google.'}
              {rating === 4 && '⭐⭐⭐⭐ Good! Help us grow on Google.'}
              {rating <= 3 && '⭐⭐⭐ We care about your feedback. Tell us how we can improve.'}
            </span>
          </div>

          <AnimatePresence mode="wait">
            {rating >= 4 ? (
              <motion.div
                key="positive-flow"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col gap-4"
              >
                {/* Language Switcher */}
                <div className="flex items-center justify-between bg-slate-950/60 p-2 rounded-xl border border-slate-800/80">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 pl-2">
                    <Globe className="w-4 h-4 text-blue-400" />
                    <span>Language:</span>
                  </div>
                  <div className="flex gap-1">
                    {(['English', 'Hindi', 'Hinglish'] as const).map((l) => (
                      <button
                        key={l}
                        onClick={() => {
                          setLanguage(l);
                          handleGenerateSuggestion(l);
                        }}
                        className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
                          language === l ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </div>

                {/* AI Review Suggestion Box */}
                <div className="bg-slate-950/80 border border-slate-800/90 rounded-2xl p-5 relative group">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-amber-400 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" /> AI Suggestion Engine
                    </span>
                    <button
                      onClick={() => handleGenerateSuggestion()}
                      disabled={loading}
                      className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 font-medium disabled:opacity-50"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                      <span>New Variation</span>
                    </button>
                  </div>

                  <p className="text-sm text-slate-200 leading-relaxed font-normal min-h-[60px]">
                    {loading ? 'AI generating unique category-specific review...' : `"${reviewText}"`}
                  </p>
                </div>

                <div className="flex flex-col gap-3 mt-2">
                  <Button
                    size="lg"
                    glow
                    onClick={handleCopyAndGoogle}
                    className="w-full justify-center py-4 text-base font-bold shadow-xl"
                  >
                    <Copy className="w-5 h-5 mr-1" />
                    <span>Copy Review & Write Google Review</span>
                  </Button>
                  <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Review text automatically copied. Paste into Google review prompt.</span>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="negative-flow"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-slate-950/80 border border-rose-500/30 rounded-2xl p-5"
              >
                {!feedbackSubmitted ? (
                  <form onSubmit={handleFeedbackSubmit} className="flex flex-col gap-4">
                    <div className="flex items-center gap-2 text-rose-400 text-xs font-bold bg-rose-500/10 px-3 py-1.5 rounded-lg border border-rose-500/20">
                      <ShieldAlert className="w-4 h-4 flex-shrink-0" />
                      <span>Negative Feedback Shield Active: Intercepted before Google Maps</span>
                    </div>

                    <p className="text-sm text-slate-300">
                      We truly apologize that your visit didn&apos;t meet your expectations. Please tell us what went wrong so the manager can resolve this immediately:
                    </p>

                    <textarea
                      rows={3}
                      value={feedbackComment}
                      onChange={(e) => setFeedbackComment(e.target.value)}
                      required
                      placeholder="E.g., service was slow, billing counter queue was too long..."
                      className="w-full rounded-xl bg-slate-900 border border-slate-800 p-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-rose-500"
                    />

                    <Button type="submit" variant="danger" className="w-full justify-center">
                      Submit Private Feedback to Manager
                    </Button>
                  </form>
                ) : (
                  <div className="text-center py-6">
                    <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-3">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h4 className="text-base font-bold text-white mb-1">Feedback Received Privately</h4>
                    <p className="text-xs text-slate-400 max-w-sm mx-auto">
                      Thank you for your valuable feedback. It has been routed securely to the management of {currentBiz.name} for resolution.
                    </p>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
