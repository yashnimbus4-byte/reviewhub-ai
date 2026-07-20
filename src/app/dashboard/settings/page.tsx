'use client';

import React, { useState, useEffect } from 'react';
import { Settings, Building2, Globe, MapPin, Phone, Save, CheckCircle2 } from 'lucide-react';
import { getBusinessById, getActiveBusinessId, saveBusiness } from '@/lib/db';
import { Business, BusinessCategory } from '@/lib/types';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { useToast } from '@/components/ui/Toast';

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

export default function SettingsPage() {
  const { toast } = useToast();
  const [business, setBusiness] = useState<Business | null>(null);
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [category, setCategory] = useState<BusinessCategory>('Clothing');
  const [logo, setLogo] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [website, setWebsite] = useState('');
  const [googleReviewLink, setGoogleReviewLink] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const activeId = getActiveBusinessId();
    const biz = getBusinessById(activeId);
    if (biz) {
      setBusiness(biz);
      setName(biz.name);
      setSlug(biz.slug);
      setCategory(biz.category);
      setLogo(biz.logo);
      setAddress(biz.address);
      setPhone(biz.phone);
      setWebsite(biz.website || '');
      setGoogleReviewLink(biz.googleReviewLink);
    }
  }, []);

  if (!business) {
    return <div className="text-slate-400">Loading profile settings...</div>;
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const updated: Business = {
      ...business,
      name,
      slug,
      category,
      logo,
      address,
      phone,
      website,
      googleReviewLink
    };

    saveBusiness(updated);
    setTimeout(() => {
      setSaving(false);
      toast('Business profile & dynamic QR settings updated successfully!', 'success');
    }, 600);
  };

  return (
    <div className="flex flex-col gap-8 max-w-3xl">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <Settings className="w-6 h-6 text-blue-400" />
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Business Profile & Setup
          </h1>
        </div>
        <p className="text-sm text-slate-400 mt-1">
          Updating details here instantly updates your dynamic QR code destinations without reprinting.
        </p>
      </div>

      <Card className="p-6 sm:p-8">
        <form onSubmit={handleSave} className="flex flex-col gap-6">
          <div className="flex items-center gap-5 pb-6 border-b border-slate-800">
            <img
              src={logo || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=150'}
              alt={name}
              className="w-20 h-20 rounded-2xl object-cover border-2 border-slate-700 shadow-md"
            />
            <div className="flex-1">
              <Input
                label="Logo Image URL"
                value={logo}
                onChange={(e) => setLogo(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                helperText="Paste direct image URL or upload brand icon"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input
              label="Business Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              leftIcon={<Building2 className="w-4 h-4" />}
            />
            <Input
              label="Unique Link Slug"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              required
              helperText={`reviewhub.ai/r/${slug}`}
            />
          </div>

          <Select
            label="Business Category (Drives AI Review Prompts)"
            value={category}
            onChange={(e) => setCategory(e.target.value as BusinessCategory)}
            options={CATEGORIES}
          />

          <Input
            label="Official Google Maps Review Link"
            value={googleReviewLink}
            onChange={(e) => setGoogleReviewLink(e.target.value)}
            required
            leftIcon={<Globe className="w-4 h-4 text-blue-400" />}
            helperText="Customers will be redirected directly to this URL after copying their review."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input
              label="Contact Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              leftIcon={<Phone className="w-4 h-4" />}
            />
            <Input
              label="Website or Social Link"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              placeholder="https://..."
            />
          </div>

          <Input
            label="Full Business Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
            leftIcon={<MapPin className="w-4 h-4" />}
          />

          <div className="pt-4 border-t border-slate-800 flex justify-end">
            <Button type="submit" size="lg" glow disabled={saving} icon={<Save className="w-4 h-4" />}>
              {saving ? 'Saving Changes...' : 'Save Profile Settings'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
