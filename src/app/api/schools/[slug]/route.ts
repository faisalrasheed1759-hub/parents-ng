import { NextResponse } from "next/server";

const MOCK_SCHOOLS: Record<string, unknown> = {
  "british-international-school-lagos": {
    id: "1", name: "British International School, Lagos", slug: "british-international-school-lagos",
    address: "18 Ligali Ayorinde Street, Victoria Island", state: "Lagos", lga: "Eti Osa", city: "Victoria Island",
    curriculum: ["British", "Cambridge IGCSE"], tuition_min: 2500000, tuition_max: 4500000,
    phone: "+234 1 280 0000", website: "https://bislagos.com", email: "admissions@bislagos.com",
    boarding: "day", religious_affiliation: "Christian", gender: "co-educational", school_type: "combined",
    rating: 4.7, review_count: 128, photos: [], is_verified: true, is_featured: true,
    admission_open: true, year_established: 1958, student_count: 1200, class_size: 22,
    facilities: ["Library", "Science Lab", "Sports Field", "Swimming Pool", "ICT Lab", "Music Room", "Cafeteria"],
    extracurriculars: ["Football", "Swimming", "Debate", "Chess", "Music", "Drama"],
    created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z",
  },
};

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const school = MOCK_SCHOOLS[slug];
  if (!school) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(school);
}
