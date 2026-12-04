MH RESTORATION | CALIFORNIA STATIC SITE DEPLOYMENT
Updated December 4, 2026

Repository: https://github.com/mutee-haider/flooded-basement-remediation-california
Production domain: https://floodedbasementremediationca.us/
Production branch: main

SOURCE STRUCTURE
738 existing index.html pages recorded in sitemap.xml. Current counts: homepage 1; approved service pages 9 plus service directory; 417 city pages; 27 county pages; 253 neighborhood pages; guides 14; blogs 8 plus blog index; supporting directories and business pages. ZIP references are listed within location pages; no ZIP-only or service-by-location pages were added.

DEPLOYING THE WEBSITE
This is a static HTML website. Do not run npm install, Astro, Vite or a SPA build. There is no package.json and no compilation step.
Cloudflare Pages: framework preset None; build command blank; build output directory "." (repository root); production branch main.
Netlify: connect main; publish directory "." from netlify.toml; no build command. Pretty URLs use the existing /path/index.html directory structure. Do not add an SPA catch-all redirect, which can hide real 404s.
After deploying, verify that "/" and nested /services/, /cities/ and /neighborhoods/ routes return the expected pages, not a 404, and that /sitemap.xml returns the XML sitemap.

IF YOU SEE "PAGE NOT FOUND"
1. Verify the platform is using this repository and its main branch.
2. Verify the publish/output directory is "." rather than "dist" or "public".
3. Ensure the deployed commit includes the root index.html and nested directories with index.html.
4. Check the domain DNS/SSL and deployment logs, then test a known nested page.
5. Do not change hundreds of canonicals or set up a catch-all redirect to mask a wrong publish directory.

SEO & BUSINESS VERIFICATION
Code in GitHub is not proof of a successful live deployment, a crawl, Google indexing or any ranking.
Before relying on area coverage claims, verify real dispatch reach, supplied ZIP associations, qualifications and business data. Do not present illustrative WebP images as actual MH Restoration jobs. The QA files under .github/ and tools/ identify source checks and unresolved editorial concerns.
Current company phone shown on site: +1 (888) 853-1821.

COVERAGE DIRECTORY UPDATE: On December 4, 2026 restored 227 missing links to already-published city pages in assets/coverage-directory.json. Total approved locality entries: 797; approved unique ZIPs: 1393; currently linked published approved city details: 415; 382 approved entries remain not published. One existing South Lake Tahoe page falls outside the approved directory and must be reviewed before any redirect or deletion.
