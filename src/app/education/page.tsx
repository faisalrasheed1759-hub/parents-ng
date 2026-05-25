import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui";

export const metadata: Metadata = {
  title: "Education Guides",
  description: "Comprehensive education guides for Nigerian parents. Admissions, school fees, WAEC, JAMB, scholarships, and study tips.",
};

export default function EducationPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-3xl mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
          Education Guides for Nigerian Parents
        </h1>
        <p className="text-lg text-text-secondary">
          Everything you need to navigate your child&apos;s education journey in Nigeria — from admissions
          and school fees to WAEC, JAMB, and scholarship opportunities.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link href="/education/admissions" className="group">
          <Card className="h-full hover:shadow-elevated transition-all group-hover:-translate-y-0.5">
            <CardContent className="p-6 space-y-3"><h2 className="font-semibold text-lg">Admissions Guide</h2>
              <p className="text-sm text-text-secondary">Step-by-step guides to school admissions in Nigeria.</p>
              <span className="text-sm text-primary font-medium">Browse guides →</span></CardContent>
          </Card>
        </Link>
        <Link href="/education/school-fees" className="group">
          <Card className="h-full hover:shadow-elevated transition-all group-hover:-translate-y-0.5">
            <CardContent className="p-6 space-y-3"><h2 className="font-semibold text-lg">School Fees</h2>
              <p className="text-sm text-text-secondary">Compare school fees across Nigeria. Find affordable options.</p>
              <span className="text-sm text-primary font-medium">Compare fees →</span></CardContent>
          </Card>
        </Link>
        <Link href="/education/waec" className="group">
          <Card className="h-full hover:shadow-elevated transition-all group-hover:-translate-y-0.5">
            <CardContent className="p-6 space-y-3"><h2 className="font-semibold text-lg">WAEC Guide</h2>
              <p className="text-sm text-text-secondary">Complete WAEC preparation resources and past questions.</p>
              <span className="text-sm text-primary font-medium">Prepare →</span></CardContent>
          </Card>
        </Link>
        <Link href="/education/jamb" className="group">
          <Card className="h-full hover:shadow-elevated transition-all group-hover:-translate-y-0.5">
            <CardContent className="p-6 space-y-3"><h2 className="font-semibold text-lg">JAMB Guide</h2>
              <p className="text-sm text-text-secondary">Everything about UTME registration, prep, and results.</p>
              <span className="text-sm text-primary font-medium">Learn more →</span></CardContent>
          </Card>
        </Link>
        <Link href="/scholarships" className="group">
          <Card className="h-full hover:shadow-elevated transition-all group-hover:-translate-y-0.5">
            <CardContent className="p-6 space-y-3"><h2 className="font-semibold text-lg">Scholarships</h2>
              <p className="text-sm text-text-secondary">Find scholarships for Nigerian students at all levels.</p>
              <span className="text-sm text-primary font-medium">Search →</span></CardContent>
          </Card>
        </Link>
        <Link href="/education/study-tips" className="group">
          <Card className="h-full hover:shadow-elevated transition-all group-hover:-translate-y-0.5">
            <CardContent className="p-6 space-y-3"><h2 className="font-semibold text-lg">Study Tips</h2>
              <p className="text-sm text-text-secondary">Effective study techniques for Nigerian students.</p>
              <span className="text-sm text-primary font-medium">Get tips →</span></CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
