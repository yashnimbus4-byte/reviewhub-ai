'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { QrCode, Sparkles, ShieldCheck, Database, BarChart3, Globe, Printer, ShieldAlert } from 'lucide-react';

export const FeatureGrid: React.FC = () => {
  const features = [
    {
      icon: <QrCode className="w-6 h-6 text-blue-400" />,
      title: 'Smart Dynamic QR System',
      description: 'Generate unique short links like reviewhub.ai/r/rajgharana. Your QR code never expires, details update dynamically, and every scan is tracked.'
    },
    {
      icon: <Printer className="w-6 h-6 text-indigo-400" />,
      title: '5 Ready-to-Print QR Designs',
      description: 'Live interactive templates for Table Stand, Visiting Card, Counter Display, Window Sticker, and NFC Card. Print directly from your dashboard.'
    },
    {
      icon: <Sparkles className="w-6 h-6 text-amber-400" />,
      title: 'AI Review Suggestion Engine',
      description: 'Generates SEO-rich, natural language 5-star review suggestions tailored to your specific industry (Clothing, Restaurant, Salon, Medical, etc.).'
    },
    {
      icon: <ShieldAlert className="w-6 h-6 text-rose-400" />,
      title: 'Negative Feedback Shield',
      description: 'Intercept 1-3 star reviews before they reach Google Maps. Customers are redirected to a polite private feedback form sent directly to your inbox.'
    },
    {
      icon: <Database className="w-6 h-6 text-emerald-400" />,
      title: 'Review Pool & Excel Upload',
      description: 'Upload hundreds of approved customer review templates via Excel (.xlsx), CSV, or let our batch AI engine generate them automatically.'
    },
    {
      icon: <Globe className="w-6 h-6 text-cyan-400" />,
      title: 'Multi-Language Support',
      description: 'Serve customers in their preferred language: English, Hindi, or Hinglish ("Bahut badhiya kapde aur staff"). Instant translation on click.'
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-blue-400" />,
      title: 'Duplicate Prevention Logic',
      description: 'Intelligent tracking ensures that once a review suggestion is copied or clicked by a customer, it is marked as used and skipped for future visitors.'
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-purple-400" />,
      title: 'Deep-Dive Conversion Analytics',
      description: 'Track daily/weekly/monthly scans, unique visitors, reviews generated, Google clicks, conversion rates, and category performance charts.'
    }
  ];

  return (
    <section id="features" className="py-20 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest bg-blue-500/10 px-3 py-1.5 rounded-full border border-blue-500/20">
            Platform Capabilities
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Everything Your Business Needs to Dominate <span className="text-gradient-blue">Google Reviews</span>
          </h2>
          <p className="mt-4 text-base text-slate-400">
            Built for Clothing Stores, Restaurants, Hotels, Salons, Gyms, Clinics, and all local enterprises aiming to skyrocket customer trust.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, idx) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-blue-500/40 hover:bg-slate-900/90 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-slate-800/90 border border-slate-700/80 flex items-center justify-center mb-5 shadow-md group-hover:scale-110 transition-transform">
                  {f.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2.5 group-hover:text-blue-400 transition-colors">
                  {f.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {f.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
