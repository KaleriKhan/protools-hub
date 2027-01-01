// data/posts.ts
export type SectionImage = { src: string; alt: string; caption: string; width: number; height: number };
export type Section = { id: string; heading: string; body: string[]; bullets?: string[]; images?: SectionImage[] };
export type Post = {
    slug: string;
    title: string;
    excerpt: string;
    description: string; // meta description, ~150 chars
    quickAnswer?: string; // 1-2 sentence direct answer shown at the top (also useful for search and AI answer engines)
    // In body paragraphs and bullets you can write [link text](/blog/some-slug) or [text](/tools/some-tool) for inline links.
    category: "Optimization" | "Tutorials" | "Security" | "Tools";
    date: string; // ISO yyyy-mm-dd
    updated?: string;
    readTime: string;
    featured?: boolean;
    takeaways: string[];
    sections: Section[];
    faqs: { q: string; a: string }[];
    tool: { name: string; href: string; blurb: string };
    related: string[]; // slugs
};

export const AUTHOR = "ProTools Hub Team";
// Fill this in with REAL details to show an author box and a Person author in the structured data.
// While name is empty, the site keeps using AUTHOR (the team name) and no author box is shown.
export const AUTHOR_PROFILE: { name: string; role: string; bio: string; links: { label: string; href: string }[] } = {
    name: "Kaleri Khan",
    role: "Web developer who builds and tests ProTools Hub",
    bio: "Kaleri built ProTools Hub to keep everyday browser utilities fast and practical, without heavy sign-ups. Before writing a guide, Kaleri tests the tool directly on real files and inputs, checking edge cases, outputs and compression or error behaviour, and records the actual results.",
    links: [
        { label: "LinkedIn", href: "https://www.linkedin.com/in/kalerikhan/" },
        { label: "GitHub", href: "https://github.com/KaleriKhan" },
    ],
};
export const SITE = "https://myprotoolshub.com";

const RAW_POSTS: Post[] = [
    {
        slug: "how-to-resize-images-without-losing-quality",
        title: "How to Resize Images Without Losing Quality: A Step-by-Step Guide",
        excerpt: "Pick the right dimensions and format, avoid repeated re-compression, and resize images in your browser without uploading them anywhere.",
        description: "How to resize an image without visible quality loss: pick size and format, see a real test (13.5 KB to 9.4 KB) and avoid the mistakes that blur photos.",
        quickAnswer: "To resize an image without visible quality loss, shrink it from the original file to the pixel size it will actually be displayed at, keep the aspect ratio locked, and export once as JPEG, WebP or PNG. Enlarging an image cannot add detail that was never captured.",
        category: "Optimization",
        date: "2026-09-11",
        updated: "2026-12-05",
        readTime: "7 min read",
        featured: true,
        takeaways: [
            "Making an image smaller keeps quality well; making it larger cannot add detail that is not there.",
            "Resize once from the original file, never from an already resized copy.",
            "Match the pixel size to how large the image is actually displayed, then export in the right format.",
            "JPEG suits photos, PNG suits graphics and transparency, WebP is usually smaller than both.",
        ],
        sections: [
            {
                id: "what-resizing-does",
                heading: "What resizing actually does to an image",
                body: [
                    "A digital image is a grid of pixels. When you resize it, the software has to decide what colour every pixel in the new grid should be. When you shrink an image, many original pixels are averaged into each new pixel. This is why a photo reduced from 4000 pixels wide to 1200 pixels wide still looks sharp: you are throwing away surplus detail, not inventing anything.",
                    "Enlarging works the other way around. The software must create pixels that never existed, so it guesses by blending neighbouring pixels. The result is a larger file that looks soft, because no new detail has been added. This is the single most important rule of resizing: scaling down is safe, scaling up is not.",
                ],
            },
            {
                id: "choose-dimensions",
                heading: "Choose dimensions based on where the image will be used",
                body: [
                    "The best size is the smallest one that still looks crisp where the image is shown. A blog image displayed 800 pixels wide on a laptop does not need to be 4000 pixels wide. Phones and many laptops have high-density screens, so a good rule is to export at up to twice the display width, and no more.",
                    "Some common targets are listed below. They are guidelines rather than strict rules, and platforms change their recommendations from time to time, so check the current requirements before publishing.",
                ],
                bullets: [
                    "Blog or article body image: 1200 to 1600 pixels wide.",
                    "Social sharing preview (Open Graph): 1200 x 630 pixels is the widely used size.",
                    "Profile picture or avatar: 400 x 400 pixels is usually plenty.",
                    "Email: 600 to 800 pixels wide keeps messages light.",
                    "Thumbnails: 300 to 400 pixels wide.",
                ],
            },
            {
                id: "keep-aspect-ratio",
                heading: "Keep the aspect ratio locked",
                body: [
                    "The aspect ratio is the proportion between width and height. If you change only one dimension, the picture stretches and people look wider or thinner. Locking the aspect ratio means that when you type a new width, the height is calculated for you. Unlock it only when you genuinely need a different shape, and in that case crop first instead of stretching.",
                ],
            },
            {
                id: "worked-example",
                heading: "A worked example: from a 4000 px photo to a web image",
                body: [
                    "Suppose a phone or camera gives you a photo that is 4000 pixels wide and 3000 pixels high. That is 12 million pixels (4000 x 3000 = 12,000,000), which is far more than a web page can show. You want to place it in a blog post where the content column is 800 pixels wide.",
                    "Because screens with high pixel density show images at roughly twice their layout width, a sensible export width is 1600 pixels. Keeping the aspect ratio, the height follows from the original proportions: 1600 x (3000 / 4000) = 1200 pixels. The result is 1600 x 1200, or 1.92 million pixels, which is only 16 percent of the original pixel count (1,920,000 / 12,000,000). The picture still looks crisp in the 800 pixel column, but the data the browser must download is a small fraction of what the camera produced.",
                    "If you only need a 1200 pixel wide version for an email, the same calculation gives 1200 x 900. The rule is always the same: new height = new width x (original height / original width). A locked aspect ratio does this arithmetic for you.",
                ],
            },
            {
                id: "step-by-step",
                heading: "Step by step: resizing an image with the ProTools Hub Image Resizer",
                body: [
                    "The steps below use the free [Image Resizer](/tools/image-resizer), which works in your browser. It handles one image per upload, not a batch, so for several photos repeat the steps for each one with the same settings. The same ideas apply in any editor.",
                ],
                bullets: [
                    "Open the Image Resizer and choose your photo, or drag it onto the page. Files up to 20 MB are accepted, one image at a time.",
                    "Pick how you want to size it: exact pixels, a percentage of the original, or a preset such as Full HD or a social media size.",
                    "Keep the aspect ratio locked and type the new width. The height is calculated automatically. If you pick a preset with a different shape from your photo, choose Cover to fill the frame and crop the overflow, or Contain to fit the whole picture with empty space around it.",
                    "Choose the output format and quality. For a photo, JPEG or WebP at around 80 percent is a good starting point. For a logo or screenshot, choose PNG.",
                    "Process the image, compare the result with the original, and download it. Your original file is never changed, so you can try again with different settings.",
                ],
            },
            {
                id: "check-result",
                heading: "How to check that the result is good enough",
                body: [
                    "Do not judge a resized image at a glance. Open it at 100 percent zoom and look at the areas where quality problems show first: text, thin lines, hair, foliage and the edges of objects against a plain background. If those look clean, the image is ready. If you see blocks or a halo around edges, raise the quality setting or choose a different format.",
                    "Also compare file sizes. A good web photo is often a few hundred kilobytes. If your result is several megabytes, the dimensions are probably still larger than they need to be, or the quality setting is too high. Reducing the width usually saves more space than lowering quality, so adjust the dimensions first.",
                ],
            },
            {
                id: "what-we-tested",
                heading: "What we tested: a real resize, with the numbers",
                body: [
                    "To check the steps above, we ran a real photo through the ProTools Hub Image Resizer: a portrait on a white background, 679 x 452 pixels and 13.5 KB. We set the width to 440 pixels with the aspect ratio locked and exported it as WebP. The tool calculated the height as 293 pixels, which matches the formula 440 x (452 / 679) = 292.9, rounded to 293.",
                    "The result was a 440 x 293 pixel WebP file of 9.4 KB, which the tool reported as 30.5 percent smaller. Compared side by side at the same display size, the face, hair and the edge of the clothing looked the same as the original, and nothing was stretched.",
                    "One detail is worth noticing. The new image has only 42 percent of the original pixels (128,920 compared with 306,908), yet the file shrank by about 30 percent rather than 58. The reason is that the original was already a small, well compressed file, so there was less to save. The big savings in the earlier example come from starting with a very large camera photo. If your image is already small, expect a smaller gain.",
                    "This was a single test with one image, so treat the numbers as an illustration, not a benchmark. Your results will depend on the picture, its original format and the quality setting you choose.",
                ],
            },
            {
                id: "which-size",
                heading: "Resize, crop or compress: which one do you need?",
                body: [
                    "These three jobs are often confused. Resizing changes the pixel dimensions of the whole picture. Cropping removes part of the picture to change its shape or focus. Compressing keeps the dimensions but stores the data more compactly, usually by discarding detail the eye is unlikely to notice.",
                    "If a page is slow because an image is huge, resize first and compress second. If an upload form rejects a file because it is a few kilobytes over a limit, compression alone is often enough. If a platform needs an exact shape, such as a square profile picture, crop or use a preset that crops for you. If you need the opposite, a larger image, read [how to upscale an image in your browser](/blog/how-to-upscale-images-in-your-browser) first, because enlarging works very differently from shrinking.",
                ],
            },
            {
                id: "pick-format",
                heading: "Pick the right output format",
                body: [
                    "Format affects both quality and file size, so choose it deliberately rather than leaving the default. After resizing, our guide to [image compression and page speed](/blog/how-local-image-compression-speeds-up-seo) explains how much further you can safely reduce file size.",
                ],
                bullets: [
                    "JPEG: best for photographs. It uses lossy compression, so each save discards a little data. It has no transparency.",
                    "PNG: lossless and supports transparency. Ideal for logos, screenshots and graphics with sharp edges, but photos can become very large.",
                    "WebP: supported by all current major browsers. It usually produces smaller files than JPEG or PNG at similar visual quality, and supports transparency.",
                ],
            },
            {
                id: "avoid-recompression",
                heading: "Never resize a copy of a copy",
                body: [
                    "Every time a JPEG is saved, the encoder throws away a little more information. Open, resize, save, then open that result and resize it again, and small flaws start to stack up into blocky edges and muddy colours. Always keep your original file and make each resize from it. If you need several sizes, create each one from the original rather than chaining them.",
                    "A related tip is to choose a quality setting around 80 to 90 percent for photos. Going from 100 to 85 percent usually cuts file size substantially with little difference you can see, while going below 60 percent tends to produce visible artefacts.",
                ],
            },
            {
                id: "common-mistakes",
                heading: "Common resizing mistakes",
                body: ["These problems cause most of the complaints about blurry or heavy images."],
                bullets: [
                    "Enlarging a small image and expecting it to look sharp.",
                    "Uploading a huge photo and letting the page shrink it with CSS, which wastes bandwidth.",
                    "Saving a photograph as PNG, which creates a very large file for no visual gain.",
                    "Stretching an image to fit a space instead of cropping it.",
                    "Forgetting that phone photos can carry an orientation flag, so a picture may appear rotated after processing.",
                ],
            },
            {
                id: "privacy",
                heading: "Resizing privately in your browser",
                body: [
                    "Many online resizers upload your pictures to a remote server. That is unnecessary: modern browsers can resize images on your own device using the Canvas API. With a browser-based tool, the file is read and processed locally, so personal photos and client artwork do not need to leave your computer or phone.",
                ],
            },
        ],
        faqs: [
            { q: "Does resizing reduce image quality?", a: "Shrinking an image keeps it sharp when done from the original file. Quality drops mainly when you enlarge an image or repeatedly re-save a JPEG." },
            { q: "What is the best format for a resized photo?", a: "JPEG is the safest all-round choice for photos. WebP is often smaller at similar quality and is supported by current major browsers." },
            { q: "Can I make a small image bigger without it looking blurry?", a: "Not reliably. Enlarging cannot add real detail, so the result looks softer. Start from the largest original you have." },
            { q: "What size should I resize a photo to for a website?", a: "Export at about twice the width it is displayed at, and no more. For an 800 pixel wide content column, 1600 pixels wide is plenty. Larger files only slow the page down." },
            { q: "Why did my resized image get a different shape?", a: "The aspect ratio was probably unlocked, or you chose a preset with different proportions. Lock the ratio to keep the shape, or use a fit mode that crops instead of stretching." },
            { q: "Is it safe to resize photos online?", a: "It depends on the tool. Many sites upload your file to a server. A browser-based tool processes the file on your device. You can check by watching the Network tab in your browser's developer tools while you resize." },
            { q: "Can I resize several images at once?", a: "Not in one batch. The Image Resizer processes one image per upload, so repeat the steps for each photo with the same size and format settings." },
        ],
        tool: { name: "Image Resizer", href: "/tools/image-resizer", blurb: "Resize by pixels or percent, lock the aspect ratio and export PNG, JPEG or WebP, all in your browser." },
        related: ["how-local-image-compression-speeds-up-seo", "do-browser-based-tools-upload-your-files"],
    },
    {
        slug: "how-to-convert-scanned-pdf-to-word-with-ocr",
        title: "How to Convert a Scanned PDF to Word with OCR (and What to Expect)",
        excerpt: "Learn how OCR turns a scanned PDF into editable text, how to get cleaner results, and where it still makes mistakes, with a real test.",
        description: "Convert a scanned PDF to an editable Word file with OCR: prepare the scan, choose the right language, proofread, and see a real English and Urdu test.",
        quickAnswer: "A scanned PDF is a picture of text, so turning it into an editable Word file needs OCR (optical character recognition). Start from a clear, upright scan, choose the OCR language that matches the page, run OCR, then proofread the result, because recognition can make mistakes, especially with unusual scripts or poor scans.",
        category: "Tutorials",
        date: "2026-11-14",
        updated: "2026-12-26",
        readTime: "7 min read",
        takeaways: [
            "A scanned PDF is a picture of a page, so you need OCR (optical character recognition) to get editable text from it.",
            "Clean, straight, high-contrast scans give far better results than blurry or tilted ones.",
            "OCR output always needs proofreading, especially numbers, names and non-English text.",
            "In our own test, English text and numbers came out well. A line of Urdu was garbled with the OCR language set to English, and appeared as Urdu script, though with errors, when we chose English + Urdu.",
            "Choose the OCR language that matches the page. It made the biggest difference in our test.",
        ],
        sections: [
            {
                id: "scanned-vs-text",
                heading: "Scanned PDFs and text PDFs are different things",
                body: [
                    "Some PDFs contain real text. You can click into them, select a sentence and copy it. Others are scans: each page is stored as a photograph of paper. To a computer, a scanned page has no letters at all, only patches of dark and light pixels. That is why copying from a scan gives you nothing, and why converting it to Word needs an extra step.",
                    "A quick test is to try to select a word with your mouse, or press Ctrl+F and search for a word you can see. If nothing is selected or found, the file is almost certainly a scan and will need OCR. If the text is real, a normal conversion is faster and more accurate, because the letters are already stored as text.",
                ],
            },
            {
                id: "what-ocr-does",
                heading: "What OCR actually does",
                body: [
                    "OCR stands for optical character recognition. The software looks at the picture of a page, finds lines and words, and decides which character each shape most likely is. It then writes those characters out as text that you can edit, search and copy.",
                    "Because it is making a best guess for every character, OCR is never perfect. It does best on clean printed text in a common language, and it struggles with handwriting, decorative fonts, very small print, smudges and low-resolution scans.",
                ],
            },
            {
                id: "prepare-scan",
                heading: "Prepare the scan for better results",
                body: [
                    "Most OCR problems start with the scan, not the software. A few minutes of preparation usually improves the result more than any setting.",
                ],
                bullets: [
                    "Scan at 300 DPI or higher for normal print. Lower resolutions make letters blur together.",
                    "Place the page flat and straight. A tilted page makes lines of text harder to follow.",
                    "Use good, even light and avoid shadows from the page edge or your hand.",
                    "Choose black and white or greyscale for plain text rather than a colour photo.",
                    "Make sure the page is the right way up before you convert it.",
                    "Keep the file as a PDF or a clear image, not a heavily compressed copy.",
                ],
            },
            {
                id: "step-by-step",
                heading: "Step by step: converting with the ProTools Hub PDF to Word tool",
                body: ["The steps below use the free [PDF to Word](/tools/pdf-to-word) tool on this site."],
                bullets: [
                    "Open the PDF to Word tool and choose your PDF file.",
                    "If the page is a scan, select the OCR language. Choose the language the page is really written in, and a combined option such as English + Urdu when the page mixes both. Pages that already contain real text do not need OCR, and the language setting is ignored for them.",
                    "Start the conversion and wait while each page is read. Scanned pages take much longer than text pages, and the progress bar can sit still for a while, so leave the tab open.",
                    "Read the text preview shown on the page. This is the most important step, because it shows you what the software actually recognised.",
                    "Download the result as a .docx file, save it as plain .txt, or copy the text.",
                ],
            },
            {
                id: "what-we-tested",
                images: [
                    { src: "/blog/ocr-english-only.webp", width: 592, height: 659, alt: "Result of the OCR tool with the language set to English only, showing the English lines and noise where the Urdu line was", caption: "Run 1, language set to English: the English lines came through, the Urdu line did not." },
                    { src: "/blog/ocr-english-urdu.webp", width: 582, height: 635, alt: "Result of the OCR tool with the language set to English plus Urdu, showing Urdu script in the output", caption: "Run 2, language set to English + Urdu: the Urdu now appears as Urdu script, with some imperfect characters." },
                ],
                heading: "What we tested: a real one-page scan",
                body: [
                    "We tested the tool with a one-page scanned PDF of 78.6 KB that contained an English heading, an English sentence, a line of Urdu text and a line mixing English with numbers. We converted it twice, changing only the OCR language and leaving Reflow paragraphs and Keep page breaks on. Both runs reported one page converted, with one page read by OCR.",
                    "Run 1, language set to English: 41 words extracted and a .docx of 8.5 KB. The English sentence, \"This is an English sentence for OCR testing. The quick brown fox jumps over the lazy dog.\", and the last line, \"English + Urdu OCR Test - 12345\", with its numbers, came through. The Urdu line did not. The preview showed scattered Latin letters, digits and symbols instead, and some of that noise was attached to the end of the English sentence.",
                    "Run 2, language set to English + Urdu: 43 words and a .docx of 8.6 KB. The English lines stayed intact, and the Urdu now appeared as Urdu script, in two lines, which the first run had not produced at all. Some of the Urdu characters were still imperfect, and part of the Urdu text sat on the same line as the English sentence. We have not checked every word against the original, so treat it as a rough first draft that needs a fluent reader.",
                    "Two lessons come from this. First, the language setting mattered more than anything else we changed: with the wrong language the tool still finished with a green success message and a word count, while the Urdu was unreadable. Second, the word count is not a measure of accuracy. It went from 41 to 43, but the real difference was whether the Urdu was readable at all.",
                    "The conversions took around 3 to 4 minutes in total for this single page, and the progress bar paused at about 2% and again at about 30% before reaching 94% and finishing. We did not measure what each pause was, so allow plenty of time and keep the tab open. This was one small test page and one language pair, so it is an illustration, not a measurement of accuracy.",
                ],
            },
            {
                id: "why-urdu-hard",
                heading: "Why Urdu and similar scripts are harder",
                body: [
                    "Urdu is written right to left in a connected script, where the shape of a letter changes depending on its neighbours. Many printed Urdu documents also use calligraphic styles, which are harder for software to read than a plain typeface. Mixing English and Urdu on the same line adds another difficulty, because the software has to switch direction and language.",
                    "The language setting is the first thing to check. In our test, the English-only setting turned the Urdu line into noise, while English + Urdu produced Urdu script. If your document is mostly Urdu, Arabic or another script, treat OCR as a first draft. Check every line, and if accuracy is important, retype or verify the text yourself.",
                ],
            },
            {
                id: "proofread",
                heading: "How to proofread OCR text",
                body: [
                    "Read the output next to the original page. The mistakes that matter most are the ones that look plausible, such as a wrong digit in a date or amount.",
                ],
                bullets: [
                    "Check every number, date, amount and phone number against the page.",
                    "Look for letters confused with similar shapes, such as the letter O and the number 0, or l and 1.",
                    "Check names and addresses, which spell-checkers cannot fix.",
                    "Read lines near the page edge, which are often cut off or distorted.",
                    "Watch for random symbols or short strings of unusual characters, which usually mean a line was misread.",
                ],
            },
            {
                id: "limits",
                heading: "What a PDF to Word conversion does not keep",
                body: [
                    "The tool converts text. Images, tables, multiple columns and exact fonts are not recreated in the Word file, and the page tells you so before you download. After converting, expect to reapply headings, spacing and layout in Word. For a document with many tables or images, converting only the text and rebuilding the layout is often faster than trying to fix a layout that was guessed. If the file is too large to share after conversion, see [understanding PDF compression](/blog/understanding-pdf-compression).",
                ],
            },
        ],
        faqs: [
            { q: "How do I know if my PDF is scanned?", a: "Try to select a word with your mouse or search for it with Ctrl+F. If nothing is selected or found, the page is an image and needs OCR." },
            { q: "Why is my OCR text full of strange characters?", a: "The software could not read that part of the page. Common causes are a low-resolution scan, a tilted page, shadows, handwriting or a language the OCR was not set to read. Try a cleaner scan and the correct language." },
            { q: "Is OCR accurate for Urdu?", a: "It is generally harder than for English because of the connected right-to-left script. In our one-page test, English-only OCR turned the Urdu line into noise, and English + Urdu produced Urdu script with some imperfect characters. Always proofread Urdu output carefully." },
            { q: "Which OCR language should I choose?", a: "The language the page is written in. For a page that mixes two languages, choose the combined option if the tool offers one, such as English + Urdu. The setting only applies to scanned pages." },
            { q: "Why does OCR take so long?", a: "Reading a scanned page is much more work than copying real text. In our test, one page took around 3 to 4 minutes, and the progress bar paused several times before finishing." },
            { q: "Will the Word file look like the original PDF?", a: "No. The tool converts text only. Images, tables, columns and exact fonts are not recreated, so you will need to adjust the layout in Word." },
            { q: "What resolution should I scan at?", a: "300 DPI is a good standard for printed text. Very small print can benefit from 400 to 600 DPI, though files become larger." },
        ],
        tool: { name: "PDF to Word", href: "/tools/pdf-to-word", blurb: "Convert PDF files to editable Word documents, with OCR for scanned pages, and check the text before you download." },
        related: ["understanding-pdf-compression", "do-browser-based-tools-upload-your-files"],
    },
    {
        slug: "how-to-make-a-custom-qr-code-for-links-and-wifi",
        title: "How to Make a Custom QR Code for a Link or Wi-Fi (Free, No Sign-Up)",
        excerpt: "Create a QR code for a website, Wi-Fi network or contact, choose the right settings, and test it before you print, with a real scan test.",
        description: "Learn how to make a custom QR code for a link or Wi-Fi: pick the type, set error correction, size and colours, export PNG or SVG, and test it before printing.",
        quickAnswer: "To make a custom QR code, choose the type (link, Wi-Fi, text or email), enter the content, adjust size, colours and error correction, then download it and scan it with a phone before you print or share it.",
        category: "Tutorials",
        date: "2026-11-26",
        updated: "2026-12-05",
        readTime: "7 min read",
        takeaways: [
            "A QR code is just your information encoded as a pattern, so the type you choose (link, text, Wi-Fi, contact) decides what the phone does after scanning.",
            "Keep strong contrast and a clear empty border around the code, or some phones will not read it.",
            "Use SVG for print and PNG for screens, and always scan the final file before you print or share it.",
            "A Wi-Fi QR code contains the network password, so anyone who scans it can read it.",
        ],
        sections: [
            {
                id: "what-is-qr",
                heading: "What a QR code really stores",
                body: [
                    "A QR code is a square pattern of black and white modules that encodes a short piece of text. The code itself does nothing. What happens after a phone scans it depends on how that text is written. If it starts with a web address, the phone offers to open the page. If it follows the Wi-Fi format, the phone offers to join the network. If it is a contact card, the phone offers to save it.",
                    "This is why a good QR code generator asks what kind of information you want to share, and not just for a block of text. Choosing the right type means the phone receives text in the format it knows how to act on.",
                ],
            },
            {
                id: "choose-type",
                heading: "Choose the right type of QR code",
                body: ["The ProTools Hub QR Code Generator offers seven types. Pick the one that matches what you want people to do after scanning."],
                bullets: [
                    "URL: opens a web page. The most common choice for flyers, menus and business cards.",
                    "Text: shows plain text, such as a short message or a serial number.",
                    "Wi-Fi: lets guests join a network without typing the name and password.",
                    "Contact: saves a name, phone number and other details to the phone's contacts.",
                    "Email: starts a message to an address, optionally with a subject.",
                    "SMS: starts a text message to a number.",
                    "Phone: starts a call to a number.",
                ],
            },
            {
                id: "step-by-step",
                heading: "Step by step: making a QR code",
                body: ["These steps use the free QR Code Generator. It runs in your browser, so nothing needs to be uploaded."],
                bullets: [
                    "Open the QR Code Generator and choose the tab for the type you need, such as URL or Wi-Fi.",
                    "Fill in the details. For a link, paste the full address, including https://. For Wi-Fi, enter the network name, choose the security type, and add the password if there is one.",
                    "Leave error correction on the default unless you have a reason to change it (more on this below).",
                    "Choose the size and margin, and the colours if you want a custom look. Keep a dark code on a light background for the best results.",
                    "Download the code as PNG or SVG, or copy it, then scan it with your phone before you use it anywhere.",
                ],
            },
            {
                id: "settings",
                heading: "What the settings do",
                body: [
                    "Error correction lets a QR code still be read when part of it is dirty, scratched or covered. The standard levels recover about 7 percent (L), 15 percent (M), 25 percent (Q) or 30 percent (H) of the code. Higher levels make the pattern denser, so the modules get smaller and the code is harder to read at a small size. Level M is a good default for most uses. Choose Q or H only when the code will be printed in a rough environment, or when you add a logo over the middle.",
                    "Size controls the pixel width of the exported image, and margin controls the blank border around the code, measured in modules. That border, called the quiet zone, is part of the design: scanners need it to find where the code starts. The usual guideline is at least 4 modules, which is the tool's default. Do not crop it away when you place the image in a design.",
                    "Colours can be changed, but contrast matters most. Dark modules on a light background are the most reliable. Light-on-dark (inverted) codes and low-contrast colour pairs are not read by every scanner, so avoid them unless you have tested them on several phones.",
                ],
            },
            {
                id: "png-svg",
                heading: "PNG or SVG: which should you download?",
                body: [
                    "PNG is a fixed-size picture. It is the right choice for websites, slides, social posts and messages. SVG is a vector file made of shapes instead of pixels, so it stays sharp at any size. Use SVG for anything printed, such as posters, packaging or stickers, because a PNG that is enlarged will blur and may not scan. Copy is handy for pasting the image straight into a document.",
                ],
            },
            {
                id: "wifi-note",
                heading: "A note on Wi-Fi QR codes and passwords",
                body: [
                    "A Wi-Fi QR code carries the network name and the password in plain form. The text inside follows a common pattern, such as WIFI:T:WPA;S:NetworkName;P:YourPassword;;, so anyone who scans the code can read the password. The tool shows a warning about this for exactly that reason.",
                    "Only display a Wi-Fi code where you are happy for people to join. For a visitor network, it is a convenient option. For your main network, think twice before posting the code on a wall that anyone can see. If you change the password later, make a new code, because the old one will stop working.",
                ],
            },
            {
                id: "what-we-tested",
                heading: "What we tested: a Wi-Fi QR code",
                body: [
                    "To check this guide, we made a Wi-Fi QR code in the ProTools Hub QR Code Generator for an open network, which means one with no password. We left the settings at their defaults: error correction level M (15 percent), a size of 320 pixels, a margin of 4 modules, and black modules on a white background. The page showed a preview of the code, the export size of 320 x 320 pixels, and download buttons for PNG, SVG and Copy.",
                    "We then scanned the code with a phone camera, and it scanned properly. We did not record the phone model or write down what happened after the scan, so we are not claiming more than that the code was read. This was a single test with one network, so it shows the process works and is not a guarantee for every device. That is why we recommend that you scan your own code on at least one phone before you share it.",
                ],
            },
            {
                id: "mistakes",
                heading: "Common QR code mistakes",
                body: ["Most failed QR codes come from a handful of avoidable problems."],
                bullets: [
                    "Printing the code too small. As a rule of thumb, make it at least about 2 cm (0.8 inch) wide if people will scan it from close range, and larger if they scan from a distance.",
                    "Low contrast or inverted colours that some scanners cannot read.",
                    "Removing the blank border around the code.",
                    "Linking to a page that is not mobile friendly, so the scan works but the visit does not.",
                    "Using a link with a typo, or one that will change later. Open the link yourself first.",
                    "Never testing the final printed version. You can create and test one yourself with the free [QR Code Generator](/tools/qr-code-generator).",
                ],
            },
        ],
        faqs: [
            { q: "Are the QR codes I make with this tool free?", a: "Yes. The generator is free to use with no sign-up, and the codes you download are yours to use." },
            { q: "Does a QR code expire?", a: "A code that holds the information directly, such as Wi-Fi details, a phone number or plain text, does not expire. A code for a web link works for as long as that web address works." },
            { q: "What is the best error correction level?", a: "Level M, the tool's default, suits most uses. Choose a higher level only if the code may get scratched or dirty, or if you plan to place a small logo on top." },
            { q: "Why will my QR code not scan?", a: "The usual causes are low contrast, a code that is too small, a missing blank border, a blurry image or a very long piece of text that makes the pattern too dense. Increase the size, restore the border and use dark on light." },
            { q: "Is it safe to share a Wi-Fi QR code?", a: "It is safe only if you are happy for anyone who sees it to have the password. The code contains the password in readable form, so avoid showing it publicly for your main network." },
        ],
        tool: { name: "QR Code Generator", href: "/tools/qr-code-generator", blurb: "Create QR codes for links, Wi-Fi, contacts, email, SMS and phone numbers, and download them as PNG or SVG." },
        related: ["how-to-resize-images-without-losing-quality", "do-browser-based-tools-upload-your-files"],
    },
    {
        slug: "how-to-convert-markdown-to-html",
        title: "How to Convert Markdown to HTML (Free, with Live Preview)",
        excerpt: "Learn the key Markdown syntax, how to convert it to clean HTML with a live preview, the mistakes to avoid, and what a real test produced.",
        description: "Learn how to convert Markdown to clean HTML: key syntax, step-by-step use of a free live-preview converter, common mistakes, and a real test.",
        quickAnswer: "Markdown is plain text with simple symbols, and converting it to HTML turns those symbols into tags a browser can display. Paste your Markdown into a converter, check the live preview, then copy the generated HTML.",
        category: "Tutorials",
        date: "2026-11-29",
        updated: "2026-11-30",
        readTime: "7 min read",
        takeaways: [
            "Markdown is plain text with simple symbols, and a converter turns it into HTML that browsers, CMSs and email templates can display.",
            "Blank lines between blocks, a correct table separator row and consistent list indentation fix most conversion problems.",
            "Check the preview and the generated HTML before you publish, and keep sanitizing content you publish on your own site.",
            "Our test converted a short README-style note with a list, task list, table and code block into about 1.0 KB of HTML."
        ],
        sections: [
            {
                id: "what-and-why",
                heading: "What Markdown is, and why you convert it to HTML",
                body: [
                    "Markdown is a way of writing formatted text using ordinary characters. A hash at the start of a line makes a heading, asterisks around a word make it bold, and a dash starts a list item. It was created by John Gruber in 2004, with help from Aaron Swartz, and it became the standard for README files, developer documentation, static-site blogs and many note-taking apps because the source stays readable as plain text.",
                    "Browsers cannot display Markdown directly. They display HTML. Converting Markdown to HTML lets you write quickly in a simple format and still publish to web pages, email templates, content management systems and apps that expect HTML."
                ]
            },
            {
                id: "syntax",
                heading: "The Markdown syntax you will use most",
                body: [
                    "These are the elements most documents rely on, and the HTML each one becomes."
                ],
                bullets: [
                    "Heading: ## Title becomes <h2>Title</h2>. One # gives an h1, two gives an h2, and so on.",
                    "Bold and italic: **bold** becomes <strong>, and *italic* becomes <em>.",
                    "Strikethrough: ~~text~~ becomes <del>text</del>.",
                    "Link: [text](https://example.com) becomes an <a href> element.",
                    "Image: ![alt text](image.png) becomes an <img> element, and the text in the brackets is the alternative text.",
                    "Inline code: text between single backticks becomes <code>.",
                    "Code block: text between triple backticks becomes <pre><code>, and a language name after the opening backticks adds a language class.",
                    "Quote: a > at the start of a line becomes <blockquote>.",
                    "Lists: a dash or number at the start of a line makes a bulleted or numbered list, and indented items become nested lists.",
                    "Task list: - [x] done and - [ ] to do become list items with a checkbox.",
                    "Table: rows separated by pipes, with a separator row of dashes, become a <table>."
                ]
            },
            {
                id: "step-by-step",
                heading: "Step by step: converting Markdown with the ProTools Hub converter",
                body: [
                    "The free [Markdown to HTML converter](/tools/markdown-to-html) runs in your browser and shows a live preview as you type. You can follow along with your own text."
                ],
                bullets: [
                    "Type or paste your Markdown into the input box, upload a .md file, or click Load Sample to start from an example.",
                    "Open the Preview tab to see how the content will look.",
                    "Choose your options: open links in a new tab, add IDs to headings, or wrap the output in a full HTML document.",
                    "Switch to the HTML code tab to read the generated markup.",
                    "Click Copy HTML to paste it straight into your page, or Download to save it as an .html file. Clear empties the input box."
                ]
            },
            {
                id: "options",
                heading: "What the options do",
                body: [
                    "Open links in a new tab adds target and rel attributes to every link, which is useful for documentation where you want readers to keep your page open. Add heading IDs gives each heading a URL-friendly id, so you can link to a section directly with a fragment such as #installation. Full HTML document wraps the output in a complete page with a doctype, head and body, which you can save and open as an .html file. Leave it off when you only need the snippet to paste into an existing page."
                ]
            },
            {
                id: "what-we-tested",
                heading: "What we tested: a README-style note",
                body: [
                    "To check this guide we pasted a short note of 78 words and 415 characters into the converter. It contained a heading, a paragraph with bold, italic, strikethrough and inline code, a checklist, a numbered list with a nested bulleted list, a blockquote, a two-column table, a fenced code block and one link. We left Open links in new tab on and the other options off.",
                    "The Preview tab showed the heading, the formatted paragraph, a checklist with checkboxes, and the numbered steps with their nested items. The HTML code tab showed clean, readable markup: an h1 and h2 headings, a paragraph using strong, em, del and code, list items with disabled checkbox inputs for the task list, an ordered list with a nested unordered list, a blockquote and the start of a table with a thead.",
                    "The counters under the editor reported 3 headings, 1 link, 0 images, 1 code block and 1 table, with an HTML size of 1.0 KB. Those numbers match what we typed. We did not inspect every line of the output, and we did not test the unusual cases covered in the limits section below in this run. It was one short sample, so it shows the conversion works as described and does not prove how it handles every document."
                ]
            },
            {
                id: "mistakes",
                heading: "Common Markdown mistakes that break the output",
                body: [
                    "Most conversion problems come from a handful of habits."
                ],
                bullets: [
                    "No blank line between blocks. Put an empty line between paragraphs, headings, lists, tables and code blocks so they are read as separate pieces.",
                    "Inconsistent list indentation. Indent nested items consistently, usually with two or four spaces, or they may not nest.",
                    "A table without a separator row. The second row of dashes, such as | --- | --- |, is what makes the first row a header.",
                    "Unclosed code fences. Every opening set of triple backticks needs a matching closing set, or the rest of the document becomes code.",
                    "Special characters. To show a literal asterisk or underscore instead of formatting, put a backslash in front of it.",
                    "Line breaks. End a line with two spaces and press Enter to force a line break inside a paragraph. A blank line starts a new paragraph."
                ]
            },
            {
                id: "security",
                heading: "Is the generated HTML safe to publish?",
                body: [
                    "The converter escapes any raw HTML you type, so a tag such as a script element is shown as text instead of running. It also allows only safe link and image addresses (http, https, mailto, relative paths and anchors), and the preview runs in a sandboxed frame. That reduces the risk of script injection through Markdown.",
                    "It is still good practice to keep your own site's security measures in place. If you accept Markdown from other people and publish it on your site, sanitize the final HTML on your server too, because you cannot rely on any single tool to protect your pages."
                ]
            },
            {
                id: "limits",
                heading: "What the converter does not support",
                body: [
                    "The converter follows common Markdown rules and the GitHub-style extensions for tables, task lists and strikethrough. Features that go beyond that are not supported, such as footnotes, math formulas, definition lists, indented code blocks and embedded raw HTML, which is escaped on purpose. Very unusual edge cases may also render slightly differently from other converters, so preview anything important before you publish it."
                ]
            }
        ],
        faqs: [
            {
                q: "What is the difference between Markdown and HTML?",
                a: "Markdown is a simple, readable shorthand for formatting. HTML is the markup language browsers actually display. A converter turns the first into the second."
            },
            {
                q: "Can I convert a Markdown file instead of typing?",
                a: "Yes. Use Upload .md to load a Markdown file of up to 1 MB, check the preview, then copy or download the HTML."
            },
            {
                q: "How do I make a line break inside a paragraph?",
                a: "End the line with two spaces and press Enter. A blank line starts a new paragraph."
            },
            {
                q: "Why does my table show as plain text?",
                a: "A table needs a separator row of dashes under the header row, such as | --- | --- |, and a blank line before it."
            },
            {
                q: "Is my text uploaded to a server?",
                a: "The conversion runs in your browser. The site itself uses analytics and advertising scripts, as explained in our Privacy Policy."
            }
        ],
        tool: {
            name: "Markdown to HTML",
            href: "/tools/markdown-to-html",
            blurb: "Write Markdown, see a live preview, and copy or download clean HTML in your browser."
        },
        related: [
            "do-browser-based-tools-upload-your-files",
            "how-extractive-text-summarization-works"
        ]
    },
    {
        slug: "how-to-fix-invalid-json-errors",
        title: "How to Format and Fix Invalid JSON (Free JSON Formatter)",
        excerpt: "Learn how to format, validate and minify JSON, what the most common syntax errors look like, and how to fix them, using real error messages from our tests.",
        description: "Format, validate and minify JSON, and fix the most common errors: trailing commas, single quotes and missing braces, with real error messages from a test.",
        quickAnswer: "JSON is strict: keys and strings need double quotes, trailing commas are not allowed, and every bracket must be closed. A validator reports the line and column where parsing failed, but the real mistake is often just before that spot.",
        category: "Tutorials",
        date: "2026-11-29",
        updated: "2026-12-26",
        readTime: "7 min read",
        takeaways: [
            "JSON is strict: keys need double quotes, there are no trailing commas, and every bracket must be closed.",
            "A validator that reports a line and column helps, but the reported spot is where the parser gave up, so also check the text just before it.",
            "Formatting adds whitespace for people to read; minifying removes it to save bytes. The data itself does not change.",
            "In our test, a 67-character sample became 97 characters when formatted with two-space indentation."
        ],
        sections: [
            {
                id: "what-is-json",
                heading: "What JSON is and why it is so strict",
                body: [
                    "JSON (JavaScript Object Notation) is a text format for storing and exchanging data. APIs return it, configuration files use it, and apps save settings in it. It is built from objects in curly braces, arrays in square brackets, strings, numbers, true, false and null.",
                    "JSON looks like a JavaScript object, but the rules are tighter. Programs that read it expect it to match the specification exactly, so one stray comma can make the whole document unreadable. That is why a validator is a useful everyday tool."
                ]
            },
            {
                id: "format-minify",
                heading: "Formatting, validating and minifying: what each does",
                body: [
                    "The free [JSON Formatter & Validator](/tools/json-formatter) runs in your browser and offers these actions."
                ],
                bullets: [
                    "Format JSON adds line breaks and indentation so the structure is easy to read. You can choose 2 spaces, 4 spaces or a tab.",
                    "Minify removes all unnecessary whitespace so the text is as small as possible, which is handy for configuration values and network payloads.",
                    "Validate checks the syntax and tells you whether the JSON is valid.",
                    "Sort keys A-Z orders object keys alphabetically, which makes two documents easier to compare.",
                    "Load Sample, Upload .json and Clear help you get content in and out. Use as input, Download and Copy work on the result."
                ]
            },
            {
                id: "what-we-tested",
                heading: "What we tested: valid JSON",
                body: [
                    "We pasted a small valid document into the tool. It was 67 characters long. After clicking Format JSON with 2-space indentation, the tool reported that the JSON was valid and formatted successfully, and the output grew to 97 characters across 9 lines. That is expected, because indentation and line breaks add whitespace. We checked those figures independently, and they match.",
                    "The tool also showed a summary of the structure: 4 keys, a maximum depth of 3, 1 object, 1 array, 3 strings, 1 number, 1 boolean and no nulls. This is a quick way to confirm that a document contains what you expect.",
                    "Clicking Minify on the same kind of sample reported that the JSON was minified successfully. Our sample was already compact, so the output matched the input. This was a single small example, so treat it as a demonstration of how the tool behaves and not as a performance measurement."
                ]
            },
            {
                id: "errors",
                images: [
                    { src: "/blog/json-error-trailing-comma.webp", width: 1034, height: 691, alt: "JSON tool error message for a trailing comma", caption: "Trailing comma: the tool reports the error at position 16." },
                    { src: "/blog/json-error-single-quotes.webp", width: 1047, height: 699, alt: "JSON tool error message for single-quoted keys", caption: "Single quotes: the parser stops at the first single quote." },
                    { src: "/blog/json-error-missing-brace.webp", width: 1045, height: 626, alt: "JSON tool error message for a missing closing brace", caption: "Missing closing brace: the error points to the end of the text." },
                ],
                heading: "What we tested: three common mistakes and the real error messages",
                body: [
                    "Most JSON problems come from a few habits carried over from JavaScript or from hand editing. We tried three of them and recorded exactly what the tool reported."
                ],
                bullets: [
                    "Trailing comma. We entered {\"a\": 1, \"b\": 2,} (17 characters). The tool reported: Expected double-quoted property name in JSON at position 16 (line 1 column 17), with the note Problem near line 1, column 17. Position 16 is the closing brace, the place where the parser expected another key after the comma. The fix is to delete the comma after the last item.",
                    "Single quotes. We entered {'a': 1} (8 characters). The tool reported: Expected property name or '}' in JSON at position 1 (line 1 column 2). The parser stopped at the first single quote, because JSON requires double quotes around keys and strings. The fix is to replace every single quote with a double quote.",
                    "Missing closing brace. We entered {\"a\": 1, \"b\": [1, 2] (20 characters). The tool reported: Expected ',' or '}' after property value in JSON at position 20 (line 1 column 21). Position 20 is the end of the text, which is where the parser realized the object was never closed. The fix is to add the missing }."
                ]
            },
            {
                id: "reading-errors",
                heading: "How to read an error message",
                body: [
                    "All three messages gave a character position and a line and column, and the tool added a reminder to check that spot and the line just before it. That reminder matters. The position is where the parser noticed the problem, which is not always where you made the mistake. The missing brace is the clearest example: the error points to the end of the text, but the real mistake is the object that was never closed.",
                    "The wording of the first part of each message comes from the browser's own JSON parser, so it may differ slightly between browsers. The line and column help you jump to the right area, and then you read nearby text for the cause."
                ]
            },
            {
                id: "common-mistakes",
                heading: "Other mistakes to look for",
                body: [
                    "Beyond the three we tested, these are frequent causes of invalid JSON."
                ],
                bullets: [
                    "Unquoted keys, such as {a: 1}. Keys must be in double quotes.",
                    "Comments. JSON does not allow // or /* */ comments.",
                    "Missing commas between items, or a comma where none belongs.",
                    "Values that are not allowed, such as undefined, NaN or a function.",
                    "Unescaped characters inside strings, such as a raw line break or a backslash that is not part of a valid escape.",
                    "Copying JSON from a document editor that replaced straight quotes with curly quotes."
                ]
            },
            {
                id: "workflow",
                heading: "A simple workflow for fixing broken JSON",
                body: [
                    "When a document will not parse, work through it in this order."
                ],
                bullets: [
                    "Paste the text into the formatter and click Validate or Format JSON.",
                    "Read the line and column, then look at that spot and the line before it.",
                    "Fix one problem at a time and validate again, because a later error can be hidden behind an earlier one.",
                    "When it is valid, format it with your preferred indentation to review the structure.",
                    "Minify it if you need the compact version, then copy or download the result.",
                    "Writing structured data for a web page? JSON-LD is ordinary JSON, so the same rules apply. The [JSON-LD Schema Generator](/tools/json-schema-generator) builds the markup, and you can paste it here to check it is valid before you publish."
                ]
            },
            {
                id: "privacy",
                heading: "A note on privacy",
                body: [
                    "The JSON Formatter processes text in your browser. Even so, avoid pasting secrets such as API keys, passwords or personal data into any online tool unless you are comfortable with that. Replace sensitive values with placeholders first. Our Privacy Policy explains what the site itself collects, including analytics and advertising scripts. To learn how to check what a browser tool does with your data, read [do browser-based tools upload your files](/blog/do-browser-based-tools-upload-your-files)."
                ]
            }
        ],
        faqs: [
            {
                q: "What is the difference between formatting and minifying JSON?",
                a: "Formatting adds indentation and line breaks for readability. Minifying removes them to make the text smaller. The data stays the same."
            },
            {
                q: "Why does JSON not allow a trailing comma?",
                a: "The JSON specification does not permit a comma after the last item. Many programming languages accept it, which is why it is such a common mistake."
            },
            {
                q: "Why does the error point to the end of my text?",
                a: "Usually because something was never closed, such as a brace or bracket. The parser only notices at the end that it expected more."
            },
            {
                q: "Can I use single quotes in JSON?",
                a: "No. Keys and strings must use double quotes."
            },
            {
                q: "Does it change my data when I format it?",
                a: "Formatting changes whitespace only. If you turn on Sort keys A-Z, the order of keys changes, but the values stay the same."
            }
        ],
        tool: {
            name: "JSON Formatter & Validator",
            href: "/tools/json-formatter",
            blurb: "Format, validate and minify JSON in your browser, with line and column numbers for syntax errors."
        },
        related: [
            "unexpected-token-in-json-error-explained",
            "do-browser-based-tools-upload-your-files"
        ]
    },
    {
        slug: "how-to-create-a-strong-password",
        title: "How to Create a Strong Password: Passwords vs Passphrases",
        excerpt: "What makes a password strong, when a passphrase is better, and what a real test of our generator showed for a 17-character password and a 5-word passphrase.",
        description: "Learn what makes a password strong, how passwords and passphrases compare, and how to generate one safely, with real strength readings from a test.",
        quickAnswer: "A strong password is long, random and unique to each account. Generate it with a secure random generator, keep it in a password manager and turn on two-factor authentication. A passphrase is easier to remember but needs enough words to be strong.",
        category: "Security",
        date: "2026-11-30",
        updated: "2026-12-26",
        readTime: "7 min read",
        takeaways: [
            "Length and randomness matter more than clever substitutions. A long, randomly generated password beats a short one with symbols swapped in for letters.",
            "Use a different password for every account and store them in a password manager.",
            "Passphrases are easier to remember, but they need enough words to be strong. In our test, a 5-word passphrase was rated only Fair.",
            "Turn on two-factor authentication for important accounts, because even a strong password can be stolen or phished."
        ],
        sections: [
            {
                id: "what-makes-strong",
                heading: "What makes a password strong",
                body: [
                    "A strong password is hard for an attacker to guess, whether they try common choices first or test every possible combination. Three things decide that: length, randomness and uniqueness.",
                    "Length matters because each added character multiplies the number of possible passwords. Randomness matters because people are predictable. We start with a name or a favorite word, capitalize the first letter and add a number at the end, and attackers try exactly those patterns first. Uniqueness matters because a leak from one site exposes every other account that shares the password."
                ]
            },
            {
                id: "entropy",
                heading: "Entropy: how password strength is measured",
                body: [
                    "Strength is often described in bits of entropy. Each extra bit doubles the number of guesses an attacker would need. A randomly generated password gets its entropy from the size of the character set and the number of characters, so adding length or adding character types both raise it.",
                    "Entropy figures are only meaningful for passwords that were chosen at random. A password you made up yourself, such as a pet's name with a year, can be far weaker than its length suggests, because attackers guess common patterns before random ones. The crack-time estimates shown by any tool also depend on an assumed guessing speed, so treat them as a rough comparison and not a promise."
                ]
            },
            {
                id: "what-we-tested",
                images: [
                    { src: "/blog/password-generator-17-characters.webp", width: 1093, height: 707, alt: "Password generator showing a 17-character password rated Very strong", caption: "Password mode, 17 characters, all character types on. This password was generated for the test and is not used anywhere." },
                    { src: "/blog/passphrase-generator-5-words.webp", width: 1043, height: 635, alt: "Password generator in passphrase mode with 5 words rated Fair", caption: "Passphrase mode, 5 words with a number added: rated Fair by the tool. Generated for the test only." },
                ],
                heading: "What we tested: a random password and a passphrase",
                body: [
                    "We tried the free [Strong Password Generator](/tools/password-generator) in two modes. These examples were generated only for this test and are not used anywhere.",
                    "Password mode, 17 characters, with uppercase letters, lowercase letters, numbers and symbols all turned on and the two exclusion options off. The tool rated it Very strong, with an entropy of 110 bits and an estimated crack time of longer than the age of the universe, assuming 10 billion guesses per second. The length slider runs from 8 to 64 characters and marks 16 as recommended.",
                    "Passphrase mode, with 5 words, a hyphen separator, capitalized words and a number from 0 to 99 added at the end. The tool rated it Fair, with an entropy of 45 bits and an estimated crack time of 31 minutes at the same assumed speed.",
                    "That comparison is the main lesson. A passphrase looks long and friendly, but five words from a limited word list can still be weak by the tool's own measure. We did not test other word counts or the PIN mode in this run, so we cannot say how much stronger a longer passphrase would be here. The tool's own strength reading is the right guide: raise the number of words until it reports a strong result."
                ]
            },
            {
                id: "password-vs-passphrase",
                heading: "Password or passphrase: which should you use?",
                body: [
                    "Both can be strong, and they suit different jobs."
                ],
                bullets: [
                    "Use a long random password for accounts stored in a password manager. You never need to remember it, so make it long and random.",
                    "Use a passphrase for the few secrets you must type from memory, such as your password manager's master password or a device login. Use more words than feels necessary and check the strength reading.",
                    "Use a PIN only where a site or device requires digits, and use the longest length it allows.",
                    "Do not use personal details such as names, birthdays or favorite teams, even inside a passphrase."
                ]
            },
            {
                id: "options",
                heading: "What the generator's options do",
                body: [
                    "In Password mode you choose the length, which character types to include, and how many passwords to generate at once. Two extra options help with practical problems. Exclude similar characters skips look-alikes such as i, l, 1, L, o and O, which helps if you ever have to read a password aloud or type it by hand. Exclude ambiguous symbols skips brackets, slashes, quotes and similar punctuation that some systems handle badly.",
                    "Some websites reject certain symbols or limit the length. If a site refuses a generated password, turn off the options it does not accept and generate a new one, and keep the length as high as it allows. Every option you turn off shrinks the pool of characters, so lengthen the password to compensate."
                ]
            },
            {
                id: "how-generated",
                heading: "How the generator creates passwords",
                body: [
                    "The tool runs in your browser and uses the browser's secure random number generator, the same source used for cryptography, instead of the weaker Math.random function. It states on the page that nothing leaves your device. As with any online tool, we still recommend using a password manager's built-in generator for your real accounts, because it can save the result straight into your vault without you copying it anywhere. You can check how any browser tool handles data with our guide to [whether browser-based tools upload your files](/blog/do-browser-based-tools-upload-your-files)."
                ]
            },
            {
                id: "habits",
                heading: "Habits that matter as much as the password",
                body: [
                    "A strong password only helps if you also handle it well."
                ],
                bullets: [
                    "Never reuse a password across accounts.",
                    "Store passwords in a reputable password manager instead of a notes file or a sticky note.",
                    "Turn on two-factor authentication for email, banking and any account that can reset others.",
                    "Change a password right away if a service reports a breach or you see sign-in activity you do not recognize.",
                    "Be careful with links in messages that ask you to sign in. A phishing page can capture even the strongest password."
                ]
            }
        ],
        faqs: [
            {
                q: "How long should a password be?",
                a: "The generator marks 16 characters as recommended, and longer is better when the site allows it. Random characters matter more than clever patterns."
            },
            {
                q: "Are passphrases safer than passwords?",
                a: "Not automatically. A passphrase is easier to remember, but it needs enough random words to be strong. In our test, a 5-word passphrase was rated Fair."
            },
            {
                q: "Is it safe to use an online password generator?",
                a: "This one runs in your browser and says nothing leaves your device, but the safest habit is to generate real passwords with your password manager and never reuse a password you saw in an article or screenshot."
            },
            {
                q: "Do I need symbols in my password?",
                a: "Symbols increase the pool of characters, but length matters more. If a site rejects symbols, use a longer password with letters and numbers."
            },
            {
                q: "Should I change my passwords regularly?",
                a: "Change them when there is a reason, such as a breach or suspicious activity. Using unique, strong passwords plus two-factor authentication is more important than changing them on a schedule."
            }
        ],
        tool: {
            name: "Password Generator",
            href: "/tools/password-generator",
            blurb: "Generate random passwords, passphrases and PINs in your browser, with a live strength reading."
        },
        related: [
            "do-browser-based-tools-upload-your-files",
            "how-to-fix-invalid-json-errors"
        ]
    },
    {
        slug: "how-to-upscale-images-in-your-browser",
        title: "How to Upscale an Image in Your Browser (and What to Expect)",
        excerpt: "What image upscaling can and cannot do, how to enlarge a picture up to 4x in your browser, and what our two real tests showed about size, format and file weight.",
        description: "Learn how to enlarge an image up to 4x in your browser, what upscaling cannot fix, and how PNG output affects file size, with two real test results.",
        quickAnswer: "Upscaling enlarges an image by estimating new pixels from existing ones, so the picture becomes bigger and smoother but does not regain lost detail. The enlarged file is also much heavier, especially when saved as PNG.",
        category: "Tutorials",
        date: "2026-11-30",
        updated: "2026-12-26",
        readTime: "7 min read",
        takeaways: [
            "Upscaling makes an image bigger by estimating new pixels from the old ones. It does not recover detail that was never captured.",
            "A bigger image is a much bigger file. In our tests, a 2x enlargement went from 118.2 KB to 3.10 MB, and a 4x enlargement went from 11.5 KB to 1.11 MB as PNG.",
            "Start from the best original you have, upscale once, and choose the output format that fits the job.",
            "Light sharpening helps with the softness that enlarging causes, and you should compare the result at full size before you download it."
        ],
        sections: [
            {
                id: "what-upscaling-is",
                heading: "What image upscaling is, and what it is not",
                body: [
                    "A digital image is a grid of pixels. To make it larger, software has to create pixels that were never in the original, and it does that by estimating each new pixel from its neighbours. This is called resampling or interpolation. The result has more pixels and a larger size on screen, and the picture usually looks softer, because the new pixels are averages and not captured detail.",
                    "That is the honest limit of any simple upscaler. The ProTools Hub Image Upscaler enlarges images with smooth resampling and offers optional sharpening, all in your browser. It is not an AI tool that invents plausible detail. If a face is blurry or a line of text is unreadable in the original, a larger version will show the same blur at a bigger size."
                ]
            },
            {
                id: "when-useful",
                heading: "When enlarging an image is useful",
                body: [
                    "Upscaling is a practical fix in several everyday situations."
                ],
                bullets: [
                    "A logo or graphic that is slightly too small for a banner, a slide or a form that asks for a minimum size.",
                    "A screenshot you need to place in a document at a larger width without it looking pixelated at the edges.",
                    "A small product or profile image that a platform requires at a minimum number of pixels.",
                    "A rough print preview, where you want to see how an image will behave at a bigger size before you find a better source."
                ]
            },
            {
                id: "when-not",
                heading: "When it will not help",
                body: [
                    "Heavily compressed or very low-resolution photos will not gain real detail. Text that is already illegible will not become readable. If you can get the original file, such as the full-size photo from the camera or the vector version of a logo, use that instead. A vector logo (SVG) can be scaled to any size with no loss at all, which no pixel-based upscaler can match. If you only need a smaller image, see [how to resize images without losing quality](/blog/how-to-resize-images-without-losing-quality)."
                ]
            },
            {
                id: "step-by-step",
                heading: "Step by step: enlarging an image",
                body: [
                    "The steps are the same for photos, screenshots and logos."
                ],
                bullets: [
                    "Open the Image Upscaler and add your image. The file name, size and pixel dimensions appear at the top.",
                    "Choose the upscale amount: 2x, 3x, 4x or a custom value. The output size in pixels is shown before you start.",
                    "Choose the output format: PNG, JPEG or WebP. PNG is lossless and keeps transparency, but its files are larger.",
                    "Choose the edge sharpening level: Off, Low, Medium or High. The page notes that Low suits photos, and High suits logos and line art.",
                    "Click Upscale, then drag the comparison slider to inspect the original against the enlarged version.",
                    "Click Download, or Re-run with different settings."
                ]
            },
            {
                id: "what-we-tested",
                images: [
                    { src: "/blog/image-upscaler-2x-screenshot.webp", width: 587, height: 733, alt: "Image upscaler result for a web page screenshot enlarged 2x", caption: "Test 1: the web page screenshot enlarged 2x." },
                    { src: "/blog/image-upscaler-4x-logo.webp", width: 565, height: 739, alt: "Image upscaler result for a logo enlarged 4x", caption: "Test 2: the logo enlarged 4x." },
                ],
                heading: "What we tested: a web page screenshot and a logo",
                body: [
                    "We ran two real images through the tool. Both used PNG output and Low sharpening, and the tool processed them in the browser.",
                    "Test 1 was a screenshot of a web page, 1200 x 2292 pixels and 118.2 KB. At 2x, the tool produced 2400 x 4584 pixels. The result was 3.10 MB as PNG, which is roughly 27 times the original file size.",
                    "Test 2 was a logo saved as a JPEG, 704 x 384 pixels and 11.5 KB. At 4x, the tool produced 2816 x 1536 pixels. The result was 1.11 MB as PNG, roughly 99 times the original file size.",
                    "The numbers make the main trade-off clear. A 2x enlargement has four times as many pixels, and a 4x enlargement has sixteen times as many. A lossless PNG stores all of them, so the file grows far faster than the picture's dimensions. The small logo is the extreme case, because a tiny, heavily compressed JPEG is turned into a large lossless file.",
                    "We are not claiming how much sharper the results looked. Our screenshots capture the comparison slider at its midpoint, and judging fine detail from a small screenshot would not be reliable, so look at your own image at 100% zoom with the slider. We also did not test the Off, Medium and High sharpening levels, the 3x and custom amounts, or the JPEG and WebP outputs in this run."
                ]
            },
            {
                id: "format",
                heading: "Choosing PNG, JPEG or WebP",
                body: [
                    "The 99 times larger logo file shows why the format matters. PNG is the safest choice when you need transparency or perfectly lossless output, such as for a logo with a transparent background. For photos and screenshots that will be shown on a web page, JPEG or WebP will normally give a much smaller file for the same pixel size, at the cost of some lossy compression.",
                    "If you plan to use the enlarged image on a website, a practical approach is to upscale to the size you need, then compare the formats and keep the smallest one that still looks right. Our article on [how local image compression speeds up SEO](/blog/how-local-image-compression-speeds-up-seo) explains how file weight affects page speed. Try it yourself with the free [Image Upscaler](/tools/image-upscaler) and compare formats on your own picture."
                ]
            },
            {
                id: "sharpening",
                heading: "How sharpening works, and when to avoid it",
                body: [
                    "Enlarging softens an image, so the tool offers edge sharpening, which increases contrast along edges to make them look crisper. Low is a gentle choice for photos. Higher levels suit flat graphics with hard edges, such as logos and line art, but too much sharpening can add bright halos around edges and exaggerate noise or compression artifacts in photos. If the enlarged result looks harsh, run it again at a lower level."
                ]
            },
            {
                id: "best-practice",
                heading: "Habits that give better results",
                body: [
                    "A few simple rules avoid most disappointment."
                ],
                bullets: [
                    "Start from the largest, cleanest original you have, not from a copy that was already compressed or screenshotted.",
                    "Upscale once, by the amount you need. Enlarging an already enlarged image compounds the softness.",
                    "Do not enlarge more than necessary. A bigger output is a heavier file and may be slow to open on low-memory devices.",
                    "Check the result at 100% zoom and keep the original in case you need to start again."
                ]
            }
        ],
        faqs: [
            {
                q: "Does upscaling add real detail to my image?",
                a: "No. It estimates new pixels from existing ones, so the image becomes larger and smoother, but it does not recover detail that was never captured."
            },
            {
                q: "Why is the enlarged file so much bigger?",
                a: "The enlarged image has many more pixels, and PNG stores them without loss. In our tests, a 2x enlargement grew from 118.2 KB to 3.10 MB."
            },
            {
                q: "How far can I enlarge an image?",
                a: "The tool offers 2x, 3x, 4x and a custom amount. The further you go, the softer the result looks, so enlarge only as much as you need."
            },
            {
                q: "Are my images uploaded to a server?",
                a: "The tool says it processes images in your browser and that they stay on your device. The site itself uses analytics and advertising scripts, as described in our Privacy Policy."
            },
            {
                q: "Is this the same as an AI upscaler?",
                a: "No. It uses smooth resampling with optional sharpening. It does not generate new detail the way AI-based tools attempt to."
            }
        ],
        tool: {
            name: "Image Upscaler",
            href: "/tools/image-upscaler",
            blurb: "Enlarge photos and graphics up to 4x in your browser, with optional sharpening and a before/after slider."
        },
        related: [
            "how-to-resize-images-without-losing-quality",
            "how-local-image-compression-speeds-up-seo"
        ]
    },
    {
        slug: "how-to-make-glassmorphism-css-card",
        title: "How to Make a Glassmorphism Card with CSS (Copy-Paste Code)",
        excerpt: "What the frosted-glass effect is, what each line of its CSS does, how to build it with a live-preview generator, and the mistakes that make it unreadable.",
        description: "Learn how to create a glassmorphism (frosted glass) card in CSS with backdrop-filter, copy the code, and avoid contrast, support and performance problems.",
        quickAnswer: "Glassmorphism is a frosted-glass effect made with a semi-transparent background and backdrop-filter: blur(). It only shows over a colourful or detailed background, needs enough text contrast, and should have a fallback for browsers that lack support.",
        category: "Tutorials",
        date: "2026-11-30",
        updated: "2026-12-26",
        readTime: "7 min read",
        takeaways: [
            "Glassmorphism is a semi-transparent surface that blurs whatever sits behind it, created mainly with the backdrop-filter property.",
            "The effect only shows when there is something colourful or detailed behind the card. On a flat background it just looks like a pale box.",
            "Check text contrast, keep a solid fallback for browsers without backdrop-filter, and use blur sparingly because it costs performance.",
            "Our test with default settings produced six CSS declarations that you can copy and adjust."
        ],
        sections: [
            {
                id: "what-is",
                heading: "What glassmorphism is",
                body: [
                    "Glassmorphism is a user interface style that makes a card, panel or button look like frosted glass. The surface is partly transparent, the background behind it appears blurred, and a thin light border and soft shadow separate it from the page. It became popular in app and dashboard design because it adds depth without heavy graphics.",
                    "In CSS, the effect comes from a small group of properties. The key one is backdrop-filter, which applies a blur or colour effect to whatever is behind an element, not to the element's own content."
                ]
            },
            {
                id: "what-we-tested",
                images: [
                    { src: "/blog/glassmorphism-generator-css.webp", width: 1100, height: 655, alt: "Glassmorphism generator with the CSS tab open showing the generated code", caption: "The CSS tab with the default settings." },
                    { src: "/blog/glassmorphism-generator-html.webp", width: 1185, height: 766, alt: "Glassmorphism generator with the HTML tab open showing the generated markup", caption: "The HTML tab for the same card." },
                ],
                heading: "What we tested: the default frosted card",
                body: [
                    "We used the free Glassmorphism Generator, which is part of a larger CSS generator suite. It shows a live preview of a card over a colourful background of purple, blue, orange and pink shapes, with presets named Frosted light, Dark glass, Subtle and Heavy blur. We left it on its default settings: a white glass tint at 25% opacity, a 12px blur, 180% saturation, a 20px corner radius and a white border colour.",
                    "The CSS tab produced this code for a class named element: a background of rgba(255, 255, 255, 0.25); a backdrop-filter of blur(12px) saturate(180%) and the same value with the -webkit- prefix; a border-radius of 20px; a border of 1px solid rgba(255, 255, 255, 0.3); and a box-shadow of 0 8px 32px rgba(0, 0, 0, 0.2). The HTML tab produced a div with the class element containing an h3 and a paragraph.",
                    "We did not test the four presets, other values or the other generators in the suite in this run, so the explanations below describe the default output only."
                ]
            },
            {
                id: "line-by-line",
                heading: "What each line of the CSS does",
                body: [
                    "Here is the default output, one property at a time."
                ],
                bullets: [
                    "background: rgba(255, 255, 255, 0.25) paints a white layer at 25% opacity. This is the glass tint, and it is what lets the background show through.",
                    "backdrop-filter: blur(12px) saturate(180%) blurs what is behind the card by 12 pixels and boosts its colours, so the frosted area looks vivid and not washed out.",
                    "-webkit-backdrop-filter repeats the same effect with a prefix. Some Safari versions need it, and keeping both costs nothing.",
                    "border-radius: 20px rounds the corners.",
                    "border: 1px solid rgba(255, 255, 255, 0.3) draws a thin, light edge that catches the eye like the edge of real glass.",
                    "box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2) adds a soft shadow below the card to lift it from the background."
                ]
            },
            {
                id: "step-by-step",
                heading: "Step by step: building your card",
                body: [
                    "Here is how to use the generator. Open the free [Glassmorphism Generator](/tools/glassmorphism-generator) to follow along."
                ],
                bullets: [
                    "Open the Glassmorphism Generator and pick it from the Effects list on the left, or start from a preset.",
                    "Adjust the settings: glass tint, tint opacity, blur, saturation, corner radius and border colour. The live preview updates as you move each slider.",
                    "Set the Class field to the name you use in your own stylesheet.",
                    "Open the CSS tab and click Copy CSS, then open the HTML tab and click Copy HTML for the matching markup.",
                    "Paste both into your project. Remember to put the card on top of a background with colour or an image, or the blur has nothing to show.",
                    "Need text to fill the card while you judge the design? Generate some with the [Lorem Ipsum Generator](/tools/lorem-ipsum-generator), and swap in your real copy before you publish."
                ]
            },
            {
                id: "background",
                heading: "Why the background matters",
                body: [
                    "Backdrop blur blurs what is behind the element. If the page behind it is a flat colour, there is nothing to blur, and the card simply looks like a faintly tinted rectangle. The effect works best over gradients, photos or shapes with several colours, as in the generator's preview. When you test your design, look at it over the real background it will use."
                ]
            },
            {
                id: "mistakes",
                heading: "Common mistakes to avoid",
                body: [
                    "Most problems with this style come from the same few causes."
                ],
                bullets: [
                    "Poor text contrast. Text over a translucent, blurred layer can be hard to read when the colours behind it change. Check contrast against the WCAG guideline of 4.5:1 for normal text, and raise the tint opacity or use darker text if needed.",
                    "Too much blur on large areas. Blurring is computed by the browser every time the content behind it changes, so a big blurred panel can feel sluggish on low-powered devices. Use a modest blur and keep glass areas small.",
                    "No fallback. If a browser does not support backdrop-filter, the card will be just a pale translucent box. Add a more opaque background inside an @supports not (backdrop-filter: blur(1px)) rule so the text stays readable.",
                    "Overuse. A screen full of glass panels loses the depth that made the effect attractive. Use it for one or two key surfaces."
                ]
            },
            {
                id: "support",
                heading: "Browser support",
                body: [
                    "Current versions of the major browsers support backdrop-filter, but support has not always been universal and older or unprefixed versions behave differently, which is why the generator outputs the -webkit- version as well. Before you rely on the effect for something important, check a current compatibility table such as the one on MDN or Can I use, and test on the browsers your visitors actually use."
                ]
            }
        ],
        faqs: [
            {
                q: "What CSS property creates the frosted glass effect?",
                a: "backdrop-filter, usually with blur(). It blurs whatever is behind the element, and a semi-transparent background colour provides the glass tint."
            },
            {
                q: "Why can I not see any blur on my card?",
                a: "Either there is nothing colourful behind it, or the browser does not support backdrop-filter. Place the card over a gradient or image and check support."
            },
            {
                q: "Do I need the -webkit-backdrop-filter line?",
                a: "It is safest to keep it. It costs nothing and helps with Safari versions that need the prefix."
            },
            {
                q: "Is glassmorphism bad for accessibility?",
                a: "It can be if text contrast is low. Check contrast against the real background and increase the tint opacity or darken the text where needed."
            },
            {
                q: "Does the generator upload my settings?",
                a: "The tool runs in your browser. The site itself uses analytics and advertising scripts, as described in our Privacy Policy."
            }
        ],
        tool: {
            name: "Glassmorphism Generator",
            href: "/tools/glassmorphism-generator",
            blurb: "Adjust blur, tint and borders with a live preview, then copy the CSS and HTML."
        },
        related: [
            "how-to-convert-markdown-to-html",
            "how-to-fix-invalid-json-errors"
        ]
    },
    {
        slug: "how-to-resize-an-image-to-a-specific-size-in-pixels",
        title: "How to Resize an Image to a Specific Size in Pixels (e.g. 1080×1080)",
        excerpt: "How to resize an image to exact pixel dimensions without distorting it: Cover, Contain and Stretch compared on a real 6528×4896 photo, plus the mistake we made during testing.",
        description: "Resize an image to exact pixels like 1080x1080 without squashing it. Cover, Contain and Stretch compared on a real photo, with file sizes and the limits to know.",
        quickAnswer: "To resize an image to an exact size such as 1080×1080, enter the width and height or choose a preset, then pick Cover to crop, Contain to pad or Stretch to distort. Keep the aspect ratio lock on if you only need a smaller version of the same shape.",
        category: "Tutorials",
        date: "2026-12-01",
        updated: "2026-12-05",
        readTime: "7 min read",
        takeaways: [
            "To get an exact size such as 1080×1080, enter the width and height or pick a preset, then choose how the tool should handle a different shape: Cover (crop), Contain (pad) or Stretch (distort).",
            "A 4:3 photo cannot become a square without cropping, padding or distorting it. Cover crops the sides, Contain adds bars, Stretch squeezes the picture.",
            "In our test, a 5.60 MB photo became a 1080×1080 JPEG of roughly 176 to 210 KB, depending on the fit mode. Lowering JPEG quality from 90% to 50% cut one result from 204.8 KB to 72.4 KB.",
            "Typing only a new width while the aspect ratio lock is off leaves the old height in place and distorts the image. Check the output size shown before you click Resize."
        ],
        sections: [
            {
                id: "short-answer",
                heading: "The short answer",
                body: [
                    "To resize an image to an exact size in pixels, open the free [Image Resizer](/tools/image-resizer), load your picture and choose the Pixels tab. Type the width and height you need, or open the Presets tab and pick a ready-made size such as Instagram post (1080 × 1080). If the new shape differs from the original, choose Cover to crop, Contain to pad with a background colour, or Stretch to force the size. Pick JPEG, PNG or WebP, click Resize, and download the result. The image is processed in your browser."
                ]
            },
            {
                id: "why-pixels",
                heading: "Why exact pixel sizes matter",
                body: [
                    "Websites, social platforms and forms often ask for an image of a specific size, and a file that is much larger or a different shape may be rejected, cropped automatically or compressed hard. Setting the pixels yourself lets you decide what is cropped and keeps the file small. Platforms change their recommended sizes from time to time, so check the current guidance for the one you use. These are the presets the tool includes:"
                ],
                bullets: [
                    "Social media: Instagram post 1080 × 1080, Instagram or TikTok story 1080 × 1920, Facebook cover 820 × 312, YouTube thumbnail 1280 × 720, X (Twitter) post image 1600 × 900, LinkedIn banner 1584 × 396.",
                    "Icons: Favicon 32 × 32, Apple touch icon 180 × 180, app or PWA icon 512 × 512.",
                    "Screen sizes: HD 720p 1280 × 720, Full HD 1080p 1920 × 1080, 4K UHD 3840 × 2160."
                ]
            },
            {
                id: "shape-problem",
                heading: "The shape problem: why a photo does not just become a square",
                body: [
                    "Most camera photos are 4:3 or 3:2 rectangles. A square has a different shape, so something has to give. Our test photo was 6528 × 4896 pixels. By simple arithmetic, a square cut from it can be at most 4896 × 4896 pixels, which is 75% of the width. The three fit modes handle the difference in three different ways.",
                    "Cover scales the photo until it fills the whole square and crops the overflow, centred. Contain scales the whole photo to fit inside the square and fills the empty space with a background colour. For our photo that means a picture 1080 wide and 810 high, with 135 pixels of padding above and below. Stretch forces the image into the new shape, which distorts it."
                ]
            },
            {
                id: "what-we-tested",
                heading: "What we tested",
                body: [
                    "We used a real phone photo, 6528 × 4896 pixels and 5.60 MB, and the Instagram post preset (1080 × 1080) with JPEG output at 90% quality. Tested on 1 December 2026 in Chrome on Windows 10. Everything below comes from the tool's result panel."
                ],
                bullets: [
                    "Stretch: 1080 × 1080, 210.1 KB, 96.3% smaller than the original. The whole scene is kept, squeezed into the square.",
                    "Contain: 1080 × 1080, 175.9 KB, 96.9% smaller. The photo sits in the middle with white bars at the top and bottom. The file is smallest here partly because flat white areas compress very well.",
                    "Cover: 1080 × 1080, 204.8 KB, 96.4% smaller. The photo fills the square and the edges are cropped, so people near the sides of the original can be cut off.",
                    "Cover with JPEG quality lowered to 50%: 72.4 KB, 98.7% smaller than the original. That is about a third of the size of the 90% version.",
    "Aspect ratio lock on, width 1080 (tested on 2 December 2026 with a second 6528 × 4896 photo of 8.00 MB): the height showed 810, and the output was a 1080 × 810 JPEG at 90% quality of 195.2 KB, 97.6% smaller. No fit mode was needed because the shape did not change."
                ]
            },
            {
                id: "which-mode",
                heading: "Which fit mode should you choose?",
                body: [
                    "Use Cover when the picture has a clear subject in the middle and you want a full-frame result, as for a profile picture, a thumbnail or an Instagram post. Check where the crop falls, because the crop is centred and cannot be moved. Use Contain when nothing may be cut off, for example a product photo or a document, and pick a background colour that matches the page. Avoid Stretch unless distortion does not matter, because it changes the shape of everything in the picture, including faces and circles.",
                    "If you do not need an exact shape, leave the aspect ratio lock on. The tool then fills in the matching height for you when you type a width, so nothing is cropped or distorted. In our second test, a different 6528 × 4896 photo (8.00 MB) with the lock on and a width of 1080 showed a height of 810 pixels. The result was a 1080 × 810 JPEG of 195.2 KB at 90% quality, 97.6% smaller than the original, and the preview shows the same scene as the original with nothing cropped."
                ]
            },
            {
                id: "our-mistake",
                heading: "A mistake we made during testing",
                body: [
                    "Our first attempts used the Pixels tab, where we typed 1080 in the width box while the aspect ratio lock was off. The height stayed at 4,242 pixels, apparently a leftover from the size the tool proposed for this very large photo, so the tool produced a 1080 × 4242 image: a tall, squeezed strip, not a smaller version of the photo. The result panel showed the wrong size clearly, but it was easy to miss.",
                    "The lesson is simple. When you type only one dimension, either keep the lock on or type both numbers, and always read the output size shown under the fields before you click Resize. After this test we also changed the lock button, so turning the lock back on now recalculates the height from the current width."
                ]
            },
            {
                id: "formats",
                heading: "JPEG, PNG or WebP at the new size",
                body: [
                    "We also exported that same 1080 × 4242 test image in three formats, which is a fair comparison because the pixel size was identical. As PNG it was 5.29 MB, only 5.7% smaller than the 5.60 MB original, because PNG is lossless and keeps every pixel exactly. As JPEG at 50% quality it was 218.1 KB, 96.2% smaller. As WebP at 50% quality it was 98.1% smaller than the original, roughly half the size of the JPEG.",
                    "For photos, JPEG or WebP is almost always the right choice, and PNG is better for screenshots, logos and anything that needs transparency. We did not compare the images pixel by pixel, so look at the result at full size before you publish it. Our guide on [resizing images without losing quality](/blog/how-to-resize-images-without-losing-quality) explains the quality side in more detail."
                ]
            },
            {
                id: "limits",
                heading: "Limits to know about",
                body: [
                    "The resizer limits the longest side of the output to 8,192 pixels. When we entered a width of 9000, the tool showed the message: The longest side is limited to 8,192 pixels. The tool also caps the output at 24 megapixels in total, and its FAQ says the input can be up to 20 MB. These limits keep the browser from running out of memory. The tool also works on one image per upload, not a batch, so to resize several pictures to the same size, note the settings you used (size, fit mode, format and quality) and repeat them for each one. If you need to make a small picture bigger, use the [Image Upscaler](/tools/image-upscaler) and read [how upscaling works](/blog/how-to-upscale-images-in-your-browser) first, because enlarging cannot add detail that was never captured."
                ]
            },
            {
                id: "pixels-vs-dpi",
                heading: "Pixels are not the same as DPI",
                body: [
                    "Pixels are the real dimensions of an image. DPI only describes how large those pixels should be when printed, so changing it does not change how sharp the picture looks on a screen. When a website asks for a size, it means pixels. For print, work out the pixels you need from the print size and the resolution the printer asks for."
                ]
            }
        ],
        faqs: [
            {
                q: "How do I resize an image to exactly 1080×1080?",
                a: "Open the Image Resizer, load the picture, choose the Instagram post preset or type 1080 for both width and height, pick Cover, Contain or Stretch, and click Resize."
            },
            {
                q: "Will resizing to a square distort my photo?",
                a: "Only if you choose Stretch. Cover crops the edges and Contain adds background bars, and both keep the proportions of the picture."
            },
            {
                q: "Why did my image come out tall and thin?",
                a: "The height was left at its old value while the width changed. Keep the aspect ratio lock on, or type both dimensions, and check the output size before resizing."
            },
            {
                q: "Can I resize several images at once?",
                a: "Not in one batch. The Image Resizer processes one image per upload. For several pictures, repeat the steps with the same size, fit mode, format and quality for each one."
            },
            {
                q: "What is the largest size I can resize to?",
                a: "The longest side is limited to 8,192 pixels and the output to 24 megapixels."
            },
            {
                q: "Which format should I choose?",
                a: "JPEG or WebP for photos, because the files are much smaller. PNG for screenshots, logos and transparency."
            }
        ],
        tool: {
            name: "Image Resizer",
            href: "/tools/image-resizer",
            blurb: "Resize by pixels, percentage or preset, with Cover, Contain and Stretch, and export JPEG, PNG or WebP in your browser."
        },
        related: [
            "how-to-resize-images-without-losing-quality",
            "how-to-upscale-images-in-your-browser"
        ]
    },
    {
        slug: "how-many-words-is-1000-characters",
        title: "How Many Words Is 1000 Characters? (With and Without Spaces)",
        excerpt: "1,000 characters is usually 130 to 200 words. See the arithmetic, a real 88-word test in the Word Counter, and how spaces, punctuation and word length change the answer.",
        description: "1,000 characters is usually 130 to 200 words. See the maths, a real 88-word test with a word counter, and how spaces change the answer.",
        quickAnswer: "1,000 characters is usually about 130 to 200 words. For ordinary English counted with spaces it is about 170 words, and without spaces it is closer to 200. The exact number depends on how long your words are and whether spaces and punctuation are counted.",
        category: "Tools",
        date: "2026-12-05",
        readTime: "6 min read",
        takeaways: [
            "1,000 characters is roughly 130 to 200 words. Shorter words give more words, and longer words give fewer.",
            "Counting without spaces gives a higher word estimate than counting with spaces, because spaces take up characters.",
            "In our 88-word test, 517 characters with spaces (433 without) worked out to about 170 words per 1,000 characters with spaces, and about 203 without.",
            "For a firm limit, paste your own text into a word counter instead of estimating."
        ],
        sections: [
            {
                id: "short-answer",
                heading: "The short answer",
                body: [
                    "For ordinary English text, 1,000 characters is about 130 to 200 words. A good middle figure is around 170 words when spaces are included. If you count only the letters, digits and punctuation and leave out the spaces, 1,000 characters comes to a little over 200 words. The range is wide because words are not all the same length."
                ]
            },
            {
                id: "how-it-works",
                heading: "How to convert characters to words",
                body: [
                    "The calculation is a simple division. Words = characters ÷ characters per word. The number you need is the average number of characters each word takes up. With spaces included, that is the average word length plus one space after it, plus a little extra for punctuation such as commas and full stops.",
                    "That is why there is no single exact answer. A text full of short everyday words packs more words into 1,000 characters than a technical or legal text full of long ones. These figures are arithmetic, not tool results, and show how the average changes the answer:"
                ],
                bullets: [
                    "5.0 characters per word (with spaces): 1,000 ÷ 5.0 = 200 words. Typical of simple text with many short words.",
                    "5.5 characters per word: about 182 words.",
                    "6.0 characters per word: about 167 words.",
                    "7.0 characters per word: about 143 words. Typical of more formal or technical writing.",
                    "7.5 characters per word: about 133 words."
                ]
            },
            {
                id: "what-we-tested",
                heading: "What we tested: an 88-word sample in the Word Counter",
                body: [
                    "We pasted an 88-word sample of plain English into the free [Word Counter](/tools/word-counter) and read the figures it reported. The tool counted 88 words, 517 characters including spaces and 433 characters without spaces. It also reported 3 sentences, 2 paragraphs, 2 lines, 70 unique words, an average word length of 4.8 characters and an average of 29.3 words per sentence. The longest word was \"characters\".",
                    "From those numbers we can work out our own ratio. 517 characters divided by 88 words is about 5.9 characters per word with spaces, and 433 divided by 88 is about 4.9 without. Scaling that up, 1,000 characters would be about 170 words with spaces and about 203 words without spaces. Those two results are our arithmetic from one sample, not a figure the tool displayed.",
                    "That sample sits inside the 130 to 200 range, which is a useful check, but it is only one short text with long sentences. A different piece of writing will give a different ratio, so use the range as a guide and count your own text when the limit matters."
                ]
            },
            {
                id: "spaces",
                heading: "With spaces or without: why the answer changes",
                body: [
                    "Most limits, such as those for social posts and text fields, count spaces as characters. A few forms and tools count only the characters without spaces. In our sample the gap between the two counts was 84 characters, which is whitespace. Because the spaces do not count when you leave them out, the same text has fewer characters, so 1,000 characters without spaces holds more words than 1,000 characters with spaces: about 203 compared with about 170 in our sample.",
                    "Always check which method a limit uses. If it does not say, assume spaces are included."
                ]
            },
            {
                id: "what-counts",
                heading: "What counts as a character",
                body: [
                    "Letters, digits, punctuation marks and spaces all count. Line breaks can count too, depending on the system. The Word Counter's own description says emoji are counted as single characters, which matters because some systems count an emoji as two or more. Counting rules differ between platforms, so a text that fits in one place can be a few characters over in another."
                ]
            },
            {
                id: "time",
                heading: "How long does 1,000 characters take to read or say?",
                body: [
                    "The Word Counter estimates reading time at 238 words per minute and speaking time at 130 words per minute. In our test, 88 words came out as 22 seconds of reading and 41 seconds of speaking. By the same arithmetic, about 170 words (1,000 characters with spaces) is roughly 43 seconds to read and about 80 seconds to say aloud. These are estimates for average readers and speakers, not exact timings."
                ]
            },
            {
                id: "limits",
                heading: "Where 1,000 characters matters",
                body: [
                    "The Word Counter compares your text against common limits and shows a bar for each. In our 517-character sample, it showed the X (Twitter) limit of 280 characters and the single SMS limit of 160 characters as exceeded, while the Instagram caption limit of 2,200 and the LinkedIn post limit of 3,000 were comfortably within range. The tool also lists guidelines for SEO meta titles (about 60 characters) and meta descriptions (about 160). A 1,000-character text, then, fits an Instagram caption or a LinkedIn post but is far too long for a post on X, an SMS or a meta description. Platform limits change, so confirm the current one before you rely on it."
                ]
            },
            {
                id: "readability",
                heading: "A word on readability",
                body: [
                    "For English text the tool also reports readability. Our sample scored a Flesch reading ease of 49 and a grade level of 13.6, a result that reflects its long sentences, which averaged 29.3 words. As a general rule, shorter sentences and shorter words make text easier to read and also change how many words fit in a character limit. The tool says that its readability figures are approximate."
                ]
            },
            {
                id: "how-to-count",
                heading: "How to count your own text",
                body: [
                    "The quickest way to get an exact answer is to count it."
                ],
                bullets: [
                    "Open the Word Counter and paste or type your text, or upload a text file.",
                    "Read the words, characters and characters without spaces shown under the editor.",
                    "Check the character limits panel if you are writing for a specific platform.",
                    "If the text is too long, trim it by hand, or try the [Text Summarizer](/tools/text-summarizer), which keeps the key sentences of a text. Our guide on [how extractive summarization works](/blog/how-extractive-text-summarization-works) explains what to expect."
                ]
            }
        ],
        faqs: [
            {
                q: "How many words is 1000 characters?",
                a: "Usually about 130 to 200 words. For ordinary English with spaces counted it is about 170 words, and without spaces about 200."
            },
            {
                q: "How many words is 300 characters?",
                a: "Roughly 40 to 60 words, or about 50 for ordinary English with spaces included."
            },
            {
                q: "How many words fit in 280 characters?",
                a: "Roughly 37 to 56 words, or about 48 for ordinary English with spaces included. That is the limit for a standard X post."
            },
            {
                q: "How many characters is 500 words?",
                a: "Roughly 2,500 to 3,750 characters with spaces, or about 2,900 for ordinary English."
            },
            {
                q: "Do spaces count as characters?",
                a: "In most limits, yes. Some tools show both counts, with and without spaces, so check which one your limit uses."
            },
            {
                q: "Is my text sent to a server when I use the word counter?",
                a: "The tool states that your text never leaves your device. The site itself uses analytics and advertising scripts, as described in our Privacy Policy."
            }
        ],
        tool: {
            name: "Word Counter",
            href: "/tools/word-counter",
            blurb: "Count words, characters, sentences and reading time as you type, and check your text against common character limits."
        },
        related: [
            "how-extractive-text-summarization-works",
            "do-browser-based-tools-upload-your-files"
        ]
    },
    {
        slug: "how-extractive-text-summarization-works",
        title: "How Extractive Text Summarization Works (and Where It Falls Short)",
        excerpt: "Learn how sentence scoring picks the key lines from long text, and when you should read the full source instead.",
        description: "How extractive summarization picks sentences, what it does well and where it fails, with a real test: a 278-word text cut to 113 words (4 of 14 sentences).",
        quickAnswer: "Extractive summarization shortens a text by scoring each sentence and keeping the highest-scoring ones exactly as written. It is fast and stays faithful to the source, but it cannot rephrase and may leave out context.",
        category: "Tools",
        date: "2026-09-11",
        updated: "2026-11-30",
        readTime: "7 min read",
        takeaways: [
            "An extractive summarizer selects the most important existing sentences; it does not rewrite them.",
            "Sentences are scored by how many significant words they contain, where they appear and how unique they are.",
            "It works best on well-structured prose such as articles and reports, and worst on tables, lists and dialogue.",
            "Always check numbers, names and conclusions against the original before relying on a summary.",
        ],
        sections: [
            {
                id: "two-kinds",
                heading: "Extractive and abstractive summaries",
                body: [
                    "There are two broad approaches to summarizing text. An abstractive summarizer writes new sentences that express the meaning of the original, the way a person would. An extractive summarizer works differently: it reads the text, ranks the sentences by importance, and returns the top ones exactly as they were written.",
                    "Extractive methods are simpler, predictable and easy to verify, because every sentence in the summary can be found word for word in the source. That also means they cannot paraphrase or combine ideas, which is their main limitation.",
                ],
            },
            {
                id: "how-it-works",
                heading: "How sentence scoring works",
                body: [
                    "A typical extractive summarizer follows a short pipeline. First, the text is split into sentences, which is harder than it sounds because full stops also appear in abbreviations such as Dr. or e.g. and in decimal numbers. Next, common filler words like the, and and of are ignored, since they say little about the topic.",
                    "The remaining words are weighted. A word that appears often in the document is probably central to its topic, but a word that appears in nearly every sentence is less useful for telling sentences apart. Balancing these two ideas is the logic behind the well-known term frequency and inverse frequency family of weights. Each sentence receives a score from the weights of the words it contains.",
                    "Finally, the summarizer picks sentences with the highest scores. Good implementations also apply a penalty for sentences that repeat what has already been chosen, so the summary does not say the same thing three times.",
                ],
            },
            {
                id: "position",
                heading: "Why position matters",
                body: [
                    "In news articles, reports and essays, the first sentences usually frame the topic and the opening sentence of a paragraph often states its main point. Many summarizers therefore give a small boost to sentences near the start of the text or of a paragraph. Very short fragments and extremely long sentences are often scored down, because they rarely make good summary lines.",
                ],
            },
            {
                id: "step-by-step",
                heading: "Step by step: summarizing text with the ProTools Hub Text Summarizer",
                body: ["The free Text Summarizer runs in your browser. This is how to use it."],
                bullets: [
                    "Paste your text into the box, or upload a .txt file. The Use sample button loads an example if you want to see how it behaves first.",
                    "Set the summary length with the slider, from 5 to 70 percent of the sentences. The Short, Medium and Long buttons jump to 15, 25 and 50 percent.",
                    "Choose paragraph or bullet points, and decide whether to keep the original sentence order.",
                    "Read the summary, which updates as you change the settings, then copy it or download it as a text file.",
                    "Check the numbers under the summary: sentences kept, words before and after, the percentage shorter, and the reading time saved. You can try this on your own text with the free [Text Summarizer](/tools/text-summarizer).",
                ],
            },
            {
                id: "what-we-tested",
                heading: "What we tested: a real run, with the numbers",
                body: [
                    "We pasted in an article of about 278 words and 1,830 characters, which the tool split into 14 sentences. We used the settings recommended above: a summary length of 25 percent, paragraph output and the original order kept.",
                    "The tool kept 4 of the 14 sentences and returned 113 words, which it reported as 59 percent shorter and 1 minute of reading time saved. The arithmetic checks out: 113 of 278 words is about 41 percent, so 59 percent was removed, and the saved reading time of about 165 words works out to under a minute at a typical reading speed, which the tool rounds to 1.",
                    "Two details are worth understanding. First, 25 percent of 14 sentences is 3.5, so the tool rounded up to 4 sentences. The length setting applies to the number of sentences, not to words. Second, the 4 sentences kept about 41 percent of the words, not 25, because the selected sentences averaged about 28 words each against roughly 20 words for the article as a whole. Extractive scoring tends to favor longer sentences that contain more important terms, so a 25 percent summary is usually longer than 25 percent of the words.",
                    "We then compared the result with the source. The summary sentences appeared word for word in the original and in the original order, so nothing was rewritten or invented. A short lead-in sentence before one of the chosen lines was left out, and the four selected sentences still read smoothly together in this example. The key terms list included useful words such as tools, browser, desktop and upload, but also generic ones such as based, often and large. That shows the limit of counting words: the list is a quick hint about the topic, not an analysis of it.",
                    "This was a single test on one article, so treat the numbers as an illustration, not a benchmark. Results will vary with how the text is written.",
                ],
            },
            {
                id: "strengths",
                heading: "What it does well",
                body: ["Extractive summarization is a good fit when you need a quick overview of long, well-written material."],
                bullets: [
                    "Skimming long articles, reports and research write-ups before deciding what to read in full.",
                    "Pulling candidate quotes and key sentences for notes.",
                    "Getting a first pass over meeting notes or transcripts that are written in full sentences.",
                    "Working privately, since the processing can run entirely in the browser.",
                ],
            },
            {
                id: "limits",
                heading: "Where it falls short",
                body: [
                    "Because sentences are copied unchanged, a selected sentence may depend on context that was left out. A line beginning with \"This approach\" or \"However\" can lose its meaning once its neighbours are gone. Extractive summaries can also read as slightly choppy, since the sentences were never written to follow one another.",
                    "It also does not understand the text. It cannot tell that a minor detail contradicts the main claim, and it handles tables, bullet lists, code and dialogue poorly. Very short inputs give little to rank, so the best result may simply be the original text.",
                ],
            },
            {
                id: "tips",
                heading: "Tips for better summaries",
                body: ["A few habits make the output noticeably more useful."],
                bullets: [
                    "Paste clean prose and remove menus, captions and repeated headers first.",
                    "Start with a summary length of roughly 15 to 25 percent of the original, then adjust.",
                    "Keep sentences in their original order so the summary follows the flow of the source.",
                    "Treat the key terms list as a quick check that the summary matches the topic you expected.",
                    "Verify all figures, dates and names against the source before you quote them.",
                    "Need to fit a strict limit? Paste the summary into the [Word Counter](/tools/word-counter) to check its length in words and characters.",
                ],
            },
            {
                id: "responsible-use",
                heading: "Using summaries responsibly",
                body: [
                    "A summary is a reading aid, not a replacement for the source. Because an extractive summary is made of the original author's sentences, using it in your own work without attribution counts as copying that author. Cite the original document, and read the relevant section in full before you rely on a detail.",
                    "Be extra careful with legal, medical and financial text. A conditions clause or an exception can sit in the one sentence a summarizer leaves out, and that sentence can change the meaning of everything else.",
                ],
            },
        ],
        faqs: [
            { q: "Is extractive summarization the same as AI summarization?", a: "No. It uses statistical sentence scoring, not a language model. It selects existing sentences and does not generate new wording." },
            { q: "Why are some summary sentences out of context?", a: "Sentences are copied unchanged, so references like \"this\" or \"however\" can lose their meaning when neighboring sentences are left out." },
            { q: "Why does a 25 percent summary contain more than 25 percent of the words?", a: "The length setting counts sentences, and the sentences chosen tend to be longer and richer in key terms than average. In our test, 25 percent of the sentences kept about 41 percent of the words." },
            { q: "Is my text sent to a server?", a: "A browser-based summarizer can process text on your device. Check the tool's privacy notes to confirm how a specific tool handles your text." },
        ],
        tool: { name: "Text Summarizer", href: "/tools/text-summarizer", blurb: "Choose a summary length, keep the original order and see the key terms found in your text." },
        related: ["do-browser-based-tools-upload-your-files", "how-to-resize-images-without-losing-quality"],
    },
    {
        slug: "how-local-image-compression-speeds-up-seo",
        title: "How Image Compression Improves Page Speed and Core Web Vitals",
        excerpt: "Smaller images load faster and help Largest Contentful Paint. See what to compress, which format to use and how far to go.",
        description: "How image compression improves page speed and Core Web Vitals, which formats to use, how to size and lazy-load images, and the mistakes to avoid.",
        quickAnswer: "Compressing and correctly sizing images reduces page weight, which helps pages load faster and improves Core Web Vitals such as Largest Contentful Paint. Resize to the displayed size first, then pick a suitable format and quality.",
        category: "Optimization",
        date: "2026-09-04",
        updated: "2026-12-05",
        readTime: "8 min read",
        takeaways: [
            "Images are often the largest element on a page, so they strongly influence Largest Contentful Paint.",
            "Compress, resize to the displayed size and use a modern format such as WebP.",
            "Set width and height on images to prevent layout shift, and lazy-load only images below the fold.",
            "Page speed is one of many ranking factors; relevant, helpful content still matters most.",
            "A file that was already compressed can get bigger when re-saved, so always check the new size and not just the quality setting.",
        ],
        sections: [
            {
                id: "why-it-matters",
                heading: "Why images matter for speed",
                body: [
                    "On many pages, images account for most of the bytes a browser has to download. The bigger the files, the longer visitors wait, especially on mobile connections. Slow pages frustrate people, and Google has said that page experience signals, including Core Web Vitals, are used by its ranking systems. They are one factor among many, and great content on a slightly slower page can still rank well, but there is no reason to leave easy wins on the table.",
                ],
            },
            {
                id: "core-web-vitals",
                heading: "The Core Web Vitals images touch",
                body: [
                    "Core Web Vitals are three measurements of real-world user experience. Images influence two of them directly.",
                ],
                bullets: [
                    "Largest Contentful Paint (LCP) measures how long the main content takes to appear. A good score is 2.5 seconds or less. On many pages the largest element is a hero image, so its file size and loading priority matter a great deal.",
                    "Cumulative Layout Shift (CLS) measures unexpected movement of content. A good score is 0.1 or less. Images without declared dimensions push text down when they load.",
                    "Interaction to Next Paint (INP) measures responsiveness. A good score is 200 milliseconds or less. Images affect it less, but very heavy pages can slow the browser overall.",
                ],
            },
            {
                id: "compress-resize-format",
                heading: "The three steps: resize, compress, choose a format",
                body: [
                    "Start by resizing. An image displayed 800 pixels wide should not be a 4000 pixel original. This alone often removes most of the file weight. Then compress: for photographs, a JPEG or WebP quality of about 75 to 85 percent usually looks nearly identical to the original at a fraction of the size, unless the file was already compressed, as our test below shows.",
                    "Finally, choose the right format. WebP is supported by all current major browsers and typically creates smaller files than JPEG or PNG. AVIF can be smaller still but is slower to encode and may need a fallback in some workflows. Keep PNG for graphics that need lossless quality or transparency, and consider SVG for simple logos and icons.",
                ],
            },
            {
                id: "step-by-step",
                heading: "Step by step: compressing an image with the ProTools Hub Image Compressor",
                body: ["The free Image Compressor works in your browser, so the image is not uploaded. It handles one image per upload, not a batch: to process several pictures, repeat the steps below for each one and use the same settings so the results match."],
                bullets: [
                    "Open the Image Compressor and choose one image, or drop it onto the page. Files up to 20 MB are accepted.",
                    "Pick an output format: JPEG for photos, WebP for the smallest files on modern browsers, PNG for sharp graphics and transparency, or PDF to wrap the picture in a document.",
                    "Choose Set quality and move the slider (70 to 85 percent is a good range for photos), or choose Target file size and enter a limit such as 200 KB.",
                    "If the picture is larger than you need, reduce its width or height, or use the 75, 50 and 25 percent scale buttons. The aspect ratio can stay locked.",
                    "Click Compress, compare the result with the original, check the new file size, and download it. The [Image Compressor](/tools/image-compressor) and [Image Resizer](/tools/image-resizer) cover both steps in your browser.",
                ],
            },
            {
                id: "what-we-tested",
                heading: "What we tested: when compression made the file bigger",
                body: [
                    "We tested with a scanned document page that a scanner app had saved as a JPEG: 2417 x 3200 pixels and 304.2 KB. First we chose JPEG output at 75 percent quality and left the dimensions unchanged.",
                    "The result was 394.0 KB, which is about 30 percent larger than the original. The tool reported 0 bytes saved and a 0.0 percent reduction, and it showed a warning that the result was not smaller than the original, suggesting a lower quality, JPEG or WebP, or smaller dimensions.",
                    "We then switched the format to WebP, again at about 75 percent quality and the same dimensions. This time the result was 223.8 KB, which saved 80.4 KB and reduced the file by 26.4 percent.",
                    "We cannot be certain why the JPEG grew, but there is a likely explanation. The original had probably already been compressed hard by the scanner app, so it contained less data than a fresh 75 percent JPEG would. Re-saving does not reuse the earlier compression: the image is decoded to pixels and encoded again, and sharp text edges are costly to store at that setting. Also, a quality number from one program is not directly comparable with the same number in another encoder.",
                    "The lesson is to judge the result by the file size, not the quality slider. Our tool warns you when a result is not smaller, which is the behavior you should expect from any compressor. In this run we did not test a lower JPEG quality or smaller dimensions, which the tool also suggests and which would be the next things to try. This was one file, so treat it as an example and not a rule: other images will behave differently.",
                ],
            },
            {
                id: "layout-and-loading",
                heading: "Loading images the right way",
                body: ["Compression is only half the story. How images are placed on the page also affects the scores."],
                bullets: [
                    "Always set width and height attributes (or an aspect ratio in CSS) so the browser reserves space and avoids layout shift.",
                    "Use loading=\"lazy\" for images below the fold, but do not lazy-load the main hero image, because that delays LCP.",
                    "Offer several sizes with srcset and sizes so phones download smaller files than desktops.",
                    "In Next.js, the built-in Image component handles resizing, modern formats and lazy loading for you.",
                    "Write descriptive alt text. It helps accessibility and gives search engines context.",
                ],
            },
            {
                id: "how-far",
                heading: "How far should you compress?",
                body: [
                    "There is no single perfect number. A reasonable approach is to compress until you can just begin to see a difference when comparing at full size, then step back slightly. Photos tolerate more compression than screenshots with text, where artifacts around letters show quickly. Always compare the before and after view and keep the original file in case you need to export again.",
                ],
            },
            {
                id: "mistakes",
                heading: "Mistakes to avoid",
                body: ["These are the issues we see most often on slow pages."],
                bullets: [
                    "Uploading camera originals straight to the site.",
                    "Using PNG for photographs.",
                    "Compressing an already compressed JPEG again and again.",
                    "Lazy-loading the hero image.",
                    "Leaving out image dimensions, which causes layout shift.",
                ],
            },
            {
                id: "measure",
                heading: "Measure the result",
                body: [
                    "After optimizing, test with PageSpeed Insights or Lighthouse, and check the Core Web Vitals report in Google Search Console, which uses real visitor data. Make one change at a time so you know what helped.",
                ],
            },
        ],
        faqs: [
            { q: "Does image compression help SEO?", a: "Indirectly. Faster pages improve user experience and Core Web Vitals, which are used by Google's ranking systems, though content relevance remains the most important factor." },
            { q: "What quality setting should I use for JPEG or WebP?", a: "For photographs, roughly 75 to 85 percent is a good starting point. Compare the result at full size before settling." },
            { q: "Why did my compressed image come out bigger?", a: "The original was probably already compressed more than your chosen setting, or you changed to a format that stores it less efficiently. In our test, a scanned JPEG grew from 304.2 KB to 394.0 KB at 75 percent JPEG quality, but shrank to 223.8 KB as WebP. Try a lower quality, WebP or smaller dimensions." },
            { q: "Is WebP always smaller than JPEG?", a: "Not always, but it often is at similar visual quality. In our single test it was smaller, but results depend on the image, so check the file size after each attempt." },
            { q: "Should I lazy-load every image?", a: "No. Lazy-load images below the fold, but load the main above-the-fold image normally so it does not slow Largest Contentful Paint." },
            { q: "Can I compress several images at once?", a: "Not in one batch. The Image Compressor processes one image per upload, so repeat the steps for each picture and keep the same format and quality setting so the files match." },
        ],
        tool: { name: "Image Compressor", href: "/tools/image-compressor", blurb: "Choose a quality or a target file size, compare before and after, and download the result. Images are processed in your browser." },
        related: ["how-to-resize-images-without-losing-quality", "understanding-pdf-compression"],
    },
    {
        slug: "understanding-pdf-compression",
        title: "Understanding PDF Compression: Lossless vs Lossy Settings",
        excerpt: "What actually makes a PDF large, which settings shrink it, and what you give up at each level.",
        description: "What makes PDF files large, the difference between lossless and lossy compression, recommended image resolutions, and how to shrink a PDF safely.",
        quickAnswer: "PDFs are usually large because of embedded images and fonts. Lossless compression removes redundant data without changing content, while lossy compression lowers image quality to save more space. Results vary, and a PDF that is mostly text may shrink very little.",
        category: "Tutorials",
        date: "2026-08-28",
        updated: "2026-11-30",
        readTime: "7 min read",
        takeaways: [
            "Most large PDFs are large because of images, especially scans and photos, not because of text.",
            "Lossless methods shrink a file without changing how it looks; lossy methods trade some image quality for a much smaller size.",
            "For on-screen reading, around 150 dpi images are usually enough; use about 300 dpi for printing.",
            "A text-based PDF often shrinks only a little with lossless optimization; big savings usually need image recompression.",
            "Keep your original, compress a copy, and check the result before sending it.",
        ],
        sections: [
            {
                id: "why-large",
                heading: "Why PDF files get large",
                body: [
                    "Text and vector graphics take very little space in a PDF. What makes files heavy is almost always raster images: photographs, screenshots and especially scanned pages, where every page is stored as a picture. A 50-page scan at high resolution can easily reach tens of megabytes. Embedded fonts, unused objects left behind by editing and uncompressed data streams add smaller amounts.",
                ],
            },
            {
                id: "lossless",
                heading: "Lossless compression",
                body: [
                    "Lossless techniques make the file smaller without altering what you see. They compress the internal data streams, remove duplicate or unused objects, and can pack many small objects together more efficiently. The saving is modest on a document that is mostly images, but the result is identical to the original on screen and in print, so it is the safe first step.",
                ],
            },
            {
                id: "lossy",
                heading: "Lossy compression",
                body: [
                    "Lossy compression reduces image data permanently. It usually works in two ways: downsampling, which lowers the resolution of images, and recompression, which re-encodes them as JPEG at a lower quality. This is where large reductions come from, often by far the biggest. The cost is that fine detail is lost, and once a file has been compressed this way the detail cannot be restored.",
                    "That is why you should always keep the original and compress a copy. If the result looks too rough, you can try again from the original at a gentler setting.",
                ],
            },
            {
                id: "tool-methods",
                heading: "How these ideas map to the ProTools Hub PDF Compressor",
                body: [
                    "Our PDF Compressor offers two methods that follow the split above, with one important difference from many tools. Optimize rewrites the PDF more efficiently, which is the lossless approach. Text stays selectable and searchable, and links and forms are kept, but the savings are usually small. Shrink is the lossy approach: it renders each page to an image, saves it as a JPEG and rebuilds the PDF. That gives much smaller files for scans and photo-heavy documents, but the text can no longer be selected or searched and links and forms are lost.",
                    "The tool also has an option to remove document metadata, which clears the title, author, subject, keywords and creator fields. This does not make a file much smaller, but it is useful before you share a document you do not want to carry those details.",
                ],
            },
            {
                id: "resolution",
                heading: "Choosing a resolution",
                body: ["Resolution is measured in dots per inch (dpi). The right level depends on how the document will be used."],
                bullets: [
                    "About 72 to 100 dpi: very small files for quick on-screen viewing. Text in scanned pages may look soft.",
                    "About 150 dpi: a good balance for reading on screens and sharing by email.",
                    "About 300 dpi: standard for printing documents and photographs.",
                ],
            },
            {
                id: "scanned",
                heading: "Scanned documents are a special case",
                body: [
                    "A scanned PDF has no real text, only a picture of each page. Shrinking it means reducing those pictures, so quality and size are directly linked. Black-and-white or grayscale scans compress much better than color ones, so if color is not needed, converting before scanning can save a lot of space. If you need to search or copy text from a scan, you will need OCR, which is a separate process from compression.",
                ],
            },
            {
                id: "step-by-step",
                heading: "Step by step: compressing a PDF in your browser",
                body: ["These steps use the free PDF Compressor, which runs in your browser. Files up to 25 MB are accepted."],
                bullets: [
                    "Open the PDF Compressor and choose your PDF, or drop it onto the page.",
                    "Pick a method. Start with Optimize if you need to keep selectable text. Choose Shrink for scans and photo-heavy files where a small size matters more than selectable text.",
                    "Tick Remove document metadata if you want the title, author and other fields cleared.",
                    "If you chose Shrink, select one of the image quality presets, which show the resolution they use. A progress bar shows each page being processed, and you can cancel at any time.",
                    "Click Compress PDF, compare the original and compressed sizes, and download the result. If the file did not get smaller, the tool keeps your original instead of handing you a bigger one. You can run these steps in the free [PDF Compressor](/tools/pdf-compressor).",
                ],
            },
            {
                id: "what-we-tested",
                heading: "What we tested: Optimize on a text-based report",
                body: [
                    "We ran a text-based report PDF of 388.3 KB through the Optimize method. The result was 381.1 KB, which the tool reported as 1.9 percent smaller, a saving of about 7 KB. The result panel stated that text, links and forms were preserved.",
                    "That is a small gain, and it is what you should expect. A document made mostly of text and simple graphics contains very little redundant data, so rewriting its structure cannot remove much. Our own comparison table on the tool page gives typical Optimize savings of 0 to 15 percent, and this result sits at the low end of that range. It would not turn a 30 MB scan into a 3 MB file, because there is nothing wasteful to remove. For that, you need image recompression.",
                    "We did not test the Shrink method in this run, so we are not reporting a figure for it. We also did not measure the pages visually, so we cannot claim anything about image quality. This was one file, and the savings you see will depend on how your PDF was created.",
                    "A saving of under 2 percent still matters when you are only a few kilobytes over an upload limit, but if you need a large reduction, check what is inside your file before choosing a method.",
                ],
            },
            {
                id: "workflow",
                heading: "A safe compression workflow",
                body: ["Following the same steps each time avoids unpleasant surprises."],
                bullets: [
                    "Keep the original file untouched.",
                    "Compress a copy, starting with a medium setting.",
                    "Open the result and check small text, signatures and images.",
                    "If quality is poor, go back to the original and use a gentler level.",
                    "Check any upload limit you are aiming for, such as an email or form size cap.",
                ],
            },
            {
                id: "privacy",
                heading: "A note on sensitive documents",
                body: [
                    "PDFs often contain contracts, IDs and financial records. Prefer tools that process files in your browser, so the document is not uploaded to someone else's server. Whichever tool you use, read its privacy notes and avoid sharing sensitive files through services you do not trust.",
                ],
            },
        ],
        faqs: [
            { q: "Will compressing a PDF reduce quality?", a: "Lossless compression does not change quality. Lossy compression lowers image quality to save space; the text and vector parts stay sharp unless the page is a scanned image." },
            { q: "Why is my scanned PDF so big?", a: "Each page is stored as a full image. Lower scan resolution, grayscale or black-and-white scanning and image compression reduce the size." },
            { q: "Why did my PDF only shrink by about 2 percent?", a: "Lossless optimization can only remove redundant structure. A text-based PDF has little of that. In our test, a 388.3 KB text report became 381.1 KB (1.9 percent smaller). Larger savings usually need image recompression, which suits scans and photo-heavy files." },
            { q: "Does the Shrink method keep selectable text?", a: "No. Shrink turns each page into an image, so the text can no longer be selected or searched, and links and forms are not kept. Use Optimize if you need selectable text." },
            { q: "What size should a PDF be for email?", a: "Many email services limit attachments to roughly 20 to 25 MB, but smaller is better. Check the limit of your provider or form." },
        ],
        tool: { name: "PDF Compressor", href: "/tools/pdf-compressor", blurb: "Reduce PDF file size in your browser, then check the result before you share it." },
        related: ["how-to-reduce-pdf-size-for-email", "do-browser-based-tools-upload-your-files"],
    },
    {
        slug: "do-browser-based-tools-upload-your-files",
        title: "Do Browser-Based Tools Upload Your Files? How to Check for Yourself",
        excerpt: "Learn how in-browser processing works, what it protects and what it does not, and how to check for yourself that a tool is not uploading your files.",
        description: "Do browser-based tools upload your files? Learn how in-browser processing works, what it does and does not protect, and how to check with the Network tab.",
        quickAnswer: "A browser-based tool can process a file on your device without uploading it, but you should not take that on trust. Open your browser's Network tab, run the tool and check whether the file is sent anywhere.",
        category: "Security",
        date: "2026-08-15",
        updated: "2026-11-30",
        readTime: "6 min read",
        takeaways: [
            "In-browser tools process your file on your own device, so the file contents do not need to be sent to a server.",
            "It reduces risk, but it is not a guarantee: pages can still load analytics, ads and cookies.",
            "You can verify a tool's behavior with your browser's Network tab or by going offline after the page loads.",
            "In our own Network tab check, the Image Compressor sent no request anywhere near the size of the image, although the site did send small analytics requests.",
            "For highly sensitive files, still use a trusted device and a current browser.",
        ],
        sections: [
            {
                id: "traditional-model",
                heading: "The traditional upload model",
                body: [
                    "Most online converters work like this: you upload your file, a server processes it, and you download the result. That means a copy of your document or photo, at least for a short time, sits on a computer you do not control. Even well-run services must store, secure and delete that data correctly, and you have to trust that they do.",
                ],
            },
            {
                id: "browser-model",
                heading: "How in-browser processing works",
                body: [
                    "Modern browsers are powerful enough to do the work themselves. When you choose a file, the page reads it using the File API. The code then processes it locally: the Canvas API can resize and re-encode images, JavaScript libraries can rearrange PDF pages, and WebAssembly lets heavy tasks run at near-native speed. The result is created in memory and handed back to you as a download. At no point does the file contents have to leave your device.",
                ],
            },
            {
                id: "what-protects",
                heading: "What this protects against",
                body: ["Local processing removes several risks that come with uploading."],
                bullets: [
                    "A service storing a copy of your file longer than promised.",
                    "A data breach at a company that held your uploads.",
                    "Files being intercepted while travelling to a server.",
                    "Slow uploads of large files on weak connections.",
                ],
            },
            {
                id: "what-not",
                heading: "What it does not protect against",
                body: [
                    "It is worth being precise, because \"private\" is easy to overstate. Loading a web page still contacts a server, and sites often use analytics or advertising that set cookies or collect information such as your browser type and pages visited. That is separate from your file contents, but it is part of your overall privacy. ProTools Hub is an example: it uses Google Analytics and Google AdSense, so visiting the site involves small requests to Google that are unrelated to any file you open. Our Privacy Policy explains this in detail. In-browser processing also cannot protect you from malware on your device, a malicious browser extension or someone else using your computer.",
                ],
            },
            {
                id: "verify",
                heading: "How to check for yourself",
                body: ["You do not have to take any tool's word for it. Two checks work in any desktop browser, and the first takes about a minute."],
                bullets: [
                    "Press F12 to open developer tools and choose the Network tab. Click the clear button so the list is empty, then choose your file in the tool and run it.",
                    "Look at the list that appears. Check the Size and Method columns. An upload of your file would be a request, usually a POST or PUT, with a size close to the size of your file. Requests of a few hundred bytes or a few kilobytes cannot contain a megabyte-sized image.",
                    "Make sure no filters are hiding requests, then look at where each request goes. Page scripts and analytics are normal. A large outgoing request to an unknown address is not.",
                    "As a second check, load the tool, turn off your internet connection, then use it. A fully local tool keeps working offline.",
                    "Read the site's privacy policy to see how ads, cookies and analytics are handled.",
                ],
            },
            {
                id: "what-we-tested",
                heading: "What we tested: the Network tab on our Image Compressor",
                body: [
                    "We opened the [Image Compressor](/tools/image-compressor) on the live site with the Network tab recording, using a phone-sized screen in the browser's device mode. We then chose a PNG image of 1,005.5 KB (1280 x 769 pixels).",
                    "DevTools listed 12 requests, about 10.0 kB transferred in total. They were requests for other pages on the site that the browser loads in advance, script files (some from the browser's cache), and two tiny analytics requests of about 20 bytes each, which the Network tab labels collect. The largest single request was a 4.6 kB script. None of the requests was anywhere near the 1,005.5 KB size of the image, and none was an upload of the file.",
                    "Two things are worth saying plainly. First, those collect requests are Google Analytics counting the visit, which is the kind of non-file data we described above and which our Privacy Policy covers. Second, this was one tool, one file and one session. It shows what happened here, and it does not prove the same for every tool or every browser, which is why we suggest you run the same check yourself.",
                ],
            },
            {
                id: "questions",
                heading: "Questions to ask about any online file tool",
                body: ["Whatever tool you use, a few quick questions help you judge how your file is handled."],
                bullets: [
                    "Does the tool say clearly where the processing happens, in your browser or on its servers?",
                    "Does it require an account or an email address before you can use it? Server-based tools more often do.",
                    "Does it show a progress bar for uploading and a waiting queue? That is a sign your file is being sent away.",
                    "Does the privacy policy say how long uploaded files are kept and when they are deleted?",
                    "Does the tool work offline after the page has loaded? If yes, the processing is almost certainly local.",
                ],
            },
            {
                id: "limits-of-local",
                heading: "When a tool cannot run locally",
                body: [
                    "Not every job fits inside a browser. Tasks that depend on very large models or heavy computation, such as some kinds of AI image generation or video transcoding, are often done on a server. Some local tools also download supporting data the first time you use them, such as the language files used for text recognition. That data comes to your device, which is different from your file going out, but it is a reason a tool may need an internet connection on first use.",
                ],
            },
            {
                id: "best-practice",
                heading: "Good habits for sensitive files",
                body: [
                    "Keep your browser up to date, remove extensions you do not trust, and avoid working on confidential files on shared or public computers. Delete downloaded results when you no longer need them. For regulated data such as medical or legal records, follow your organization's rules even when a tool runs locally.",
                ],
            },
        ],
        faqs: [
            { q: "Is in-browser processing completely private?", a: "It keeps file contents on your device, which greatly reduces risk. It does not stop normal web tracking such as cookies from analytics or ads, so read the site's privacy policy." },
            { q: "Can I use these tools offline?", a: "Once a page has loaded, tools that run fully in the browser often keep working without a connection. Tools that fetch extra resources, such as OCR language data, may need to be online the first time." },
            { q: "Does ProTools Hub collect any data?", a: "The site uses Google Analytics and Google AdSense, which can collect usage information such as pages visited and device details, and can set cookies. In our Network tab check, file contents were not part of those requests. See the Privacy Policy for details." },
            { q: "How do I know a tool is not uploading my file?", a: "Watch the Network tab in your browser's developer tools while processing a file, or try the tool offline after loading the page." },
        ],
        tool: { name: "All Tools", href: "/tools", blurb: "Browse free tools for images, PDFs, text and developers that process your files in the browser." },
        related: ["understanding-pdf-compression", "how-extractive-text-summarization-works"],
    },
    {
        slug: "unexpected-token-in-json-error-explained",
        title: "Unexpected Token in JSON: What the Error Means and How to Fix It",
        excerpt: "What \"Unexpected token '<' ... is not valid JSON\" really means, what we saw when we pasted HTML and empty input into a JSON validator, and how to find the real cause.",
        description: "What \"Unexpected token < in JSON\" means, with a real test: HTML pasted into a JSON validator, plus what happens with empty input, and how to fix the cause.",
        quickAnswer: "\"Unexpected token\" means the text you gave a JSON parser is not JSON. When the token is '<', the text almost always starts like an HTML page, so the real problem is usually what produced the text, not the JSON itself.",
        category: "Tutorials",
        date: "2026-12-26",
        readTime: "6 min read",
        takeaways: [
            "\"Unexpected token\" means the parser met a character that cannot appear at that point in valid JSON.",
            "In our test, pasting <!DOCTYPE html><html></html> produced: Unexpected token '<', \"<!DOCTYPE \"... is not valid JSON.",
            "A '<' at the very start usually means you are parsing an HTML page, such as an error or login page, instead of data.",
            "Empty input is a different case: our validator showed \"Please paste or type some JSON first\" and did not run the parser at all.",
        ],
        sections: [
            {
                id: "what-it-means",
                heading: "What \"Unexpected token\" means",
                body: [
                    "A JSON parser reads text one character at a time and checks each character against the rules of the format. JSON may start with a curly brace, a square bracket, a quote, a number or one of the words true, false and null. The moment the parser meets a character that cannot appear at that point, it stops and reports an unexpected token: the first character it could not accept.",
                    "That wording is a message from the parser, not a description of your whole document. It tells you where reading stopped and which character caused it, and nothing else. Different browsers and programming languages phrase it differently. We only tested one tool in one browser, so the exact wording below is what we saw, not a universal format.",
                ],
            },
            {
                id: "what-we-tested",
                heading: "What we tested: HTML pasted into the validator",
                images: [
                    { src: "/blog/json-error-html-doctype.webp", width: 917, height: 596, alt: "JSON Formatter showing the error Unexpected token '<' after pasting an HTML snippet", caption: "The HTML snippet in the input box and the error shown by the tool." },
                ],
                body: [
                    "We pasted a tiny piece of HTML into the free [JSON Formatter & Validator](/tools/json-formatter): <!DOCTYPE html><html></html>. The counter showed 1 line and 28 characters.",
                    "The tool reported: Unexpected token '<', \"<!DOCTYPE \"... is not valid JSON. The output panel stayed empty. The message names the first character the parser rejected, '<', and shows the first few characters of the text, \"<!DOCTYPE \", so you can recognise what you actually pasted.",
                    "This was a single, very small test, and it shows how this tool reports this one mistake. It does not tell us how other tools or programming languages word the same problem.",
                ],
            },
            {
                id: "why-html",
                heading: "Why this error so often means you received HTML",
                body: [
                    "This part is general background, not something we measured in the tool. Every HTML page begins with a '<', and no valid JSON document does. So when a program expects JSON and the text starts with '<', it has almost certainly been given a web page.",
                    "That commonly happens when code requests data from a web address and gets an HTML page back instead of JSON, for example an error page, a login or redirect page, or the wrong URL. The code then tries to parse that page as JSON and fails on the first character. The JSON was never malformed; the response was simply not JSON.",
                    "Some older browser versions worded the same problem as \"Unexpected token < in JSON at position 0\". The position 0 in that wording means the very first character, which is another way of seeing that the whole response was not JSON.",
                ],
            },
            {
                id: "how-to-fix",
                heading: "How to find and fix the cause",
                body: [
                    "Start by looking at the text itself. If it begins with '<', do not edit the JSON; work out why you received a page instead of data.",
                ],
                bullets: [
                    "Paste the raw response into a validator, as we did, and read the first characters the message quotes. If you see <!DOCTYPE or <html, it is a web page.",
                    "Open the page or request in a browser tab and read what it says. An error message, a login form or a \"not found\" page tells you what went wrong.",
                    "Check the address you are requesting. A small typo or an old path is a common reason for getting a page instead of data.",
                    "In your browser's developer tools, open the Network tab and look at the response status and content type of the request. A response that is not JSON is the thing to fix.",
                    "If the text does start with { or [, the problem is a different one, such as a trailing comma or a single quote. See [how to format and fix invalid JSON](/blog/how-to-fix-invalid-json-errors), where we tested those three mistakes.",
                ],
            },
            {
                id: "empty-input",
                heading: "What we tested: empty input is a different message",
                images: [
                    { src: "/blog/json-empty-input-message.webp", width: 932, height: 618, alt: "JSON Formatter showing the message Please paste or type some JSON first with an empty input box", caption: "Empty input: 0 lines and 0 characters." },
                    { src: "/blog/json-whitespace-only-message.webp", width: 927, height: 596, alt: "JSON Formatter showing the same message with 1 line and 1 character in the input box", caption: "An input box holding one invisible character: 1 line and 1 character, same message." },
                ],
                body: [
                    "A similar-looking failure is sending nothing at all. With the input box empty (0 lines and 0 characters), the tool showed: Please paste or type some JSON first. That is the tool's own message, not a parser error, so there was no \"Unexpected token\" and no position number.",
                    "We saw the same message when the box held 1 line and 1 character that was not visible. We did not record which character it was, so we can only say it was something that did not count as JSON. If you see this message while you believe you pasted something, check that the paste actually worked.",
                    "In some programming languages, parsing an empty string produces a parser error instead. We did not test that here, so treat this only as how this tool behaves.",
                ],
            },
            {
                id: "prevent",
                heading: "How to avoid it in your own code",
                body: [
                    "Check what you received before you parse it. Look at the response status and content type, and handle a non-JSON response with a clear message instead of letting the parser fail. A helpful error such as \"the server returned a web page, status 404\" is far easier to act on than \"Unexpected token '<'\".",
                    "Also remember that a validator helps with text you can see. If your data comes from somewhere you cannot easily read, log the first few hundred characters of the response when parsing fails. The first characters usually reveal what you actually received.",
                ],
            },
            {
                id: "privacy",
                heading: "A note on pasting data into online tools",
                body: [
                    "The JSON Formatter processes text in your browser. Even so, do not paste secrets such as API keys, passwords or personal data into any online tool unless you are comfortable with that. Replace sensitive values with placeholders first.",
                ],
            },
        ],
        faqs: [
            { q: "What does \"Unexpected token < in JSON at position 0\" mean?", a: "The very first character of the text was '<', which cannot start a JSON document. It usually means the text is an HTML page, for example an error or login page, instead of JSON." },
            { q: "Is the JSON itself broken when I see this error?", a: "Often no. When the unexpected token is '<' at the start, the text is probably not JSON at all, so the fix is to find out why you received it, not to edit it." },
            { q: "What if the unexpected token is not '<'?", a: "Then the text probably started like JSON and broke later. Common causes are a trailing comma, single quotes instead of double quotes, or an unclosed bracket. The error message includes the character and usually a position to check." },
            { q: "What did the validator show for empty input?", a: "In our test it showed \"Please paste or type some JSON first.\" It is the tool's own message and not a JSON parser error." },
            { q: "Will other tools show the same wording?", a: "Not necessarily. We tested one tool in one browser. Other browsers and programming languages word the same problems differently, though the cause is the same." },
        ],
        tool: {
            name: "JSON Formatter & Validator",
            href: "/tools/json-formatter",
            blurb: "Paste text to see whether it is valid JSON, with the exact error message and position when it is not.",
        },
        related: ["how-to-fix-invalid-json-errors", "do-browser-based-tools-upload-your-files"],
    },
    {
        // TODO (not shown on the site): after testing a 5 MB+ PDF, replace the "large-file" section body with the real before/after sizes and set `updated`.
        slug: "how-to-reduce-pdf-size-for-email",
        title: "How to Reduce PDF Size for Email: Optimize vs Shrink, Tested",
        excerpt: "Two ways to make a PDF smaller, tested on three real files: one barely changed, one lost about 70% of its size, and one was left alone because it was mostly text.",
        description: "How to reduce PDF size for email, with real test results: Optimize saved about 1%, Shrink saved about 70% on pages with graphics, and the trade-off.",
        quickAnswer: "If your PDF is mostly text, it is probably already small, and compression will not change much. If it contains images or scans, a method that turns pages into images can cut the size by around 70%, but the text can no longer be selected or searched.",
        category: "Optimization",
        date: "2026-12-31",
        readTime: "6 min read",
        takeaways: [
            "Optimize keeps text selectable and saved only 0.7% to 1.5% on our three small test files.",
            "Shrink (pages turned into images) saved 72.5% and 68.6% on our two files with graphics, but the text stops being selectable.",
            "For our text-only file, Shrink refused to run and kept the original, because the result would have been larger.",
            "Check the size of your own file first: a file under your email limit does not need compression.",
        ],
        sections: [
            {
                id: "short-answer",
                heading: "The short answer",
                body: [
                    "There are two very different ways to make a PDF smaller. One rewrites the file more efficiently and keeps everything as it was. The other turns every page into a picture, which can be much smaller when pages contain graphics or photos, but removes the ability to select, copy or search the text.",
                    "In our tests the first method changed the file size by about one percent, and the second saved close to 70% on pages with graphics. Which one is right depends on what is inside your PDF and what the reader needs to do with it.",
                ],
            },
            {
                id: "two-methods",
                heading: "The two methods in the PDF Compressor",
                body: [
                    "The free [PDF Compressor](/tools/pdf-compressor) runs in your browser and accepts PDF files up to 25 MB. It offers two methods, and describes them like this on the page.",
                ],
                bullets: [
                    "Optimize (keeps text): rewrites the file more efficiently. Text stays selectable and searchable. Savings are usually small. When it finishes, the tool says text, links and forms are preserved.",
                    "Shrink (turns pages into images): much smaller for scans and photo-heavy files. Text can no longer be selected or searched. It has three quality presets: Better quality (about 144 DPI), Balanced (about 108 DPI) and Smallest size (about 72 DPI, for screen reading only). The tool warns that links, form fields, bookmarks and digital signatures are lost.",
                ],
            },
            {
                id: "what-we-tested",
                heading: "What we tested",
                body: [
                    "We tested three small PDFs that we made ourselves with Print to PDF on Windows. They are not real scans, and they are not large, so treat the results as an illustration of how the two methods behave and not as a benchmark. Tests were run in Chrome on Windows 11 on 30 December 2026, with the metadata option left unchecked.",
                ],
                bullets: [
                    "test-a: 3 pages of plain text only, 127.8 KB.",
                    "test-b: 1 page with a banner graphic and some text, 134.7 KB.",
                    "test-c: 1 page with a large graphic and some text, 214.4 KB. We made it by printing a page to PDF, so it is a graphic-heavy page, not a true scan.",
                ],
            },
            {
                id: "optimize-results",
                heading: "Optimize: tiny savings on every file",
                images: [
                    { src: "/blog/pdf-optimize-text-only-result.webp", width: 818, height: 701, alt: "PDF Compressor result using Optimize on a 127.8 KB file, now 125.8 KB", caption: "Optimize on the text-only file: 127.8 KB to 125.8 KB." },
                ],
                body: [
                    "Optimize made every file only slightly smaller, with no warnings.",
                ],
                bullets: [
                    "test-a: 127.8 KB to 125.8 KB, 1.5% smaller (1.9 KB saved).",
                    "test-b: 134.7 KB to 133.2 KB, 1.1% smaller (1.5 KB saved).",
                    "test-c: 214.4 KB to 212.9 KB, 0.7% smaller (1.5 KB saved).",
                    "In a PDF viewer, the three Optimize results kept their layout, text and graphics, and the text was still selectable.",
                ],
            },
            {
                id: "shrink-results",
                heading: "Shrink: big savings with graphics, a refusal for plain text",
                images: [
                    { src: "/blog/pdf-shrink-text-only-kept-original.webp", width: 818, height: 686, alt: "PDF Compressor warning that the shrunk version would be larger so the original was kept", caption: "Shrink on the text-only file: the tool kept the original and suggested Optimize." },
                    { src: "/blog/pdf-shrink-mixed-page-result.webp", width: 763, height: 731, alt: "PDF Compressor result using Shrink on a 134.7 KB file, now 37.0 KB", caption: "Shrink (Balanced) on the page with a graphic: 134.7 KB to 37.0 KB." },
                ],
                body: [
                    "We ran Shrink with the Balanced preset on all three files.",
                ],
                bullets: [
                    "test-a (text only): the tool did not produce a file. It showed: \"The shrunk version would be larger than your original, which usually means the file is mostly text. We kept your original instead. Try Optimize, or a different preset.\"",
                    "test-b (graphic and text): 134.7 KB to 37.0 KB, 72.5% smaller (97.7 KB saved).",
                    "test-c (large graphic and text): 214.4 KB to 67.4 KB, 68.6% smaller (147.1 KB saved).",
                ],
            },
            {
                id: "what-you-lose",
                heading: "What you give up with Shrink",
                body: [
                    "The result panel for both Shrink outputs said that the pages were converted to images and that the text is no longer selectable. That is the price of the large saving: the file behaves like a set of page pictures. The tool's own warning also lists links, form fields, bookmarks and digital signatures as lost.",
                    "On the quality side, we opened both Shrink downloads in a browser PDF viewer at 100% zoom. Each kept its single page and its layout, and the banner or graphic and the text looked sharp and readable at the Balanced preset. These were simple pages with large text, so a document with small print or fine detail may look softer, especially at Smallest size. Check your own file before sending it.",
                ],
            },
            {
                id: "large-file",
                heading: "What about a file that is actually too big to email?",
                body: [
                    "All three of our test files are far below any email limit, so they do not show what happens with a genuinely large PDF. We have not yet tested a file of 5 MB or more, so we cannot say how much Optimize or Shrink would save on one. The results above show how the two methods behave, not how much they would shrink your file. We plan to add a larger test here.",
                ],
            },
            {
                id: "which-to-choose",
                heading: "Which method should you choose?",
                body: [
                    "This guide follows what we saw plus the tool's own descriptions, so use it as a starting point and check your own file.",
                ],
                bullets: [
                    "First check the file size. If it is already well under your email provider's limit, you do not need to compress it.",
                    "A mostly-text PDF, like our test-a: compression has little to give. Use Optimize, or send the file as it is.",
                    "A PDF with graphics or photos that only needs to be read: Shrink can save a lot, but keep the original, because you cannot get the text back from the result.",
                    "A PDF someone must search, copy from, fill in or sign: stay with Optimize, because Shrink removes text selection, form fields and signatures.",
                    "If Shrink is too blurry, try Better quality. If the file is still too large, try Smallest size and check that it is still readable.",
                    "Need to understand why Optimize saves so little? See [how PDF compression works](/blog/understanding-pdf-compression). If your file is a scan and you need the text, that is OCR, not compression: read [how to convert a scanned PDF to Word](/blog/how-to-convert-scanned-pdf-to-word-with-ocr).",
                ],
            },
            {
                id: "email-limits",
                heading: "Email size limits and a safety margin",
                body: [
                    "Providers set their own attachment limits. Gmail's is commonly stated as 25 MB, but limits change and differ between services, so check the current figure for yours and for the recipient's. Email systems also add overhead to attachments, so aim for a file comfortably below the limit and not right at it.",
                    "If a PDF cannot be made small enough, sharing it through a link from cloud storage is often easier than an attachment.",
                ],
            },
            {
                id: "limits-of-test",
                heading: "Limits of this test",
                body: [
                    "We tested three small files that we made ourselves, with one preset of the Shrink method, in one browser. We checked the Shrink results in a desktop browser viewer only, not on a phone, and we did not try selecting text in the Shrink downloads ourselves: that part comes from the tool's own message. Your own PDFs may behave differently. Always open the result before you send it, and keep the original.",
                ],
            },
        ],
        faqs: [
            { q: "How can I reduce the size of a PDF for email?", a: "Check its size first. If it is too large, try the Optimize method, which keeps the text, and if it is still too large and the file contains images, try Shrink, which turns pages into images and can save much more." },
            { q: "Why did Shrink not compress my PDF?", a: "In our test with a text-only PDF, the tool reported that the shrunk version would be larger than the original, which usually means the file is mostly text, so it kept the original and suggested Optimize." },
            { q: "Can I still copy text after using Shrink?", a: "The tool states that text can no longer be selected or searched after Shrink, because pages are turned into images. Keep your original file if you need the text." },
            { q: "Does compression keep links and forms?", a: "The tool says Optimize preserves text, links and forms. For Shrink, it warns that links, form fields, bookmarks and digital signatures are lost." },
            { q: "Is my PDF uploaded to a server?", a: "The page says the PDF is processed on your device and nothing leaves it. You can verify this yourself with the Network tab, as described in our article on whether browser-based tools upload your files." },
        ],
        tool: { name: "PDF Compressor", href: "/tools/pdf-compressor", blurb: "Reduce PDF size in your browser with Optimize or Shrink, then check the result before you send it." },
        related: ["understanding-pdf-compression", "do-browser-based-tools-upload-your-files"],
    },
];

// Read time is computed from the real article text (about 220 words per minute),
// so it can never disagree with the length of the article.
const wordsOf = (p: Post) =>
    [p.excerpt, ...p.takeaways, ...p.sections.flatMap((s) => [s.heading, ...s.body, ...(s.bullets ?? [])]), ...p.faqs.flatMap((f) => [f.q, f.a])]
        .join(" ")
        .split(/\s+/)
        .filter(Boolean).length;

export const POSTS: Post[] = RAW_POSTS.map((p) => ({
    ...p,
    readTime: `${Math.max(1, Math.round(wordsOf(p) / 220))} min read`,
}));

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
    new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
