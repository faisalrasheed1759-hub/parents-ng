import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui";

export const metadata: Metadata = {
  title: "Childcare in Nigeria",
  description: "Find creches, daycare centers, nannies, and tutors in Nigeria. Child safety guides and childcare resources for Nigerian parents.",
};

export default function ChildcarePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-3xl mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">Childcare in Nigeria</h1>
        <p className="text-lg text-text-secondary">Find trusted childcare options — from creches and daycare to nannies and tutors.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Link href="/childcare/creches" className="group">
          <Card className="hover:shadow-elevated transition-all"><CardContent className="p-6 space-y-3">
            <h2 className="font-semibold text-lg">Creches & Daycare</h2>
            <p className="text-sm text-text-secondary">Find creches and daycare centers near you.</p>
          </CardContent></Card>
        </Link>
        <Link href="/childcare/safety" className="group">
          <Card className="hover:shadow-elevated transition-all"><CardContent className="p-6 space-y-3">
            <h2 className="font-semibold text-lg">Child Safety</h2>
            <p className="text-sm text-text-secondary">Essential child safety guides for Nigerian parents.</p>
          </CardContent></Card>
        </Link>
      </div>
    </div>
  );
}
