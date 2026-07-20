'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sparkles, Shield, Heart, ArrowRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const pathname = usePathname();

  // Hide on dashboard or customer scan page
  if (pathname?.startsWith('/dashboard') || pathname?.startsWith('/r/') || pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="w-full bg-slate-950 border-t border-slate-800/80 pt-16 pb-12 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="flex flex-col gap-4 md:col-span-1">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="text-lg font-bold tracking-tight text-white">
              ReviewHub <span className="text-blue-500 font-extrabold">AI</span>
            </span>
          </Link>
          <p className="text-sm text-slate-400 leading-relaxed">
            Turn every customer into a verified 5-star Google review in seconds. Smart dynamic QR codes paired with AI review suggestions and negative feedback protection.
          </p>
          <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full w-fit">
            <Shield className="w-3.5 h-3.5" /> Google Review Compliant Flow
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="text-sm font-semibold text-white tracking-wider uppercase">Platform</h4>
          <Link href="#features" className="text-sm text-slate-400 hover:text-white transition-colors">Smart QR Studio</Link>
          <Link href="#features" className="text-sm text-slate-400 hover:text-white transition-colors">AI Review Generator</Link>
          <Link href="#features" className="text-sm text-slate-400 hover:text-white transition-colors">Duplicate Prevention Shield</Link>
          <Link href="#features" className="text-sm text-slate-400 hover:text-white transition-colors">Negative Feedback Shield</Link>
          <Link href="#pricing" className="text-sm text-slate-400 hover:text-white transition-colors">Pricing Plans</Link>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="text-sm font-semibold text-white tracking-wider uppercase">Business Types</h4>
          <span className="text-sm text-slate-400">Clothing & Fashion Showrooms</span>
          <span className="text-sm text-slate-400">Restaurants, Cafes & Bars</span>
          <span className="text-sm text-slate-400">Salons, Spas & Wellness Clinics</span>
          <span className="text-sm text-slate-400">Hotels & Resorts</span>
          <span className="text-sm text-slate-400">Retail & Wholesale Shops</span>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-semibold text-white tracking-wider uppercase">Ready to Grow?</h4>
          <p className="text-sm text-slate-400">
            Join hundreds of local businesses automating their Google 5-star reviews today.
          </p>
          <Link href="/register" className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-all shadow-lg shadow-blue-500/20 group">
            <span>Get Started Free</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <span>© {new Date().getFullYear()} ReviewHub AI. All rights reserved.</span>
        <div className="flex items-center gap-1 text-slate-400">
          Built with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for local business growth across India & globally.
        </div>
      </div>
    </footer>
  );
};
