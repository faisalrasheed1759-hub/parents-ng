export const SITE_NAME = "Parents.ng";
export const SITE_DESCRIPTION = "Nigeria's trusted parenting platform — find schools, compare prices, get advice, and connect with your community.";
export const SITE_URL = "https://parents.ng";
export const SITE_LOGO = "/images/logo.svg";
export const SITE_OG_IMAGE = "/images/og-default.jpg";

export const CONTACT_EMAIL = "hello@parents.ng";
export const SUPPORT_EMAIL = "support@parents.ng";
export const ADVERTISING_EMAIL = "ads@parents.ng";

export const WHATSAPP_NUMBER = "+234800PARENTS";

export const SOCIAL_LINKS = {
  facebook: "https://facebook.com/parentsng",
  twitter: "https://twitter.com/parents_ng",
  instagram: "https://instagram.com/parents.ng",
  whatsapp: "https://wa.me/234800PARENTS",
  telegram: "https://t.me/parentsng",
} as const;

export const NAV_CATEGORIES = [
  {
    name: "Schools",
    href: "/schools",
    children: [
      { name: "Best Schools in Lagos", href: "/schools/lagos" },
      { name: "Best Schools in Abuja", href: "/schools/fct" },
      { name: "Montessori Schools", href: "/schools/montessori" },
      { name: "British Curriculum", href: "/schools/british-curriculum" },
      { name: "Boarding Schools", href: "/schools/boarding" },
      { name: "Federal Government Colleges", href: "/admissions/federal-government-college" },
    ],
  },
  {
    name: "Parenting",
    href: "/parenting",
    children: [
      { name: "Pregnancy", href: "/parenting/pregnancy" },
      { name: "Toddlers", href: "/parenting/toddlers" },
      { name: "Discipline", href: "/parenting/discipline" },
      { name: "Nutrition", href: "/parenting/nutrition" },
      { name: "Family Finance", href: "/parenting/family-finance" },
      { name: "Mental Health", href: "/parenting/mental-health" },
    ],
  },
  {
    name: "Education",
    href: "/education",
    children: [
      { name: "Admissions", href: "/education/admissions" },
      { name: "School Fees", href: "/education/school-fees" },
      { name: "WAEC", href: "/education/waec" },
      { name: "JAMB", href: "/education/jamb" },
      { name: "Scholarships", href: "/scholarships" },
      { name: "Study Tips", href: "/education/study-tips" },
    ],
  },
  {
    name: "Childcare",
    href: "/childcare",
    children: [
      { name: "Nannies", href: "/nannies" },
      { name: "Tutors", href: "/tutors" },
      { name: "Creches", href: "/childcare/creches" },
      { name: "Daycare", href: "/childcare/daycare" },
      { name: "Child Safety", href: "/childcare/safety" },
    ],
  },
  {
    name: "Community",
    href: "/community",
    children: [
      { name: "Forum", href: "/community" },
      { name: "Diaspora Parents", href: "/community/diaspora" },
      { name: "Moms Circle", href: "/community/moms" },
      { name: "Faith & Family", href: "/community/faith" },
    ],
  },
] as const;

export const SEO_DEFAULTS = {
  titleTemplate: "%s | Parents.ng",
  defaultTitle: "Parents.ng — Nigeria's Parenting & School Discovery Platform",
  titleSeparator: " | ",
  siteName: "Parents.ng",
  locale: "en_NG",
  type: "website",
} as const;

export const ARTICLE_CATEGORIES = [
  { slug: "pregnancy", name: "Pregnancy", description: "Pregnancy tips, antenatal care, and childbirth preparation" },
  { slug: "toddlers", name: "Toddlers", description: "Toddler care, development milestones, and activities" },
  { slug: "discipline", name: "Discipline", description: "Positive discipline strategies for Nigerian children" },
  { slug: "nutrition", name: "Nutrition", description: "Child nutrition, meal plans, and healthy eating habits" },
  { slug: "family-finance", name: "Family Finance", description: "Budgeting, savings, and financial planning for families" },
  { slug: "mental-health", name: "Mental Health", description: "Mental wellness for mothers and families" },
  { slug: "school-admissions", name: "School Admissions", description: "Admissions guides and tips for Nigerian schools" },
  { slug: "waec-jamb", name: "WAEC & JAMB", description: "Exam preparation guides and study resources" },
  { slug: "child-safety", name: "Child Safety", description: "Keeping children safe at home, school, and online" },
  { slug: "diaspora", name: "Diaspora Parenting", description: "Raising Nigerian children abroad" },
  { slug: "faith", name: "Faith & Family", description: "Faith-based parenting and family values" },
  { slug: "special-needs", name: "Special Needs", description: "Support and resources for special needs parenting" },
] as const;

export const FORUM_CATEGORIES = [
  { slug: "pregnancy", name: "Pregnancy", icon: "🤰", description: "Pregnancy journey, tips, and support" },
  { slug: "babies", name: "Babies (0-12 months)", icon: "👶", description: "Newborn care, breastfeeding, sleep" },
  { slug: "toddlers", name: "Toddlers (1-3 years)", icon: "🧒", description: "Toddler milestones, tantrums, and play" },
  { slug: "teenagers", name: "Teenagers", icon: "🧑", description: "Navigating the teenage years" },
  { slug: "school-admissions", name: "School Admissions", icon: "🏫", description: "Admissions discussions and reviews" },
  { slug: "diaspora", name: "Diaspora Parents", icon: "🌍", description: "Nigerian parenting abroad" },
  { slug: "moms-only", name: "Moms Only", icon: "👩", description: "Private space for mothers" },
  { slug: "dads-lounge", name: "Dads Lounge", icon: "👨", description: "Fatherhood discussions" },
  { slug: "faith-family", name: "Faith & Family", icon: "🙏", description: "Faith-based parenting" },
  { slug: "special-needs", name: "Special Needs", icon: "💜", description: "Special needs support and resources" },
  { slug: "general", name: "General Discussion", icon: "💬", description: "All other parenting topics" },
] as const;

export const PLANS = [
  { id: "monthly", name: "Premium Monthly", price: 5000, price_label: "₦5,000/month" },
  { id: "yearly", name: "Premium Yearly", price: 50000, price_label: "₦50,000/year" },
  { id: "diaspora", name: "Diaspora Plan", price: 15000, price_label: "$15/month", currency: "USD" },
] as const;

export const SCHOOL_LISTING_PLANS = [
  { id: "basic", name: "Basic Listing", price: 0, price_label: "Free", features: ["Basic school profile", "Contact info", "Photos"] },
  { id: "premium", name: "Premium Listing", price: 100000, price_label: "₦100,000/year", features: ["Enhanced profile", "Featured badge", "Priority in search", "Photo gallery", "Promotion on social media"] },
  { id: "featured", name: "Featured Listing", price: 200000, price_label: "₦200,000/year", features: ["All Premium features", "Homepage feature", "Top of search results", "Dedicated article", "Newsletter feature"] },
] as const;
