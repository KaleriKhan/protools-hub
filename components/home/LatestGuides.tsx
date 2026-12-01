// components/home/LatestGuides.tsx
// Server component: gives the home page real links to the newest guides.
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { POSTS, formatDate } from "@/data/posts";

export default function LatestGuides() {
    const latest = [...POSTS]
        .sort((a, b) => (b.updated ?? b.date).localeCompare(a.updated ?? a.date) || a.slug.localeCompare(b.slug))
        .slice(0, 6);

    return (
        <section className="bg-slate-950 px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="latest-guides-heading">
            <div className="mx-auto max-w-6xl">
                <div className="mb-8 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
                    <div>
                        <h2 id="latest-guides-heading" className="text-2xl font-bold text-white">Latest guides and tests</h2>
                        <p className="mt-1 text-sm text-slate-400">Practical guides based on tests run with our own tools.</p>
                    </div>
                    <Link href="/blog" className="inline-flex items-center gap-1 text-sm font-bold text-blue-400 hover:underline">
                        All guides <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                </div>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {latest.map((p) => (
                        <Link
                            key={p.slug}
                            href={`/blog/${p.slug}`}
                            className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900 p-5 transition hover:border-blue-500/50"
                        >
                            <div>
                                <span className="text-[11px] font-bold uppercase tracking-wider text-blue-400">{p.category}</span>
                                <h3 className="mt-2 text-base font-bold text-white transition group-hover:text-blue-400">{p.title}</h3>
                                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-400">{p.excerpt}</p>
                            </div>
                            <span className="mt-4 text-[11px] font-medium text-slate-400">{formatDate(p.date)} · {p.readTime}</span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}