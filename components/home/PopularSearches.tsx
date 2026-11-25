import Link from "next/link";

// Each chip links straight to a tool page. Direct links help visitors and help Google
// find and index the tool pages (links to filtered search URLs such as /categories?q=... do not).
const popular = [
    { label: "PDF to Word", slug: "pdf-to-word" },
    { label: "Image Compressor", slug: "image-compressor" },
    { label: "Image Resizer", slug: "image-resizer" },
    { label: "QR Code", slug: "qr-code-generator" },
    { label: "Password", slug: "password-generator" },
    { label: "JSON", slug: "json-formatter" },
    { label: "Word Counter", slug: "word-counter" },
    { label: "Markdown", slug: "markdown-to-html" },
];

export default function PopularSearches() {
    return (
        <div className="mt-10">
            <p className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-400">Popular tools</p>
            <ul className="flex flex-wrap items-center justify-center gap-2.5">
                {popular.map((item) => (
                    <li key={item.slug}>
                        <Link
                            href={`/tools/${item.slug}`}
                            className="inline-block rounded-xl border border-slate-800 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-300 shadow-sm transition-all duration-200 hover:border-blue-500 hover:bg-blue-600/10 hover:text-blue-400"
                        >
                            {item.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}