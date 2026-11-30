// app/sitemap.ts
import type { MetadataRoute } from "next";
import { tools } from "@/data/tools";
import { POSTS } from "@/data/posts";
import { SITE_URL } from "@/lib/seo";

type Entry = MetadataRoute.Sitemap[number];

// Tool URLs come from data/tools.ts, so the sitemap can never list a page that does not exist
// and new tools are added automatically. Only change a date when the page really changed;
// Google learns to ignore dates that are always "today".
const SITE_UPDATED = new Date("2026-11-30");
const LEGAL_UPDATED = new Date("2026-11-30"); // privacy policy rewritten with GA4 and consent text

export default function sitemap(): MetadataRoute.Sitemap {
    const pages: Entry[] = [
        { url: SITE_URL, changeFrequency: "weekly", priority: 1, lastModified: SITE_UPDATED },
        { url: `${SITE_URL}/tools`, changeFrequency: "weekly", priority: 0.9, lastModified: SITE_UPDATED },
        { url: `${SITE_URL}/categories`, changeFrequency: "weekly", priority: 0.8, lastModified: SITE_UPDATED },
        { url: `${SITE_URL}/blog`, changeFrequency: "weekly", priority: 0.8, lastModified: SITE_UPDATED },
        { url: `${SITE_URL}/about`, changeFrequency: "yearly", priority: 0.5, lastModified: new Date("2026-11-07") },
        { url: `${SITE_URL}/contact`, changeFrequency: "yearly", priority: 0.4, lastModified: new Date("2026-11-07") },
        { url: `${SITE_URL}/privacy`, changeFrequency: "yearly", priority: 0.3, lastModified: LEGAL_UPDATED },
        { url: `${SITE_URL}/terms`, changeFrequency: "yearly", priority: 0.3, lastModified: new Date("2026-11-07") },
    ];

    const toolPages: Entry[] = tools.map((t) => ({
        url: `${SITE_URL}/tools/${t.slug}`,
        lastModified: SITE_UPDATED,
        changeFrequency: "monthly",
        priority: 0.9,
    }));

    const blogPages: Entry[] = POSTS.map((p) => ({
        url: `${SITE_URL}/blog/${p.slug}`,
        lastModified: new Date(p.updated ?? p.date),
        changeFrequency: "monthly",
        priority: 0.7,
    }));

    return [...pages, ...toolPages, ...blogPages];
}