# Security and privacy

MuntAtlas SA is a free static GitHub Pages site. No account, application server, database, tracking analytics, payment interface or secret API key is required.

- All photo recognition happens on-device. OCR library, worker, WebAssembly and English model are pinned and served from the same origin. The library and application bundle use SHA-384 Subresource Integrity; OCR-ASSETS.sha256 documents release asset checksums. A restrictive meta Content Security Policy prohibits external script and network fetches by the document, inline JavaScript, frames, objects, external form submission and base rewriting; only WebAssembly compilation is allowed, not arbitrary JavaScript eval.
- Uploaded files are checked for JPEG, PNG or WebP signatures and a 25 MB limit, then decoded and checked for dimensions (40 megapixels, maximum side 12,000 pixels). These are safeguards, not a guarantee against malicious decoder bugs or resource exhaustion. Photos are kept in memory, cleared on withdrawal or page exit; no image bytes are persisted to local storage. A different browser or clearing site storage can remove preferences and collection data.
- Links open with no opener/referrer; controlled source-link construction rejects non-HTTPS URLs. CSV cells that could be interpreted as spreadsheet formulas are neutralised.
- The visitor-facing application JavaScript is bundled and minified without a source map. This discourages casual copying and reduces download overhead but does not prevent inspection, downloads or copying. The public repository and its history remain publicly accessible.
- GitHub controls HTTP response headers, infrastructure, TLS, logs and availability. Meta CSP cannot enforce frame-ancestors; custom response headers such as CSP frame-ancestors and Permissions-Policy require a suitable host/proxy. No claim of absolute security or POPIA certification is made. Keep dependencies reviewed and updated; report vulnerabilities privately through an appropriate GitHub security-reporting route, without posting private photos or records.

## Pinned OCR provenance
- Tesseract.js 5.1.1: https://github.com/naptha/tesseract.js (Apache 2.0), distribution from https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/
- Tesseract.js-core 5.1.1: https://github.com/naptha/tesseract.js-core (Apache 2.0), distribution from https://cdn.jsdelivr.net/npm/tesseract.js-core@5.1.1/
- English model: https://cdn.jsdelivr.net/npm/@tesseract.js-data/eng@1.0.0/4.0.0_best_int/eng.traineddata.gz (Tesseract trained data; Apache 2.0 https://github.com/tesseract-ocr/tessdata_best/blob/main/LICENSE).
- The two supplied licence files retain upstream Apache 2.0 notices. Check release integrity with `sha256sum -c OCR-ASSETS.sha256`.
