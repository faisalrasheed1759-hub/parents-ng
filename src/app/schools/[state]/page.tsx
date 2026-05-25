import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { SchoolCard } from "@/components/schools";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { BreadcrumbSchema } from "@/components/seo/json-ld";
import { Button } from "@/components/ui";
import { NIGERIAN_STATES, MAJOR_CITIES } from "@/lib/utils";
import type { School } from "@/types";

interface Props {
  params: Promise<{ state: string }>;
}

const stateNameMap: Record<string, string> = {
  lagos: "Lagos",
  fct: "FCT",
  rivers: "Rivers",
  oyo: "Oyo",
  enugu: "Enugu",
  kano: "Kano",
  abuja: "FCT",
  "port-harcourt": "Rivers",
  ibadan: "Oyo",
};

async function getSchoolsByState(state: string): Promise<School[]> {
  const resolvedState = stateNameMap[state.toLowerCase()] || state;
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/api/schools?state=${resolvedState}&page_size=50`,
      { next: { revalidate: 300 } }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return data.schools || [];
  } catch {
    return [];
  }
}

export async function generateStaticParams() {
  return Object.keys(stateNameMap).map((state) => ({ state }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state } = await params;
  const resolved = stateNameMap[state.toLowerCase()] || state;
  const displayName = resolved.charAt(0).toUpperCase() + resolved.slice(1);

  return {
    title: `Best Schools in ${displayName}`,
    description: `Find the best schools in ${displayName}, Nigeria. Compare ${resolved === "Lagos" ? "500+" : "200+"} schools by curriculum, fees, ratings, and location. Nursery, primary & secondary schools.`,
    alternates: { canonical: `https://parents.ng/schools/${state}` },
  };
}

export default async function StateSchoolsPage({ params }: Props) {
  const { state } = await params;
  const resolvedState = stateNameMap[state.toLowerCase()] || state;
  const displayName = resolvedState.charAt(0).toUpperCase() + resolvedState.slice(1);
  const cities = MAJOR_CITIES[resolvedState] || [];

  if (!NIGERIAN_STATES.includes(resolvedState) && resolvedState !== "FCT") {
    notFound();
  }

  const schools = await getSchoolsByState(resolvedState);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <BreadcrumbSchema items={[
        { name: "Schools", url: "/schools" },
        { name: displayName, url: `/schools/${state}` },
      ]} />

      <Breadcrumbs items={[
        { label: "Schools", href: "/schools" },
        { label: displayName },
      ]} />

      <h1 className="text-3xl md:text-4xl font-bold text-text-primary mt-4 mb-3">
        Best Schools in {displayName}
      </h1>
      <p className="text-text-secondary text-lg max-w-3xl mb-8">
        Find and compare the best schools in {displayName}. Browse by curriculum, fees, and ratings.
        {cities.length > 0 && " Or explore schools in specific areas below."}
      </p>

      {cities.length > 0 && (
        <div className="mb-10 p-5 rounded-2xl bg-surface border border-border">
          <h2 className="font-semibold text-text-primary mb-3">Browse by Area</h2>
          <div className="flex flex-wrap gap-2">
            {cities.map((city) => (
              <Link
                key={city}
                href={`/schools/${state}/${city.toLowerCase().replace(/\s+/g, "-")}`}
                className="px-4 py-2 rounded-xl bg-white border border-border text-sm text-text-secondary hover:border-primary hover:text-primary transition-colors"
              >
                {city}
              </Link>
            ))}
          </div>
        </div>
      )}

      {schools.length > 0 ? (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {schools.map((school) => <SchoolCard key={school.id} school={school} />)}
          </div>

          {schools.length >= 50 && (
            <div className="flex justify-center mt-10">
              <Link href={`/schools?state=${resolvedState}`}>
                <Button variant="outline" size="lg">View All {displayName} Schools →</Button>
              </Link>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-16">
          <span className="text-4xl">🏫</span>
          <h2 className="text-xl font-semibold text-text-primary mt-4 mb-2">
            No schools listed yet in {displayName}
          </h2>
          <p className="text-text-secondary mb-6">
            We&apos;re adding new schools daily. Check back soon or browse other states.
          </p>
          <Link href="/schools"><Button>Browse All Schools</Button></Link>
        </div>
      )}
    </div>
  );
}
