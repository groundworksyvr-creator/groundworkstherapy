# Groundworks Therapy website audit (Phase 1)

Audited: `index.html` in this repo, 7 December 2026. No changes have been made to the site.

## How this was tested

- Lighthouse 12.8 (mobile and desktop presets) and Playwright with Chromium, at 390px, 360px and 1366px wide.
- **The live site could not be reached from this test environment** (network policy), so the page was served locally from the repo. Two things differ from the live site:
  - The local server doesn't compress files. Cloudflare does, but that only shrinks this page from 2.2 MB to about 1.6 MB, because the embedded images barely compress. Live mobile scores will be a little better but still poor.
  - YouTube, Jane App and Google Maps were blocked, so external links weren't clicked and the YouTube embeds didn't load. Live, the three embeds add a lot of JavaScript once a visitor scrolls near them.
- Please confirm the scores on the live site at pagespeed.web.dev once Phase 2 ships, so we have a real before and after.

## Scores

| | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| **Mobile** | **55** | 96 | 100 | 100 |
| **Desktop** | 73 | 96 | 100 | 100 |

| Mobile metric | Result | Target |
|---|---|---|
| First Contentful Paint | 12.3 s | under 1.8 s |
| Largest Contentful Paint | 13.6 s | under 2.5 s |
| Total Blocking Time | 0 ms | fine |
| Cumulative Layout Shift | 0 | fine |
| Total page weight | 2,247 KB | under 500 KB |

**The 100s flatter the site.** Lighthouse's SEO score only checks basics (a title, a meta description, crawlable links). It doesn't measure local relevance. Accessibility shows 96 only because the scroll-reveal animation hides every section below the hero while Lighthouse scans. Checked by hand, the gold labels on cream fail contrast in about a dozen places (see issue 10).

## What a phone visitor sees first (390 x 844)

| Element | Above the fold? |
|---|---|
| Book button (nav) | Yes |
| "Book a Session" hero button | Yes, just (bottom edge at 705px of 844) |
| "New ICBC Patients" button | Yes at 390px; **no** at 360px wide |
| Click-to-call phone link | **No.** The first one is about 13,000px down the page |
| Direct billing info | **No.** None of the plans you direct bill (Sun Life, GreenShield, Pacific Blue Cross and others) are named anywhere on the site. "Direct billing" shows up once, inside a closed FAQ answer |
| Location ("Burnaby", "Edmonds") | **No.** First shown in the section below the hero |
| Which days Ben works | **Nowhere on the page.** "Wednesday", "Friday" and "Saturday" never appear |
| Star rating or review count | **No** |

The hero spends most of its height on the 150px emblem (the nav already shows the logo) and a tagline. Nothing up top tells a visitor *where*, *when*, *whether insurance is billed* or *how to call*.

---

## Issues ranked by impact on bookings and local search

Effort: **S** = under an hour, **M** = a few hours, **L** = a day or more.

### 1. The page is 2.2 MB because every image is embedded in the HTML (mobile LCP 13.6 s)

- **What's wrong:** All 8 images are base64 text inside `index.html`, making up 2.1 MB of its 2.2 MB. The 900x900 logo PNG (337 KB) is embedded **three times**, and it displays at 46px, 150px and 32px. The favicon is another 137 KB. The browser can't paint anything until it has downloaded nearly all of that, and none of it can be cached between visits. The "lazy" gallery images can't actually lazy load because they're already in the HTML.
- **Why it matters:** This is the biggest single problem. On a typical phone connection people see a blank green screen for several seconds and many leave before the Book button shows up. Page speed is part of Google's ranking signals, and Google Ads scores landing page experience, so a slow page also raises your cost per click.
- **Fix:** Move the images out to real files (`/images/...`). Resize the logo to about 300px and save it as WebP or SVG (roughly 10 to 20 KB). Resize the portrait and gallery photos to their display sizes as WebP, add `width` and `height`, and keep `loading="lazy"` below the fold. Give the favicon its own small file. The HTML should drop from 2.2 MB to about 45 KB, and total first-load weight to under 300 KB. A one-time image conversion can be done without adding anything to the project.
- **Effort:** M

### 2. Direct billing and insurers are invisible

- **What's wrong:** None of the plans you direct bill are mentioned anywhere (Sun Life, GreenShield, Pacific Blue Cross, plus the other extended health plans you're approved for). The only billing text is a closed FAQ saying "Direct billing is available for many extended health plans", which sounds like a maybe. ICBC is covered well, but nothing near the top mentions it either.
- **Why it matters:** "Do you direct bill my plan?" is one of the first things RMT patients check, and people searching for "Pacific Blue Cross massage Burnaby" or "direct billing RMT Burnaby" have nothing on your page to match. It's a free trust and conversion signal you aren't using.
- **Fix:** Add a short line in the hero (for example "Direct billing to 35+ plans including Sun Life, Manulife, Canada Life, GreenShield, Pacific Blue Cross and ICBC"), a small "Insurance and direct billing" block near the rates with the full list of about 39 plans (listed in CLAUDE.md) in an expandable section, and a rewritten FAQ answer that names the main ones. Plan names are what people search for, so the full list is worth showing. Add the same facts to the schema (issue 7).
- **Effort:** S

### 3. No way to call from the top of the page, and ICBC inquiries are email-only

- **What's wrong:** There's no phone link in the nav or hero. The number only appears in the Visit section and the footer, as small text links (about 115x19px, below the 44px minimum tap size). The ICBC section's only call to action is "Email for Inquiries", even though accident patients often want to talk to someone.
- **Why it matters:** For local service searches on phones, a tap to call is often the conversion. Phone taps are also something Google Ads can count.
- **Fix:** Add a "Call" button next to "Book a Session" in the hero, and a slim sticky bar at the bottom on phones with **Book** and **Call** (it shows up after the hero scrolls away). In the ICBC section, offer "Call 604-817-0880" next to "Email". Make all `tel:` and `mailto:` links at least 44px tall.
- **Effort:** S

### 4. The title, H1 and meta description don't target how people search

- **What's wrong:**
  - Title is 92 characters (Google cuts off around 60), leads with the brand rather than "RMT Burnaby", and contains an em dash.
  - Meta description is 245 characters (cut off around 155) and doesn't mention the insurers or the days.
  - The H1 is "Assess. Treat. Rebuild." It's a good tagline but has no search words in it. None of the H2s say "massage therapy", "RMT", "Burnaby" or "ICBC massage". The ICBC heading is "Recently been in an accident?"
- **Why it matters:** The title and H1 are the strongest on-page signals for "RMT Burnaby" and "massage therapy near Edmonds". Right now the main keyword phrase only appears in body copy.
- **Fix (example wording, to agree with you first):**
  - Title: `RMT in Burnaby (Edmonds) | Groundworks Therapy, Ben Tsang` (57 characters)
  - Meta description: `RMT Ben Tsang at Rise & Be Wellness, Edmonds St, Burnaby. Evening and Saturday appointments. Direct billing to 35+ health plans and ICBC.` (137 characters)
  - H1: keep the tagline visually, but make the H1 read "Registered massage therapy in Burnaby" with "Assess. Treat. Rebuild." as the display line, or the other way round, without changing the look.
  - ICBC H2: "ICBC massage therapy in Burnaby".
- **Effort:** S

### 5. No analytics or conversion tracking at all

- **What's wrong:** There's no GA4 tag, no Google Ads tag, and no click tracking on Book or phone links.
- **Why it matters:** You can't tell which sources bring bookings, and your Google Ads campaign is optimizing blind. Bookings complete on Jane (a different website, run under Rise & Be's account), so the site itself can only measure "clicked Book" unless Jane's own tracking is turned on.
- **Fix:** Phase 3 (see below). GA4 with `book_click` and `phone_click` events marked as key events and imported into Google Ads, plus Jane-side tracking if Rise & Be can enable it.
- **Effort:** M

### 6. Your days and hours aren't on the page, and the building hours look like clinic hours

- **What's wrong:** Nothing says Ben is in Wednesdays and Fridays (8:30am to 8:45pm) and Saturdays (8am to 2pm). The Visit section has a gold-topped card reading "Regular hours: Mon–Fri · 8:30am – 5:00pm". That's meant as the building's front desk hours, but it reads like your opening hours. It's also out of date: you meet patients in the lobby before 9am, so the cut-off should be 9am, not 8:30.
- **Why it matters:** Patients may expect Monday appointments and bounce off Jane when there aren't any. Google also compares your website hours with your Google Business Profile, and a mismatch weakens local trust.
- **Arrival needs to be clearer:** before 9am, after 5pm and all weekend, you meet patients in the building lobby. That covers every Saturday patient and every Wednesday and Friday appointment before 9am or from 5pm to 8:45pm, roughly half your bookable time. Say it plainly in one place near the hours ("Before 9am, after 5pm and on weekends, I'll meet you in the lobby at 7300 Edmonds") and in the Visit section, not only in the after-hours card. Saturday morning is also a strong slot for people who work weekdays, so it's worth highlighting.
- **Fix:** Add "Wed and Fri 8:30am to 8:45pm, Sat 8am to 2pm" near the top and in the Visit section, and mention evening and Saturday availability (a real draw for people who work office hours). Simplify the access cards to two: "Weekdays 9am to 5pm: check in at the 8th floor front desk" and "Before 9am, after 5pm, weekends and stat holidays: I'll meet you in the lobby". Check the stat holiday wording with what actually happens at the building. Add `openingHoursSpecification` to the schema.
- **Effort:** S

### 7. The schema is valid but thin, and has a couple of risky details

- **What's wrong:** Both JSON-LD blocks parse and use real schema.org types (`MedicalBusiness`, `FAQPage`). But:
  - No `openingHoursSpecification`, `image`, `logo` or `hasMap`. Google's local business guidance recommends hours and an image, and the Rich Results Test flags a missing image.
  - `"medicalSpecialty": "PhysicalTherapy"` tells Google you're a physiotherapy business. Better to remove it.
  - No `paymentAccepted` or direct billing information, and no `makesOffer` for the four session lengths and prices.
  - `sameAs` uses a short `maps.app.goo.gl` link. The full Google Maps place URL (with the CID) is a stronger match to your Business Profile.
  - FAQ schema text doesn't match the visible answers word for word, and there's an em dash in the visible text. Note: since 2023 Google only shows FAQ rich results for a small set of government and health authority sites, so expect no FAQ snippets in search. The markup is still harmless and helps AI search tools.
  - The address is written three different ways across the page ("Inside Rise & Be Wellness", "inside Regus", "Unit 800 (8th Floor) - 7300 Edmonds Street"). Name, address and phone should match your Google Business Profile exactly.
- **Why it matters:** Consistent, complete business data is a core local ranking factor and feeds the map pack.
- **Fix:** Rebuild as one `@graph` with `MedicalBusiness` + `HealthAndBeautyBusiness` (or `MedicalBusiness` alone), `Person` for Ben with `hasCredential`, hours, image, logo, offers, `hasMap`, and a `sameAs` that matches your Business Profile. Align the visible address with the profile.
- **Effort:** S (quick fixes in Phase 2), M (full rebuild in Phase 3)

### 8. Google Fonts blocks rendering and loads 7 weights

- **What's wrong:** The fonts stylesheet blocks the first paint (Lighthouse estimates 580 ms on mobile), and 7 font weights are downloaded (Fraunces 400/500/600, Libre Franklin 400/500/600/700).
- **Why it matters:** It adds about half a second before anything shows, even after issue 1 is fixed.
- **Fix:** Trim to the weights actually needed (likely Fraunces 400 and 600, Libre Franklin 400, 600, 700). Better: self-host the woff2 files in `/fonts/` with `font-display: swap` and preload the two used in the hero. No build tool needed.
- **Effort:** S (trim) or M (self-host)

### 9. On a phone the hero is mostly decoration, and stays invisible until JavaScript runs

- **What's wrong:** The hero is 791px tall at 390px wide. The big emblem repeats the nav logo. All hero content has the `reveal` class, so it starts transparent and only appears after JavaScript runs. Lighthouse counts almost all of the 13.6 s LCP as "render delay". If the script ever fails, the whole page stays blank.
- **Why it matters:** It's slower to show and pushes the useful facts (where, when, billing, call) below the fold.
- **Fix:** On screens under 600px, hide or shrink the emblem, and fit a compact facts line and Book + Call buttons into the first screen. Never apply `reveal` to the hero. Make `reveal` progressive so content is visible by default and only animates when JavaScript adds a class to `<html>`.
- **Effort:** S

### 10. Accessibility problems Lighthouse missed

- **What's wrong:**
  - Gold text on cream or white is about **2.2:1** contrast (4.5:1 needed). It's used on every "eyebrow" label on light sections and on the ICBC fact labels.
  - Footer note text is 4.47:1 (needs 4.5:1).
  - The reviews carousel auto-rotates every 7 seconds with no pause control on touch or keyboard, and `aria-live` makes screen readers read out every change.
  - Carousel dots are 26px tap targets, and they wrap onto a second line on phones (11 + 3).
- **Why it matters:** Readability for everyone, especially older patients and people reading in sunlight. Accessibility issues also tend to show up as engagement problems.
- **Fix:** Use a darker gold (for example `#7D601C`, about 5:1 on cream and cream-soft) for small text on light backgrounds and keep the brand gold for dark sections and buttons. Add a pause button, stop auto-rotating when the visitor interacts, drop `aria-live` while rotating, and make the dots at least 44px apart.
- **Effort:** S

### 11. Missing basics: canonical, Open Graph, favicon file, robots.txt, sitemap

- **What's wrong:** No `<link rel="canonical">`, no Open Graph or Twitter tags (links shared by text, WhatsApp or Facebook show no image or proper title), no `apple-touch-icon`, no `theme-color`. The favicon is a base64 data URI, which Google may not pick up for the icon next to your search result. No `robots.txt` or `sitemap.xml`.
- **Why it matters:** Patients share RMT links by text a lot. A branded preview card gets clicked. The canonical and sitemap matter more once Phase 3 adds pages.
- **Fix:** Add the tags, a 1200x630 share image, `/favicon.ico` + `/apple-touch-icon.png`, `robots.txt` and `sitemap.xml`.
- **Effort:** S

### 12. Deployment publishes the whole repo, including an old copy of the site

- **What's wrong:** `wrangler.jsonc` serves the repo root (`"directory": "./"`). So `index2.html` (an older version of the site with the same title) is very likely public at `/index2.html` and `/index2`, which is duplicate content. `wrangler.jsonc`, `logo.png`, and now `CLAUDE.md` and `AUDIT.md`, would be public too. I couldn't check the live site from here. Please open `groundworkstherapy.ca/index2.html` and `groundworkstherapy.ca/.git/config` in a browser and tell me if either loads.
- **Why it matters:** Google may index the stale copy and split signals between the two pages. Internal notes shouldn't be public.
- **Fix:** Delete `index2.html` (it stays in git history), and add a `.assetsignore` listing `*.md`, `wrangler.jsonc`, `.git` and any working files. Better long term: move the public site into a `public/` folder and point `wrangler.jsonc` at it.
- **Effort:** S

### 13. Brand rule breaks: em dashes in the copy

- **What's wrong:** 21 em dashes, including in the page title, hero section, services, bio, FAQ, visit section and schema.
- **Fix:** Rewrite each with commas, colons or full stops, as part of the Phase 2 copy pass.
- **Effort:** S

### 14. Reviews: only one is visible to Google, and no rating summary

- **What's wrong:** 14 reviews live in a JavaScript list and only the first is in the HTML. There's no "5.0 from N Google reviews" line near the top.
- **Why it matters:** Social proof near the Book button lifts bookings. (Self-written review stars in schema aren't shown by Google for your own business, so this is about visitors, not rich results.)
- **Fix:** Put all reviews in the HTML (the script then just rotates them), and add a short "5.0 on Google, N reviews" line in the hero with a link to your profile.
- **Check first:** BC health regulators restrict testimonials in advertising. Please confirm the current College of Health and Care Professionals of BC rules on using patient reviews on your own website before we give them more prominence. The quote "I'm completely pain free" is also an outcome claim worth reconsidering.
- **Effort:** S

### 15. YouTube embeds load heavy players up front

- **What's wrong:** Three full YouTube iframes. Even lazy loaded, each pulls in about 0.5 to 1 MB of script once the visitor scrolls near the video section, and sets YouTube cookies.
- **Fix:** A "click to play" thumbnail that only loads the real player on tap (about 30 lines of hand-written code, no library), using `youtube-nocookie.com`. This also makes video plays easy to track.
- **Effort:** S

### 16. Smaller items

- Nav "Book" opens Jane in the same tab, while the rate cards open a new tab. Pick one (same tab is simpler on phones).
- No mobile menu below 960px (the section links just disappear). Fine for a one-pager. Revisit when Phase 3 adds pages.
- No privacy policy. You'll want one before adding analytics (BC PIPA), and it's good practice for a health provider anyway. **Effort:** S to M.
- Typo in CSS (`Text-align`), harmless.
- Console: only a harmless browser warning about `web-share` in the YouTube `allow` list. No JavaScript errors.
- No horizontal scrolling or layout breaks at 360px, 390px or 1366px.
- All internal `#` links point to real sections. External links (Jane, Google Maps, YouTube) couldn't be tested from here; please click through once.

---

## Proposed Phase 2: quick wins (about 1 to 2 days, all static HTML)

In order:

1. **Extract and shrink images** (issue 1). Biggest speed win.
2. **Mobile hero rework** (issues 3, 9): facts line ("Edmonds, Burnaby · Wed, Fri and Sat · Direct billing"), Book + Call buttons, smaller emblem on phones, hero visible without JavaScript, sticky Book/Call bar.
3. **Billing and hours content** (issues 2, 6): full plan list, "Wednesdays, Fridays and Saturdays", Saturday arrival instructions, relabel the building-hours cards.
4. **Title, meta description, H1, ICBC heading** (issue 4).
5. **Schema quick fixes** (issue 7): hours, image, logo, remove `PhysicalTherapy`, align address and FAQ text.
6. **Head basics** (issue 11): canonical, Open Graph, favicon files, robots.txt, sitemap.xml.
7. **Deployment hygiene** (issue 12): `.assetsignore`, remove `index2.html`.
8. **Accessibility pass** (issue 10) and **em dash copy pass** (issue 13).
9. **Fonts** (issue 8) and **YouTube click-to-play** (issue 15).

Then re-run Lighthouse and PageSpeed Insights on the live site to record the before and after.

## Proposed Phase 3: growth

### New local landing pages

Each page needs genuinely useful, distinct content (not the same text with a different suburb), or Google treats it as a doorway page.

| URL | Target searches | Content |
|---|---|---|
| `/icbc-massage-burnaby/` | ICBC massage Burnaby, RMT after car accident Burnaby | How ICBC massage coverage works, what to bring, no referral needed early on, what a first visit looks like, ICBC FAQ, Book + Call |
| `/direct-billing/` | Pacific Blue Cross / Sun Life / GreenShield (and your other plans) RMT Burnaby | Every plan you bill, how to check coverage, what you need at booking |
| `/massage-therapy-edmonds/` | massage therapy near Edmonds, RMT near Highgate / Edmonds SkyTrain | Getting there by SkyTrain and car, parking, building access, nearby areas (Highgate, Edmonds, South Burnaby, New Westminster) |
| Optional: `/sports-massage-burnaby/` or `/lifting-injuries/` | strength athlete, weightlifting injury RMT | Your strength sports background and approach (fits your reviews well) |

Setup: move shared CSS to `/styles.css` so pages stay consistent with no build tool. Add a simple mobile menu, breadcrumbs, a sitemap, and internal links from the home page. Cloudflare can serve clean URLs from folders (`/icbc-massage-burnaby/index.html`).

### LocalBusiness / MedicalBusiness schema

One `@graph` on every page: the business (`MedicalBusiness`, with name, address, geo, phone, hours, image, logo, priceRange, `hasMap`, `sameAs` to your Business Profile and YouTube), `Person` (Ben, RMT, `worksFor`, `knowsLanguage`), `Offer`s for each session length, `BreadcrumbList` on subpages, `FAQPage` where there are real FAQs, `VideoObject` for embedded videos. Validate with the Rich Results Test and the Schema.org validator.

### GA4 event tracking (tied to Google Ads)

Needs your OK to add the Google tag (`gtag.js`). It's a third-party script, not a build tool, but it's an addition to the site.

| Event | Fires when | Parameters |
|---|---|---|
| `book_click` | Any Jane link is tapped | `cta_location` (nav, hero, sticky, rates, meet, visit, footer), `session_length` (45/60/75/90 for rate cards) |
| `phone_click` | Any `tel:` link is tapped | `cta_location` |
| `email_click` | Any `mailto:` link is tapped | `cta_location`, `topic` (icbc, general) |
| `review_click` | "Read/Leave a Google review" | `action` (read, leave) |
| `video_play` | Click-to-play video starts | `video_id` |

- Mark `book_click` and `phone_click` as **key events** in GA4, link GA4 to Google Ads, and import them as conversions. Keep `gclid` (auto-tagging) on.
- Optional: Google Ads "calls from website" conversion with a Google forwarding number, so ad-driven calls are counted even when people dial by hand.
- **Real bookings:** Jane supports its own analytics and conversion tracking in online booking settings. Because the Jane account belongs to Rise & Be Wellness, someone with admin access there would need to turn it on. Without it we measure "clicked Book", not "completed a booking".
- Add a short privacy policy page before going live with analytics.

### Embedded YouTube exercise videos from @Groundworkstherapy

- A short "Exercises from the clinic" section on the home page, and relevant videos on each landing page (for example neck and upper back exercises on the ICBC page).
- Click-to-play thumbnails (no heavy player until tapped), `youtube-nocookie.com`, a one-line plain-language caption each, and `VideoObject` schema with title, description, thumbnail and upload date.
- Keep exercise descriptions within RMT scope: "a mobility drill I often give patients", not "fixes sciatica".

---

## Information I need from you

I didn't guess any of these:

1. **Jane booking URL:** the site uses `https://risebewellness.janeapp.com/#/staff_member/21`, with treatment IDs 42, 44, 117 and 118 for 45, 60, 75 and 90 minutes. Are these correct and current? Is there a separate ICBC treatment link?
2. **Phone number:** the site lists 604-817-0880. Is this your direct line or the clinic's? Can patients text it?
3. **Hours:** answered: Wed and Fri 8:30am to 8:45pm, Sat 8am to 2pm, open on stat holidays (anything unavailable is simply blocked in Jane). Lobby meeting before 9am, after 5pm and on weekends.
4. **GA4 Measurement ID** (G-XXXXXXX), or should I walk you through creating a property?
5. **Google Ads:** the Ads customer ID and whether it's already linked to GA4. Any existing conversion actions?
6. **Jane tracking:** who at Rise & Be Wellness has Jane admin access, and would they turn on Jane's GA4 / Google Ads tracking?
7. **Google Business Profile:** the exact business name, address line and primary category as they appear on the profile, plus the full Google Maps link. Is the profile under Groundworks Therapy or Rise & Be Wellness?
8. **Direct billing plans:** answered (39 plans from your Jane list, saved in CLAUDE.md). Let me know if any should be left off the public site.
9. **Review count and rating** on Google, and whether you're comfortable featuring reviews given the College's advertising rules.
10. **Deployment:** is Cloudflare deploying from the `main` branch automatically? Can you check whether `groundworkstherapy.ca/index2.html` loads?
11. **Share image:** a photo you'd like used when the site is shared (otherwise I'll use the treatment room photo with the logo).
12. **Privacy policy:** do you or Rise & Be already have one I should link to?
13. **YouTube:** which videos you'd like featured first.

## Test artifacts

Lighthouse HTML reports and screenshots from this run are in the session scratchpad (temporary, not committed):
`/tmp/claude-0/s/391822906374/scratchpad/lh-mobile.report.html`, `/tmp/claude-0/s/391822906374/scratchpad/lh-desktop.report.html`, `/tmp/claude-0/s/391822906374/scratchpad/fold-390.png`.

---

## Phase 2 results (7 December 2026)

Same local test setup as Phase 1 (no Cloudflare compression, so live numbers should be as good or better).

| | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Mobile, before | 55 | 96 | 100 | 100 |
| **Mobile, after** | **100** | **100** | **100** | **100** |
| Desktop, before | 73 | 96 | 100 | 100 |
| **Desktop, after** | **100** | **100** | **100** | **100** |

| Mobile metric | Before | After |
|---|---|---|
| First Contentful Paint | 12.3 s | 1.0 s |
| Largest Contentful Paint | 13.6 s | 1.3 s |
| Page weight | 2,247 KB | 210 KB |
| `index.html` size | 2.2 MB | 66 KB |

What changed:

- **Images** moved to `/images/` as resized WebP with sizes set; favicon files, apple-touch icon and a 1200x630 share image added. Logo is no longer embedded three times.
- **Hero**: H1 now reads "Registered Massage Therapy in Burnaby" above the "Assess. Treat. Rebuild." tagline; a facts line with location, hours and direct billing; Book and Call buttons and an ICBC link, all above the fold on a 360px phone. The emblem is hidden on phones and the hero no longer waits for JavaScript.
- **Sticky Book / Call bar** on phones once the hero scrolls away. Phone number added to the desktop nav.
- **Direct billing block** under the rates naming the main plans, with all 39 plans in an expandable list. New FAQ answers for billing and hours.
- **Hours** (Wed and Fri 8:30am to 8:45pm, Sat 8am to 2pm) in the hero, Visit section, footer, FAQ and schema. Arrival cards rewritten for 9am to 5pm front desk vs lobby meeting.
- **ICBC**: heading is now "ICBC massage therapy in Burnaby", with Call and Email buttons.
- **Title, meta description, canonical, Open Graph tags, robots.txt and sitemap.xml.**
- **Schema** rebuilt: business with hours, image, logo, map, offers and prices; Ben as a Person; FAQ schema generated from the visible FAQ so it always matches. `PhysicalTherapy` removed.
- **Fonts** trimmed to two variable font files and no longer block the first paint.
- **Accessibility**: darker gold (`#7D601C`) for small text on light backgrounds; review carousel has previous, next and pause buttons, stops rotating when someone uses it, and only announces changes then.
- **YouTube**: click-to-play thumbnails using `youtube-nocookie.com`; the player only loads when tapped.
- **Copy**: every em dash removed; rate cards open Jane in the same tab like every other Book button.
- **Deployment**: `index2.html` deleted, `.assetsignore` keeps `*.md`, `wrangler.jsonc` and `.git` off the site, `_headers` caches images for 30 days.

Still open from the Phase 1 list:

- **Address format (question 7):** the schema and page still use the existing address wording. Once you send the exact Google Business Profile address and the full Maps link, I'll match them.
- **Reviews (issue 14, question 9):** left as they were, pending your check of the College's rules on testimonials.
- **Phase 3:** GA4 and Google Ads tracking, privacy policy, landing pages, full YouTube section.

---

## Phase 3 results (7 December 2026)

New pages (each with its own title, description, breadcrumbs, schema and FAQ where useful):

| Page | Targets |
|---|---|
| `/icbc-massage-burnaby/` | ICBC massage Burnaby: how it works, what treatment looks like, what to bring, ICBC questions |
| `/direct-billing/` | Plan-name searches: all 39 plans, how direct billing works, checking coverage, billing questions |
| `/massage-therapy-edmonds/` | Massage therapy near Edmonds: address, hours, parking, getting in at each time of day, first visit |
| `/privacy/` | Plain-language privacy policy covering booking, contact, analytics and videos (needed before turning on GA4) |

Site-wide:

- Styles and scripts moved to shared `styles.css` and `site.js`.
- New nav with the inner pages and a Menu button on phones and tablets; footer links to every page.
- Address matched to the Google Business Profile ("7300 Edmonds St #800"); every Maps link uses the permanent place link.
- Schema on every page: business (with hours, prices, logo, map), Ben as a Person, website, plus page and breadcrumb data; FAQ schema built from each page's visible FAQ.
- GA4 tracking built and tested: `book_click` (with `cta_location` and `session_length`), `phone_click`, `email_click`, `review_click`, `map_click`, `video_play`. Now live with `G-415VFV5JD9` (see the tracking setup section below).
- `sitemap.xml` lists all five pages.

Lighthouse (mobile, local test): home 99/100/100/100; every inner page 100/100/100/100.

### Turning on tracking and linking it to Google Ads

1. Create a GA4 property for groundworkstherapy.ca (or use your existing one) and copy the Measurement ID (starts with `G-`).
2. Send it to me, or paste it into `var GA_ID = '';` at the top of `site.js`.
3. In GA4, Admin, Events: mark `book_click` and `phone_click` as key events once they've appeared (usually within a day).
4. In Google Ads, Tools, Conversions, Import, Google Analytics 4: import those two key events. Link GA4 and Ads under GA4 Admin, Product links, if not already linked.
5. Optional: ask Rise &amp; Be Wellness whether their Jane account can turn on its own GA4 / Google Ads tracking, so completed bookings are counted, not just clicks on Book.

### Still open

- **GA4 Measurement ID** (tracking is off until then).
- **YouTube exercise videos:** I couldn't browse your channel from here. Send the video links you want featured and I'll add an exercise section with click-to-play videos and video schema (which needs each video's title, description and upload date).
- **Reviews and the College's testimonial rules** (issue 14).
- **Copy to check before merging:** the ICBC page's general statements about ICBC coverage (no referral for most claims, passengers and pedestrians covered, seeing other practitioners) are written cautiously and point people to their adjuster, but please read them over. Same for the billing page answers ("you pay the difference at your visit", "I'll give you a receipt if your plan isn't listed", second plans) and the privacy policy.

---

## Tracking setup: GA4 directly (G-415VFV5JD9)

Ben chose to load GA4 directly instead of through Tag Manager. Every page sends page views to GA4 property `G-415VFV5JD9`, plus these events: `book_click` (with `cta_location` and `session_length`), `phone_click`, `email_click` (with `topic`), `review_click`, `map_click` and `video_play`.

After the pull request is merged:

1. **Check it's working:** open groundworkstherapy.ca on your phone, tap Book and Call, then look in GA4 under Reports, Realtime. The events should show up within a minute or two.
2. **Mark key events:** in GA4, Admin, Events (or Key events), mark `book_click` and `phone_click` as key events. Events only appear in that list after they've happened at least once, so this may need to wait a day.
3. **Link Google Ads:** GA4 Admin, Product links, Google Ads links, and link your Ads account.
4. **Import conversions:** in Google Ads, Goals, Conversions, New conversion action, Import, Google Analytics 4 properties. Pick `book_click` and `phone_click`.
5. **Tag Manager:** make sure neither container (GTM-WSZ5SR6H, GTM-MJSJNRHT) is also sending GA4 for this site, or visits get counted twice. The site no longer loads Tag Manager at all.

Videos: the fourth video (ZelEFcFQBlo) is added. Video schema still needs each video's title, a one-line description and upload date, which couldn't be read from this environment.
