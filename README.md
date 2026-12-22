# MuntAtlas SA
Free public-interest South African numismatic reference, designed for GitHub Pages. Static HTML/CSS/JS. No account, server API or paid recognition. On-device OCR via Tesseract.js; browser fetches library/model from CDN.
 
## Publish
Create a public repository named `muntatlas-sa`, push all files to `main`, open Settings → Pages → Build and deployment → Deploy from a branch → main / (root). Expected project URL: https://divan-vdb.github.io/muntatlas-sa/ (only after successful publication).
 
## Catalogue and valuation
This first catalogue is a type-level seed with historical search windows, not an exhaustive verified year-by-year database. Dates in windows do not prove an issue exists. Source links are included. Extend with independently researched annual issue records, attributable reference photos, mintage, variants, dated completed comparable sales; document source, access date and data rights. Do not copy an entire proprietary catalogue or scrape where permission is absent. No automatic grade, authenticity guarantee, or unsupported price. Dealer buying quotes are clearly dated and separate from collector values.
 
## Test locally
Use a local static server, e.g. `python3 -m http.server 8000`. Run `node test.js` for unit tests.

## Issue-level mintages and selling
`research.js` holds attributed production counts keyed by coin type and exact year. Each row states its production/finish scope; proofs included in totals are never added again. Missing data is unknown, not zero. Do not conflate a calendar-year production figure with the surviving population or the number still in circulation. Selling suggestions are selected by coin class and existing indicative price, not sponsored. Verify eligibility, current commission, payment and postage directly with each channel (reviewed December 2026).

## Photo-first scanner (v0.2)
Take or choose a photo, optionally add the other side, then tap Detect coin. The local image pipeline estimates the circular rim, crops and enhances the image, unwraps lettering and recognises text with Tesseract.js. The denomination/date parser uses catalogue constraints. Only a clear match opens the valuation automatically; ambiguous matches require confirmation. The visual reference gallery contains the 1952 Cape commemorative crown (Windrain, CC0) and 1898 ZAR penny (Петров Эдуард, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), [original](https://commons.wikimedia.org/wiki/File:Penny_of_the_South_African_Republic_(Transvaal),_1898.jpg), unchanged file renamed `coin-1898.jpg`). Similar designs spanning multiple years still need date evidence. This is not a trained multi-class or grade model. Photo sharpness/lighting are checked, not numismatic wear or authenticity; prices remain source-backed indications, not grade-adjusted appraisals. Run `node test.js`.

## Consent and honest grading (v0.3)
The estimate acknowledgement is mandatory before showing a coin valuation and separate photo permission is required before capturing or analysing an image. Checkboxes are opt-in, versioned, browser-local, and revocable in Terms & privacy. Revocation clears active photo data and cancels further processing. Coin records are explicitly opt-in and kept in localStorage only, with deletion and CSV export. No account, database, public listings or sales transactions. The visual guide presents 13 illustrative grades on an original medallion and links to authentic graded photographs and grading standards. A self-assessed grade or explicit “Not sure” is required before displaying available price evidence. Existing price evidence is not grade-adjusted. Legal wording preserves non-waivable rights; seek independent South African legal advice before expanding the project.

### v0.4 — master issue-evidence archive (19 December 2026)
- `catalogue.js` and `catalogue-extra.js` define 152 coin-family references, including foreign circulation context, undated tokens, sovereigns, patterns, circulating commemoratives and official 2026 products.
- `master-catalogue.js` joins source-checked observed dates, historic mint production and annual product listings. Documented records are distinct from research windows and exclusions. A PCGS date is evidence of a graded specimen, not the mintage or a complete annual series.
- `references.js` and `IMAGE-CREDITS.md` document licensed photographs and exact date/denomination sides for local comparison. The visual gallery is sparse: no claim of universal visual recognition.
- `research.js` holds 223 reported production/mintage records. Edition ceilings are never presented as actual mintage numbers. Current circulating/surviving counts are unknown.
- The public Catalogue page exports the whole evidence index as CSV with status, citation URLs, edition limits and caveats. Unverified year slots are research tasks, not proven coin issues.
- The scan engine confirms dated matches only against documented issue/product records. It requests review for ambiguities and withholds unsupported valuations. No account or remote image storage; all prior consent and self-assessment controls remain.
- Not complete: historic foreign mint/date lists, many exact commemorative product formats, errors, language/die varieties, proof/circulation splits, photos and condition-specific sales evidence still need sourcing.

### v0.5 — archival evidence and comparable sales (20 December 2026)

- Added page-specific historical handbook production references and separated proof-only/non-issue dates from circulation issues. Historic print figures may include proofs and are not audited mint returns. Previously sourced records take precedence.
- Extended dated decimal, presidential, pattern and Krugerrand references, including official product listings and individually scoped declared product sales. Product sales, edition limits, production and current circulating quantities are not interchangeable.
- Added individual reported closed-lot results; use the date, exact grade/designation, grading service and finish. A ZAR comparison range needs at least two matching sales within three years, and is withheld for damage or unknown finish. International results stay in their original currency. A marketplace's reported sold result is not confirmation of payment or authentication.
- Added six credited specimen photographs; shared, undated portrait sides are gallery-only, not recognition inputs. OCR denomination/date evidence takes priority over conflicting visual candidates.
- Remaining research slots are explicitly visible in the Catalogue. The broad series-level targets are not a count of every missing collectible design. Photo coverage and sales coverage remain a limited reference set, not a complete trained model.
- Run `node test.js` to validate the catalogue, consent, grading, recognition logic and comparable-sales filters.

### v0.6 — expanded issue and sales archive (20 December 2026)

- Resolved all 19 previously tracked specific year research slots; exclusions concern the named type, not necessarily every coin of the denomination.
- Added individual Natura, Protea, Big Five, Waterberg and other biosphere issues, invention crowns and tickeys, and the democracy R50, with SA Mint product-sales data. Reported single products, set sales and edition caps stay separate. The official sales and design archive can differ in edition-scope descriptions; the product-sales table is used for each reported individual product cap, not presumed actual mintages.
- Added eight licensed reference images with author/source/derivative attribution. Shared or undated sides are gallery-only. When multiple sides are supplied, OCR checks both even if one visual match is close. Modern Roman-numeral dates and accompanying precious-metal weight legends are accepted.
- Expanded historical and modern closed-lot evidence, preserving currency, exact grade, finish, grading organisation and any specified variety. Named-variant sale records are excluded from generic ranges. Catalogue mode and CSV expose the sales evidence for independent review.
- Ten broad series-level research targets remain; this is not exhaustive 1652–2026 visual coverage. No new backend, account data, paid API or paid hosting.

### v0.7 — two-sided recognition and independent specimen validation (20 December 2026)

- Added 19 paired historical museum specimens (38 side photographs), photographer Justine Philip / Museums Victoria, CC BY 4.0, resized from medium-resolution originals. Six specimens are held out from matching for independent validation.
- The active gallery now has 38 photo sets across 19 type families. Seven former 1961+ gallery photos are inactive pending currency-image reproduction permission. Older files remain in repository history; official SARB and SA Mint links substitute for embedded modern designs. See the [SARB reproduction policy](https://www.resbank.co.za/en/home/publications/publication-detail-pages/other-publications/2026/currency-image-policy).
- Local matching now proposes visual candidates using multiple relief descriptors. The OCR parser checks multilingual country names, punctuation, historical split dates, and evidence conflicts between uploaded sides. Tentatively repaired dates or uncertain visual resemblance never confirm the exact issue by themselves. Candidates show reference thumbnails where available and a manual fallback.
- See [BENCHMARK.md](BENCHMARK.md) for the independent test and limitations. The identical-reference controls passed; held-out historical specimens still require manual review. Do not interpret this release as a trained or validated automatic grading or universal coin identification model.
- Static GitHub Pages, on-device photo analysis, existing consent, no accounts, no fees.

### v0.8 — collector catalogue and photorealistic grading references (21 December 2026)
- 241 additional individually dated coin families/records: Natura 1994–2017, historical and modern Protea, Big Five I–III, 2021 2oz Krugerrands, early South African Inventions and Big Cats, and reptile gold rand issues. Historical Protea quantities are explicitly reported catalogue figures with unverified scope; no set cap is represented as actual coin mintage.
- Catalogue totals: 493 families, 1,476 documented dated records, 724 issue-year production/sales entries, 38 genuine-photo reference sets and 67 closed-sale comparisons. The ten broad research targets persist for remaining variants, historical issues, product formats and counts; this is not exhaustive all-date photographic identification.
- Recognise canonical Roman years, weight-marked early gold, and both rand/ounce legends, keeping size-ambiguous products in review. The visual matching set is unchanged; these new rows are catalogue/OCR candidates, not a newly trained model.
- Sixteen compact WebP photographic simulations replace schematic canvases in both grading views. They depict an invented medallion, not actual certified coins. Images can be enlarged and are not fed into photo recognition. Self-grading, optional unknown grade, disclaimers and real-photo guidance remain intact.

### v0.9 — privacy, safer photo handling and original site branding (22 December 2026)

- Self-hosted pinned OCR library, worker, WebAssembly and language model; no external OCR CDN runtime calls. Consent notice version updated.
- Restrictive page Content Security Policy, referrer protection, application and OCR library integrity checks, photo signature/dimension limits, safe export cells and blob URL cleanup.
- Production script is bundled and minified without source maps; this does not make browser code or the public repository private. Original material rights and independent licences are documented in COPYRIGHT.md. See SECURITY.md for the security model, verification and limitations.
- Research queue updated with additional historic museum specimens; photographs are only activated after licensed files are physically obtained and checked.

### v0.10 — genuine museum photograph expansion (22 December 2026)

- Added 13 genuine public-domain Rijksmuseum specimen sets (18 photographed sides), including five paired ZAR/Union coins and eight single dated-side VOC duits from Holland, Zeeland, Westfriesland and Utrecht. Each image is stored locally, linked to its museum record, with source and rights in IMAGE-CREDITS.md. The active gallery grows from 38 to 51 sets across 21 type families.
- Ten new references enter visual candidate matching; three separate physical specimens are held out for the benchmark. Colonial specimens only suggest a type, never a confirmed Cape issue or circulation provenance. Exact-year photos appear first where available.
- New benchmark: 7 of 9 held-out specimens appear among the three dated-side visual suggestions and in final review; 0 correct and 0 incorrect automatic full attributions. All nine require review. See BENCHMARK.md for the full results and limitations.
- Preserve self-hosted on-device scanning, consent, existing security and the modern currency-image permission restriction; no accounts or fees introduced. Catalogue totals remain 493 type families and 1,476 documented dated records.

### v0.11 — source links, permission gate and recognition safety (22 December 2026)

- Verified 27 additional external photographic references: 23 museum object records and four professional PCGS sources. 56 total external specimen links (including 29 previously acquired image records moved to link-only) and 29 local reference photo sets across 12 early historical families. The 493 type families and 1,476 documented dated records remain intact; 724 production/sales entries remain available.
- Reviewed the SARB policy version 4 effective 1 April 2026. Since the policy includes old-series currency and certain gold pounds/sovereigns, temporarily hold Union/Republic and historical gold-pound images pending clarification. New public assets are not deployed for these issues. The linked museum/PCGS references are not matching descriptors. Prior public Git history may retain copies. See CURRENCY-IMAGE-PERMISSIONS.md for the unsent application draft and storage/expiry concerns.
- Improve OCR decision safeguards with explicit ruler/date consistency for Union issues and the paired 1652/1952 inscription on the 1952 crown, conditional on South African legend and clear five-shilling denomination. The standalone full catalogue, local scanning, mobile design and estimates disclaimer remain available.
- Separate independent specimen tests from rotated/exposure-adjusted stress tests; these are not a real-world phone-photo validation or certified grade model.

**Current deployment:** withheld binary image paths are replaced by inert 1×1 neutral placeholders, not coin photographs. They are excluded from the reference gallery and recognition index. Prior public Git history may retain the earlier photographs; no history rewrite has been performed.
