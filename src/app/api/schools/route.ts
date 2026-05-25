import { NextResponse } from "next/server";

const MOCK_SCHOOLS = [
  {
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
  {
    id: "2", name: "Grange School, Ikeja", slug: "grange-school-ikeja",
    address: "7 Haro Street, Off Salvation Road, Opebi", state: "Lagos", lga: "Ikeja", city: "Ikeja",
    curriculum: ["British", "Nigerian"], tuition_min: 1800000, tuition_max: 3200000,
    phone: "+234 1 291 2604", website: "https://grangeschool.com", email: "info@grangeschool.com",
    boarding: "day", gender: "co-educational", school_type: "combined",
    rating: 4.5, review_count: 89, photos: [], is_verified: true, is_featured: true,
    admission_open: true, year_established: 1958, student_count: 900, class_size: 20,
    facilities: ["Library", "Science Lab", "Sports Field", "ICT Lab", "Music Room"],
    extracurriculars: ["Football", "Basketball", "Debate", "Chess"],
    created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "3", name: "Whiteplains British School, Abuja", slug: "whiteplains-british-school-abuja",
    address: "Plot 39, Zone E, Kubwa Expressway", state: "FCT", lga: "Bwari", city: "Kubwa",
    curriculum: ["British", "Nigerian"], tuition_min: 800000, tuition_max: 1500000,
    phone: "+234 9 291 0000", website: "https://whiteplainschool.com", email: "info@whiteplainschool.com",
    boarding: "both", gender: "co-educational", school_type: "combined", religious_affiliation: "Christian",
    rating: 4.3, review_count: 56, photos: [], is_verified: true, is_featured: false,
    admission_open: true, year_established: 2005, student_count: 500, class_size: 18,
    facilities: ["Library", "Science Lab", "Sports Field", "Boarding House", "ICT Lab"],
    extracurriculars: ["Football", "Debate", "Drama"],
    created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "4", name: "Loyola Jesuit College, Abuja", slug: "loyola-jesuit-college-abuja",
    address: "KM 13, Abuja-Keffi Road", state: "FCT", lga: "Abuja Municipal", city: "Maitama",
    curriculum: ["Nigerian", "Cambridge IGCSE"], tuition_min: 1200000, tuition_max: 2200000,
    phone: "+234 9 290 0000", website: "https://loyolajesuit.org", email: "admin@loyolajesuit.org",
    boarding: "boarding", gender: "co-educational", school_type: "secondary", religious_affiliation: "Catholic",
    rating: 4.8, review_count: 210, photos: [], is_verified: true, is_featured: true,
    admission_open: false, year_established: 1996, student_count: 800, class_size: 25,
    facilities: ["Library", "Science Lab", "Sports Field", "Swimming Pool", "Boarding House", "Chapel", "ICT Lab"],
    extracurriculars: ["Football", "Basketball", "Debate", "Drama", "Music", "Volunteering"],
    created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "5", name: "Daystar School, Ibadan", slug: "daystar-school-ibadan",
    address: "42 Daystar Drive, Bodija", state: "Oyo", lga: "Ibadan North", city: "Ibadan",
    curriculum: ["British", "Montessori", "Nigerian"], tuition_min: 400000, tuition_max: 1200000,
    phone: "+234 2 231 0000", website: "https://daystarschool.org", email: "info@daystarschool.org",
    boarding: "both", gender: "co-educational", school_type: "combined", religious_affiliation: "Christian",
    rating: 4.2, review_count: 67, photos: [], is_verified: true, is_featured: false,
    admission_open: true, year_established: 1998, student_count: 650, class_size: 20,
    facilities: ["Library", "Science Lab", "Sports Field", "ICT Lab", "Music Room"],
    extracurriculars: ["Football", "Debate", "Chess", "Music"],
    created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "6", name: "Hillcrest School, Jos", slug: "hillcrest-school-jos",
    address: "2 Zaria Road, Jos", state: "Plateau", lga: "Jos North", city: "Jos",
    curriculum: ["British", "Cambridge IGCSE", "American"], tuition_min: 1500000, tuition_max: 3000000,
    phone: "+234 7 346 0000", website: "https://hillcrestjos.com", email: "admissions@hillcrestjos.com",
    boarding: "both", gender: "co-educational", school_type: "combined", religious_affiliation: "Christian",
    rating: 4.6, review_count: 145, photos: [], is_verified: true, is_featured: true,
    admission_open: true, year_established: 1942, student_count: 1100, class_size: 22,
    facilities: ["Library", "Science Lab", "Sports Field", "Swimming Pool", "Boarding House", "ICT Lab", "Music Room"],
    extracurriculars: ["Football", "Swimming", "Debate", "Drama", "Music"],
    created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "7", name: "Montessori International School, Port Harcourt", slug: "montessori-international-port-harcourt",
    address: "25 Aba Road, GRA Phase 2", state: "Rivers", lga: "Port Harcourt", city: "Port Harcourt",
    curriculum: ["Montessori", "British"], tuition_min: 600000, tuition_max: 1500000,
    phone: "+234 8 447 0000", website: "https://montessoriph.com", email: "info@montessoriph.com",
    boarding: "day", gender: "co-educational", school_type: "primary",
    rating: 4.4, review_count: 43, photos: [], is_verified: true, is_featured: false,
    admission_open: true, year_established: 2008, student_count: 300, class_size: 15,
    facilities: ["Library", "Playground", "Music Room", "Art Studio"],
    extracurriculars: ["Music", "Art", "Dance", "Swimming"],
    created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "8", name: "Federal Government College, Enugu", slug: "federal-government-college-enugu",
    address: "Independence Layout, Enugu", state: "Enugu", lga: "Enugu North", city: "Enugu",
    curriculum: ["Nigerian"], tuition_min: 50000, tuition_max: 100000,
    phone: "+234 4 230 0000", website: "", email: "",
    boarding: "boarding", gender: "co-educational", school_type: "secondary",
    rating: 4.0, review_count: 198, photos: [], is_verified: true, is_featured: false,
    admission_open: true, year_established: 1973, student_count: 1500, class_size: 35,
    facilities: ["Library", "Science Lab", "Sports Field", "Boarding House", "Hall"],
    extracurriculars: ["Football", "Athletics", "Debate", "Cultural"],
    created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "9", name: "Al-Mumtaz Islamic School, Kano", slug: "al-mumtaz-islamic-school-kano",
    address: "47 Katsina Road, Kano", state: "Kano", lga: "Nassarawa", city: "Kano",
    curriculum: ["Islamic", "Nigerian"], tuition_min: 80000, tuition_max: 200000,
    phone: "+234 6 450 0000", email: "info@almumtaz.edu.ng",
    boarding: "both", religious_affiliation: "Islamic", gender: "boys", school_type: "secondary",
    rating: 4.1, review_count: 76, photos: [], is_verified: true, is_featured: false,
    admission_open: true, year_established: 1990, student_count: 600, class_size: 28,
    facilities: ["Library", "Mosque", "Sports Field", "Boarding House"],
    extracurriculars: ["Football", "Islamic Studies", "Debate"],
    created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "10", name: "Dowen College, Lagos", slug: "dowen-college-lagos",
    address: "40/48 Ikorodu Road, Ojota", state: "Lagos", lga: "Ikeja", city: "Mainland",
    curriculum: ["Nigerian", "British"], tuition_min: 500000, tuition_max: 1200000,
    phone: "+234 1 490 0000", website: "https://dowencollege.org", email: "info@dowencollege.org",
    boarding: "both", gender: "co-educational", school_type: "secondary",
    rating: 3.9, review_count: 134, photos: [], is_verified: true, is_featured: false,
    admission_open: true, year_established: 1960, student_count: 850, class_size: 24,
    facilities: ["Library", "Science Lab", "Sports Field", "Boarding House"],
    extracurriculars: ["Football", "Basketball", "Debate", "Drama"],
    created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z",
  },
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.toLowerCase();
  const state = searchParams.get("state");
  const city = searchParams.get("city")?.toLowerCase();
  const curriculum = searchParams.get("curriculum");
  const school_type = searchParams.get("school_type");
  const boarding = searchParams.get("boarding");
  const gender = searchParams.get("gender");
  const sort = searchParams.get("sort") || "rating";
  const page = parseInt(searchParams.get("page") || "1");
  const pageSize = parseInt(searchParams.get("page_size") || "24");

  let filtered = [...MOCK_SCHOOLS];

  if (q) {
    filtered = filtered.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.city.toLowerCase().includes(q) ||
        s.state.toLowerCase().includes(q) ||
        s.lga.toLowerCase().includes(q) ||
        s.curriculum.some((c) => c.toLowerCase().includes(q))
    );
  }
  if (state) {
    filtered = filtered.filter((s) => s.state.toLowerCase() === state.toLowerCase());
  }
  if (city) {
    filtered = filtered.filter((s) => s.city.toLowerCase() === city);
  }
  if (curriculum) {
    filtered = filtered.filter((s) => s.curriculum.some((c) => c.toLowerCase().includes(curriculum.toLowerCase())));
  }
  if (school_type) {
    filtered = filtered.filter((s) => s.school_type === school_type);
  }
  if (boarding) {
    filtered = filtered.filter((s) => s.boarding === boarding || (boarding === "boarding" && s.boarding === "both"));
  }
  if (gender) {
    filtered = filtered.filter((s) => s.gender === gender);
  }

  switch (sort) {
    case "name": filtered.sort((a, b) => a.name.localeCompare(b.name)); break;
    case "tuition_low": filtered.sort((a, b) => (a.tuition_min || 0) - (b.tuition_min || 0)); break;
    case "tuition_high": filtered.sort((a, b) => (b.tuition_min || 0) - (a.tuition_min || 0)); break;
    case "reviews": filtered.sort((a, b) => b.review_count - a.review_count); break;
    default: filtered.sort((a, b) => b.rating - a.rating); break;
  }

  const total = filtered.length;
  const start = (page - 1) * pageSize;
  const schools = filtered.slice(start, start + pageSize);

  return NextResponse.json({ schools, total });
}
