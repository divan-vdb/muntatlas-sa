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

## v0.10 expanded held-out benchmark — 22 December 2026

The original six Museum Victoria specimens were retained, plus three new independently withheld Rijksmuseum specimens (1892 ZAR threepence, 1897 ZAR sixpence, 1746 Utrecht VOC duit). The latter has only one available dated-side photograph. No held-out descriptor enters the matching index. Colonial context cannot automatically establish an issue or Cape circulation attribution. Method unchanged except for accepting one-sided museum photographs.

| Measure | Result |
|---|---:|
| Identical-reference positive controls | 3 / 3 |
| Correct family ranked first | 5 / 9 |
| Correct family among top three dated-side visual suggestions | 7 / 9 |
| Correct family in final candidate list | 7 / 9 |
| Correct automatic full date and denomination | 0 / 9 |
| Incorrect automatic full attribution | 0 / 9 |
| Referred to review or retry | 9 / 9 |

| Held-out specimen | Expected type/date | Dated-side visual suggestions | Final result |
|---|---|---|---|
| ref-mv-67203.webp | zar-1s:1897 | zar-1s, union-farthing, union-5s | review; correct family listed |
| ref-mv-67216.webp | zar-penny:1898 | zar-penny, union-5s, union-1s | review; correct family listed |
| ref-mv-56883.webp | zar-pond:1893 | zar-pond, union-5s, colonial-voc | review; correct family listed |
| ref-mv-65119.webp | zar-halfpond:1897 | zar-halfpond, zar-5s, zar-pond | review; correct family listed |
| ref-mv-67187.webp | zar-2s6d:1896 | zar-halfpond, union-5s, zar-penny | review; correct family missing |
| ref-mv-67205.webp | zar-6d:1894 | union-5s, zar-6d, zar-penny | review; correct family listed |
| ref-rijks-200100335.webp | zar-3d:1892 | zar-6d, colonial-voc, zar-3d | review; correct family listed |
| ref-rijks-200100376.webp | zar-6d:1897 | zar-1s, union-5s, griqua-quarter | review; correct family missing |
| ref-rijks-20095736.webp | colonial-voc:1746 | colonial-voc, union-farthing, union-5s | review; correct family listed |

The expanded real-photo library makes candidate review more useful but is not validated for automatic exact attribution or grading. These are small, non-random museum images rather than representative phone photographs. All nine need manual confirmation.

## v0.11 — current active library and geometric stress test (22 December 2026)

The revised image-permission gate removes two historical gold holdouts from the publicly deployed test set, leaving seven independent reference specimens. These figures are not directly comparable to the nine-specimen v0.10 sample because the active library and sample differ. All remaining holdouts were kept outside the matching index.

| Measure | Result |
|---|---:|
| Identical reference controls | 3/3 |
| Correct family ranked first on dated side | 4/7 |
| Correct family within top three dated-side suggestions | 5/7 |
| Correct family in final review list | 5/7 |
| Correct automatic full attribution | 0/7 |
| Incorrect automatic full attribution | 0/7 |
| Referred for manual review | 7/7 |
| Correct family among top three on rotated/exposure stress variants | 7/14 |

The additional 14 variants consist of two in-memory transforms of each of the seven withheld photos, using rotation, modest scale/offset, darker/brighter appearance or mild blur. They are **not independent new specimens or actual smartphone captures**, and no variant is stored in the site or reference index. They are visual-family tests, not date OCR or grading tests. Performance remains insufficient for unsupervised automatic valuation. The next goal is genuinely independent mobile photos for all major types, subject to rights and scope.
