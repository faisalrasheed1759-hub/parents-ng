import type { MetadataRoute } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://parents.ng";

const staticPages = [
  { url: "", priority: 1.0, changeFrequency: "daily" as const },
  { url: "/schools", priority: 0.9, changeFrequency: "daily" as const },
  { url: "/parenting", priority: 0.8, changeFrequency: "weekly" as const },
  { url: "/education", priority: 0.8, changeFrequency: "weekly" as const },
  { url: "/childcare", priority: 0.7, changeFrequency: "weekly" as const },
  { url: "/community", priority: 0.7, changeFrequency: "daily" as const },
  { url: "/tutors", priority: 0.6, changeFrequency: "weekly" as const },
  { url: "/nannies", priority: 0.6, changeFrequency: "weekly" as const },
  { url: "/pricing", priority: 0.5, changeFrequency: "monthly" as const },
  { url: "/about", priority: 0.5, changeFrequency: "monthly" as const },
  { url: "/contact", priority: 0.4, changeFrequency: "monthly" as const },
  { url: "/privacy", priority: 0.3, changeFrequency: "yearly" as const },
  { url: "/terms", priority: 0.3, changeFrequency: "yearly" as const },
  { url: "/scholarships", priority: 0.6, changeFrequency: "weekly" as const },
  { url: "/admissions", priority: 0.6, changeFrequency: "weekly" as const },
];

const statePages = [
  "lagos", "fct", "rivers", "oyo", "enugu", "kano",
  "abuja", "port-harcourt", "ibadan", "edo", "ogun", "kaduna",
  "plateau", "delta", "kwara", "imo", "anambra", "borno",
  "bauchi", "sokoto", "akwa-ibom", "cross-river", "benin",
];

const cityPages: Record<string, string[]> = {
  lagos: ["lekki", "ikeja", "victoria-island", "surulere", "yaba", "mainland", "ikoyi", "badagry", "epe", "ikorodu"],
  fct: ["maitama", "wuse", "garki", "asokoro", "gwarimpa", "kubwa", "bwari"],
  rivers: ["port-harcourt", "obio-akpor"],
  oyo: ["ibadan", "oyo", "ogbomoso"],
  enugu: ["enugu", "nsukka"],
  kano: ["kano", "kura"],
};

const parentingCategories = [
  "pregnancy", "toddlers", "discipline", "nutrition", "family-finance", "mental-health",
];

const educationCategories = [
  "admissions", "school-fees", "waec", "jamb", "study-tips",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  // Static pages
  staticPages.forEach((page) => {
    entries.push({
      url: `${BASE_URL}${page.url}`,
      lastModified: new Date(),
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    });
  });

  // State school pages
  statePages.forEach((state) => {
    entries.push({
      url: `${BASE_URL}/schools/${state}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    });
  });

  // City school pages
  Object.entries(cityPages).forEach(([state, cities]) => {
    cities.forEach((city) => {
      entries.push({
        url: `${BASE_URL}/schools/${state}/${city}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.7,
      });
    });
  });

  // School detail pages (from mock data)
  const schoolSlugs = [
    "british-international-school-lagos",
    "grange-school-ikeja",
    "whiteplains-british-school-abuja",
    "loyola-jesuit-college-abuja",
    "daystar-school-ibadan",
    "hillcrest-school-jos",
    "montessori-international-port-harcourt",
    "federal-government-college-enugu",
    "al-mumtaz-islamic-school-kano",
    "dowen-college-lagos",
  ];
  schoolSlugs.forEach((slug) => {
    entries.push({
      url: `${BASE_URL}/school/${slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.6,
    });
  });

  // Parenting category pages
  parentingCategories.forEach((cat) => {
    entries.push({
      url: `${BASE_URL}/parenting/${cat}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    });
  });

  // Education category pages
  educationCategories.forEach((cat) => {
    entries.push({
      url: `${BASE_URL}/education/${cat}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    });
  });

  return entries;
}
