import Link from "next/link";
import { MapPin, Star, CheckCircle, Building2, GraduationCap } from "lucide-react";
import { Badge, Card, CardContent } from "@/components/ui";
import { formatCurrency } from "@/lib/utils";
import type { School } from "@/types";

interface SchoolCardProps {
  school: School;
}

export function SchoolCard({ school }: SchoolCardProps) {
  const tuitionDisplay = school.tuition_min
    ? `${formatCurrency(school.tuition_min)}${school.tuition_max ? ` - ${formatCurrency(school.tuition_max)}` : ""}`
    : "Contact for fees";

  return (
    <Link href={`/school/${school.slug}`} className="block group">
      <Card className="overflow-hidden transition-all duration-200 group-hover:shadow-elevated group-hover:-translate-y-0.5">
        <div className="relative h-48 bg-gradient-to-br from-primary/5 to-secondary/5 overflow-hidden">
          {school.photos && school.photos.length > 0 ? (
            <img
              src={school.photos[0]}
              alt={school.name}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="flex items-center justify-center h-full">
              <Building2 className="h-12 w-12 text-primary/30" />
            </div>
          )}
          <div className="absolute top-3 left-3 flex gap-2">
            {school.is_featured && (
              <Badge variant="primary" size="sm">
                <Star className="h-3 w-3 fill-current" /> Featured
              </Badge>
            )}
            {school.is_verified && (
              <Badge variant="success" size="sm">
                <CheckCircle className="h-3 w-3" /> Verified
              </Badge>
            )}
          </div>
          {school.admission_open && (
            <div className="absolute top-3 right-3">
              <Badge variant="info" size="sm">Admissions Open</Badge>
            </div>
          )}
        </div>
        <CardContent className="p-4 space-y-3">
          <div>
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold text-text-primary group-hover:text-primary transition-colors line-clamp-1">
                {school.name}
              </h3>
              <div className="flex items-center gap-1 shrink-0">
                <Star className="h-4 w-4 fill-accent text-accent" />
                <span className="text-sm font-medium text-text-primary">
                  {Number(school.rating).toFixed(1)}
                </span>
                <span className="text-xs text-text-tertiary">
                  ({school.review_count})
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 mt-1 text-sm text-text-secondary">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{school.city}, {school.state}</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {school.school_type && (
              <Badge variant="secondary" size="sm">
                <GraduationCap className="h-3 w-3" />
                {school.school_type}
              </Badge>
            )}
            {school.curriculum?.slice(0, 2).map((curr) => (
              <Badge key={curr} size="sm">{curr}</Badge>
            ))}
            <Badge variant={school.boarding === "boarding" ? "default" : "info"} size="sm">
              {school.boarding}
            </Badge>
          </div>
          <div className="flex items-center justify-between pt-1">
            <span className="text-sm font-medium text-primary">
              {tuitionDisplay}
            </span>
            <span className="text-xs text-text-tertiary">{school.lga}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

export function SchoolCardSkeleton() {
  return (
    <div className="rounded-xl border border-border bg-white overflow-hidden animate-pulse">
      <div className="h-48 bg-surface" />
      <div className="p-4 space-y-3">
        <div className="h-5 bg-surface rounded w-3/4" />
        <div className="h-4 bg-surface rounded w-1/2" />
        <div className="flex gap-2">
          <div className="h-6 w-16 bg-surface rounded-full" />
          <div className="h-6 w-20 bg-surface rounded-full" />
        </div>
        <div className="h-4 bg-surface rounded w-1/3" />
      </div>
    </div>
  );
}
