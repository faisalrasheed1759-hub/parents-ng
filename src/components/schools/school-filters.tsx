"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useCallback } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Button, Badge } from "@/components/ui";
import { NIGERIAN_STATES, CURRICULA, SCHOOL_TYPES, BOARDING_OPTIONS, SCHOOL_GENDER } from "@/lib/utils";

interface SchoolFiltersProps {
  currentState?: string;
  currentCity?: string;
}

export function SchoolFilters({ currentState, currentCity }: SchoolFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [filters, setFilters] = useState({
    state: currentState || searchParams.get("state") || "",
    city: currentCity || searchParams.get("city") || "",
    curriculum: searchParams.get("curriculum") || "",
    school_type: searchParams.get("school_type") || "",
    boarding: searchParams.get("boarding") || "",
    gender: searchParams.get("gender") || "",
    tuition_max: searchParams.get("tuition_max") || "",
    rating_min: searchParams.get("rating_min") || "",
  });

  const activeFilterCount = Object.values(filters).filter(Boolean).length;

  const applyFilters = useCallback(() => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    Object.entries(filters).forEach(([k, v]) => { if (v) params.set(k, v); });
    params.set("page", "1");
    router.push(`/schools?${params.toString()}`);
  }, [query, filters, router]);

  const clearFilters = () => {
    setFilters({ state: "", city: "", curriculum: "", school_type: "", boarding: "", gender: "", tuition_max: "", rating_min: "" });
    setQuery("");
    router.push("/schools");
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-text-tertiary" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && applyFilters()}
            placeholder="Search by school name, curriculum, or location..."
            className="w-full h-12 pl-11 pr-4 rounded-xl border-2 border-border-dark bg-white text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-primary transition-colors"
          />
        </div>
        <Button
          variant="outline"
          onClick={() => setShowFilters(!showFilters)}
          className="relative"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters
          {activeFilterCount > 0 && (
            <Badge size="sm" variant="primary" className="absolute -top-2 -right-2 min-w-[20px] h-5 flex items-center justify-center">
              {activeFilterCount}
            </Badge>
          )}
        </Button>
        <Button onClick={applyFilters}>Search</Button>
      </div>

      {showFilters && (
        <div className="p-5 rounded-xl border border-border bg-white space-y-4 animate-fade-in">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-text-primary">Filters</h3>
            <button onClick={clearFilters} className="text-sm text-primary hover:underline">
              Clear all
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1.5">State</label>
              <select
                value={filters.state}
                onChange={(e) => setFilters({ ...filters, state: e.target.value })}
                className="w-full h-10 rounded-lg border-2 border-border-dark bg-white px-3 text-sm text-text-primary focus:outline-none focus:border-primary"
              >
                <option value="">All States</option>
                {NIGERIAN_STATES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1.5">Curriculum</label>
              <select
                value={filters.curriculum}
                onChange={(e) => setFilters({ ...filters, curriculum: e.target.value })}
                className="w-full h-10 rounded-lg border-2 border-border-dark bg-white px-3 text-sm text-text-primary focus:outline-none focus:border-primary"
              >
                <option value="">All Curricula</option>
                {CURRICULA.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1.5">School Type</label>
              <select
                value={filters.school_type}
                onChange={(e) => setFilters({ ...filters, school_type: e.target.value })}
                className="w-full h-10 rounded-lg border-2 border-border-dark bg-white px-3 text-sm text-text-primary focus:outline-none focus:border-primary"
              >
                <option value="">All Types</option>
                {SCHOOL_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1.5">Boarding</label>
              <select
                value={filters.boarding}
                onChange={(e) => setFilters({ ...filters, boarding: e.target.value })}
                className="w-full h-10 rounded-lg border-2 border-border-dark bg-white px-3 text-sm text-text-primary focus:outline-none focus:border-primary"
              >
                <option value="">All Options</option>
                {BOARDING_OPTIONS.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1.5">Gender</label>
              <select
                value={filters.gender}
                onChange={(e) => setFilters({ ...filters, gender: e.target.value })}
                className="w-full h-10 rounded-lg border-2 border-border-dark bg-white px-3 text-sm text-text-primary focus:outline-none focus:border-primary"
              >
                <option value="">All</option>
                {SCHOOL_GENDER.map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1.5">Max Tuition (₦)</label>
              <select
                value={filters.tuition_max}
                onChange={(e) => setFilters({ ...filters, tuition_max: e.target.value })}
                className="w-full h-10 rounded-lg border-2 border-border-dark bg-white px-3 text-sm text-text-primary focus:outline-none focus:border-primary"
              >
                <option value="">Any</option>
                <option value="500000">₦500K or less</option>
                <option value="1000000">₦1M or less</option>
                <option value="2000000">₦2M or less</option>
                <option value="5000000">₦5M or less</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1.5">Min Rating</label>
              <select
                value={filters.rating_min}
                onChange={(e) => setFilters({ ...filters, rating_min: e.target.value })}
                className="w-full h-10 rounded-lg border-2 border-border-dark bg-white px-3 text-sm text-text-primary focus:outline-none focus:border-primary"
              >
                <option value="">Any Rating</option>
                <option value="4">4+ Stars</option>
                <option value="3">3+ Stars</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={clearFilters}>Clear</Button>
            <Button onClick={applyFilters}>Apply Filters</Button>
          </div>
        </div>
      )}

      {activeFilterCount > 0 && (
        <div className="flex flex-wrap gap-2">
          {Object.entries(filters).filter(([, v]) => v).map(([key, value]) => (
            <Badge key={key} variant="default" size="sm" className="gap-1">
              {key.replace(/_/g, " ")}: {value}
              <button
                onClick={() => {
                  setFilters({ ...filters, [key]: "" });
                  const params = new URLSearchParams(searchParams.toString());
                  params.delete(key);
                  router.push(`/schools?${params.toString()}`);
                }}
                className="ml-1 hover:text-primary"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
