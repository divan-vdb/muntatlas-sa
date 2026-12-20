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
