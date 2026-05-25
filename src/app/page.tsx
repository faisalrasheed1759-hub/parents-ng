import Link from "next/link";
import { Search, Star, MapPin, BookOpen, MessageCircle, Users, Briefcase, ChevronRight } from "lucide-react";
import { Button, Card, CardContent } from "@/components/ui";

const quickLinks = [
  { label: "Best Schools in Lagos", href: "/schools/lagos", count: "500+ schools" },
  { label: "Best Schools in Abuja", href: "/schools/fct", count: "300+ schools" },
  { label: "Montessori Schools", href: "/schools/montessori", count: "200+ schools" },
  { label: "British Curriculum", href: "/schools/british-curriculum", count: "250+ schools" },
  { label: "Boarding Schools", href: "/schools/boarding", count: "150+ schools" },
  { label: "Cheapest Schools", href: "/schools?sort=tuition_low", count: "1,000+ schools" },
];

const features = [
  {
    icon: Search,
    title: "School Discovery",
    description: "Find and compare schools across Nigeria by location, curriculum, fees, and ratings.",
    href: "/schools",
  },
  {
    icon: BookOpen,
    title: "Parenting Guides",
    description: "Expert advice on pregnancy, toddler care, nutrition, discipline, and family life.",
    href: "/parenting",
  },
  {
    icon: Users,
    title: "Community Forum",
    description: "Connect with Nigerian parents. Share advice, ask questions, and build your village.",
    href: "/community",
  },
  {
    icon: Briefcase,
    title: "Tutors & Nannies",
    description: "Find trusted tutors and nannies in your area. Read reviews and compare rates.",
    href: "/tutors",
  },
];

const popularCities = [
  { name: "Lagos", slug: "lagos", image: "🏙️" },
  { name: "Abuja", slug: "fct", image: "🏛️" },
  { name: "Port Harcourt", slug: "rivers", image: "🌴" },
  { name: "Ibadan", slug: "oyo", image: "🏘️" },
  { name: "Enugu", slug: "enugu", image: "⛰️" },
  { name: "Kano", slug: "kano", image: "🏰" },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 via-white to-secondary/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              🇳🇬 Nigeria&apos;s #1 Parenting Platform
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-text-primary mb-6">
              Every Nigerian Parent&apos;s
              <span className="text-primary"> Trusted Guide</span>
            </h1>
            <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto mb-8 leading-relaxed">
              Find the best schools, get expert parenting advice, connect with other parents,
              and discover trusted tutors &amp; nannies — all in one place.
            </p>

            <div className="max-w-xl mx-auto">
              <div className="relative">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-text-tertiary" />
                <form action="/schools" method="GET" className="flex gap-3">
                  <input
                    type="text"
                    name="q"
                    placeholder="Search schools by name, location, or curriculum..."
                    className="flex-1 h-14 pl-13 pr-5 rounded-2xl border-2 border-border-dark bg-white text-base text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all shadow-sm"
                  />
                  <Button size="xl" type="submit">
                    Search
                  </Button>
                </form>
              </div>
              <p className="text-sm text-text-tertiary mt-3">
                🔍 1,000+ schools across Nigeria • Updated daily
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-4 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {quickLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="flex flex-col items-center gap-1.5 p-4 rounded-2xl bg-white border border-border shadow-sm hover:shadow-elevated hover:border-primary/20 transition-all text-center group"
            >
              <span className="text-sm font-medium text-text-primary group-hover:text-primary transition-colors">
                {link.label}
              </span>
              <span className="text-xs text-text-tertiary">{link.count}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            Everything You Need to Raise Confident Kids
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            From school hunting to bedtime stories, we&apos;ve got Nigerian parents covered.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <Link key={feature.title} href={feature.href} className="group">
              <Card className="h-full hover:shadow-elevated transition-all group-hover:-translate-y-0.5">
                <CardContent className="p-6 space-y-4">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                    <feature.icon className="h-6 w-6 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-semibold text-lg text-text-primary group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Cities */}
      <section className="bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              Find Schools in Your City
            </h2>
            <p className="text-lg text-text-secondary">
              We cover major cities across Nigeria with detailed school listings.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {popularCities.map((city) => (
              <Link
                key={city.name}
                href={`/schools/${city.slug}`}
                className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-white border border-border shadow-sm hover:shadow-elevated hover:border-primary/20 transition-all text-center group"
              >
                <span className="text-4xl">{city.image}</span>
                <span className="font-semibold text-text-primary group-hover:text-primary transition-colors">
                  {city.name}
                </span>
                <ChevronRight className="h-4 w-4 text-text-tertiary group-hover:text-primary transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { number: "1,000+", label: "Schools Listed" },
            { number: "50,000+", label: "Monthly Parents" },
            { number: "36+", label: "States Covered" },
            { number: "5,000+", label: "Verified Reviews" },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-6 rounded-2xl bg-white border border-border">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.number}</div>
              <div className="text-sm text-text-secondary">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-primary to-primary-dark py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Join Nigeria&apos;s Fastest-Growing Parenting Community
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
            Get personalized school recommendations, connect with other parents,
            and access exclusive resources — all for free.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/register">
              <Button size="xl" variant="secondary">
                Create Free Account
              </Button>
            </Link>
            <Link href="/schools">
              <Button size="xl" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                Browse Schools
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
