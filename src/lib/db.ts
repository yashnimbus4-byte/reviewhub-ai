import { 
  Business, 
  ReviewItem, 
  NegativeFeedback, 
  AnalyticsSnapshot, 
  BusinessCategory, 
  QRScanEvent 
} from './types';
import { 
  SEED_BUSINESSES, 
  SEED_REVIEWS, 
  SEED_FEEDBACK, 
  SEED_ANALYTICS 
} from '@/data/seed';

const STORAGE_KEYS = {
  BUSINESSES: 'reviewhub_businesses_v1',
  REVIEWS: 'reviewhub_reviews_v1',
  FEEDBACK: 'reviewhub_feedback_v1',
  SCANS: 'reviewhub_scans_v1',
  ACTIVE_BUSINESS_ID: 'reviewhub_active_biz_id',
};

// Helper to check if running in browser
const isBrowser = typeof window !== 'undefined';

export function getBusinesses(): Business[] {
  if (!isBrowser) return SEED_BUSINESSES;
  const stored = localStorage.getItem(STORAGE_KEYS.BUSINESSES);
  if (!stored) {
    localStorage.setItem(STORAGE_KEYS.BUSINESSES, JSON.stringify(SEED_BUSINESSES));
    return SEED_BUSINESSES;
  }
  try {
    return JSON.parse(stored);
  } catch {
    return SEED_BUSINESSES;
  }
}

export function getBusinessBySlug(slug: string): Business | undefined {
  const all = getBusinesses();
  return all.find((b) => b.slug.toLowerCase() === slug.toLowerCase());
}

export function getBusinessById(id: string): Business | undefined {
  const all = getBusinesses();
  return all.find((b) => b.id === id);
}

export function saveBusiness(business: Business): Business {
  const all = getBusinesses();
  const existingIndex = all.findIndex((b) => b.id === business.id);
  if (existingIndex >= 0) {
    all[existingIndex] = business;
  } else {
    all.unshift(business);
  }
  if (isBrowser) {
    localStorage.setItem(STORAGE_KEYS.BUSINESSES, JSON.stringify(all));
  }
  return business;
}

export function deleteBusiness(id: string): void {
  const all = getBusinesses().filter((b) => b.id !== id);
  if (isBrowser) {
    localStorage.setItem(STORAGE_KEYS.BUSINESSES, JSON.stringify(all));
  }
}

export function getActiveBusinessId(): string {
  if (!isBrowser) return 'biz_rajgharana';
  const stored = localStorage.getItem(STORAGE_KEYS.ACTIVE_BUSINESS_ID);
  if (stored && getBusinessById(stored)) {
    return stored;
  }
  return 'biz_rajgharana';
}

export function setActiveBusinessId(id: string): void {
  if (isBrowser) {
    localStorage.setItem(STORAGE_KEYS.ACTIVE_BUSINESS_ID, id);
  }
}

// Review Management
export function getReviews(businessId?: string): ReviewItem[] {
  if (!isBrowser) return businessId ? SEED_REVIEWS.filter(r => r.business_id === businessId) : SEED_REVIEWS;
  const stored = localStorage.getItem(STORAGE_KEYS.REVIEWS);
  let all: ReviewItem[] = SEED_REVIEWS;
  if (stored) {
    try {
      all = JSON.parse(stored);
    } catch {
      all = SEED_REVIEWS;
    }
  } else {
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(SEED_REVIEWS));
  }
  if (businessId) {
    return all.filter((r) => r.business_id === businessId);
  }
  return all;
}

export const getReviewsByBusiness = getReviews;

export function saveReview(review: ReviewItem): ReviewItem {
  const all = getReviews();
  const idx = all.findIndex((r) => r.review_id === review.review_id);
  if (idx >= 0) {
    all[idx] = review;
  } else {
    all.unshift(review);
  }
  if (isBrowser) {
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(all));
  }
  return review;
}

export function saveReviewsBatch(reviews: ReviewItem[]): void {
  const all = getReviews();
  const merged = [...reviews, ...all];
  if (isBrowser) {
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(merged));
  }
}

export function deleteReview(reviewId: string): void {
  const all = getReviews().filter((r) => r.review_id !== reviewId);
  if (isBrowser) {
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(all));
  }
}

// Duplicate Prevention Logic
// IF review status = used THEN skip review ELSE suggest review
export function getNextReviewSuggestion(
  businessId: string,
  category: BusinessCategory,
  language: 'English' | 'Hindi' | 'Hinglish' = 'English'
): ReviewItem | null {
  const reviews = getReviews(businessId);
  
  // First look for 'available' review matching language and category
  const availableMatchingLang = reviews.filter(
    (r) => r.status === 'available' && r.language === language
  );
  if (availableMatchingLang.length > 0) {
    // Pick the one with lowest used_count or random among available
    const sorted = availableMatchingLang.sort((a, b) => a.used_count - b.used_count);
    return sorted[0];
  }

  // Next look for 'available' review of any language
  const availableAnyLang = reviews.filter((r) => r.status === 'available');
  if (availableAnyLang.length > 0) {
    const sorted = availableAnyLang.sort((a, b) => a.used_count - b.used_count);
    return sorted[0];
  }

  // If all are used, pick the least used one across the pool and reset status or return it
  if (reviews.length > 0) {
    const sortedAll = reviews.sort((a, b) => a.used_count - b.used_count);
    return sortedAll[0];
  }

  return null;
}

export function markReviewAsUsed(reviewId: string): void {
  const all = getReviews();
  const idx = all.findIndex((r) => r.review_id === reviewId);
  if (idx >= 0) {
    all[idx].status = 'used';
    all[idx].used_count += 1;
    all[idx].last_used_date = new Date().toISOString();
    if (isBrowser) {
      localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(all));
    }
  }
}

// Negative Feedback
export function getFeedback(businessId?: string): NegativeFeedback[] {
  if (!isBrowser) return businessId ? SEED_FEEDBACK.filter(f => f.business_id === businessId) : SEED_FEEDBACK;
  const stored = localStorage.getItem(STORAGE_KEYS.FEEDBACK);
  let all: NegativeFeedback[] = SEED_FEEDBACK;
  if (stored) {
    try {
      all = JSON.parse(stored);
    } catch {
      all = SEED_FEEDBACK;
    }
  } else {
    localStorage.setItem(STORAGE_KEYS.FEEDBACK, JSON.stringify(SEED_FEEDBACK));
  }
  if (businessId) {
    return all.filter((f) => f.business_id === businessId);
  }
  return all;
}

export const getFeedbackByBusiness = getFeedback;

export function submitFeedback(feedback: NegativeFeedback): NegativeFeedback {
  const all = getFeedback();
  all.unshift(feedback);
  if (isBrowser) {
    localStorage.setItem(STORAGE_KEYS.FEEDBACK, JSON.stringify(all));
  }
  return feedback;
}

export function updateFeedbackStatus(id: string, status: 'new' | 'in_progress' | 'reviewed' | 'resolved'): void {
  const all = getFeedback();
  const idx = all.findIndex((f) => f.id === id);
  if (idx >= 0) {
    all[idx].status = status as any;
    if (isBrowser) {
      localStorage.setItem(STORAGE_KEYS.FEEDBACK, JSON.stringify(all));
    }
  }
}

// Scan Events & Analytics
export function recordScanEvent(event: QRScanEvent): void {
  if (!isBrowser) return;
  const stored = localStorage.getItem(STORAGE_KEYS.SCANS);
  const scans: QRScanEvent[] = stored ? JSON.parse(stored) : [];
  scans.unshift(event);
  localStorage.setItem(STORAGE_KEYS.SCANS, JSON.stringify(scans));
}

export function getAnalytics(businessId?: string): AnalyticsSnapshot {
  // Return rich realistic analytics mixed with dynamic local scan count
  if (!isBrowser) return SEED_ANALYTICS;
  const storedScans = localStorage.getItem(STORAGE_KEYS.SCANS);
  const scans: QRScanEvent[] = storedScans ? JSON.parse(storedScans) : [];
  const localScansCount = businessId 
    ? scans.filter(s => s.business_id === businessId).length 
    : scans.length;
  const copiedCount = scans.filter(s => s.action_taken === 'copied' || s.action_taken === 'clicked_google').length;

  return {
    ...SEED_ANALYTICS,
    totalScans: SEED_ANALYTICS.totalScans + localScansCount,
    uniqueVisitors: SEED_ANALYTICS.uniqueVisitors + Math.round(localScansCount * 0.85),
    reviewsGenerated: SEED_ANALYTICS.reviewsGenerated + copiedCount,
    googleClicks: SEED_ANALYTICS.googleClicks + copiedCount,
  };
}
