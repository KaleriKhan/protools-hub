// data/toolGuides.ts
// Per-tool written content shown under each tool: how it works, limits, privacy, common mistakes.
// Inline links use [text](/path). Facts here come from our own tests and from what the tools show on screen.
// If you change how a tool behaves, update its entry here.

export type ToolGuide = {
    reviewed: string; // ISO date the text was last checked against the tool
    howItWorks: string[];
    limits: string[];
    privacy: string[];
    mistakes: string[];
};

export const TOOL_GUIDES: Record<string, ToolGuide> = {
    "pdf-compressor": {
        reviewed: "2026-12-31",
        howItWorks: [
            "The compressor offers two methods, because there are two different ways to make a PDF smaller. Optimize rewrites the file's internal structure more efficiently without changing how any page looks, so text stays selectable and searchable and links and forms keep working. Shrink draws every page as a picture, saves each picture as a JPEG and rebuilds the PDF from those pictures.",
            "Shrink has three quality presets: Better quality (about 144 DPI), Balanced (about 108 DPI) and Smallest size (about 72 DPI, meant for reading on a screen). A higher DPI keeps small text sharper but saves less space. An optional checkbox removes document metadata, such as the title, author, subject, keywords and creator fields. When it finishes, the result panel shows the original size, the new size, the percentage saved and the amount saved.",
        ],
        limits: [
            "Files up to 25 MB can be loaded. Long or image-heavy PDFs can take longer, because Shrink has to draw every page.",
            "Optimize savings are usually small. In our tests it saved between 0.7% and 1.9% on text-based files, because a file that is mostly text has little to remove.",
            "Shrink turns pages into images. Text can no longer be selected or searched, and links, form fields, bookmarks and digital signatures are lost. Do not use it on a file that must stay searchable, fillable or signed.",
            "On a mostly-text PDF, Shrink may not help at all. When the shrunk file would be larger than your original, the tool keeps your original and tells you so. This happened with our 3-page text-only test file.",
            "A scan is only pictures of pages. Compression does not add searchable text. To get editable text from a scan, use [PDF to Word](/tools/pdf-to-word), which includes OCR.",
        ],
        privacy: [
            "The page states that your PDF stays on your device. The compression runs in your browser, so the file is not sent to our servers to be processed.",
            "You can check this yourself with the Network tab in your browser's developer tools while a file is compressed. Our guide on [whether browser-based tools upload your files](/blog/do-browser-based-tools-upload-your-files) shows how.",
            "PDFs can carry hidden details such as the author and the program that created them. Tick the metadata option if you do not want those carried along. It does not make the file noticeably smaller.",
        ],
        mistakes: [
            "Using Shrink on a text-only PDF and expecting a large saving.",
            "Shrinking a contract or form that needs a signature or fillable fields.",
            "Replacing the original instead of keeping both files. The text cannot be recovered from a shrunk copy.",
            "Not opening the result at 100% zoom to check that small print is still readable.",
            "Expecting Optimize to turn a very large scan into a small file. Read [how PDF compression works](/blog/understanding-pdf-compression) to see why it cannot.",
            "Choosing Smallest size for a document that will be printed. That preset is meant for screen reading. See our test in [how to reduce PDF size for email](/blog/how-to-reduce-pdf-size-for-email).",
        ],
    },

    "image-resizer": {
        reviewed: "2026-12-31",
        howItWorks: [
            "The resizer draws your image at the new pixel size in your browser and then exports it as JPEG, PNG or WebP. When the new shape differs from the original, a fit mode decides what happens: Stretch squeezes the whole picture into the new shape, Contain keeps the whole picture and fills the spare space with a background colour, and Cover fills the frame and crops the edges.",
            "With the aspect ratio lock on, typing a width fills in the matching height, so nothing is cropped or distorted. Presets such as the Instagram post size (1080 × 1080) set the dimensions for you. For JPEG and WebP you choose a quality percentage, and PNG is always lossless. The result panel shows the new dimensions, the file size and how much smaller it is.",
        ],
        limits: [
            "The longest side of the output is limited to 8,192 pixels, and the total output to 24 megapixels. If you enter more, the tool shows a message such as “The longest side is limited to 8,192 pixels”.",
            "The tool's FAQ says an input image can be up to 20 MB, and it works on one image per upload, not a batch.",
            "Cover crops around the centre, and the crop position cannot be moved. People or objects near the edges can be cut off.",
            "Making an image larger cannot add detail that the original did not capture. Enlarging only makes the picture softer and the file bigger.",
            "PNG keeps every pixel, so photos stay large. In our test, a resized photo exported as PNG was only 5.7% smaller than the original, while JPEG at 50% quality was 96.2% smaller.",
        ],
        privacy: [
            "Resizing happens in your browser, and the image is not uploaded to our servers.",
            "Photos can contain details such as the camera model or where a picture was taken. We have not tested whether the exported file keeps or drops those details, so check the output file's properties before you share it if that matters to you.",
        ],
        mistakes: [
            "Turning the aspect lock off and leaving a default height in the box. In one of our own tests this squeezed a photo into a thin strip. We describe it in [how to resize an image to a specific size in pixels](/blog/how-to-resize-an-image-to-a-specific-size-in-pixels).",
            "Choosing Stretch for photos of people, which makes them look distorted.",
            "Enlarging a small image and expecting it to look sharp.",
            "Resizing an already resized copy. Start again from the original file each time.",
            "Saving a photo as PNG when JPEG or WebP would be far smaller. Our guide on [resizing images without losing quality](/blog/how-to-resize-images-without-losing-quality) covers when each format fits.",
        ],
    },

    "json-formatter": {
        reviewed: "2026-12-31",
        howItWorks: [
            "Format JSON reads your text with a strict JSON parser. If the text is valid, the tool writes it back out with the indentation you choose: 2 spaces, 4 spaces or a tab. Minify does the same but removes all the extra spacing, and Validate only checks the text. Sort keys A–Z reorders the keys of each object alphabetically in the output. Load Sample fills the box with an example, and Upload .json loads a file.",
            "For valid JSON the tool also shows a short summary of the structure: how many keys it has, the maximum depth, and how many objects, arrays, strings, numbers, booleans and nulls it contains. If the text is not valid, the tool shows the error message, with a position, line and column where it could be worked out.",
        ],
        limits: [
            "JSON is strict. Comments, trailing commas, single quotes and unquoted keys are not allowed, so text copied from JavaScript code often fails. We tested three of these in [how to fix invalid JSON](/blog/how-to-fix-invalid-json-errors).",
            "An error position shows where the parser gave up, which is often just after the real mistake. Check the line before it too.",
            "The wording of an error message can differ between browsers, because it comes from parsing your text. We tested one tool in one browser.",
            "Empty input does not run the parser. The tool shows “Please paste or type some JSON first.”",
            "Very large documents depend on how much memory your browser has, so a huge file can be slow.",
        ],
        privacy: [
            "The page says it runs in your browser, and the text you paste is not sent to our servers to be formatted.",
            "Even so, do not paste secrets such as API keys, passwords or personal data into any online tool unless you are comfortable with that. Replace sensitive values with placeholders first.",
        ],
        mistakes: [
            "Pasting an HTML page instead of JSON. The error then starts with “Unexpected token '<'”. We explain why in [Unexpected token in JSON](/blog/unexpected-token-in-json-error-explained).",
            "Leaving a comma after the last item in an object or list.",
            "Using single quotes around keys or strings.",
            "Pasting a JavaScript object with unquoted keys and expecting it to count as JSON.",
            "Fixing only the first error and not validating again, because a later error can be hidden behind it.",
            "Sorting keys and then assuming nothing changed. The data is the same, but the order of keys in the output is different.",
        ],
    },

    "json-schema-generator": {
        reviewed: "2026-12-31",
        howItWorks: [
            "JSON-LD is a way of describing a web page to search engines using the schema.org vocabulary. It is written as JSON and placed inside a script tag of type application/ld+json on the page. The generator builds that markup from the details you enter, so you do not have to write the structure by hand.",
            "The generated text is ordinary JSON, so it must follow JSON's strict rules. If you edit it by hand afterwards, paste it into the [JSON Formatter](/tools/json-formatter) to check that it is still valid before you publish it.",
        ],
        limits: [
            "Structured data should describe what is visibly on the page. Markup for content that visitors cannot see does not follow search engine guidelines.",
            "Adding structured data does not guarantee rich results in search. Which types are eligible, and which properties are required, is decided by each search engine and can change, so check the current documentation.",
            "The generator produces a starting point. Always test the final page with a tool such as Google's Rich Results Test or the Schema Markup Validator.",
            "Some content management systems and plugins add structured data automatically. Adding a second copy by hand can create duplicates.",
        ],
        privacy: [
            "Remember that structured data is public. Anything you put in it is visible to anyone who views the source of your page, so never include private information.",
        ],
        mistakes: [
            "Marking up content that is not on the page, such as reviews you do not display.",
            "Leaving out required properties, or leaving placeholder values such as example text or old dates in the markup.",
            "Breaking the JSON with a stray comma or quote when editing it by hand. Our guide on [fixing invalid JSON](/blog/how-to-fix-invalid-json-errors) lists the common mistakes.",
            "Adding the same markup twice, once from a plugin and once by hand.",
            "Assuming the markup alone will improve rankings or produce rich results.",
        ],
    },

    "lorem-ipsum-generator": {
        reviewed: "2026-12-31",
        howItWorks: [
            "Lorem ipsum is scrambled Latin-looking text that designers and developers use as a stand-in for real writing, so that a layout can be judged without the distraction of readable words. The text traces back to a classical Latin work by Cicero, but it has been reshuffled so much that it carries no meaning.",
            "The generator lets you choose the kind of unit you need, paragraphs, sentences or words, and how many of them, then gives you text to copy into your design or page.",
        ],
        limits: [
            "Placeholder text is not real content. It does not show how a headline wraps, how long real sentences run, or how your design handles a very long or very short line.",
            "Real languages behave differently from Latin-looking filler. If your site will use Urdu, Arabic or another right-to-left language, test the layout with real sample text in that language.",
            "Word, sentence and paragraph lengths in generated text are an approximation, so measure your layout with the real copy before launch.",
        ],
        privacy: [
            "There is nothing personal to enter, and you do not need to paste any of your own data to get placeholder text.",
        ],
        mistakes: [
            "Publishing a page that still contains filler text. Pages made of placeholder text give visitors and search engines nothing useful, so replace it before launch.",
            "Using the same few sentences everywhere, which hides problems that real, varied text would reveal.",
            "Testing a design only with short text. Try a very long paragraph and a very short one as well.",
            "Judging line length and spacing with filler, then finding that real headings wrap differently. Our [CSS card guide](/blog/how-to-make-glassmorphism-css-card) is one example where you can paste placeholder text into a card to judge the design, then swap in real copy.",
            "Forgetting to count real text. The [Word Counter](/tools/word-counter) helps you check lengths once the final copy is in.",
        ],
    },

    "markdown-to-html": {
        reviewed: "2026-12-31",
        howItWorks: [
            "You type or paste Markdown on one side, and the tool converts it to HTML as you go. The Preview tab shows how the result looks, and the HTML tab shows the code you can copy or download. Markdown is converted following common Markdown rules plus the GitHub-style extensions for tables, task lists and strikethrough.",
            "Three options change the output. Open links in a new tab adds target and rel attributes to every link. Add heading IDs gives each heading a URL-friendly id so you can link to a section. Full HTML document wraps the result in a complete page with a doctype, head and body. Counters under the editor show headings, links, images, code blocks, tables and the HTML size.",
        ],
        limits: [
            "Some features beyond common Markdown are not supported: footnotes, math formulas, definition lists and indented code blocks.",
            "Raw HTML you type is escaped on purpose, so it is shown as text and not run. Embedded HTML does not work as it would in some other converters.",
            "Unusual edge cases may render slightly differently from other converters, so preview anything important before you publish it.",
            "In our test, one short README-style note converted correctly. That shows how the tool behaves, not that every document will convert perfectly. Our [Markdown to HTML guide](/blog/how-to-convert-markdown-to-html) has the full test.",
        ],
        privacy: [
            "The conversion runs in your browser, and your text is not sent to our servers to be converted.",
            "The tool only allows safe link and image addresses, and the preview runs in a sandboxed frame. If you publish Markdown that other people wrote, still clean the final HTML on your own server, because no single tool should be your only protection.",
        ],
        mistakes: [
            "Leaving out the blank line between paragraphs, headings, lists, tables and code blocks.",
            "Indenting nested list items inconsistently, so they do not nest.",
            "Writing a table without the separator row of dashes, so the first row is not treated as a header.",
            "Opening a code fence with three backticks and never closing it, which turns the rest of the document into code.",
            "Typing a literal asterisk or underscore without a backslash in front of it.",
        ],
    },

    "qr-code-generator": {
        reviewed: "2026-12-31",
        howItWorks: [
            "A QR code is a pattern of dark and light squares, called modules, that stores a short piece of text such as a link or a Wi-Fi login. A phone camera reads the pattern and turns it back into that text. The generator builds the pattern in your browser for a link, plain text or a Wi-Fi network, and shows a preview before you download it.",
            "Error correction lets a code still be read when part of it is dirty or covered. The levels recover about 7% (L), 15% (M), 25% (Q) or 30% (H) of the code, and higher levels make the pattern denser. Size sets the pixel width of the image, margin sets the blank border around the code (the tool's default is 4 modules), and you can change the colours. You can download PNG or SVG, or copy the image.",
        ],
        limits: [
            "A QR code stores fixed data. If the link changes later, or you change the Wi-Fi password, the old code will not follow. Make a new one.",
            "The code needs a blank border to be read. Cropping it away can stop scanners from finding it.",
            "Light-on-dark and low-contrast colour pairs are not read by every scanner. Dark modules on a light background are the most reliable.",
            "PNG is a fixed-size picture that can blur when enlarged, so use SVG for anything printed.",
            "We tested one Wi-Fi code for an open network, and it scanned properly. That is a single test, not a guarantee for every phone.",
        ],
        privacy: [
            "The code is created in your browser, and what you type is not sent to our servers to produce it.",
            "A Wi-Fi QR code contains the network name and the password in readable form, so anyone who has the image can read the password. The tool warns about this. Only display a Wi-Fi code where you are happy for people to join.",
        ],
        mistakes: [
            "Printing the code too small. As a rule of thumb, make it at least about 2 cm wide for close-range scanning, and larger if it will be scanned from a distance.",
            "Using inverted or low-contrast colours without testing on several phones.",
            "Linking to a page that is not mobile friendly, or to a link with a typo.",
            "Never scanning the final printed version before sharing it.",
            "Posting a main-network Wi-Fi code where anyone can see it. Read our full [QR code guide](/blog/how-to-make-a-custom-qr-code-for-links-and-wifi) before you print one.",
        ],
    },

    "word-counter": {
        reviewed: "2026-12-31",
        howItWorks: [
            "You type or paste text, and the counter updates as you go. It reports words, characters with and without spaces, sentences, paragraphs and lines, and also shows unique words, the average word length, the average number of words per sentence, the longest word and an estimated reading time.",
            "The tool also compares your text with common limits, such as 280 characters for X, 160 characters for a single SMS, 2,200 for an Instagram caption and 3,000 for a LinkedIn post, and shows a bar for each. It lists guidelines for SEO titles and meta descriptions too. We used it to work out how many words fit in 1,000 characters in [how many words is 1,000 characters](/blog/how-many-words-is-1000-characters).",
        ],
        limits: [
            "Counting rules differ between platforms. A text that fits in one place can be a few characters over in another, so treat the bars as a guide and check the platform's own counter when the limit matters.",
            "Most limits count spaces as characters, but some forms count only characters without spaces. Check which method applies.",
            "According to the tool's own description, emoji are counted as single characters. Some systems count an emoji as two or more.",
            "Line breaks can count as characters on some systems and not on others.",
            "Reading time is an estimate based on an average reading speed, so it is not exact for any one reader.",
        ],
        privacy: [
            "The counting is done in your browser, and the text you paste is not sent to our servers to be counted.",
            "Do not paste confidential documents into any online tool unless you are comfortable with that.",
        ],
        mistakes: [
            "Comparing a count with spaces to a limit that excludes them, or the other way round.",
            "Trusting a word count from a different tool or program as exactly the same. Each program decides what counts as a word.",
            "Pasting text with hidden extra spaces or line breaks and being surprised by the count.",
            "Using the character figure for an SEO title without leaving room, since search engines often cut long titles by display width.",
            "Planning a post around the SMS or X limit and forgetting that links and emoji may be counted differently there.",
        ],
    },

    "image-compressor": {
        reviewed: "2027-01-01",
        howItWorks: [
            "The compressor opens your image in the browser, draws it on a canvas and saves it again in the format you choose: JPEG, WebP, PNG, or a PDF that contains the picture. For JPEG and WebP you can control the result in two ways. The quality slider sets how aggressively the picture is compressed, and the target size option lets you enter a size such as 200 KB. With a target size, the tool tries different quality levels until the result fits, and if the lowest acceptable quality is still too large it reduces the dimensions gradually as well.",
            "You can also change the width and height before saving, or pick a percentage scale. The result panel compares the new file with the original and shows how much was saved. Resizing first usually saves far more than lowering quality, because a photo displayed at 1,600 pixels wide does not need 4,000 pixels of detail.",
        ],
        limits: [
            "Images up to 20 MB are accepted, and the longest side can be up to 10,000 pixels, with a total of up to 50 megapixels. Accepted inputs are JPG, PNG, WebP, GIF and BMP. Very large pictures can take a few seconds and use a lot of memory on older phones.",
            "The result can be larger than the original. In our own test, a scanner-made JPEG of 304.2 KB became 394.0 KB when re-saved as JPEG at 75% quality. The tool showed a warning, and switching to WebP gave 223.8 KB. Judge by the file size, not by the quality slider. The full test is in [how local image compression speeds up SEO](/blog/how-local-image-compression-speeds-up-seo).",
            "JPEG and PDF output cannot store transparency, so transparent areas are filled with white. PNG and WebP keep transparency.",
            "If a WebP file comes out as PNG, your browser does not support saving WebP.",
            "PNG is lossless, so the quality slider does not shrink it. To make a PNG smaller, reduce the dimensions or change the format.",
        ],
        privacy: [
            "According to the tool's own FAQ, your image is opened and re-encoded by your browser and never leaves your device. You can confirm that yourself in the Network tab of your browser's developer tools.",
            "The same FAQ says the saved copy does not include EXIF details such as GPS location, camera model and timestamps, because the image is redrawn before it is saved. We have not checked that in a separate test, so look at the file's properties if it matters to you.",
        ],
        mistakes: [
            "Compressing an already compressed JPEG again and again, which lowers quality each time and may not make the file smaller.",
            "Using PNG for a photograph when JPEG or WebP would be much smaller.",
            "Lowering quality when the real problem is dimensions. If the image is much larger than it will be displayed, use the [Image Resizer](/tools/image-resizer) or reduce the size here first.",
            "Choosing a tiny target size for an image with a lot of fine detail, which leads to visible blockiness.",
            "Not comparing the before and after at full size. Screenshots with text show artefacts around letters very quickly.",
        ],
    },

    "password-generator": {
        reviewed: "2027-01-01",
        howItWorks: [
            "The generator creates passwords from your browser's secure random number generator, the source designed for cryptographic use, and not from the weaker Math.random function. It has three modes. Password mode lets you set a length and choose uppercase letters, lowercase letters, numbers and symbols. Passphrase mode joins several random words with a separator of your choice, and can capitalise them and add a number. PIN mode produces a numeric code.",
            "Below each result the tool shows a strength rating, the entropy in bits and an estimated crack time. The crack time assumes a very fast attacker making 10 billion guesses per second, so it is a comparison between options, not a promise. Entropy is a measure of how many possibilities an attacker would have to try: each extra bit doubles them.",
        ],
        limits: [
            "In our test, a 17-character password with all four character types was rated Very strong at 110 bits. A 5-word passphrase with a number was rated Fair at 45 bits, with an estimated crack time of 31 minutes. A passphrase that looks long can still be weak when it is built from a small list of words. Our tests are in [how to create a strong password](/blog/how-to-create-a-strong-password).",
            "The length slider runs from 8 to 64 characters and marks 16 as the recommended length.",
            "Some websites refuse certain symbols or limit the length. Turn off the options the site does not accept and raise the length to compensate, because each excluded character type shrinks the pool.",
            "Exclude similar characters and Exclude ambiguous symbols make a password easier to read or type by hand, but they slightly reduce its strength.",
        ],
        privacy: [
            "The page states that nothing leaves your device, and the generation runs in your browser. You can watch the Network tab in your browser's developer tools to check this yourself.",
            "For your real accounts, a password manager's built-in generator is usually the better choice, because it can save the password straight away. Treat any password shown on a screen you are sharing as exposed.",
        ],
        mistakes: [
            "Reusing one generated password on several accounts.",
            "Keeping passwords in a notes file or on paper that others can reach, instead of a reputable password manager.",
            "Trusting a passphrase because it looks long, and not checking the strength rating.",
            "Shortening a password to fit a website limit without checking the new strength.",
            "Not turning on two-factor authentication for email and banking, where a stolen password does the most harm.",
        ],
    },

    "base64-encoder": {
        reviewed: "2027-01-01",
        howItWorks: [
            "Base64 is a way of writing data using only 64 safe characters: letters, digits, plus and slash, with equals signs added as padding at the end. It exists so that data can travel through systems that only handle plain text, such as email, JSON and some web addresses. The tool's description says it converts text to Base64 and decodes Base64 strings in your browser.",
            "Encoding turns every three bytes of input into four characters of output, so the result is about one third longer than the original. Decoding reverses the process. Nothing is scrambled or hidden along the way: anyone can decode Base64, with or without this tool.",
        ],
        limits: [
            "Base64 is an encoding, not encryption. It gives no protection for passwords, keys or private data, so never use it as if it did.",
            "Text has to be turned into bytes before it can be encoded, and the usual choice is UTF-8. Text with accents or non-English letters can produce different Base64 in a tool that uses another encoding.",
            "Decoding fails if the input is not valid Base64, for example if it contains characters outside the set, has the wrong padding or was cut off when you copied it.",
            "Some systems use a URL-safe variant that replaces plus and slash with other characters. A string from such a system may not decode correctly in a tool that expects the standard set.",
            "We have not listed how this tool handles very large inputs, so test with your own data if size matters.",
        ],
        privacy: [
            "The tool's description says it works in your browser. Even so, do not paste secrets, tokens or private messages into any online tool unless you are comfortable with that, because Base64 text is trivial to decode.",
            "See [do browser-based tools upload your files](/blog/do-browser-based-tools-upload-your-files) for how to check what a tool does with your data.",
        ],
        mistakes: [
            "Treating Base64 as a way to hide or protect information.",
            "Copying only part of a Base64 string, or adding a space or line break inside it.",
            "Decoding text that was encoded in another character encoding and getting unreadable characters.",
            "Forgetting that the encoded version is about 33% longer, which matters for size limits.",
            "Pasting encoded JSON and not checking it after decoding. The [JSON Formatter](/tools/json-formatter) can validate the result.",
        ],
    },

    "text-case-converter": {
        reviewed: "2027-01-01",
        howItWorks: [
            "The converter changes the capitalisation of the text you paste. According to the tool's description, it offers uppercase, lowercase, title case, sentence case, camelCase and snake_case. The first four are for ordinary writing: headings, sentences and emphasis. camelCase and snake_case are naming styles used in programming, where words are joined without spaces.",
            "Each option applies a fixed rule to your text, so the same input always gives the same output.",
        ],
        limits: [
            "A converter follows rules, not meaning. It cannot know that a word is a name, an acronym or a brand, so results such as a lowercased country code or an uppercased product name need a manual check.",
            "Title case is not one standard. Style guides disagree about which small words stay lowercase, so the output may not match the style guide you follow. Read it through before you publish a headline.",
            "Sentence case cannot tell where a name or a capitalised term belongs, so proper nouns inside a sentence may come out in lowercase.",
            "We have not documented how the tool treats punctuation, numbers and accented letters, so test a short sample first when exact output matters.",
        ],
        privacy: [
            "Text you paste into any online tool is your responsibility, so do not paste confidential documents or credentials unless you are comfortable with that. You can check what a tool sends by watching the Network tab in your browser's developer tools.",
        ],
        mistakes: [
            "Converting a whole document to title case and not checking acronyms and names.",
            "Using uppercase for long passages. It is harder to read, and screen readers may treat it differently.",
            "Expecting camelCase or snake_case to change the words themselves. They only change capitalisation and separators.",
            "Converting text that is already correct and introducing errors, for example lowercasing a name.",
            "Not counting characters afterwards when a limit applies. The [Word Counter](/tools/word-counter) shows the length of the converted text.",
        ],
    },
};