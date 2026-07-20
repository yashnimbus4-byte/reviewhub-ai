'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sparkles, QrCode, Star, ArrowRight, ShieldCheck, CheckCircle2, Smartphone, Copy, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-24 pb-20 md:pt-32 md:pb-28 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-blue-600/20 via-indigo-600/20 to-cyan-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-blue-500/10 rounded-full blur-[90px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Copy */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold mb-6 shadow-inner"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-pulse-subtle" />
            <span>AI-Powered Google Review Automation</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.15]"
          >
            Turn Every Customer Into a <span className="text-gradient-blue">5-Star Review</span> in Seconds ⭐
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl font-normal leading-relaxed"
          >
            Smart QR-powered AI review system for every business. Customers scan your custom QR, get a unique category-specific review suggestion, copy it automatically, and submit on Google Maps effortlessly.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
          >
            <Link href="/register">
              <Button size="lg" glow className="w-full sm:w-auto justify-center group">
                <QrCode className="w-5 h-5 mr-1" />
                <span>Create Your Free Review QR</span>
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="#qr-demo">
              <Button variant="outline" size="lg" className="w-full sm:w-auto justify-center">
                <span>Try Live Interactive Demo</span>
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="mt-10 pt-8 border-t border-slate-800/80 w-full grid grid-cols-2 sm:grid-cols-3 gap-6 text-sm text-slate-400"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>No App Download Needed</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Duplicate Review Shield</span>
            </div>
            <div className="flex items-center gap-2 sm:col-span-1 col-span-2">
              <ShieldCheck className="w-4 h-4 text-blue-400" />
              <span>100% Google Policy Compliant</span>
            </div>
          </motion.div>
        </div>

        {/* Right Simulated Mobile Scan Preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="lg:col-span-5 flex justify-center relative"
        >
          {/* Decorative floating badges */}
          <div className="absolute -top-6 -left-6 bg-slate-900/90 border border-slate-800 p-3 rounded-xl shadow-2xl backdrop-blur-md hidden sm:flex items-center gap-2.5 z-20">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Star className="w-4 h-4 fill-emerald-400" />
            </div>
            <div className="text-xs">
              <div className="text-white font-bold">+184 Reviews This Month</div>
              <div className="text-slate-400">Rajgharana NXT • 4.9 ⭐</div>
            </div>
          </div>

          <div className="absolute -bottom-6 -right-6 bg-slate-900/90 border border-slate-800 p-3.5 rounded-xl shadow-2xl backdrop-blur-md hidden sm:flex items-center gap-2.5 z-20">
            <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-xs">
              AI
            </div>
            <div className="text-xs">
              <div className="text-white font-bold">Auto-Copy & Redirect</div>
              <div className="text-slate-400">1-click frictionless submission</div>
            </div>
          </div>

          {/* Phone Frame */}
          <div className="w-[320px] sm:w-[350px] bg-slate-950 border-[6px] border-slate-800 rounded-[40px] shadow-2xl overflow-hidden relative">
            <div className="w-32 h-5 bg-slate-800 mx-auto rounded-b-2xl mb-4 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-slate-900 mr-2" />
              <div className="w-10 h-1 rounded-full bg-slate-700" />
            </div>

            <div className="p-5 flex flex-col items-center text-center pb-8">
              <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-blue-500/30 shadow-lg mb-3">
                <img
                  src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=150&auto=format&fit=crop&q=80"
                  alt="Rajgharana NXT"
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="text-lg font-bold text-white tracking-tight">Rajgharana NXT</h3>
              <span className="text-xs text-blue-400 font-medium mb-3">Fashion Clothing Showroom</span>

              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 w-full text-left mb-4 shadow-inner">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex gap-1 text-amber-400">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full font-bold">AI Suggested</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed italic">
                  &ldquo;Premium collection with amazing fabric quality and very helpful staff. Best place for family shopping in Delhi!&rdquo;
                </p>
              </div>

              <div className="w-full flex flex-col gap-2">
                <button className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25">
                  <Copy className="w-4 h-4" />
                  <span>Copy Review & Open Google</span>
                </button>
                <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400 pt-1">
                  <MapPin className="w-3 h-3 text-emerald-400" />
                  <span>Opens direct Google Maps review tab</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
