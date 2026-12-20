# Recognition benchmark — v0.7 (20 December 2026)

## Method
Six genuine Museums Victoria specimens (both sides, 700 px per side) were deliberately withheld from the visual reference index. They are different physical coins from the matching reference specimens; catalogue records remain available, but their filenames, dates and family labels are not passed to the recognition engine. The benchmark uses the same JavaScript image transforms, descriptor, ranking and decision logic, with native Tesseract CLI in place of browser WASM OCR. Readings use native word confidence. The three identical-reference controls are not independent tests and do not measure generalisation. This small, non-random historic sample cannot estimate real-world accuracy, modern-coin accuracy, or grading accuracy.

| Measure | Result |
|---|---:|
| Identical-reference positive controls | 3 / 3 |
| Correct family ranked first using dated reverse | 3 / 6 |
| Correct family among top three reverse visual suggestions | 5 / 6 |
| Correct family present in final review list | 5 / 6 |
| Correct automatic full date and denomination | 0 / 6 |
| Incorrect automatic full attribution | 0 / 6 |
| Referred for review or retry | 6 / 6 |

**Interpretation:** this release improves the usefulness of candidate review and avoids automatic false attribution in this limited sample. It does not yet provide dependable automatic date or denomination reading on independently photographed historical coins. Confirm the stamped date and denomination before any valuation; there is no automatic grading model. Actual phone photos, modern coins, damaged and foreign coins need a larger blinded benchmark.

| Independent specimen | Expected family/date | Reverse visual top 3 | Final result |
|---|---|---|---|
| [ref-mv-67203.webp](https://collections.museumsvictoria.com.au/items/67203) | zar-1s:1897 | union-farthing, zar-1s, union-5s | review; correct family listed |
| [ref-mv-67216.webp](https://collections.museumsvictoria.com.au/items/67216) | zar-penny:1898 | zar-penny, union-5s, union-penny | review; correct family listed |
| [ref-mv-56883.webp](https://collections.museumsvictoria.com.au/items/56883) | zar-pond:1893 | zar-pond, zar-halfpond, union-5s | review; correct family listed |
| [ref-mv-65119.webp](https://collections.museumsvictoria.com.au/items/65119) | zar-halfpond:1897 | zar-halfpond, zar-5s, zar-pond | review; correct family listed |
| [ref-mv-67187.webp](https://collections.museumsvictoria.com.au/items/67187) | zar-2s6d:1896 | zar-halfpond, union-5s, zar-penny | review; correct family missing |
| [ref-mv-67205.webp](https://collections.museumsvictoria.com.au/items/67205) | zar-6d:1894 | union-5s, zar-6d, zar-penny | review; correct family listed |

Reproduce from the repository root using `node test.js`; optional image benchmark: install development-only `@napi-rs/canvas` and Tesseract CLI (English data), then run `node benchmark.js`. No production dependency or hosting fee is introduced.
