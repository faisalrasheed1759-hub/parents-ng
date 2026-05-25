import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SchoolCard } from "@/components/schools";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { BreadcrumbSchema, FaqSchema } from "@/components/seo/json-ld";
import { Button } from "@/components/ui";
import { MAJOR_CITIES } from "@/lib/utils";
import type { School } from "@/types";

interface Props {
  params: Promise<{ state: string; city: string }>;
}

const stateNameMap: Record<string, string> = {
  lagos: "Lagos", fct: "FCT", rivers: "Rivers", oyo: "Oyo",
  enugu: "Enugu", kano: "Kano", abuja: "FCT",
};

async function getSchoolsByCity(state: string, city: string): Promise<School[]> {
  const resolvedState = stateNameMap[state.toLowerCase()] || state;
  const resolvedCity = city.replace(/-/g, " ");
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/api/schools?state=${resolvedState}&city=${resolvedCity}&page_size=50`,
      { next: { revalidate: 300 } }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return data.schools || [];
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state, city } = await params;
  const resolvedState = stateNameMap[state.toLowerCase()] || state;
  const displayCity = city.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
  const displayState = resolvedState.charAt(0).toUpperCase() + resolvedState.slice(1);

  return {
    title: `Best Schools in ${displayCity}, ${displayState}`,
    description: `Find the best schools in ${displayCity}, ${displayState}. Compare nursery, primary & secondary schools. Browse by curriculum, fees, and ratings.`,
    alternates: { canonical: `https://parents.ng/schools/${state}/${city}` },
  };
}

export async function generateStaticParams() {
  const params: { state: string; city: string }[] = [];
  Object.entries(MAJOR_CITIES).forEach(([state, cities]) => {
    const stateSlug = state.toLowerCase();
    cities.forEach((city) => {
      params.push({ state: stateSlug, city: city.toLowerCase().replace(/\s+/g, "-") });
    });
  });
  return params;
}

export default async function CitySchoolsPage({ params }: Props) {
  const { state, city } = await params;
  const resolvedState = stateNameMap[state.toLowerCase()] || state;
  const displayState = resolvedState.charAt(0).toUpperCase() + resolvedState.slice(1);
  const displayCity = city.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());

  const stateCities = MAJOR_CITIES[resolvedState];
  if (!stateCities) notFound();

  const schools = await getSchoolsByCity(resolvedState, city);

  const faqs = [
    { question: `What are the best schools in ${displayCity}, ${displayState}?`, answer: `Parents.ng ranks schools in ${displayCity} based on curriculum, facilities, teacher quality, and parent reviews. Browse our listings to find the best fit for your child.` },
    { question: `How much are school fees in ${displayCity}?`, answer: `School fees in ${displayCity} vary widely. Public schools cost ₦50,000-₦200,000/year, private schools ₦300,000-₦2,000,000/year, and top international schools ₦2,000,000-₦5,000,000+/year.` },
    { question: `What curricula are available in ${displayCity}?`, answer: `Schools in ${displayCity} offer Nigerian, British, Montessori, American, Cambridge IGCSE, and Islamic curricula.` },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <BreadcrumbSchema items={[
        { name: "Schools", url: "/schools" },
        { name: displayState, url: `/schools/${state}` },
        { name: displayCity, url: `/schools/${state}/${city}` },
      ]} />
      <FaqSchema faqs={faqs} />

      <Breadcrumbs items={[
        { label: "Schools", href: "/schools" },
        { label: displayState, href: `/schools/${state}` },
        { label: displayCity },
      ]} />

      <h1 className="text-3xl md:text-4xl font-bold text-text-primary mt-4 mb-3">
        Best Schools in {displayCity}, {displayState}
      </h1>
      <p className="text-text-secondary text-lg max-w-3xl mb-8">
        Find nursery, primary, and secondary schools in {displayCity}. Compare fees, curricula, facilities,
        and read parent reviews to make the best choice for your child&apos;s education.
      </p>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="p-4 rounded-xl bg-surface border border-border text-center">
          <div className="text-2xl font-bold text-primary">{schools.length}</div>
          <div className="text-xs text-text-secondary">Schools</div>
        </div>
        <div className="p-4 rounded-xl bg-surface border border-border text-center">
          <div className="text-2xl font-bold text-primary">
            {new Set(schools.map((s) => s.school_type)).size}
          </div>
          <div className="text-xs text-text-secondary">School Types</div>
        </div>
        <div className="p-4 rounded-xl bg-surface border border-border text-center">
          <div className="text-2xl font-bold text-primary">
            {new Set(schools.flatMap((s) => s.curriculum)).size}
          </div>
          <div className="text-xs text-text-secondary">Curricula</div>
        </div>
      </div>

      {schools.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {schools.map((school) => <SchoolCard key={school.id} school={school} />)}
        </div>
      ) : (
        <div className="text-center py-16">
          <span className="text-4xl">🏫</span>
          <h2 className="text-xl font-semibold text-text-primary mt-4 mb-2">
            No schools listed yet in {displayCity}
          </h2>
          <p className="text-text-secondary mb-6">We&apos;re growing our directory daily.</p>
          <Link href={`/schools/${state}`}>
            <Button variant="outline">Browse All {displayState} Schools</Button>
          </Link>
        </div>
      )}

      {/* FAQ Section */}
      <div className="mt-12 p-6 rounded-2xl bg-surface border border-border">
        <h2 className="text-xl font-bold text-text-primary mb-6">
          Frequently Asked Questions About Schools in {displayCity}
        </h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <details key={faq.question} className="group">
              <summary className="flex items-center justify-between p-4 rounded-xl bg-white border border-border cursor-pointer hover:border-primary/30 transition-colors">
                <span className="font-medium text-text-primary text-sm">{faq.question}</span>
                <span className="text-text-tertiary group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="px-4 py-3 text-sm text-text-secondary leading-relaxed">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
