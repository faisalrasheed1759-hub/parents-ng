import type { Metadata } from "next";
import { SchoolCard, SchoolCardSkeleton, SchoolFilters } from "@/components/schools";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { BreadcrumbSchema, SearchActionSchema } from "@/components/seo/json-ld";
import type { School } from "@/types";

export const metadata: Metadata = {
  title: "Find Schools in Nigeria",
  description: "Browse 1,000+ schools across Nigeria. Search by state, city, curriculum, fees, and ratings. Find the best school for your child in Lagos, Abuja, PH, Ibadan & more.",
};

async function getSchools(searchParams: Record<string, string | undefined>): Promise<{ schools: School[]; total: number }> {
  const params = new URLSearchParams();
  Object.entries(searchParams).forEach(([k, v]) => { if (v) params.set(k, v); });
  params.set("page_size", "24");

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/api/schools?${params.toString()}`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return { schools: [], total: 0 };
    return await res.json();
  } catch {
    return { schools: [], total: 0 };
  }
}

export default async function SchoolsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = await searchParams;
  const { schools, total } = await getSchools(params);
  const query = params.q;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <BreadcrumbSchema items={[{ name: "Schools", url: "/schools" }]} />

      <div className="mb-8">
        <Breadcrumbs items={[{ label: "Schools" }]} />
        <h1 className="text-3xl md:text-4xl font-bold text-text-primary mt-4 mb-3">
          {query ? `Schools matching "${query}"` : "Find Schools in Nigeria"}
        </h1>
        <p className="text-text-secondary text-lg max-w-3xl">
          Browse {total.toLocaleString()}+ schools across Nigeria. Filter by state, curriculum, fees, and ratings
          to find the perfect school for your child.
        </p>
      </div>

      <SchoolFilters />

      <div className="mt-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-text-secondary">
            {total > 0 ? `Showing ${schools.length} of ${total} schools` : "No schools found"}
          </p>
          <div className="flex items-center gap-2 text-sm text-text-secondary">
            <span>Sort by:</span>
            <select className="text-sm border border-border rounded-lg px-3 py-1.5 bg-white text-text-primary">
              <option value="rating">Highest Rated</option>
              <option value="name">Name A-Z</option>
              <option value="tuition_low">Lowest Fees</option>
              <option value="tuition_high">Highest Fees</option>
              <option value="reviews">Most Reviewed</option>
            </select>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {schools.length > 0 ? (
            schools.map((school) => <SchoolCard key={school.id} school={school} />)
          ) : (
            <div className="col-span-full text-center py-16">
              <span className="text-4xl">🏫</span>
              <h3 className="text-xl font-semibold text-text-primary mt-4 mb-2">No schools found</h3>
              <p className="text-text-secondary mb-6">Try adjusting your filters or search query.</p>
            </div>
          )}
        </div>

        {total > 24 && (
          <div className="flex justify-center mt-10 gap-2">
            {Array.from({ length: Math.ceil(total / 24) }, (_, i) => (
              <a
                key={i}
                href={`/schools?page=${i + 1}${query ? `&q=${query}` : ""}`}
                className="px-4 py-2 rounded-lg border border-border text-sm text-text-secondary hover:border-primary hover:text-primary transition-colors"
              >
                {i + 1}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
