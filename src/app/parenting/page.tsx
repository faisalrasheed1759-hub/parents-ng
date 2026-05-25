import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui";
import { ARTICLE_CATEGORIES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Parenting Advice & Guides",
  description: "Expert parenting advice for Nigerian parents. Pregnancy, toddlers, discipline, nutrition, family finance, and mental health guides written for Nigerian families.",
};

export default function ParentingPage() {
  const categories = ARTICLE_CATEGORIES.filter((c) =>
    ["pregnancy", "toddlers", "discipline", "nutrition", "family-finance", "mental-health"].includes(c.slug)
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-3xl mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
          Parenting Advice for Nigerian Families
        </h1>
        <p className="text-lg text-text-secondary">
          Trusted guidance on pregnancy, raising toddlers, discipline, nutrition, family finance,
          and mental health — written by Nigerian experts for Nigerian parents.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <Link key={cat.slug} href={`/parenting/${cat.slug}`} className="group">
            <Card className="h-full hover:shadow-elevated transition-all group-hover:-translate-y-0.5">
              <CardContent className="p-6 space-y-3">
                <h2 className="font-semibold text-lg text-text-primary group-hover:text-primary transition-colors">
                  {cat.name}
                </h2>
                <p className="text-sm text-text-secondary leading-relaxed">{cat.description}</p>
                <span className="text-sm text-primary font-medium group-hover:underline">
                  Browse articles →
                </span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
