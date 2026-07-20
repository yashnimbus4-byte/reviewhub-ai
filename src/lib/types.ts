export type BusinessCategory =
  | 'Clothing'
  | 'Food & Restaurant'
  | 'Hotel'
  | 'Salon'
  | 'Retail'
  | 'Wholesale'
  | 'Medical'
  | 'Fitness'
  | 'Education'
  | 'Other';

export interface Business {
  id: string;
  name: string;
  slug: string;
  logo: string;
  category: BusinessCategory;
  address: string;
  phone: string;
  website: string;
  googleReviewLink: string;
  qrTemplate: 'table_stand' | 'visiting_card' | 'counter_display' | 'sticker' | 'nfc_card';
  createdAt: string;
}

export type ReviewStatus = 'available' | 'used';

export interface ReviewItem {
  review_id: string;
  business_id: string;
  category: BusinessCategory;
  review_text: string;
  status: ReviewStatus;
  used_count: number;
  last_used_date?: string;
  language: 'English' | 'Hindi' | 'Hinglish';
}

export interface NegativeFeedback {
  id: string;
  business_id: string;
  rating: number;
  comments: string;
  phone?: string;
  email?: string;
  createdAt: string;
  status: 'new' | 'in_progress' | 'reviewed' | 'resolved';
}

export type PlanTier = 'Free' | 'Starter' | 'Professional' | 'Enterprise';

export interface SubscriptionPlan {
  id: PlanTier;
  name: string;
  price: number;
  billing: 'monthly' | 'yearly';
  features: string[];
  limits: {
    businesses: number;
    reviews: number;
    unlimitedScans: boolean;
    aiGeneration: boolean;
    multipleQr: boolean;
    teamAccess: boolean;
    whiteLabel: boolean;
  };
}

export interface AnalyticsSnapshot {
  totalScans: number;
  uniqueVisitors: number;
  reviewsGenerated: number;
  googleClicks: number;
  conversionRate: number;
  mostUsedReviews: {
    review_id: string;
    text: string;
    count: number;
  }[];
  categoryPerformance: {
    category: BusinessCategory;
    scans: number;
    reviews: number;
  }[];
  dailyTrends: {
    date: string;
    scans: number;
    reviews: number;
  }[];
}

export interface QRScanEvent {
  id: string;
  business_id: string;
  slug: string;
  rating_given?: number;
  action_taken?: 'copied' | 'clicked_google' | 'submitted_feedback';
  timestamp: string;
}
