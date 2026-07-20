'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Star, Copy, RefreshCw, Globe, CheckCircle2, ShieldAlert, MapPin, Sparkles, Phone, Mail, ArrowLeft } from 'lucide-react';
import { getBusinessBySlug, getNextReviewSuggestion, markReviewAsUsed, recordScanEvent, submitFeedback } from '@/lib/db';
import { generateAIReviewSuggestion } from '@/lib/ai';
import { Business, ReviewItem } from '@/lib/types';
import { copyToClipboard } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useToast } from '@/components/ui/Toast';

export default function CustomerScanPage() {
  const params = useParams();
  const slug = (params?.slug as string) || 'rajgharana';
  const { toast } = useToast();

  const [business, setBusiness] = useState<Business | null>(null);
  const [rating, setRating] = useState<number | null>(null);
  const [language, setLanguage] = useState<'English' | 'Hindi' | 'Hinglish'>('English');
  const [suggestion, setSuggestion] = useState<ReviewItem | null>(null);
  const [reviewText, setReviewText] = useState<string>('');
  const [loadingSuggestion, setLoadingSuggestion] = useState<boolean>(false);

  // Negative feedback state
  const [feedbackComment, setFeedbackComment] = useState('');
  const [feedbackPhone, setFeedbackPhone] = useState('');
  const [feedbackEmail, setFeedbackEmail] = useState('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  useEffect(() => {
    const biz = getBusinessBySlug(slug) || getBusinessBySlug('rajgharana');
    if (biz) {
      setBusiness(biz);
      recordScanEvent({
        id: `scan_${Date.now()}`,
        business_id: biz.id,
        slug: biz.slug,
        timestamp: new Date().toISOString()
      });
    }
  }, [slug]);

  const loadSuggestion = async (biz: Business, lang: 'English' | 'Hindi' | 'Hinglish' = language, forceAI = false) => {
    setLoadingSuggestion(true);
    try {
      if (!forceAI) {
        // Apply Duplicate Prevention Logic: IF status = used THEN skip review ELSE suggest review
        const nextReview = getNextReviewSuggestion(biz.id, biz.category, lang);
        if (nextReview) {
          setSuggestion(nextReview);
          setReviewText(nextReview.review_text);
          setLoadingSuggestion(false);
          return;
        }
      }

      // If no available database review or user clicked "Generate New Variation", call AI engine
      const aiText = await generateAIReviewSuggestion({
        businessName: biz.name,
        category: biz.category,
        language: lang
      });
      const newAiItem: ReviewItem = {
        review_id: `ai_live_${Date.now()}`,
        business_id: biz.id,
        category: biz.category,
        review_text: aiText,
        status: 'available',
        used_count: 0,
        language: lang
      };
      setSuggestion(newAiItem);
      setReviewText(aiText);
    } catch {
      setReviewText(`Had a wonderful experience at ${biz.name}! Great quality and very helpful staff.`);
    } finally {
      setLoadingSuggestion(false);
    }
  };

  const handleStarClick = (selectedStar: number) => {
    setRating(selectedStar);
    if (selectedStar >= 4 && business) {
      loadSuggestion(business, language, false);
    }
  };

  const handleLanguageChange = (newLang: 'English' | 'Hindi' | 'Hinglish') => {
    setLanguage(newLang);
    if (business && rating && rating >= 4) {
      loadSuggestion(business, newLang, false);
    }
  };

  const handleCopyAndSubmit = async (redirectGoogle = true) => {
    if (!business) return;

    // Copy to clipboard
    await copyToClipboard(reviewText);

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 65,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore if canvas not supported
    }

    // Mark suggestion as used in database to prevent duplicates for future visitors
    if (suggestion && suggestion.review_id) {
      markReviewAsUsed(suggestion.review_id);
    }

    recordScanEvent({
      id: `evt_${Date.now()}`,
      business_id: business.id,
      slug: business.slug,
      rating_given: rating || 5,
      action_taken: redirectGoogle ? 'clicked_google' : 'copied',
      timestamp: new Date().toISOString()
    });

    if (redirectGoogle) {
      toast('Review copied! Redirecting to Google Maps review tab...', 'success');
      setTimeout(() => {
        window.open(business.googleReviewLink, '_blank');
      }, 600);
    } else {
      toast('Review text copied to clipboard!', 'success');
    }
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!business) return;

    submitFeedback({
      id: `fb_${Date.now()}`,
      business_id: business.id,
      rating: rating || 3,
      comments: feedbackComment,
      phone: feedbackPhone || undefined,
      email: feedbackEmail || undefined,
      createdAt: new Date().toISOString(),
      status: 'new'
    });

    recordScanEvent({
      id: `evt_fb_${Date.now()}`,
      business_id: business.id,
      slug: business.slug,
      rating_given: rating || 3,
      action_taken: 'submitted_feedback',
      timestamp: new Date().toISOString()
    });

    setFeedbackSubmitted(true);
    toast('Feedback received directly by business management.', 'info');
  };

  if (!business) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <div className="text-center text-slate-400">Loading business experience...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-8 px-4 flex flex-col items-center justify-center relative selection:bg-blue-600">
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] bg-blue-600/15 rounded-full blur-[110px] pointer-events-none" />

      <div className="w-full max-w-md bg-slate-900/90 border border-slate-800/90 rounded-[32px] p-6 sm:p-8 shadow-2xl relative z-10 backdrop-blur-2xl">
        {/* Business Header */}
        <div className="flex flex-col items-center text-center pb-6 border-b border-slate-800/80">
          <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-blue-500/30 shadow-xl mb-3 bg-slate-800">
            <img src={business.logo} alt={business.name} className="w-full h-full object-cover" />
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight">{business.name}</h1>
          <span className="text-xs text-blue-400 font-semibold mt-1 px-3 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20">
            {business.category}
          </span>
          <p className="text-xs text-slate-400 mt-2 flex items-center justify-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-slate-500" />
            <span>{business.address}</span>
          </p>
        </div>

        {/* Step 1: Star Rating Assessment */}
        <div className="py-6 text-center">
          <p className="text-base font-bold text-slate-200 mb-4 tracking-tight">
            How was your experience today?
          </p>
          <div className="flex items-center justify-center gap-2 sm:gap-3">
            {[1, 2, 3, 4, 5].map((star) => (
              <motion.button
                key={star}
                whileTap={{ scale: 0.85 }}
                whileHover={{ scale: 1.15 }}
                onClick={() => handleStarClick(star)}
                className="p-1.5 focus:outline-none"
              >
                <Star
                  className={`w-9 h-9 transition-colors ${
                    rating !== null && star <= rating
                      ? 'fill-amber-400 text-amber-400 drop-shadow-[0_0_12px_rgba(251,191,36,0.4)]'
                      : 'text-slate-700 hover:text-slate-500'
                  }`}
                />
              </motion.button>
            ))}
          </div>

          {rating && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 text-xs font-semibold"
            >
              {rating === 5 && <span className="text-emerald-400">⭐⭐⭐⭐⭐ Fantastic! Help us grow on Google.</span>}
              {rating === 4 && <span className="text-emerald-400">⭐⭐⭐⭐ Great experience! Share on Google.</span>}
              {rating <= 3 && <span className="text-amber-400">⭐⭐⭐ We value your feedback to help us improve.</span>}
            </motion.div>
          )}
        </div>

        {/* Step 2: Flow Gating */}
        <AnimatePresence mode="wait">
          {rating !== null && rating >= 4 && (
            <motion.div
              key="positive-flow"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35 }}
              className="pt-2 border-t border-slate-800/80 flex flex-col gap-4 overflow-hidden"
            >
              {/* Language Switcher */}
              <div className="flex items-center justify-between bg-slate-950/70 p-2 rounded-xl border border-slate-800/90">
                <div className="flex items-center gap-1.5 text-xs text-slate-400 pl-2">
                  <Globe className="w-4 h-4 text-blue-400" />
                  <span>Language:</span>
                </div>
                <div className="flex gap-1">
                  {(['English', 'Hindi', 'Hinglish'] as const).map((l) => (
                    <button
                      key={l}
                      onClick={() => handleLanguageChange(l)}
                      className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                        language === l ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>

              {/* AI Suggested Review Box */}
              <div className="bg-slate-950/90 border border-blue-500/30 rounded-2xl p-5 relative shadow-inner">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 animate-pulse-subtle" /> AI Suggested Review
                  </span>
                  <button
                    onClick={() => business && loadSuggestion(business, language, true)}
                    disabled={loadingSuggestion}
                    className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 font-semibold disabled:opacity-50 transition-colors"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${loadingSuggestion ? 'animate-spin' : ''}`} />
                    <span>New Variation</span>
                  </button>
                </div>

                <div className="text-sm text-slate-100 leading-relaxed font-normal italic py-2 min-h-[64px] flex items-center">
                  {loadingSuggestion ? (
                    <span className="text-slate-400 not-italic animate-pulse">Generating tailored review suggestion...</span>
                  ) : (
                    `"${reviewText}"`
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3 mt-1">
                <Button
                  size="lg"
                  glow
                  onClick={() => handleCopyAndSubmit(true)}
                  className="w-full py-4 text-base font-bold shadow-xl shadow-blue-500/25 justify-center"
                >
                  <Copy className="w-5 h-5 mr-1.5" />
                  <span>Copy Review & Write Google Review</span>
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleCopyAndSubmit(false)}
                  className="w-full justify-center text-xs text-slate-300 py-2.5"
                >
                  <span>Copy Text Only</span>
                </Button>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 bg-emerald-500/10 border border-emerald-500/20 py-2 px-3 rounded-xl">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                <span>Redirects directly to official Google review prompt. Paste & Post!</span>
              </div>
            </motion.div>
          )}

          {rating !== null && rating <= 3 && (
            <motion.div
              key="negative-flow"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35 }}
              className="pt-4 border-t border-slate-800/80 overflow-hidden"
            >
              {!feedbackSubmitted ? (
                <form onSubmit={handleFeedbackSubmit} className="flex flex-col gap-4">
                  <div className="flex items-center gap-2 text-rose-400 text-xs font-bold bg-rose-500/10 px-3.5 py-2 rounded-xl border border-rose-500/25">
                    <ShieldAlert className="w-4 h-4 flex-shrink-0" />
                    <span>Private Feedback Shield: Routed Directly to Manager</span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300">
                    We sincerely apologize that your visit wasn&apos;t 5-star quality. Please let us know what happened so the management can resolve this for you:
                  </p>

                  <textarea
                    rows={3}
                    value={feedbackComment}
                    onChange={(e) => setFeedbackComment(e.target.value)}
                    required
                    placeholder="Tell us what we can improve (service, billing, food quality, wait time)..."
                    className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-rose-500 transition-all"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Input
                      placeholder="Phone (optional)"
                      value={feedbackPhone}
                      onChange={(e) => setFeedbackPhone(e.target.value)}
                      leftIcon={<Phone className="w-3.5 h-3.5" />}
                    />
                    <Input
                      placeholder="Email (optional)"
                      value={feedbackEmail}
                      onChange={(e) => setFeedbackEmail(e.target.value)}
                      leftIcon={<Mail className="w-3.5 h-3.5" />}
                    />
                  </div>

                  <Button type="submit" variant="danger" size="lg" className="w-full justify-center py-3.5 font-bold">
                    Submit Private Feedback to Manager
                  </Button>
                </form>
              ) : (
                <div className="text-center py-8 bg-slate-950/60 rounded-2xl border border-slate-800/90 p-6">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-3">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">Feedback Received Privately</h3>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
                    Thank you for your honesty. Your note has been delivered directly to the leadership team at <strong className="text-white">{business.name}</strong> for priority review.
                  </p>
                  <button
                    onClick={() => {
                      setRating(null);
                      setFeedbackSubmitted(false);
                      setFeedbackComment('');
                    }}
                    className="mt-6 text-xs font-semibold text-blue-400 hover:text-blue-300 flex items-center justify-center gap-1 mx-auto"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back to Rating Assessment</span>
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-8 pt-4 border-t border-slate-900 flex items-center justify-center gap-1.5 text-[10px] text-slate-500">
          <span>Powered by</span>
          <strong className="text-slate-400 font-bold">ReviewHub AI</strong>
          <span>• Smart QR Review Automation</span>
        </div>
      </div>
    </div>
  );
}
