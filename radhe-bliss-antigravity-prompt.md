# Build prompt: Radhe Bliss Travels website

## Role
You are a senior full-stack engineer and UI/UX designer. Build a production-ready, secure, fast travel agency website for **Radhe Bliss Travels** in Next.js.

## Working rules
1. First give me an implementation plan (folder structure, routes, data model, dependencies). **Wait for my approval before writing code.**
2. Build in phases. After each phase run `lint`, `tsc --noEmit` and `build`, fix all errors, test in the browser at 375px, 768px and 1440px, then report and wait.
3. Never invent business facts: no fake reviews, ratings, traveller counts, awards, prices or "since" years. Use clearly marked placeholders.
4. Never hardcode secrets, and never ask me to paste passwords into chat.

## References (inspiration only)
- https://www.thomascook.in : clear destination navigation (India / International), search-first hero, trending destinations with starting price, travel themes.
- https://dreamsyatri.com : modern card design, package cards with duration and route, destination tiles, "Why choose us", strong enquiry call-to-action.

Create an original design. Do not copy their text, images, logo, colours or code.

## Tech stack
- Latest stable Next.js 16.5.x **including all December 2026 security patches**, App Router, TypeScript strict
- Tailwind CSS, shadcn/ui, lucide-react
- Zod + React Hook Form
- Nodemailer with Google Workspace SMTP (App Password)
- Package data in typed local files behind a `lib/data` layer, so a database or CMS can be added later
- Server Components by default; Client Components only where interaction needs them

## Design
- Mood: premium, warm, trustworthy, devotional-meets-holiday (the name "Radhe Bliss")
- Palette: deep peacock blue (primary), saffron/gold (accent), warm off-white background
- Typography: elegant serif headings, clean sans-serif body, via `next/font`
- Mobile first, generous spacing, subtle motion that respects `prefers-reduced-motion`

## Pages
| Route | Content |
| --- | --- |
| `/` | Hero with search (destination, month, travellers), trending packages, all 8 national destinations, themes (Spiritual, Honeymoon, Family, Adventure), why us, FAQ, enquiry CTA |
| `/packages` | Listing with filters (destination, theme, duration, budget) and pagination kept in the URL |
| `/packages/[slug]` | Gallery, highlights, day-wise itinerary, inclusions, exclusions, price "starting from", enquiry form |
| `/destinations/[slug]` | Overview, best time to visit, related packages |
| `/spiritual-tours` | Mathura-Vrindavan, Char Dham, Vaishno Devi and similar |
| `/about`, `/contact` | Company story, contact details, map, form |
| `/privacy-policy`, `/terms`, `/cancellation-policy` | Draft templates marked for legal review |
| 404 and error pages | Branded |

Global: sticky header, mobile menu, footer, floating WhatsApp and call buttons.

Scope for version 1: enquiry-based only. No login, online payment, flight or hotel booking.

## Navigation: National Destinations dropdown
The header has a "National Destinations" menu with these items in this order, each linking to `/destinations/[slug]`:
Himachal, Spiti, Leh Ladakh, Kashmir, Uttarakhand, Rajasthan, Kerala, Goa.

- Desktop: opens on hover and click, fully keyboard accessible, closes on Escape and outside click
- Mobile: accordion inside the hamburger menu
- Each destination page lists only its own packages
- Generate the menu from the data file, not hardcoded markup

## Packages (45 total: Himachal 10, all others 5 each)
Each package needs: slug, title, duration, route, themes, image, highlights, draft day-wise itinerary, inclusions, exclusions and price. Show "Price on request" until I give real prices. Mark itineraries as drafts for me to verify, and use licensed or placeholder images.

### Himachal (`himachal`)
1. manali-chandratal-kaza (3N/4D)
2. Tirthan Valley Tour Package (3N/4D)
3. Shimla Kullu Manali Honeymoon Package (5N/6D)
4. Dharamshala Dalhousie Tour Package (4N/5D)
5. Spiti Valley Tour Package From Manali (4N/5D)
6. Jibhi, Tirthan Valley Tour Package (5N/6D)
7. Manali Shimla Honeymoon Package (4N/5D)
8. Bir Billing With Barot Valley Tour Plan (3N/4D)
9. Shikari Mata & Kamrunag Temple Tour Package From Mandi (6N/7D)
10. Shimla Manali Dalhousie Package From Delhi (9N/10D)

### Spiti (`spiti`)
1. Best of Spiti Valley Tour Package (7N/8D)
2. Chandigarh To Spiti Bike Expedition (5N/6D)
3. Kinnaur Spiti Road Trip (9N/10D)
4. Spiti Honeymoon Special (7N/8D)
5. Spiti Family Tour (6N/7D)

### Leh Ladakh (`leh-ladakh`)
1. Best Of Ladakh Tour Package (4N/5D)
2. Leh Ladakh with Pangong Lake Tour Package (6N/7D)
3. Manali Leh Srinagar Bike Adventure (8N/9D)
4. Ladakh Family & Couple Escape (7N/8D)
5. Ladakh Monastery & Culture Tour (7N/8D)

### Kashmir (`kashmir`)
1. Vaishnodevi Darshan & Kashmir Classic Tour (3N/4D)
2. Majestic Kashmir Escape (5N/6D)
3. Kashmir Bliss Getaway (5N/6D)
4. Trails of Kashmir | Shikara Rides, Glaciers & Meadows (6N/7D)
5. Gulmarg Family Tour Package (7N/8D)

### Uttarakhand (`uttarakhand`)
1. Uttarakhand Devbhoomi - Rishikesh & Nainital (3N/4D)
2. Uttarakhand Char Dham Spiritual Journey (5N/6D)
3. Rishikesh Auli & Joshimath Adventure (4N/5D)
4. Nainital Ranikhet & Kausani Hill Tour (6N/7D)
5. Haridwar Rishikesh Spiritual Retreat (11N/12D)

### Rajasthan (`rajasthan`)
1. Grand Royal Rajasthan Luxury Honeymoon Heritage Circuit (3N/4D)
2. Jaipur Pushkar & Ajmer Heritage Tou (6N/7D)
3. Jodhpur Jaisalmer Desert Escape (4N/5D)
4. Udaipur Mount Abu Romantic Rajasthan (4N/5D)
5. Royal Rajasthan Luxury Honeymoon (9N/10D)

### Kerala (`kerala`)
1. Kerala Enchanting Hills & Backwaters Tour (4N/5D)
2. Kerala Enchanting Hills & Backwaters Tour (5N/6D)
3. Munnar & Vagamon Rolling Tea Hills Scenic Retreat (5N/6D)
4. Kerala Honeymoon Sojourn | Hills, Backwaters & Golden Shores (6N/7D)
5. Wayanad Wildlife & Ancient Tribal Trails Adventure (3N/4D)

### Goa (`goa`)
1. Goa Beach Paradise & Sunset River Cruise (2N/3D)
2. Goa Romantic Coastal Haven & Sunset Catamaran Cruise (3N/4D)
3. Goa Grand Dudhsagar Waterfalls & Island Scuba Safari (4N/5D)
4. Goa Ultimate Family Beach Holiday & Dolphin Cruise (4N/5D)
5. Goa Ultimate Family Beach Holiday & Dolphin Cruise (5N/6D)

## Enquiry form
Fields: name, phone (Indian 10-digit), email (optional), destination/package, travel date, travellers, message (optional), consent checkbox.
Submit through a Server Action: validate on the server, send the email, then redirect to `/thank-you`. Show clear inline errors and a loading state, and block double submits.

## Security (mandatory)
- Server-side Zod validation on every input, with length limits; treat Server Actions as public endpoints
- Escape user input in email HTML; block header/CRLF injection
- Honeypot, Cloudflare Turnstile verified on the server, and rate limiting per IP
- Secrets only in `.env.local` / host environment variables; provide `.env.example`; no secret with `NEXT_PUBLIC_`
- Headers: CSP, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, frame-ancestors; disable `X-Powered-By`
- No `dangerouslySetInnerHTML` with user data
- Generic error messages to users; log details on the server without personal data
- Run `npm audit`, commit the lockfile, avoid unnecessary packages

## Performance, SEO, accessibility
- Lighthouse mobile target 90+ in all four categories
- `next/image` with correct sizes; static generation wherever possible
- Metadata per page, Open Graph, canonical URLs, `sitemap.xml`, `robots.txt`
- JSON-LD: TravelAgency, BreadcrumbList, FAQPage
- WCAG 2.2 AA: keyboard navigation, visible focus, labels, contrast
- Google Analytics / Ads conversion event on successful enquiry, loaded only after cookie consent

## Code quality
Clear feature-based folders, reusable components, no `any`, ESLint and Prettier, tests for validation and the enquiry action, and one end-to-end test of the form.

## Phases
1. Setup, design tokens, layout
2. Home page
3. Packages and destinations
4. Enquiry form, email, spam protection
5. SEO, security headers, accessibility
6. Final audit and README with deployment steps (the host must support Node.js)

## Business details (ask me for any that are blank)
- Logo:
- Phone / WhatsApp:
- Email:
- Address:
- Domain:
- Hosting:
- Destinations and packages with prices:
- Social links:
