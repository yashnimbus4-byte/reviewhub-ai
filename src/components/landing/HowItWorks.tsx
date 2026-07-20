'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { QrCode, Sparkles, Send, CheckCircle2 } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      step: '01',
      icon: <QrCode className="w-6 h-6 text-blue-400" />,
      title: 'Customer Scans Smart QR',
      description: 'Customer scans your Table Stand, Visiting Card, or Counter Display QR using their standard mobile camera.',
      badge: 'Frictionless'
    },
    {
      step: '02',
      icon: <Sparkles className="w-6 h-6 text-amber-400" />,
      title: 'AI Suggests Unique Review',
      description: 'System assesses experience. For 4-5 stars, AI generates a natural, non-repetitive SEO-friendly review in English, Hindi, or Hinglish.',
      badge: 'AI Powered'
    },
    {
      step: '03',
      icon: <Send className="w-6 h-6 text-emerald-400" />,
      title: '1-Click Copy & Submit',
      description: 'Customer taps once to automatically copy the review text and is instantly redirected to your Google Maps review page to paste and post.',
      badge: '100% Compliant'
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-slate-950/60 border-y border-slate-800/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest bg-blue-500/10 px-3 py-1.5 rounded-full border border-blue-500/20">
            Frictionless Customer Flow
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            How ReviewHub AI Works in <span className="text-gradient-blue">3 Simple Steps</span>
          </h2>
          <p className="mt-4 text-base text-slate-400">
            We eliminate writer&apos;s block for your customers while ensuring every single review boosts your local Google ranking with unique keywords.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative rounded-2xl bg-slate-900/70 border border-slate-800/80 p-8 flex flex-col justify-between hover:border-blue-500/40 transition-colors group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700/80 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <span className="text-2xl font-black text-slate-700 font-mono">
                    {item.step}
                  </span>
                </div>

                <div className="inline-block px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 text-[10px] font-semibold uppercase tracking-wider mb-3">
                  {item.badge}
                </div>

                <h3 className="text-xl font-bold text-white mb-3">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {idx < 2 && (
                <div className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 z-10 text-slate-700">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                  </svg>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
