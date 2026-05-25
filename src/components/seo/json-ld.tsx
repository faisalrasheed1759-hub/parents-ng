export function JsonLd({ schema }: { schema: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function SchoolSchema({ school }: { school: Parameters<typeof import("@/lib/seo").schoolSchema>[0] }) {
  return <JsonLd schema={{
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
  }} />;
}

export function FaqSchema({ faqs }: { faqs: { question: string; answer: string }[] }) {
  return <JsonLd schema={{
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  }} />;
}

export function BreadcrumbSchema({ items }: { items: { name: string; url: string }[] }) {
  return <JsonLd schema={{
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `https://parents.ng${item.url}`,
    })),
  }} />;
}

export function OrganizationSchema() {
  return <JsonLd schema={{
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Parents.ng",
    url: "https://parents.ng",
    description: "Nigeria's trusted parenting platform for school discovery, parenting advice, and family services.",
    areaServed: "NG",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: "hello@parents.ng",
    },
  }} />;
}

export function SearchActionSchema() {
  return <JsonLd schema={{
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Parents.ng",
    url: "https://parents.ng",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://parents.ng/schools?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  }} />;
}
