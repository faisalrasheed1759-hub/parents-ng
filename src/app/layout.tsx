import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { OrganizationSchema, SearchActionSchema } from "@/components/seo/json-ld";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://parents.ng";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#7C3AED",
};

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Parents.ng — Nigeria's Parenting & School Discovery Platform",
    template: "%s | Parents.ng",
  },
  description:
    "Nigeria's trusted parenting platform. Find the best schools, compare prices, get parenting advice, and connect with your community. Serving Lagos, Abuja, PH, Ibadan & more.",
  keywords: [
    "Nigeria parenting", "schools in Nigeria", "best schools Lagos",
    "school fees Nigeria", "Nigerian parents", "childcare Nigeria",
    "tutors Nigeria", "nannies Nigeria", "parenting advice Nigeria",
    "WAEC preparation", "JAMB guide", "school admission Nigeria",
  ],
  openGraph: {
    siteName: "Parents.ng",
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@parents_ng",
  },
  robots: { index: true, follow: true },
  other: {
    "google-site-verification": process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || "",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <OrganizationSchema />
        <SearchActionSchema />
      </head>
      <body className="min-h-screen flex flex-col bg-background text-text-primary antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
