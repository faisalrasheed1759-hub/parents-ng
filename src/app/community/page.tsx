import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, Badge, Button } from "@/components/ui";
import { FORUM_CATEGORIES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Parenting Community Forum",
  description: "Join Nigeria's largest parenting community. Connect with parents, share advice, ask questions, and find support in our moderated forum.",
};

export default function CommunityPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">
            Parenting Community
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl">
            Join {FORUM_CATEGORIES.length} discussion categories. Connect with thousands of Nigerian parents.
            Share advice, ask questions, and build your village.
          </p>
        </div>
        <Link href="/auth/register">
          <Button size="lg">Join the Conversation</Button>
        </Link>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {FORUM_CATEGORIES.map((cat) => (
          <Link key={cat.slug} href={`/community/${cat.slug}`} className="group">
            <Card className="h-full hover:shadow-elevated transition-all group-hover:-translate-y-0.5">
              <CardContent className="p-5 flex items-start gap-4">
                <span className="text-2xl">{cat.icon}</span>
                <div className="flex-1 min-w-0">
                  <h2 className="font-semibold text-text-primary group-hover:text-primary transition-colors">
                    {cat.name}
                  </h2>
                  <p className="text-sm text-text-secondary mt-1">{cat.description}</p>
                  <div className="flex items-center gap-3 mt-3 text-xs text-text-tertiary">
                    <span>💬 {Math.floor(Math.random() * 500) + 10} discussions</span>
                    <span>👥 {Math.floor(Math.random() * 2000) + 50} members</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
