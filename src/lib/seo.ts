import { SITE_NAME, SITE_URL, SITE_OG_IMAGE, SEO_DEFAULTS } from "./constants";
import type { Metadata } from "next";

interface SeoProps {
  title?: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  ogType?: "website" | "article" | "profile";
  publishedTime?: string;
  author?: string;
  noIndex?: boolean;
  breadcrumbs?: { name: string; url: string }[];
  schema?: Record<string, unknown>;
}

export function generateMetadata({
  title,
  description,
  canonical,
  ogImage,
  ogType = "website",
  publishedTime,
  author,
  noIndex,
  breadcrumbs,
}: SeoProps): Metadata {
  const fullTitle = title
    ? `${title}${SEO_DEFAULTS.titleSeparator}${SITE_NAME}`
    : SEO_DEFAULTS.defaultTitle;

  const url = canonical || SITE_URL;

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      images: [{ url: ogImage || SITE_OG_IMAGE, width: 1200, height: 630 }],
      locale: "en_NG",
      type: ogType,
      ...(publishedTime && { publishedTime }),
      ...(author && { authors: [author] }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage || SITE_OG_IMAGE],
    },
    robots: noIndex ? { index: false, follow: false } : undefined,
    ...(breadcrumbs && {
      other: {
        "application/ld+json": JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: breadcrumbs.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.name,
            item: `${SITE_URL}${item.url}`,
          })),
        }),
      },
    }),
  };
}

export function schoolSchema(school: {
  name: string;
  address: string;
  url?: string;
  telephone?: string;
  email?: string;
  rating?: number;
  reviewCount?: number;
  curriculum?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "School",
    name: school.name,
    address: { "@type": "PostalAddress", streetAddress: school.address },
    ...(school.url && { url: school.url }),
    ...(school.telephone && { telephone: school.telephone }),
    ...(school.email && { email: school.email }),
    ...(school.rating && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: school.rating,
        reviewCount: school.reviewCount || 0,
      },
    }),
    ...(school.curriculum && { teaches: school.curriculum.join(", ") }),
  };
}

export function articleSchema(article: {
  title: string;
  description: string;
  url: string;
  author: string;
  publishedAt: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    url: article.url,
    author: { "@type": "Person", name: article.author },
    datePublished: article.publishedAt,
    ...(article.image && { image: article.image }),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function reviewSchema(review: {
  itemName: string;
  reviewTitle: string;
  reviewBody: string;
  rating: number;
  author: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Review",
    itemReviewed: { "@type": "School", name: review.itemName },
    reviewRating: { "@type": "Rating", ratingValue: review.rating },
    name: review.reviewTitle,
    reviewBody: review.reviewBody,
    author: { "@type": "Person", name: review.author },
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.url}`,
    })),
  };
}

export function schoolSearchSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/schools?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    description: "Nigeria's trusted parenting platform for school discovery, parenting advice, and family services.",
    areaServed: "NG",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: "hello@parents.ng",
    },
  };
}
