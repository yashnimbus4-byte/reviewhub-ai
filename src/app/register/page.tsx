'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Sparkles, Building2, MapPin, Globe, Phone, QrCode, ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { useToast } from '@/components/ui/Toast';
import { BusinessCategory, Business } from '@/lib/types';
import { saveBusiness, setActiveBusinessId } from '@/lib/db';

const CATEGORIES: { value: BusinessCategory; label: string }[] = [
  { value: 'Clothing', label: 'Clothing & Fashion Showroom' },
  { value: 'Food & Restaurant', label: 'Food, Restaurant, Cafe & Bar' },
  { value: 'Hotel', label: 'Hotel & Resort' },
  { value: 'Salon', label: 'Salon, Spa & Bridal Parlour' },
  { value: 'Retail', label: 'Retail Shop & Supermarket' },
  { value: 'Wholesale', label: 'Wholesale & Trader Business' },
  { value: 'Medical', label: 'Medical Clinic, Pharmacy & Hospital' },
  { value: 'Fitness', label: 'Gym, Fitness Studio & Yoga' },
  { value: 'Education', label: 'Coaching Institute & Education' },
  { value: 'Other', label: 'Other Business Service' },
];

export default function RegisterPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [name, setName] = useState('Luxe Collection Showroom');
  const [slug, setSlug] = useState('luxe-collection');
  const [category, setCategory] = useState<BusinessCategory>('Clothing');
  const [address, setAddress] = useState('High Street Phoenix, Lower Parel, Mumbai');
  const [phone, setPhone] = useState('+91 98222 33445');
  const [website, setWebsite] = useState('https://luxecollection.in');
  const [googleReviewLink, setGoogleReviewLink] = useState('https://maps.google.com/?q=Luxe+Collection+Mumbai');
  const [loading, setLoading] = useState(false);

  const handleNameChange = (val: string) => {
    setName(val);
    const generatedSlug = val
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    setSlug(generatedSlug);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const newBiz: Business = {
      id: `biz_${Date.now()}`,
      name,
      slug: slug || `biz-${Date.now()}`,
      logo: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=150&auto=format&fit=crop&q=80',
      category,
      address,
      phone,
      website,
      googleReviewLink: googleReviewLink || 'https://maps.google.com',
      qrTemplate: 'table_stand',
      createdAt: new Date().toISOString()
    };

    saveBusiness(newBiz);
    setActiveBusinessId(newBiz.id);

    setTimeout(() => {
      setLoading(false);
      toast(`Congratulations! Smart QR generated for ${name}`, 'success');
      router.push('/dashboard/qr');
    }, 800);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-slate-950 flex items-center justify-center">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-2xl w-full relative z-10">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/25">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-white">
              ReviewHub <span className="text-blue-500">AI</span>
            </span>
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Create Your Smart Review QR Code
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-400">
            Enter your business details below to instantly generate your dynamic QR and AI review engine
          </p>
        </div>

        <div className="bg-slate-900/80 border border-slate-800/90 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-xl">
          <form onSubmit={handleRegister} className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Input
                label="Business Name"
                placeholder="E.g., Rajgharana NXT"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                required
                leftIcon={<Building2 className="w-4 h-4" />}
              />

              <Input
                label="Unique QR Link Slug"
                placeholder="rajgharana"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                required
                helperText={`reviewhub.ai/r/${slug || 'your-business'}`}
              />
            </div>

            <Select
              label="Select Business Category (Drives AI Suggestions)"
              value={category}
              onChange={(e) => setCategory(e.target.value as BusinessCategory)}
              options={CATEGORIES}
            />

            <Input
              label="Official Google Maps Review URL"
              placeholder="https://maps.google.com/..."
              value={googleReviewLink}
              onChange={(e) => setGoogleReviewLink(e.target.value)}
              required
              leftIcon={<Globe className="w-4 h-4 text-blue-400" />}
              helperText="Customers will be redirected here after copying their 5-star review."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Input
                label="Phone Number"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                leftIcon={<Phone className="w-4 h-4" />}
              />

              <Input
                label="Website or Instagram (Optional)"
                placeholder="https://yourbusiness.com"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <Input
              label="Full Business Address"
              placeholder="Connaught Place, New Delhi, Delhi 110001"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
              leftIcon={<MapPin className="w-4 h-4" />}
            />

            <div className="pt-4 border-t border-slate-800/80 flex flex-col gap-4">
              <Button
                type="submit"
                size="lg"
                glow
                disabled={loading}
                className="w-full justify-center py-4 text-base font-bold shadow-xl"
              >
                <QrCode className="w-5 h-5 mr-2" />
                <span>{loading ? 'Generating Dynamic QR & AI Engine...' : 'Generate Smart QR Code & Enter Dashboard'}</span>
              </Button>

              <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>By continuing, your Free Plan includes 100 Smart Review Suggestions.</span>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
