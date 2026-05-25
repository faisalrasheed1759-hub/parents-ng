import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Star, MapPin, Phone, Globe, Mail, GraduationCap, CheckCircle } from "lucide-react";
import { Badge, Button, Card, CardContent } from "@/components/ui";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { BreadcrumbSchema, SchoolSchema } from "@/components/seo/json-ld";
import { formatCurrency } from "@/lib/utils";
import type { School, SchoolReview } from "@/types";

interface Props {
  params: Promise<{ slug: string }>;
}

async function getSchool(slug: string): Promise<School | null> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/api/schools/${slug}`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return null;
    return await res.json();
  } catch { return null; }
}

async function getReviews(schoolId: string): Promise<SchoolReview[]> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/api/schools/${schoolId}/reviews`,
      { next: { revalidate: 120 } }
    );
    if (!res.ok) return [];
    return await res.json();
  } catch { return []; }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const school = await getSchool(slug);
  if (!school) return { title: "School Not Found" };

  return {
    title: `${school.name} - ${school.city}, ${school.state}`,
    description: `Learn about ${school.name} in ${school.city}, ${school.state}. ${school.school_type} school offering ${school.curriculum?.join(", ")}. Fees, facilities, reviews, and admission information.`,
    alternates: { canonical: `https://parents.ng/school/${slug}` },
    openGraph: {
      title: `${school.name} | Parents.ng`,
      description: `Rating: ${school.rating}/5 (${school.review_count} reviews) · ${school.curriculum?.join(", ")} · ${formatCurrency(school.tuition_min || 0)}`,
      images: school.photos?.[0] ? [{ url: school.photos[0] }] : [],
    },
  };
}

export default async function SchoolPage({ params }: Props) {
  const { slug } = await params;
  const school = await getSchool(slug);
  if (!school) notFound();

  const reviews = await getReviews(school.id);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <SchoolSchema school={{
        name: school.name, address: school.address, url: school.website,
        telephone: school.phone, email: school.email,
        rating: Number(school.rating), reviewCount: school.review_count,
        curriculum: school.curriculum,
      }} />
      <BreadcrumbSchema items={[
        { name: "Schools", url: "/schools" },
        { name: school.state, url: `/schools/${school.state.toLowerCase()}` },
        { name: school.city, url: `/schools/${school.state.toLowerCase()}/${school.city.toLowerCase().replace(/\s+/g, "-")}` },
        { name: school.name, url: `/school/${slug}` },
      ]} />

      <Breadcrumbs items={[
        { label: "Schools", href: "/schools" },
        { label: school.state, href: `/schools/${school.state.toLowerCase()}` },
        { label: school.city, href: `/schools/${school.state.toLowerCase()}/${school.city.toLowerCase().replace(/\s+/g, "-")}` },
        { label: school.name },
      ]} />

      <div className="grid lg:grid-cols-3 gap-8 mt-6">
        <div className="lg:col-span-2 space-y-6">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  {school.is_verified && <Badge variant="success" size="sm"><CheckCircle className="h-3 w-3" /> Verified</Badge>}
                  {school.is_featured && <Badge variant="primary" size="sm"><Star className="h-3 w-3 fill-current" /> Featured</Badge>}
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-text-primary">{school.name}</h1>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <Star className="h-6 w-6 fill-accent text-accent" />
                <span className="text-2xl font-bold text-text-primary">{Number(school.rating).toFixed(1)}</span>
                <span className="text-sm text-text-tertiary">({school.review_count})</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 mt-2 text-text-secondary">
              <MapPin className="h-4 w-4" />
              <span>{school.address}, {school.city}, {school.state}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {school.school_type && <Badge variant="primary"><GraduationCap className="h-3.5 w-3.5" /> {school.school_type}</Badge>}
            {school.curriculum?.map((c) => <Badge key={c}>{c}</Badge>)}
            <Badge variant={school.boarding === "boarding" ? "default" : "info"}>{school.boarding}</Badge>
            {school.gender && <Badge variant="secondary">{school.gender}</Badge>}
            {school.religious_affiliation && <Badge variant="info">{school.religious_affiliation}</Badge>}
          </div>

          <Card>
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold text-text-primary mb-4">About {school.name}</h2>
              <dl className="grid sm:grid-cols-2 gap-4">
                {school.year_established && <div><dt className="text-sm text-text-tertiary">Established</dt><dd className="font-medium">{school.year_established}</dd></div>}
                {school.student_count && <div><dt className="text-sm text-text-tertiary">Students</dt><dd className="font-medium">{school.student_count.toLocaleString()}</dd></div>}
                <div><dt className="text-sm text-text-tertiary">Tuition Range</dt><dd className="font-medium">{school.tuition_min ? `${formatCurrency(school.tuition_min)} - ${formatCurrency(school.tuition_max || 0)}` : "Contact for fees"}</dd></div>
                <div><dt className="text-sm text-text-tertiary">Admission</dt><dd className="font-medium text-success">Open</dd></div>
                {school.class_size && <div><dt className="text-sm text-text-tertiary">Class Size</dt><dd className="font-medium">{school.class_size} students</dd></div>}
              </dl>
            </CardContent>
          </Card>

          {school.facilities?.length > 0 && (
            <Card><CardContent className="p-6">
              <h2 className="text-xl font-semibold text-text-primary mb-4">Facilities</h2>
              <div className="flex flex-wrap gap-2">{school.facilities.map((f) => <Badge key={f}>{f}</Badge>)}</div>
            </CardContent></Card>
          )}

          {school.extracurriculars?.length > 0 && (
            <Card><CardContent className="p-6">
              <h2 className="text-xl font-semibold text-text-primary mb-4">Extracurricular Activities</h2>
              <div className="flex flex-wrap gap-2">{school.extracurriculars.map((e) => <Badge key={e} variant="secondary">{e}</Badge>)}</div>
            </CardContent></Card>
          )}

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-text-primary">Reviews</h2>
                <Button size="sm">Write a Review</Button>
              </div>
              {reviews.length > 0 ? (
                <div className="space-y-4">
                  {reviews.slice(0, 5).map((review) => (
                    <div key={review.id} className="p-4 rounded-xl bg-surface border border-border">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }, (_, i) => (
                            <Star key={i} className={`h-4 w-4 ${i < review.rating ? "fill-accent text-accent" : "text-border-dark"}`} />
                          ))}
                        </div>
                        <span className="text-xs text-text-tertiary">{new Date(review.created_at).toLocaleDateString()}</span>
                      </div>
                      {review.title && <h4 className="font-medium text-sm mb-1">{review.title}</h4>}
                      <p className="text-sm text-text-secondary">{review.content}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-text-secondary text-sm">No reviews yet. Be the first to review!</p>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold text-text-primary">Contact Information</h3>
              {school.phone && <a href={`tel:${school.phone}`} className="flex items-center gap-3 text-sm text-text-secondary hover:text-primary"><Phone className="h-4 w-4 text-primary" /> {school.phone}</a>}
              {school.email && <a href={`mailto:${school.email}`} className="flex items-center gap-3 text-sm text-text-secondary hover:text-primary"><Mail className="h-4 w-4 text-primary" /> {school.email}</a>}
              {school.website && <a href={school.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-text-secondary hover:text-primary"><Globe className="h-4 w-4 text-primary" /> Visit Website</a>}
              <div className="flex items-center gap-3 text-sm text-text-secondary"><MapPin className="h-4 w-4 text-primary" /> {school.lga}, {school.state}</div>
              <div className="pt-2 space-y-2">
                {school.phone && <a href={`https://wa.me/${school.phone.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener noreferrer"><Button variant="primary" className="w-full">Chat on WhatsApp</Button></a>}
                <Button variant="outline" className="w-full">Save to Favorites</Button>
                <Button variant="outline" className="w-full">Compare</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 space-y-3">
              <h3 className="font-semibold text-text-primary">School Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-text-tertiary">Type</span><span className="font-medium capitalize">{school.school_type}</span></div>
                <div className="flex justify-between"><span className="text-text-tertiary">Gender</span><span className="font-medium capitalize">{school.gender}</span></div>
                {school.religious_affiliation && <div className="flex justify-between"><span className="text-text-tertiary">Religion</span><span className="font-medium">{school.religious_affiliation}</span></div>}
                <div className="flex justify-between"><span className="text-text-tertiary">Boarding</span><span className="font-medium capitalize">{school.boarding}</span></div>
              </div>
            </CardContent>
          </Card>

          {school.gps_lat && school.gps_lng && (
            <Card><CardContent className="p-6">
              <h3 className="font-semibold text-text-primary mb-3">Location</h3>
              <div className="h-48 rounded-xl bg-surface flex items-center justify-center text-sm text-text-tertiary">Map: {school.gps_lat}, {school.gps_lng}</div>
            </CardContent></Card>
          )}
        </div>
      </div>
    </div>
  );
}
