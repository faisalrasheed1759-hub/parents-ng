export type UserRole = "parent" | "school_admin" | "tutor" | "nanny" | "moderator" | "editor" | "admin";

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  phone?: string;
  avatar_url?: string;
  role: UserRole;
  is_verified: boolean;
  is_diaspora: boolean;
  created_at: string;
  updated_at: string;
}

export interface School {
  id: string;
  name: string;
  slug: string;
  address: string;
  state: string;
  lga: string;
  city: string;
  curriculum: string[];
  tuition_min?: number;
  tuition_max?: number;
  phone?: string;
  website?: string;
  email?: string;
  boarding: "day" | "boarding" | "both";
  religious_affiliation?: string;
  gender: "co-educational" | "boys" | "girls";
  school_type: "nursery" | "primary" | "secondary" | "combined";
  rating: number;
  review_count: number;
  photos: string[];
  gps_lat?: number;
  gps_lng?: number;
  is_verified: boolean;
  is_featured: boolean;
  admission_open: boolean;
  year_established?: number;
  student_count?: number;
  class_size?: number;
  facilities: string[];
  extracurriculars: string[];
  created_at: string;
  updated_at: string;
}

export interface SchoolReview {
  id: string;
  school_id: string;
  user_id: string;
  rating: number;
  title?: string;
  content: string;
  pros?: string;
  cons?: string;
  is_anonymous: boolean;
  is_approved: boolean;
  created_at: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  description: string;
  content: string;
  category: string;
  subcategory?: string;
  tags: string[];
  featured_image: string;
  author_id: string;
  author_name: string;
  published: boolean;
  published_at?: string;
  is_sponsored: boolean;
  sponsor_name?: string;
  table_of_contents: TocItem[];
  faqs: FaqItem[];
  related_articles: string[];
  created_at: string;
  updated_at: string;
}

export interface TocItem {
  id: string;
  title: string;
  level: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Tutor {
  id: string;
  user_id: string;
  full_name: string;
  slug: string;
  bio: string;
  subjects: string[];
  qualifications: string[];
  experience_years: number;
  hourly_rate: number;
  location: string;
  available_online: boolean;
  available_in_person: boolean;
  rating: number;
  review_count: number;
  is_verified: boolean;
  is_featured: boolean;
  avatar_url?: string;
  phone?: string;
  whatsapp?: string;
  created_at: string;
}

export interface Nanny {
  id: string;
  user_id: string;
  full_name: string;
  slug: string;
  bio: string;
  experience_years: number;
  certifications: string[];
  age_range_preference: string;
  live_in: boolean;
  live_out: boolean;
  hourly_rate: number;
  monthly_rate: number;
  location: string;
  rating: number;
  review_count: number;
  is_verified: boolean;
  is_featured: boolean;
  avatar_url?: string;
  phone?: string;
  whatsapp?: string;
  availability: string;
  created_at: string;
}

export interface ForumPost {
  id: string;
  title: string;
  content: string;
  category_id: string;
  author_id: string;
  is_anonymous: boolean;
  is_pinned: boolean;
  is_locked: boolean;
  view_count: number;
  reply_count: number;
  last_activity: string;
  tags: string[];
  created_at: string;
}

export interface ForumReply {
  id: string;
  post_id: string;
  author_id: string;
  content: string;
  is_anonymous: boolean;
  is_mod_approved: boolean;
  parent_id?: string;
  created_at: string;
}

export interface ForumCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  post_count: number;
  is_private: boolean;
  allowed_roles?: string[];
}

export interface ListingPayment {
  id: string;
  listing_type: "school" | "tutor" | "nanny";
  listing_id: string;
  user_id: string;
  amount: number;
  currency: string;
  status: "pending" | "confirmed" | "failed" | "refunded";
  paystack_reference?: string;
  plan: "featured" | "premium" | "basic";
  starts_at: string;
  expires_at: string;
  created_at: string;
}

export interface Subscription {
  id: string;
  user_id: string;
  plan: "monthly" | "yearly" | "diaspora";
  status: "active" | "cancelled" | "expired";
  paystack_subscription_code?: string;
  paystack_email_token?: string;
  starts_at: string;
  expires_at: string;
  created_at: string;
}

export interface SearchFilters {
  state?: string;
  city?: string;
  lga?: string;
  curriculum?: string;
  boarding?: string;
  gender?: string;
  school_type?: string;
  tuition_min?: number;
  tuition_max?: number;
  religious_affiliation?: string;
  rating_min?: number;
  page: number;
  page_size: number;
  sort: "rating" | "name" | "tuition_low" | "tuition_high" | "reviews";
}

export interface SeoMetadata {
  title: string;
  description: string;
  canonical: string;
  ogImage?: string;
  ogType?: string;
  schema?: Record<string, unknown>;
}
