# Groundworks Therapy website

Website for Groundworks Therapy (groundworkstherapy.ca), the registered massage therapy practice of Ben Tsang, RMT. Ben treats patients at Rise & Be Wellness, Unit 800, 7300 Edmonds St, Burnaby, BC, on Wednesdays and Fridays (8:30am to 8:45pm) and Saturdays (8am to 2pm), including stat holidays; time off is simply blocked in Jane, so the site never needs closure notices. Before 9am, after 5pm and on weekends, Ben meets patients in the building lobby; from 9am to 5pm on weekdays, patients check in at the 8th floor front desk. Bookings go through Jane App. ICBC claims accepted. Direct billing to the extended health plans listed below.

## Direct billing plans (from Ben's Jane insurer list, December 2026)

On the site, lead with the best-known names (Sun Life, Manulife, Canada Life, GreenShield, Pacific Blue Cross, Desjardins, iA, Beneva, Medavie, Equitable Life, Empire Life) and show the full list in an expandable block or on the direct billing page.

- Alberta Blue Cross
- Benefit Plan Administrators (BPA)
- Beneva
- Canada Life
- Canada Life, Public Service Health Care Plan
- Canadian Construction Workers Union
- Chambers of Commerce Group Insurance
- CINUP
- ClaimSecure
- Coughlin & Associates
- Cowan
- D.A. Townley
- Desjardins
- Empire Life
- Equitable Life
- First Canadian
- GMS (Carriers 49 and 50)
- GreenShield (GSC)
- GroupHEALTH
- GroupSource
- iA (Industrial Alliance)
- Johnson Inc.
- Johnston Group
- LiUNA Local 183
- LiUNA Local 506
- Manion
- Manulife
- Maximum Benefit
- MDM Insurance Services
- Medavie
- Pacific Blue Cross
- People Corporation
- RWAM Insurance Administrators
- Simply Benefits
- SSQ
- Sun Life
- TELUS AdjudiCare
- Union Benefits
- UV Insurance


## How the site is organized

- `index.html` (home), plus one folder per inner page, each with its own `index.html`: `icbc-massage-burnaby/`, `direct-billing/`, `massage-therapy-edmonds/`, `privacy/`. Cloudflare serves them at clean URLs like `/direct-billing/`.
- `styles.css` holds all styles; `site.js` holds all shared scripts (menu, FAQ, sticky Book/Call bar, YouTube click-to-play, analytics). The home page review carousel script stays inline in `index.html`.
- The nav, footer and sticky bar are repeated in every page. **When you change one, change it in all five files.** Same for the business details in each page's schema block (address, hours, phone, prices).
- Tracking: GA4 loaded directly (no Tag Manager), Measurement ID `G-415VFV5JD9`, set as `GA_ID` at the top of `site.js` (set it to '' to turn tracking off). Don't also load GA4 through a Tag Manager container, or visits are counted twice. Custom events: `book_click` (`cta_location`, `session_length`), `phone_click`, `email_click` (`topic`), `review_click` (`action`), `map_click`, `video_play` (`video_id`). Google Ads conversions are imported from GA4 key events.
- Videos on the home page (click-to-play, `youtube-nocookie.com`), in three groups. Explainers: "Neck and Lower Back Tension: Gravity and Breathing" JQPHOIJorno, "Why Your Body Feels Stiff, Explained With Paper Cups" iF3fcvxAUTw. Exercises: "Hooklying Breathing" fzdY-p-Fjpc, "90-90 Hip Lift" bLcUl79tfWo, "Sidelying 2 Block Decompression" y3GDXT8yW2o. Shorts, inside a `<details>` toggle: "Right Side Lateral Compression Troubleshooting" Ty2PljRoZ5o, "Hooklying Hip Shift" ZelEFcFQBlo, "Right Foot Elevated Right AF ER" lFi7RQOIiIk, "Early Propulsion Left Stance AF IR" EPL2LL5SORU. Each one also has a `VideoObject` entry with its upload date in the home page schema; update both together.
- Google Business Profile: "Groundworks Therapy, 7300 Edmonds St #800, Burnaby, BC". Keep the address written this way in copy and schema. Maps link: https://maps.google.com/?cid=2450332028081445565
- Add any new page to `sitemap.xml`.

## Project rules

- Keep it simple static HTML. Do not add any dependency, build tool, framework, package.json or third-party script without asking Ben first.
- The site deploys as Cloudflare static assets (`wrangler.jsonc`, assets directory `./`). Every file in the repo root can end up publicly served, so do not leave drafts, notes or old copies (like `index2.html`) where they would be published unless `.assetsignore` excludes them.
- Ask before guessing business facts (hours, phone, booking URLs, insurer list, tracking IDs).
- **Never show Ben's phone number as visible text.** Use `tel:+16048170880` links labelled "Call Ben" or "Call" so the number only appears in the dialler when tapped. The `telephone` field in the schema stays (it isn't displayed on the page).

## Brand rules

### Palette (CSS variables in `index.html`)

| Token | Hex | Use |
|---|---|---|
| `--green-deep` | `#1E3D2E` | Dark sections, footer, nav |
| `--green` | `#2A5140` | Primary buttons, accents |
| `--green-soft` | `#37654C` | Hero gradient, borders |
| `--gold` | `#C7A24C` | Highlights, eyebrows on dark backgrounds, gold buttons |
| `--gold-soft` | `#D8BC77` | Secondary gold on dark |
| `--cream` | `#F5F2EA` | Main light background |
| `--cream-soft` | `#EFEBE0` | Alternate light background |
| `--ink` | `#22301F` | Body text on light |
| `--muted` | `#5C6355` | Secondary text on light |
| `--muted-on-dark` | `#C9CDBE` | Secondary text on dark |

Gold text on cream or white fails contrast (about 2.2:1). Use gold for text only on the deep greens. For small text on light backgrounds use a darker gold such as `#7D601C` (about 5:1).

### Fonts

- Headings and display: **Fraunces** (serif)
- Body and UI: **Libre Franklin** (sans-serif)

### Voice and copy

- Warm, plain-spoken and human. Write like Ben talking to a patient: short sentences, everyday words, no hype or jargon walls.
- **No em dashes in any copy.** Use a comma, colon, period, parentheses or "and" instead. This includes page titles, meta descriptions, schema text and alt text. (En dashes in number ranges such as "8:30 to 5" are better written out too.)
- **Canadian spelling**: centre, colour, neighbourhood, favourite, licence (noun), practise (verb), cheque, travelling, programme only where a proper name uses it.
- **Stay within RMT scope of practice.** No medical claims beyond it: do not promise cures, diagnose, or say massage treats diseases. Prefer "assessment", "treatment", "help with", "may ease". Do not imply Ben is a physiotherapist, chiropractor or physician.
- Be careful with patient testimonials and outcome claims; check current College of Health and Care Professionals of BC advertising rules before adding more.
