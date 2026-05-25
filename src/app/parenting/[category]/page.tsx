import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, CardContent, Badge } from "@/components/ui";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { ARTICLE_CATEGORIES } from "@/lib/constants";

const categoryData: Record<string, { title: string; description: string; articles: { title: string; slug: string; excerpt: string; }[] }> = {
  pregnancy: {
    title: "Pregnancy Guide for Nigerian Moms",
    description: "From conception to delivery, get trusted pregnancy advice tailored for Nigerian women. Antenatal care, nutrition, symptoms, and birth preparation.",
    articles: [
      { title: "First Trimester: What to Expect", slug: "first-trimester-guide", excerpt: "Everything Nigerian moms need to know about the first 12 weeks of pregnancy." },
      { title: "Best Antenatal Clinics in Lagos", slug: "best-antenatal-clinics-lagos", excerpt: "Our picks for top antenatal care providers across Lagos." },
      { title: "Nigerian Pregnancy Nutrition Guide", slug: "pregnancy-nutrition-nigeria", excerpt: "Essential Nigerian foods for a healthy pregnancy." },
      { title: "Preparing for Delivery in Nigeria", slug: "preparing-delivery-nigeria", excerpt: "A complete checklist for childbirth preparation in Nigerian hospitals." },
    ],
  },
  toddlers: {
    title: "Toddler Care & Development",
    description: "Navigate the toddler years with confidence. Milestones, behavior, nutrition, and activities for Nigerian toddlers aged 1-3.",
    articles: [
      { title: "Toddler Milestones: 12-24 Months", slug: "toddler-milestones-12-24-months", excerpt: "Key developmental milestones every Nigerian parent should track." },
      { title: "Dealing with Toddler Tantrums", slug: "tantrum-toddler-advice", excerpt: "Gentle discipline strategies that work for Nigerian toddlers." },
      { title: "Best Nigerian Foods for Toddlers", slug: "nigerian-foods-toddlers", excerpt: "Nutritious Nigerian meals your toddler will actually eat." },
    ],
  },
  discipline: {
    title: "Positive Discipline for Nigerian Children",
    description: "Effective, culturally-sensitive discipline strategies that build character without breaking spirit.",
    articles: [
      { title: "Positive Discipline vs Punishment", slug: "positive-discipline-vs-punishment", excerpt: "Understanding the difference and why it matters." },
      { title: "Setting Boundaries Nigerian Style", slug: "setting-boundaries-nigerian-style", excerpt: "How to set respectful boundaries while honoring Nigerian family values." },
    ],
  },
  nutrition: {
    title: "Child Nutrition & Healthy Eating",
    description: "Expert nutrition advice for Nigerian children. Meal plans, healthy Nigerian recipes, and tips for picky eaters.",
    articles: [
      { title: "Balanced Diet for Nigerian Children", slug: "balanced-diet-nigerian-children", excerpt: "A complete guide to nutrition for kids at every age." },
      { title: "Healthy Nigerian Lunchbox Ideas", slug: "healthy-lunchbox-ideas-nigeria", excerpt: "Quick, nutritious lunch ideas your kids will love." },
    ],
  },
  "family-finance": {
    title: "Family Finance in Nigeria",
    description: "Smart money management for Nigerian families. Budgeting, saving for school fees, investments, and financial planning.",
    articles: [
      { title: "How to Budget for School Fees", slug: "budgeting-school-fees-nigeria", excerpt: "A step-by-step guide to planning and saving for your child's education." },
      { title: "Saving for Your Child's Future", slug: "saving-child-future-nigeria", excerpt: "Investment options for Nigerian parents." },
    ],
  },
  "mental-health": {
    title: "Mental Health for Mothers",
    description: "Prioritize your mental wellbeing. Guides on postpartum depression, anxiety, self-care, and finding support in Nigeria.",
    articles: [
      { title: "Postpartum Depression in Nigeria", slug: "postpartum-depression-nigeria", excerpt: "Recognizing the signs and finding help." },
      { title: "Self-Care for Busy Nigerian Moms", slug: "self-care-nigerian-moms", excerpt: "Simple self-care practices that fit into your daily routine." },
    ],
  },
};

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const data = categoryData[category];
  if (!data) return { title: "Category Not Found" };
  return { title: data.title, description: data.description };
}

export async function generateStaticParams() {
  return Object.keys(categoryData).map((category) => ({ category }));
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const data = categoryData[category];
  if (!data) notFound();

  const catMeta = ARTICLE_CATEGORIES.find((c) => c.slug === category);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumbs items={[
        { label: "Parenting", href: "/parenting" },
        { label: catMeta?.name || data.title },
      ]} />

      <div className="max-w-3xl mb-10 mt-4">
        <Badge variant="primary" size="sm" className="mb-3">{catMeta?.name || category}</Badge>
        <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">{data.title}</h1>
        <p className="text-lg text-text-secondary">{data.description}</p>
      </div>

      <div className="space-y-4">
        {data.articles.map((article, i) => (
          <Link key={article.slug} href={`/parenting/${category}/${article.slug}`} className="block group">
            <Card className="hover:shadow-elevated transition-all group-hover:-translate-y-0.5">
              <CardContent className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2">
                    <h2 className="font-semibold text-lg text-text-primary group-hover:text-primary transition-colors">
                      {article.title}
                    </h2>
                    <p className="text-sm text-text-secondary">{article.excerpt}</p>
                  </div>
                  <span className="text-sm text-text-tertiary shrink-0">{5 - i} min read</span>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
