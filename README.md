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
