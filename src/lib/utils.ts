import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en-NG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
}

export function formatDateShort(date: string): string {
  return new Intl.DateTimeFormat("en-NG", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(date));
}

export function formatRelativeTime(date: string): string {
  const now = new Date();
  const d = new Date(date);
  const diff = now.getTime() - d.getTime();
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (seconds < 60) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return formatDateShort(date);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length).trimEnd() + "...";
}

export function generateRatingStars(rating: number): string {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return "★".repeat(full) + (half ? "½" : "") + "☆".repeat(empty);
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export const NIGERIAN_STATES = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benin",
  "Borno", "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu",
  "FCT", "Gombe", "Imo", "Jigawa", "Kaduna", "Kano", "Katsina",
  "Kebbi", "Kogi", "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun",
  "Ondo", "Osun", "Oyo", "Plateau", "Rivers", "Sokoto", "Taraba",
  "Yobe", "Zamfara",
];

export const MAJOR_CITIES: Record<string, string[]> = {
  Lagos: ["Lekki", "Ikeja", "Victoria Island", "Surulere", "Yaba", "Mainland", "Ikoyi", "Badagry", "Epe", "Ikorodu"],
  "FCT": ["Maitama", "Wuse", "Garki", "Asokoro", "Gwarimpa", "Kubwa", "Bwari"],
  Rivers: ["Port Harcourt", "Obio-Akpor", "Eleme", "Oyigbo"],
  Oyo: ["Ibadan", "Oyo", "Ogbomoso", "Iseyin"],
  Enugu: ["Enugu", "Nsukka", "Awgu"],
  Kano: ["Kano", "Kura", "Gwale", "Nassarawa"],
  Edo: ["Benin City", "Auchi", "Ekpoma"],
  Ogun: ["Abeokuta", "Sango Ota", "Ijebu Ode", "Sagamu"],
  Anambra: ["Awka", "Onitsha", "Nnewi"],
  Kaduna: ["Kaduna", "Zaria", "Kafanchan"],
  Plateau: ["Jos", "Bukuru"],
  Delta: ["Warri", "Asaba", "Sapele"],
  Kwara: ["Ilorin", "Offa"],
  Borno: ["Maiduguri"],
  Imo: ["Owerri", "Orlu", "Okigwe"],
  Akwa: ["Uyo", "Eket"],
  Bauchi: ["Bauchi"],
  Sokoto: ["Sokoto"],
};

export const CURRICULA = [
  "British", "American", "Montessori", "Nigerian", "French",
  "Islamic", "International Baccalaureate", "Cambridge IGCSE",
  "Waldorf", "Nigerian-British", "Nigerian-American",
];

export const SCHOOL_TYPES = [
  "nursery", "primary", "secondary", "combined",
];

export const SCHOOL_GENDER = [
  "co-educational", "boys", "girls",
];

export const BOARDING_OPTIONS = [
  "day", "boarding", "both",
];
