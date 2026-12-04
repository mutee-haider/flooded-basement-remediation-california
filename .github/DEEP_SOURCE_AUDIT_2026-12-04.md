# California deep source audit and implementation reconciliation
December 4, 2026

## Audit basis
The attached master implementation prompt requires preserving useful content, approved URL architecture and business identity, researching each important page individually, and recording all verified and outstanding findings. The GitHub Actions source checker read all 738 HTML pages and compared them with 738 sitemap URLs. It is static-source QA only.

## Verified completed changes
- Source-level critical checks passed with **zero failures** in GitHub Actions run [47330142682](https://github.com/mutee-haider/flooded-basement-remediation-california/actions/runs/47330142682) at commit b4a97d3 before the one-time deduplication.
- Nine county raw service-template expressions were replaced with visible county-specific cleanup guidance.
- Five short city pages received more accurate sources and nonduplicated introductions; four additional city pages had irrelevant geographic claims replaced with locally referenced information.
- Seven short neighborhood pages received locally sourced decision guidance; Bankers Hill and Pico-Robertson pages were corrected for misleading references and generated place-name artifacts.
- Fifteen pages had requested em dash punctuation removed, and remaining Acampo, El Cerrito and Upland grammar defects were corrected.
- A restricted one-time GitHub Action [47330267031](https://github.com/mutee-haider/flooded-basement-remediation-california/actions/runs/47330267031) committed exactly **301 removal edits for repeated introductions**, without changing the URLs or deindexing any page. Full changed-path list: [source record](DUPLICATED_INTROS_REMEDIATED_2026-12-04.md).
- Including the previous nine services, eight blogs and fourteen guides, **375 unique HTML files** were modified during the two most recent implementation programs excluding earlier 235-page priority geography work. Some of the edited files also belong to that older set.
- All touched HTML sitemap entries reflect actual December 4 source edits. The **738 unique URLs** remain intact. No blanket redirects, page deletions or noindex directives were applied.
- New audit tools: source QA script, Actions workflow, per-page CSV and keyword ownership CSV.

## Remaining high-priority findings
- **321 pages** were found to share many long paragraphs word-for-word in the pre-deduplication source scan. Repeating general restoration information across geographic pages is a potential low-value/scaled-content risk. It cannot safely be resolved by mechanically substituting locality names.
- **308 pages** used a generic California-wide statement that should receive independent local editorial consideration.
- **141 geographic pages** were flagged for fewer than 1,000 visible words in the pre-deduplication scan. Word count alone is not a violation, but source-level examples contained repeated structures and limited original local value.
- These three categories overlap. They are flagged for individual research, not as independently verified Google penalties or automatic grounds for deletion.
- Actual business qualifications, street-address service reach and authentic customer evidence remain unverified. Do not invent reviews, response times, company staff or project photos.
- Live production HTTPS, Netlify or Cloudflare deployment, mobile behavior, accessibility, 75th-percentile Core Web Vitals, and Google Search Console query-to-page/indexing/manual-action data have not been directly verified.
- Do not assume all location pages are high-quality simply because all 738 pass code-level checks. Editorial sign-off remains pending, especially for the repeated shared geographical content.

## Scope and implementation counting
- Latest program: **301 exact intro duplicates removed**.
- Targeted local corrections: **18 pages** (9 cities and 9 neighborhoods), plus **9 county pages**, plus **15 punctuation cleanup pages**, plus **3 grammar adjustments** (some overlap).
- Earlier supplementary service/blog/guide release: **31 pages**.
- Distinct HTML pages touched across these sets: **375**. Touching a file does not mean the entire page has been rewritten.
- Page types edited during the combined sets: services: 9, blog: 8, guides: 14, cities: 201, neighborhoods: 134, counties: 9.

## Prioritized further verification
1. Confirm production serves the latest GitHub commit, nested paths, sitemap and images.
2. Review the actual Search Console page indexing and query-to-page performance before deciding any merge, canonical change or noindex.
3. Re-research each remaining location page with verified local sources, and confirm approved coverage boundaries. Avoid adding content just to increase word count.
4. For pages still sharing generic prose, replace only unsupported or redundant passages with genuinely distinct evidence or remove redundant blocks where safe. Preserve useful content.
5. Confirm business identity, credentials, real operational ZIP reach and permissioned imagery with the business owner.
6. Run mobile browser, schema semantics, accessibility and Core Web Vitals tests on production. The GitHub workflow only checks source markup and repo-local URLs.

References: https://developers.google.com/search/docs/essentials/spam-policies ; https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap ; https://www.epa.gov/flooded-homes


## Final source QA after automated duplicate-intro cleanup

GitHub Actions [run 47330514025](https://github.com/mutee-haider/flooded-basement-remediation-california/actions/runs/47330514025) **passed** on the 738-page site after the 301-page exact-introduction cleanup. Verified: **738 source pages**, **738 unique sitemap entries**, **0 missing sitemap target pages**, **0 critical source-test errors**, and **0 flagged exact duplicated introductions**. Source warnings remaining at this checkpoint: **308 generic-local-language pages**, **25 within-page repeated-paragraph pages**, **146 short local pages**, and **one blog directory lacking optional schema** plus one generated article-grammar defect. This latest commit addresses the optional blog directory schema and final Eastside grammar defect. Production, GSC, performance and individual geographic content accuracy remain outside the source test.


## Approved locality directory link reconciliation

The client-approved coverage dataset contains **797 unique locality records** and **1,393 unique ZIP codes**. At this source revision, the repository contains **416 published city detail pages** and a city directory index. Before correction, the search dataset linked only **188** of those city detail pages. **227** genuine existing city pages had null URL entries, including **Tulare**, whose approved record maps to its existing `/cities/tulare-city/` page. These 227 URLs were restored using verified existing repository file paths, without inventing destinations or adding localities. Now **415** approved names link to published city pages; **382** approved locality entries remain unbuilt and have null links. **One existing city page**, `/cities/south-lake-tahoe/` (ZIP 96150), is outside this approved 797-record directory and was **not** automatically deleted, deindexed or redirected. It needs owner/GSC review, as it may be outside confirmed approved coverage. This remains an editorial/operational blocker, not a routine URL cleanup.

The source QA script now reports broken or missing directory links to built pages as critical source errors, and flags published city pages outside the approved directory for review. It does not automatically publish missing locality pages.
