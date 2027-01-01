// components/seo/RichText.tsx
// Renders [link text](/internal-path) or [text](https://...) as real links. Shared by tool pages.
import Link from "next/link";
import type { ReactNode } from "react";

export default function RichText({ text }: { text: string }): ReactNode {
    return text.split(/(\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
        if (!m) return part;
        const [, label, href] = m;
        const cls = "font-semibold text-blue-400 underline-offset-2 hover:underline";
        return href.startsWith("/") ? (
            <Link key={i} href={href} className={cls}>{label}</Link>
        ) : (
            <a key={i} href={href} className={cls} rel="noopener">{label}</a>
        );
    });
}
