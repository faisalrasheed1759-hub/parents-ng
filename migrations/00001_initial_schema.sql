-- Parents.ng Database Schema
-- PostgreSQL via Supabase

-- Enable extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Profiles (extends auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  full_name TEXT NOT NULL DEFAULT '',
  phone TEXT,
  avatar_url TEXT,
  role TEXT NOT NULL DEFAULT 'parent' CHECK (role IN ('parent','school_admin','tutor','nanny','moderator','editor','admin')),
  is_verified BOOLEAN NOT NULL DEFAULT FALSE,
  is_diaspora BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_profiles_role ON profiles(role);
CREATE INDEX idx_profiles_email ON profiles(email);

-- Schools
CREATE TABLE schools (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  address TEXT NOT NULL DEFAULT '',
  state TEXT NOT NULL,
  lga TEXT NOT NULL DEFAULT '',
  city TEXT NOT NULL DEFAULT '',
  curriculum TEXT[] NOT NULL DEFAULT '{}',
  tuition_min INTEGER,
  tuition_max INTEGER,
  phone TEXT,
  website TEXT,
  email TEXT,
  boarding TEXT NOT NULL DEFAULT 'day' CHECK (boarding IN ('day','boarding','both')),
  religious_affiliation TEXT,
  gender TEXT NOT NULL DEFAULT 'co-educational' CHECK (gender IN ('co-educational','boys','girls')),
  school_type TEXT NOT NULL DEFAULT 'combined' CHECK (school_type IN ('nursery','primary','secondary','combined')),
  rating NUMERIC(3,2) NOT NULL DEFAULT 0,
  review_count INTEGER NOT NULL DEFAULT 0,
  photos TEXT[] NOT NULL DEFAULT '{}',
  gps_lat NUMERIC(10,7),
  gps_lng NUMERIC(10,7),
  is_verified BOOLEAN NOT NULL DEFAULT FALSE,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  admission_open BOOLEAN NOT NULL DEFAULT TRUE,
  year_established INTEGER,
  student_count INTEGER,
  class_size INTEGER,
  facilities TEXT[] NOT NULL DEFAULT '{}',
  extracurriculars TEXT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_schools_state ON schools(state);
CREATE INDEX idx_schools_city ON schools(city);
CREATE INDEX idx_schools_curriculum ON schools USING GIN(curriculum);
CREATE INDEX idx_schools_school_type ON schools(school_type);
CREATE INDEX idx_schools_rating ON schools(rating DESC);
CREATE INDEX idx_schools_featured ON schools(is_featured) WHERE is_featured = TRUE;
CREATE INDEX idx_schools_verified ON schools(is_verified) WHERE is_verified = TRUE;
CREATE INDEX idx_schools_slug ON schools(slug);
CREATE INDEX idx_schools_name_trgm ON schools USING GIN(name gin_trgm_ops);

-- School Reviews
CREATE TABLE school_reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  title TEXT,
  content TEXT NOT NULL DEFAULT '',
  pros TEXT,
  cons TEXT,
  is_anonymous BOOLEAN NOT NULL DEFAULT FALSE,
  is_approved BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_reviews_school ON school_reviews(school_id);
CREATE INDEX idx_reviews_user ON school_reviews(user_id);
CREATE INDEX idx_reviews_approved ON school_reviews(is_approved) WHERE is_approved = TRUE;

-- Articles
CREATE TABLE articles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  content TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL,
  subcategory TEXT,
  tags TEXT[] NOT NULL DEFAULT '{}',
  featured_image TEXT,
  author_id UUID REFERENCES profiles(id),
  author_name TEXT NOT NULL DEFAULT 'Parents.ng Team',
  published BOOLEAN NOT NULL DEFAULT FALSE,
  published_at TIMESTAMPTZ,
  is_sponsored BOOLEAN NOT NULL DEFAULT FALSE,
  sponsor_name TEXT,
  table_of_contents JSONB NOT NULL DEFAULT '[]',
  faqs JSONB NOT NULL DEFAULT '[]',
  related_articles UUID[] NOT NULL DEFAULT '{}',
  view_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_articles_category ON articles(category);
CREATE INDEX idx_articles_published ON articles(published) WHERE published = TRUE;
CREATE INDEX idx_articles_slug ON articles(slug);
CREATE INDEX idx_articles_published_at ON articles(published_at DESC);

-- Tutors
CREATE TABLE tutors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID UNIQUE REFERENCES profiles(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  bio TEXT NOT NULL DEFAULT '',
  subjects TEXT[] NOT NULL DEFAULT '{}',
  qualifications TEXT[] NOT NULL DEFAULT '{}',
  experience_years INTEGER NOT NULL DEFAULT 0,
  hourly_rate INTEGER NOT NULL DEFAULT 0,
  location TEXT NOT NULL DEFAULT '',
  available_online BOOLEAN NOT NULL DEFAULT TRUE,
  available_in_person BOOLEAN NOT NULL DEFAULT FALSE,
  rating NUMERIC(3,2) NOT NULL DEFAULT 0,
  review_count INTEGER NOT NULL DEFAULT 0,
  is_verified BOOLEAN NOT NULL DEFAULT FALSE,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  avatar_url TEXT,
  phone TEXT,
  whatsapp TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_tutors_subjects ON tutors USING GIN(subjects);
CREATE INDEX idx_tutors_location ON tutors(location);
CREATE INDEX idx_tutors_rating ON tutors(rating DESC);

-- Nannies
CREATE TABLE nannies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID UNIQUE REFERENCES profiles(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  bio TEXT NOT NULL DEFAULT '',
  experience_years INTEGER NOT NULL DEFAULT 0,
  certifications TEXT[] NOT NULL DEFAULT '{}',
  age_range_preference TEXT NOT NULL DEFAULT 'all',
  live_in BOOLEAN NOT NULL DEFAULT FALSE,
  live_out BOOLEAN NOT NULL DEFAULT TRUE,
  hourly_rate INTEGER NOT NULL DEFAULT 0,
  monthly_rate INTEGER NOT NULL DEFAULT 0,
  location TEXT NOT NULL DEFAULT '',
  rating NUMERIC(3,2) NOT NULL DEFAULT 0,
  review_count INTEGER NOT NULL DEFAULT 0,
  is_verified BOOLEAN NOT NULL DEFAULT FALSE,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  avatar_url TEXT,
  phone TEXT,
  whatsapp TEXT,
  availability TEXT NOT NULL DEFAULT 'full-time',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_nannies_location ON nannies(location);
CREATE INDEX idx_nannies_rating ON nannies(rating DESC);

-- Forum Categories
CREATE TABLE forum_categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL DEFAULT '',
  icon TEXT NOT NULL DEFAULT '💬',
  post_count INTEGER NOT NULL DEFAULT 0,
  is_private BOOLEAN NOT NULL DEFAULT FALSE,
  allowed_roles TEXT[] NOT NULL DEFAULT '{}',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Forum Posts
CREATE TABLE forum_posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  content TEXT NOT NULL DEFAULT '',
  category_id UUID NOT NULL REFERENCES forum_categories(id) ON DELETE CASCADE,
  author_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  is_anonymous BOOLEAN NOT NULL DEFAULT FALSE,
  is_pinned BOOLEAN NOT NULL DEFAULT FALSE,
  is_locked BOOLEAN NOT NULL DEFAULT FALSE,
  view_count INTEGER NOT NULL DEFAULT 0,
  reply_count INTEGER NOT NULL DEFAULT 0,
  last_activity TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  tags TEXT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_forum_posts_category ON forum_posts(category_id);
CREATE INDEX idx_forum_posts_author ON forum_posts(author_id);
CREATE INDEX idx_forum_posts_last_activity ON forum_posts(last_activity DESC);
CREATE INDEX idx_forum_posts_pinned ON forum_posts(is_pinned) WHERE is_pinned = TRUE;

-- Forum Replies
CREATE TABLE forum_replies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  post_id UUID NOT NULL REFERENCES forum_posts(id) ON DELETE CASCADE,
  author_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  is_anonymous BOOLEAN NOT NULL DEFAULT FALSE,
  is_mod_approved BOOLEAN NOT NULL DEFAULT TRUE,
  parent_id UUID REFERENCES forum_replies(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_forum_replies_post ON forum_replies(post_id);
CREATE INDEX idx_forum_replies_author ON forum_replies(author_id);

-- Listing Payments
CREATE TABLE listing_payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  listing_type TEXT NOT NULL CHECK (listing_type IN ('school','tutor','nanny')),
  listing_id UUID NOT NULL,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  amount INTEGER NOT NULL,
  currency TEXT NOT NULL DEFAULT 'NGN',
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','confirmed','failed','refunded')),
  paystack_reference TEXT,
  plan TEXT NOT NULL CHECK (plan IN ('featured','premium','basic')),
  starts_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_listing_payments_user ON listing_payments(user_id);
CREATE INDEX idx_listing_payments_status ON listing_payments(status);

-- Subscriptions
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  plan TEXT NOT NULL CHECK (plan IN ('monthly','yearly','diaspora')),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','cancelled','expired')),
  paystack_subscription_code TEXT,
  paystack_email_token TEXT,
  starts_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_subscriptions_user ON subscriptions(user_id);
CREATE INDEX idx_subscriptions_status ON subscriptions(status);

-- Saved Schools (favorites)
CREATE TABLE saved_schools (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, school_id)
);

CREATE INDEX idx_saved_schools_user ON saved_schools(user_id);

-- School Claims
CREATE TABLE school_claims (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected')),
  admin_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(school_id, user_id)
);

-- Newsletter Subscribers
CREATE TABLE newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT NOT NULL UNIQUE,
  name TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  subscribed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  unsubscribed_at TIMESTAMPTZ
);

-- Contact Messages
CREATE TABLE contact_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL,
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE schools ENABLE ROW LEVEL SECURITY;
ALTER TABLE school_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE tutors ENABLE ROW LEVEL SECURITY;
ALTER TABLE nannies ENABLE ROW LEVEL SECURITY;
ALTER TABLE forum_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE forum_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE forum_replies ENABLE ROW LEVEL SECURITY;
ALTER TABLE listing_payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_schools ENABLE ROW LEVEL SECURITY;
ALTER TABLE school_claims ENABLE ROW LEVEL SECURITY;

-- RLS Policies
-- Public read for schools, articles, forum categories
CREATE POLICY "Public schools read" ON schools FOR SELECT USING (TRUE);
CREATE POLICY "Public articles read" ON articles FOR SELECT USING (published = TRUE);
CREATE POLICY "Public forum categories read" ON forum_categories FOR SELECT USING (TRUE);
CREATE POLICY "Public forum posts read" ON forum_posts FOR SELECT USING (is_locked = FALSE OR is_locked = TRUE);
CREATE POLICY "Public tutors read" ON tutors FOR SELECT USING (TRUE);
CREATE POLICY "Public nannies read" ON nannies FOR SELECT USING (TRUE);

-- Authenticated users can create reviews
CREATE POLICY "Auth users create reviews" ON school_reviews FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Auth users read reviews" ON school_reviews FOR SELECT USING (TRUE);

-- Authenticated users can create forum posts
CREATE POLICY "Auth users create forum posts" ON forum_posts FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Auth users create forum replies" ON forum_replies FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- Users can update own profile
CREATE POLICY "Users update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

-- Automatically create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', '')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Update updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER schools_updated_at BEFORE UPDATE ON schools FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER articles_updated_at BEFORE UPDATE ON articles FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER school_claims_updated_at BEFORE UPDATE ON school_claims FOR EACH ROW EXECUTE FUNCTION update_updated_at();
