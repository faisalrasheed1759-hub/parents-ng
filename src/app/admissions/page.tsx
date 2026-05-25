import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui";

export const metadata: Metadata = {
  title: "School Admissions in Nigeria",
  description: "Complete guide to school admissions in Nigeria. Federal Government Colleges, state schools, private schools, and international schools admission processes, requirements, and deadlines.",
};

export default function AdmissionsPage() {
  const guides = [
    { title: "Federal Government Colleges Admission Guide", slug: "federal-government-college", description: "Complete guide to FGC admissions in Nigeria. Requirements, exam dates, and application process." },
    { title: "Private Secondary School Admissions", slug: "private-secondary-admissions", description: "How to navigate private secondary school admissions in Lagos, Abuja, and across Nigeria." },
    { title: "Primary School Admissions Guide", slug: "primary-school-admissions", description: "Everything you need to know about primary school admissions for your child." },
    { title: "International School Admissions", slug: "international-school-admissions", description: "Admission requirements for British, American, and IB curriculum schools in Nigeria." },
    { title: "Nursery School Admissions", slug: "nursery-school-admissions", description: "A parent's guide to nursery school admissions. What age, what to prepare, and how to choose." },
    { title: "University Admissions in Nigeria", slug: "university-admissions", description: "JAMB, post-UTME, and direct entry requirements for Nigerian universities." },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-3xl mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
          School Admissions in Nigeria
        </h1>
        <p className="text-lg text-text-secondary">
          Complete guides to school admissions across Nigeria. From Federal Government Colleges
          to private and international schools, we help you navigate every step.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {guides.map((guide) => (
          <Link key={guide.slug} href={`/admissions/${guide.slug}`} className="group">
            <Card className="h-full hover:shadow-elevated transition-all group-hover:-translate-y-0.5">
              <CardContent className="p-6 space-y-3">
                <h2 className="font-semibold text-lg text-text-primary group-hover:text-primary transition-colors">
                  {guide.title}
                </h2>
                <p className="text-sm text-text-secondary">{guide.description}</p>
                <span className="text-sm text-primary font-medium group-hover:underline">
                  Read guide →
                </span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
