'use client';

import React from 'react';
import Link from 'next/link';
import { Hero } from '@/components/landing/Hero';
import { FeatureGrid } from '@/components/landing/FeatureGrid';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { QrDemoSection } from '@/components/landing/QrDemoSection';
import { PricingTable } from '@/components/landing/PricingTable';
import { Button } from '@/components/ui/Button';
import { QrCode, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="w-full">
      <Hero />
      <FeatureGrid />
      <HowItWorks />
      <QrDemoSection />
      <PricingTable />

      {/* Final High-Impact CTA Section */}
      <section className="py-24 bg-gradient-to-b from-slate-950 to-slate-900 border-t border-slate-800/80 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-blue-600/15 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-400 text-xs font-semibold mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Join 500+ Local Enterprises Today</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Turn Every Customer Into a <span className="text-gradient-blue">5-Star Brand Ambassador</span>
          </h2>

          <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Setup takes less than 2 minutes. Generate your custom business QR code right now, print your Table Stand design, and start collecting verified Google reviews immediately.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register">
              <Button size="lg" glow className="px-8 py-4 text-base font-bold shadow-xl group">
                <QrCode className="w-5 h-5 mr-2" />
                <span>Create Your Free Review QR Now</span>
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Free 100 Review Suggestions Included
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> No Credit Card Required
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Instant PDF Print Templates
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
