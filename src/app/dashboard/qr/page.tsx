'use client';

import React, { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Printer, Download, Sparkles, Star, MapPin, Smartphone, CreditCard, Check, Copy } from 'lucide-react';
import { getBusinessById, getActiveBusinessId, saveBusiness } from '@/lib/db';
import { Business } from '@/lib/types';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Tabs } from '@/components/ui/Tabs';
import { useToast } from '@/components/ui/Toast';
import { copyToClipboard } from '@/lib/utils';

export default function QrStudioPage() {
  const { toast } = useToast();
  const [business, setBusiness] = useState<Business | null>(null);
  const [template, setTemplate] = useState<'table_stand' | 'visiting_card' | 'counter_display' | 'sticker' | 'nfc_card'>('table_stand');
  const [qrSize, setQrSize] = useState<number>(180);
  const [customCallout, setCustomCallout] = useState<string>('Scan for 5-Star Review & Get 10% Off Next Visit');

  useEffect(() => {
    const activeId = getActiveBusinessId();
    const biz = getBusinessById(activeId);
    if (biz) {
      setBusiness(biz);
      setTemplate(biz.qrTemplate || 'table_stand');
    }
  }, []);

  if (!business) {
    return <div className="text-slate-400">Loading QR Studio...</div>;
  }

  const scanUrl = `${typeof window !== 'undefined' ? window.location.origin : 'https://reviewhub.ai'}/r/${business.slug}`;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyLink = async () => {
    await copyToClipboard(scanUrl);
    toast(`Customer scan URL copied: /r/${business.slug}`, 'success');
  };

  const tabs = [
    { id: 'table_stand', label: 'Table Stand (A6)' },
    { id: 'visiting_card', label: 'Visiting Card (3.5"x2")' },
    { id: 'counter_display', label: 'Counter Display' },
    { id: 'sticker', label: 'Window Sticker' },
    { id: 'nfc_card', label: 'NFC Smart Card' },
  ];

  return (
    <div className="flex flex-col gap-8">
      {/* Studio Header (hidden when printing) */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 no-print">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Smart QR & Printable Template Studio
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Generate high-conversion printable QR designs that never expire and track every customer scan.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Button variant="outline" size="md" onClick={handleCopyLink} icon={<Copy className="w-4 h-4" />}>
            Copy Link
          </Button>
          <Button variant="primary" size="md" glow onClick={handlePrint} icon={<Printer className="w-4 h-4" />}>
            Print Design / Save PDF
          </Button>
        </div>
      </div>

      {/* Template Selection Tabs (hidden when printing) */}
      <div className="no-print">
        <Tabs
          tabs={tabs}
          activeTab={template}
          onChange={(id) => {
            setTemplate(id as any);
            if (business) {
              saveBusiness({ ...business, qrTemplate: id as any });
            }
          }}
        />
      </div>

      {/* Customization controls + Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Controls Column (hidden when printing) */}
        <Card className="lg:col-span-4 flex flex-col gap-5 no-print">
          <h3 className="text-base font-bold text-white border-b border-slate-800 pb-3">
            Template Customizer
          </h3>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">
              Unique Customer Scan URL
            </label>
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-blue-400 font-mono overflow-hidden">
              <span className="truncate">{scanUrl}</span>
            </div>
            <span className="text-[10px] text-slate-500 mt-1 block">
              Dynamic QR never expires even if you update your phone or address.
            </span>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">
              Callout Banner Text
            </label>
            <input
              type="text"
              value={customCallout}
              onChange={(e) => setCustomCallout(e.target.value)}
              className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">
              QR Code Resolution Scale: {qrSize}px
            </label>
            <input
              type="range"
              min="140"
              max="240"
              value={qrSize}
              onChange={(e) => setQrSize(Number(e.target.value))}
              className="w-full accent-blue-500"
            />
          </div>

          <div className="pt-3 border-t border-slate-800/80 flex flex-col gap-2.5 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>High contrast vector output for crisp printing</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>NFC / Tap compatibility guidelines embedded</span>
            </div>
          </div>
        </Card>

        {/* Live Printable Preview Area */}
        <div className="lg:col-span-8 flex flex-col items-center justify-center p-6 sm:p-10 rounded-3xl bg-slate-900/40 border border-slate-800/80 print-container">
          <div className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-6 no-print">
            Live Print Preview — Ready for Printer
          </div>

          {/* TEMPLATE 1: Table Stand (A6 Vertical) */}
          {template === 'table_stand' && (
            <div className="w-[360px] bg-white text-slate-950 rounded-3xl p-8 shadow-2xl flex flex-col items-center text-center border-[8px] border-slate-900 relative print:shadow-none print:border-none print:w-full">
              <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-md mb-4 border border-slate-200">
                <img src={business.logo} alt={business.name} className="w-full h-full object-cover" />
              </div>

              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">{business.name}</h2>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 mt-1">{business.category}</span>

              <div className="my-5 bg-amber-50 border border-amber-200 rounded-2xl p-3.5 w-full">
                <div className="flex justify-center gap-1 text-amber-500 mb-1">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-5 h-5 fill-amber-500" />)}
                </div>
                <div className="text-xs font-bold text-slate-800 tracking-tight">{customCallout}</div>
              </div>

              <div className="p-4 bg-white rounded-2xl border-2 border-dashed border-slate-300 shadow-sm flex items-center justify-center mb-4">
                <QRCodeSVG value={scanUrl} size={qrSize} level="H" includeMargin />
              </div>

              <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5 justify-center">
                <Smartphone className="w-4 h-4 text-blue-600" />
                <span>Open Camera & Scan QR Code</span>
              </div>
              <span className="text-[10px] text-slate-500 mt-1">Review text is automatically suggested & copied for you!</span>
            </div>
          )}

          {/* TEMPLATE 2: Visiting Card (3.5" x 2") */}
          {template === 'visiting_card' && (
            <div className="w-[420px] h-[240px] bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-2xl p-6 shadow-2xl flex items-center justify-between border border-slate-800 print:shadow-none print:w-full">
              <div className="flex flex-col justify-between h-full max-w-[210px]">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <img src={business.logo} alt={business.name} className="w-8 h-8 rounded-lg object-cover border border-slate-700" />
                    <h3 className="text-base font-extrabold truncate text-white">{business.name}</h3>
                  </div>
                  <div className="flex gap-1 text-amber-400 mb-2">
                    {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-3.5 h-3.5 fill-amber-400" />)}
                  </div>
                  <p className="text-[11px] text-slate-300 font-medium leading-snug">{customCallout}</p>
                </div>
                <div className="text-[10px] text-slate-400 flex items-center gap-1">
                  <span>reviewhub.ai/r/{business.slug}</span>
                </div>
              </div>

              <div className="bg-white p-2.5 rounded-xl shadow-md">
                <QRCodeSVG value={scanUrl} size={110} level="H" />
              </div>
            </div>
          )}

          {/* TEMPLATE 3: Counter Display */}
          {template === 'counter_display' && (
            <div className="w-[380px] bg-gradient-to-b from-blue-600 via-indigo-700 to-slate-950 text-white rounded-3xl p-8 shadow-2xl flex flex-col items-center text-center relative print:shadow-none print:w-full">
              <div className="inline-block px-4 py-1.5 rounded-full bg-amber-400 text-slate-950 font-extrabold text-xs tracking-wide uppercase mb-4 shadow-lg">
                Billing Counter Special ⭐
              </div>

              <h2 className="text-2xl font-black">{business.name}</h2>
              <p className="text-xs text-blue-100 font-medium mt-1 mb-5 max-w-xs">{customCallout}</p>

              <div className="bg-white p-5 rounded-3xl shadow-2xl border-4 border-amber-400 mb-5">
                <QRCodeSVG value={scanUrl} size={qrSize} level="H" includeMargin />
              </div>

              <div className="flex items-center gap-2 text-xs font-bold text-white bg-black/40 px-4 py-2 rounded-xl backdrop-blur-md">
                <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                <span>Smart AI Review: Just Scan, Copy & Post!</span>
              </div>
            </div>
          )}

          {/* TEMPLATE 4: Window Sticker */}
          {template === 'sticker' && (
            <div className="w-[340px] h-[340px] rounded-full bg-white text-slate-950 border-[10px] border-blue-600 shadow-2xl flex flex-col items-center justify-center text-center p-6 relative print:shadow-none print:w-full">
              <div className="flex gap-1 text-amber-500 mb-2">
                {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-5 h-5 fill-amber-500" />)}
              </div>
              <h3 className="text-lg font-black text-slate-900 tracking-tight">{business.name}</h3>
              <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-widest mt-0.5 mb-3">Rate Us on Google</span>

              <div className="p-2 bg-white rounded-xl border border-slate-200">
                <QRCodeSVG value={scanUrl} size={130} level="H" />
              </div>

              <span className="text-[11px] font-bold text-slate-800 mt-3">Scan with Phone Camera</span>
            </div>
          )}

          {/* TEMPLATE 5: NFC Smart Card */}
          {template === 'nfc_card' && (
            <div className="w-[400px] h-[250px] bg-slate-950 border-2 border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col justify-between relative overflow-hidden print:shadow-none print:w-full">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full blur-[40px] pointer-events-none" />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img src={business.logo} alt={business.name} className="w-10 h-10 rounded-xl object-cover border border-slate-700" />
                  <div>
                    <h3 className="text-base font-extrabold text-white">{business.name}</h3>
                    <span className="text-[10px] text-blue-400 font-semibold uppercase tracking-wider">NFC Enabled Smart Card</span>
                  </div>
                </div>
                <CreditCard className="w-6 h-6 text-slate-500" />
              </div>

              <div className="flex items-center justify-between mt-4">
                <div className="max-w-[200px]">
                  <div className="flex items-center gap-1 text-xs font-bold text-emerald-400 mb-1">
                    <Sparkles className="w-3.5 h-3.5" /> Tap Phone or Scan QR
                  </div>
                  <p className="text-[11px] text-slate-400 leading-snug">{customCallout}</p>
                </div>
                <div className="bg-white p-2 rounded-xl">
                  <QRCodeSVG value={scanUrl} size={90} level="H" />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                <span>ID: {business.id.toUpperCase()}</span>
                <span>Powered by ReviewHub AI</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
