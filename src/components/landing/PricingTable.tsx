'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check, Sparkles, Zap, Building2, Crown } from 'lucide-react';
import { SUBSCRIPTION_PLANS } from '@/data/seed';
import { Button } from '@/components/ui/Button';
import { formatCurrency } from '@/lib/utils';

export const PricingTable: React.FC = () => {
  return (
    <section id="pricing" className="py-20 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20">
            Transparent Pricing
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Predictable Plans Designed to Scale with Your <span className="text-gradient-blue">Reputation</span>
          </h2>
          <p className="mt-4 text-base text-slate-400">
            Start free right now with 100 review suggestions or upgrade anytime for unlimited AI generation, multi-branch access, and custom white label branding.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
          {SUBSCRIPTION_PLANS.map((plan, idx) => {
            const isPopular = plan.id === 'Professional';
            const iconMap: Record<string, React.ReactNode> = {
              Free: <Zap className="w-5 h-5 text-slate-400" />,
              Starter: <Sparkles className="w-5 h-5 text-blue-400" />,
              Professional: <Crown className="w-5 h-5 text-amber-400 animate-bounce" />,
              Enterprise: <Building2 className="w-5 h-5 text-emerald-400" />
            };

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all ${
                  isPopular
                    ? 'bg-gradient-to-b from-slate-900 via-slate-900/90 to-slate-950 border-2 border-blue-500 shadow-2xl shadow-blue-500/20 lg:-translate-y-3'
                    : 'bg-slate-900/60 border border-slate-800/80 hover:border-slate-700'
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-[10px] uppercase tracking-wider px-3.5 py-1 rounded-full shadow-lg">
                    Most Popular Choice
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-xl bg-slate-800 flex items-center justify-center">
                        {iconMap[plan.id]}
                      </div>
                      <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                    </div>
                  </div>

                  <div className="my-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl sm:text-4xl font-extrabold text-white font-mono">
                        {plan.price === 0 ? 'Free' : formatCurrency(plan.price)}
                      </span>
                      {plan.price > 0 && <span className="text-sm text-slate-400">/month</span>}
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      {plan.price === 0 ? 'No credit card needed to get started' : 'Billed monthly, cancel anytime'}
                    </p>
                  </div>

                  <div className="border-t border-slate-800/80 pt-6 space-y-3 mb-8">
                    {plan.features.map((feat) => (
                      <div key={feat} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link href={plan.price === 0 ? '/register' : '/dashboard/billing'} className="w-full">
                  <Button
                    variant={isPopular ? 'primary' : 'outline'}
                    glow={isPopular}
                    className="w-full justify-center py-3"
                  >
                    {plan.price === 0 ? 'Start Free Now' : 'Select Plan'}
                  </Button>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
