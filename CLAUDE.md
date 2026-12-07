# Groundworks Therapy website

Website for Groundworks Therapy (groundworkstherapy.ca), the registered massage therapy practice of Ben Tsang, RMT. Ben treats patients at Rise & Be Wellness, Unit 800, 7300 Edmonds St, Burnaby, BC, on Wednesdays, Fridays and Saturdays (Saturday 8am to 2pm; Wednesday and Friday times to be confirmed). Bookings go through Jane App. Direct billing to Sun Life, GreenShield, Pacific Blue Cross and other extended health plans (full list to be confirmed with Ben); ICBC claims accepted.

## Project rules

- Keep it simple static HTML. Do not add any dependency, build tool, framework, package.json or third-party script without asking Ben first.
- The site deploys as Cloudflare static assets (`wrangler.jsonc`, assets directory `./`). Every file in the repo root can end up publicly served, so do not leave drafts, notes or old copies (like `index2.html`) where they would be published unless `.assetsignore` excludes them.
- Ask before guessing business facts (hours, phone, booking URLs, insurer list, tracking IDs).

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
