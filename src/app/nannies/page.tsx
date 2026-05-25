import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui";

export const metadata: Metadata = {
  title: "Find Nannies in Nigeria",
  description: "Find trusted nannies and childcare providers in Nigeria. Search by location, experience, and rates. Read parent reviews.",
};

export default function NanniesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-3xl mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">
          Find a Nanny in Nigeria
        </h1>
        <p className="text-lg text-text-secondary">
          Browse verified nannies and childcare providers. Search by location, experience, and rates.
          Background verification coming soon.
        </p>
      </div>

      <div className="text-center py-16">
        <span className="text-4xl">👩‍🍼</span>
        <h2 className="text-xl font-semibold text-text-primary mt-4 mb-2">Nanny Marketplace Coming Soon</h2>
        <p className="text-text-secondary mb-6">We&apos;re building Nigeria&apos;s most trusted nanny marketplace.</p>
        <Link href="/auth/register"><Button>Join Waitlist</Button></Link>
      </div>
    </div>
  );
}
