import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, Badge, Button } from "@/components/ui";
import { Search, Star, MapPin, GraduationCap } from "lucide-react";

export const metadata: Metadata = {
  title: "Find Tutors in Nigeria",
  description: "Find trusted tutors across Nigeria. Search by subject, location, and rates. Read reviews and compare qualified tutors for your child.",
};

export default function TutorsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-10">
        <div className="max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">
            Find a Tutor in Nigeria
          </h1>
          <p className="text-lg text-text-secondary">
            Browse qualified tutors across Nigeria. Search by subject, location, and hourly rate.
            Read reviews from other parents and book with confidence.
          </p>
        </div>
        <Link href="/tutors/register">
          <Button variant="outline" size="lg">Register as Tutor</Button>
        </Link>
      </div>

      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-text-tertiary" />
        <input
          type="text"
          placeholder="Search by subject, location, or tutor name..."
          className="w-full h-13 pl-12 pr-5 rounded-2xl border-2 border-border-dark bg-white text-base text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-primary transition-colors"
        />
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {["Mathematics", "English", "Science", "Physics", "Chemistry", "ICT", "Music", "French", "All Subjects"].map((s) => (
          <Link key={s} href={`/tutors?subject=${s.toLowerCase()}`}>
            <Badge variant="default" size="lg" className="cursor-pointer hover:border-primary hover:text-primary transition-colors">{s}</Badge>
          </Link>
        ))}
      </div>

      <div className="text-center py-16">
        <span className="text-4xl">🧑‍🏫</span>
        <h2 className="text-xl font-semibold text-text-primary mt-4 mb-2">Tutors Coming Soon</h2>
        <p className="text-text-secondary mb-6">We&apos;re building our tutor marketplace. Register your interest to be notified.</p>
        <Link href="#notify"><Button>Get Notified</Button></Link>
      </div>
    </div>
  );
}
