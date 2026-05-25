import type { IConfig } from "next-sitemap";

const config: IConfig = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://parents.ng",
  generateRobotsTxt: true,
  generateIndexSitemap: true,
  outDir: "public",
  changefreq: "daily",
  priority: 0.7,
  sitemapSize: 5000,
  exclude: [
    "/dashboard/*",
    "/admin/*",
    "/api/*",
    "/auth/*",
  ],
  robotsTxtOptions: {
    policies: [
      { userAgent: "*", allow: "/" },
      { userAgent: "*", disallow: ["/dashboard", "/admin", "/api"] },
    ],
    additionalSitemaps: [
      `${process.env.NEXT_PUBLIC_SITE_URL || "https://parents.ng"}/schools-sitemap.xml`,
      `${process.env.NEXT_PUBLIC_SITE_URL || "https://parents.ng"}/articles-sitemap.xml`,
    ],
  },
  transform: async (config, path) => {
    const priorityMap: Record<string, number> = {
      "/": 1.0,
      "/schools": 0.9,
      "/parenting": 0.8,
      "/education": 0.8,
      "/childcare": 0.7,
      "/community": 0.6,
    };

    const matched = Object.keys(priorityMap).find((k) => path.startsWith(k));
    const priority = matched ? priorityMap[matched] : 0.5;

    return {
      loc: path,
      changefreq: path === "/" ? "daily" : "weekly",
      priority,
      lastmod: new Date().toISOString(),
    };
  },
};

export default config;
