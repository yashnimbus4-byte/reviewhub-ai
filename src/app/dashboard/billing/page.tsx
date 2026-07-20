'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles, CreditCard, ShieldCheck, Zap, Crown, Building2, CheckCircle2 } from 'lucide-react';
import { SUBSCRIPTION_PLANS } from '@/data/seed';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';
import { formatCurrency } from '@/lib/utils';
import { Modal } from '@/components/ui/Modal';

export default function BillingPage() {
  const { toast } = useToast();
  const [currentPlanId, setCurrentPlanId] = useState<string>('Professional');
  const [isRazorpayModalOpen, setIsRazorpayModalOpen] = useState(false);
  const [selectedPlanForCheckout, setSelectedPlanForCheckout] = useState<any>(null);
  const [processingPayment, setProcessingPayment] = useState(false);

  const handleOpenCheckout = (plan: any) => {
    if (plan.id === currentPlanId) {
      toast(`You are already on the ${plan.name} Plan!`, 'info');
      return;
    }
    setSelectedPlanForCheckout(plan);
    setIsRazorpayModalOpen(true);
  };

  const handleSimulateRazorpayPayment = () => {
    setProcessingPayment(true);
    setTimeout(() => {
      setProcessingPayment(false);
      setCurrentPlanId(selectedPlanForCheckout.id);
      setIsRazorpayModalOpen(false);
      toast(`Razorpay Payment Successful! Upgraded to ${selectedPlanForCheckout.name} Plan 🎉`, 'success');
    }, 1500);
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <CreditCard className="w-6 h-6 text-amber-400" />
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Subscription Plans & Billing
          </h1>
        </div>
        <p className="text-sm text-slate-400 mt-1">
          Scale your local review automation with our transparent, predictable subscription tiers.
        </p>
      </div>

      {/* Active Plan Banner */}
      <Card className="bg-gradient-to-r from-blue-950/60 via-slate-900 to-indigo-950/60 border-blue-500/30 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest bg-blue-500/20 px-3 py-1 rounded-full border border-blue-500/30">
            Current Subscription Status
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-white mt-3">
            {currentPlanId} Plan — Active & Auto-Renewing
          </h2>
          <p className="text-xs text-slate-300 mt-1">
            Next billing cycle date: <strong className="text-white">August 20, 2026</strong>. You have unlimited AI review generation enabled.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">Manage Invoices</Button>
          <Button variant="secondary" size="sm">Cancel Subscription</Button>
        </div>
      </Card>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {SUBSCRIPTION_PLANS.map((plan) => {
          const isCurrent = plan.id === currentPlanId;
          const isPopular = plan.id === 'Professional';
          const iconMap: Record<string, React.ReactNode> = {
            Free: <Zap className="w-5 h-5 text-slate-400" />,
            Starter: <Sparkles className="w-5 h-5 text-blue-400" />,
            Professional: <Crown className="w-5 h-5 text-amber-400" />,
            Enterprise: <Building2 className="w-5 h-5 text-emerald-400" />
          };

          return (
            <Card
              key={plan.id}
              className={`p-6 flex flex-col justify-between transition-all ${
                isCurrent
                  ? 'border-2 border-emerald-500 bg-slate-900/90 shadow-xl shadow-emerald-500/10'
                  : isPopular
                  ? 'border-2 border-blue-500 bg-slate-900 shadow-xl shadow-blue-500/10'
                  : 'border border-slate-800'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl bg-slate-800 flex items-center justify-center">
                      {iconMap[plan.id]}
                    </div>
                    <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                  </div>
                  {isCurrent && (
                    <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-400 px-2.5 py-1 rounded-full border border-emerald-500/30">
                      Active
                    </span>
                  )}
                </div>

                <div className="my-5">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-white font-mono">
                      {plan.price === 0 ? 'Free' : formatCurrency(plan.price)}
                    </span>
                    {plan.price > 0 && <span className="text-xs text-slate-400">/month</span>}
                  </div>
                </div>

                <div className="border-t border-slate-800 pt-5 space-y-2.5 mb-6">
                  {plan.features.map((feat) => (
                    <div key={feat} className="flex items-start gap-2 text-xs text-slate-300">
                      <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Button
                variant={isCurrent ? 'outline' : isPopular ? 'primary' : 'secondary'}
                glow={isPopular && !isCurrent}
                onClick={() => handleOpenCheckout(plan)}
                className="w-full justify-center py-3"
              >
                {isCurrent ? 'Current Plan' : 'Upgrade Plan'}
              </Button>
            </Card>
          );
        })}
      </div>

      {/* Simulated Razorpay Modal */}
      <Modal
        isOpen={isRazorpayModalOpen}
        onClose={() => !processingPayment && setIsRazorpayModalOpen(false)}
        title="Simulated Razorpay Secure Checkout"
      >
        {selectedPlanForCheckout && (
          <div className="flex flex-col gap-5 text-center py-2">
            <div className="w-16 h-16 rounded-2xl bg-blue-600/20 text-blue-400 flex items-center justify-center mx-auto border border-blue-500/30 shadow-lg">
              <Sparkles className="w-8 h-8" />
            </div>

            <div>
              <h3 className="text-xl font-bold text-white">Razorpay Payment Gateway</h3>
              <p className="text-xs text-slate-400 mt-1">
                Upgrading business subscription to <strong className="text-white">{selectedPlanForCheckout.name} Plan</strong>
              </p>
              <div className="text-2xl font-black text-emerald-400 font-mono mt-3">
                {formatCurrency(selectedPlanForCheckout.price)} <span className="text-xs text-slate-400">INR / Month</span>
              </div>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-left text-xs space-y-2 text-slate-300">
              <div className="flex justify-between">
                <span>Merchant:</span>
                <strong className="text-white">ReviewHub AI Technologies</strong>
              </div>
              <div className="flex justify-between">
                <span>Billing Frequency:</span>
                <strong className="text-white">Monthly Recurring</strong>
              </div>
              <div className="flex justify-between">
                <span>Test Mode Option:</span>
                <span className="text-emerald-400 font-bold">Sandbox Simulated Card</span>
              </div>
            </div>

            <Button
              size="lg"
              glow
              disabled={processingPayment}
              onClick={handleSimulateRazorpayPayment}
              className="w-full justify-center py-4 font-bold text-sm"
            >
              {processingPayment ? 'Processing Razorpay Payment...' : `Pay ${formatCurrency(selectedPlanForCheckout.price)} & Activate Now`}
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
}
