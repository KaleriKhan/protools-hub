// components/seo/ToolGuideBlocks.tsx
import Link from "next/link";
import { TOOL_GUIDES } from "@/data/toolGuides";
import { AUTHOR_PROFILE, formatDate } from "@/data/posts";
import RichText from "@/components/seo/RichText";

const h2 = "text-2xl font-bold tracking-tight text-white";
const p = "text-[15px] leading-8 text-slate-300";

function Bullets({ items }: { items: string[] }) {
    return (
        <ul className="space-y-2.5 pl-1">
            {items.map((b) => (
                <li key={b} className="flex gap-3 text-[15px] leading-7 text-slate-300">
                    <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" aria-hidden="true" />
                    <span><RichText text={b} /></span>
                </li>
            ))}
        </ul>
    );
}

export default function ToolGuideBlocks({ slug }: { slug: string }) {
    const g = TOOL_GUIDES[slug];
    if (!g) return null;
    return (
        <section className="mx-auto max-w-3xl space-y-10 px-4 pb-14 sm:px-6" aria-label="About this tool">
            <div id="how-it-works" className="scroll-mt-24 space-y-4">
                <h2 className={h2}>How it works</h2>
                {g.howItWorks.map((t) => <p key={t} className={p}><RichText text={t} /></p>)}
            </div>
            <div id="limits" className="scroll-mt-24 space-y-4">
                <h2 className={h2}>Limits and edge cases</h2>
                <Bullets items={g.limits} />
            </div>
            <div id="privacy" className="scroll-mt-24 space-y-4">
                <h2 className={h2}>Privacy</h2>
                {g.privacy.map((t) => <p key={t} className={p}><RichText text={t} /></p>)}
            </div>
            <div id="common-mistakes" className="scroll-mt-24 space-y-4">
                <h2 className={h2}>Common mistakes</h2>
                <Bullets items={g.mistakes} />
            </div>
            <p className="border-t border-slate-800 pt-5 text-xs leading-relaxed text-slate-500">
                Written and tested by <Link href="/about" className="font-semibold text-slate-300 hover:underline">{AUTHOR_PROFILE.name || "the ProTools Hub team"}</Link>. Text last checked against the tool on {formatDate(g.reviewed)}. Found something wrong? <Link href="/contact" className="font-semibold text-slate-300 hover:underline">Tell us</Link>.
            </p>
        </section>
    );
}
