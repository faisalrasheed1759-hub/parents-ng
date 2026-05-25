import Link from "next/link";
import { Button } from "@/components/ui";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page Not Found" };

export default function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-[60vh] px-4">
      <div className="text-center max-w-md">
        <span className="text-6xl">🔍</span>
        <h1 className="text-3xl font-bold text-text-primary mt-6 mb-3">Page Not Found</h1>
        <p className="text-text-secondary mb-8">
          Sorry, we couldn&apos;t find that page. It might have been moved or deleted.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/">
            <Button variant="primary" size="lg">Go Home</Button>
          </Link>
          <Link href="/schools">
            <Button variant="outline" size="lg">Browse Schools</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
