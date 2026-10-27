# DECL website: Part 2 prompts (voice notes 1 to 11)

Run the prompts in this order, one at a time, checking the result after each:
**Prompt 0 (setup) → 1 → 2 → 4 → 5 → 6 → 7 → 8 → 10 → 11.**
Recordings 3 and 9 need no website change (see the notes at the end).

Before starting, copy these folders into the site's public/static folder:
- `photos/` (cleaned photos: `full/` and `thumb/`) → `/assets/photos/`
- `animations/` (17 loops: mp4, webm, posters) → `/assets/animations/`
- `data/services-content.json` and `data/gallery.json` → `/data/`

---

## PROMPT 0: Setup (run this first)

```
CONTEXT
This is the DECL (Developex Engineering & Construction (Private) Limited)
website. The Services page is a list of expandable service cards (accordion).
Keep the existing design language, fonts, colours, header and footer.
IT services and Event Management are NOT part of this website (they belong to
a separate future company). Never add them.

STEP 1: ASSETS AND DATA
- Photos: /assets/photos/full/*.webp|jpg (max 1600px) and
  /assets/photos/thumb/*.webp|jpg (640x480, 4:3).
- Animations: /assets/animations/{mp4,webm,posters}/<slug>.*
  (16:7 seamless loops, 17 files, slugs 01-... to 17-...).
- Data: /data/services-content.json (one entry per service: slug, title,
  bullets, how_it_works, what_we_use, animation_caption, photo_ids,
  stock_needed) and /data/gallery.json (every photo: thumb/full paths,
  caption, alt text, services[]).
Render every service card from this data, so content can be edited in one
place. Match each card to its entry by title; if a title differs slightly,
map it to the closest entry and tell me.

STEP 2: OPENED-CARD LAYOUT (same order for every service)
All of this goes inside the existing expanded panel, in normal document flow
(no fixed heights, nothing overlapping; use the grid-template-rows 0fr/1fr
technique or measured height with a ResizeObserver so the panel always fits
its full content):
 1. ANIMATION: <video muted loop playsinline preload="none"> with webm+mp4
    sources and the poster; aspect-ratio 16/7; plays only while the panel is
    open and in view, pauses otherwise and when the tab is hidden; poster only
    when prefers-reduced-motion. Under it, one short caption line from
    "animation_caption" (small, muted colour).
 2. "WHAT WE DO": the bullet list (keep the existing bullets; merge in the
    new ones; no duplicates).
 3. "HOW IT WORKS": exactly 3 numbered steps in one row (stack on mobile).
    Each step = a number badge + max 6 words.
 4. "WHAT WE USE": small pill/chip tags (max 6).
 5. "FROM OUR SITES": a photo gallery (only if the service has photos; never
    show an empty box). 3 columns desktop, 2 tablet, horizontal swipe row or
    1 column on mobile. Each item = 4:3 thumbnail (object-fit: cover,
    rounded like the cards) with its CAPTION UNDER the image (1 to 2 lines,
    13 to 14px). Click opens a lightbox with the full image + caption,
    Esc to close, left/right arrows, focus trap, swipe on mobile.
    Use <picture> (webp + jpg fallback), loading="lazy", decoding="async",
    explicit width/height, and the alt text from gallery.json.
    If a service has no photos yet, skip this block (do not leave a gap).
 Section labels use the same small uppercase style as the existing
 "EXACTLY WHAT THIS SERVICE DOES" label. Keep spacing consistent (about
 20px between blocks).

STEP 3: STOCK PHOTOS (for services where I have no site photos)
For every service whose "stock_needed" list is not empty, the entry gives
search terms with Pexels and Unsplash search links. For each service:
 - Choose 2 to 4 images: landscape, at least 1600px wide, relevant, no
   watermarks, no visible brand logos, no recognisable faces where possible;
   prefer South Asian construction/landscape settings.
 - Only use images allowed for free commercial use (Pexels and Unsplash
   licences). Download them (never hotlink) to /assets/photos/stock/.
 - Process each one the same way as my photos: 4:3 thumb 640x480 and full
   max 1600px, WebP quality about 82 plus JPG fallback, light sharpening.
 - Append them to /data/gallery.json with a caption in the same style
   and the suffix " (illustrative)" so visitors can tell stock images from
   our own site photos. In the gallery of that service, show our own photos
   first, then the stock ones.
 - Record each in /data/stock-credits.json: file, photographer, source URL,
   licence.
If you cannot access Pexels/Unsplash, stop and list exactly which images
are still needed instead of using placeholders.

STEP 4: ACCESSIBILITY AND PERFORMANCE
Keep aria-expanded and keyboard behaviour on the cards, 4.5:1 text contrast,
no layout shift (reserve space), no video/photo download until the panel
opens, Lighthouse performance not worse than before.

VERIFY and report: open all 17 entries at 360px, 768px, 1440px; nothing is
clipped or overlapping; the longest bullet list still fits; lightbox works;
videos play only for the open card.
```

---

## PROMPT 1: Recording 1, Environmental Engineering (about 4 minutes)

What he said: the last update is excellent (Mashallah). Under **Environmental Engineering**, add landscaping (lawns, parks, gardens, rockeries, fountains, showers, with garden maintenance), water supply and filtration plants (with maintenance), and solid waste management. Show sample pictures.

```
TASK: Update ONLY the Environmental Engineering service card (slug
09-environmental) using the layout from Prompt 0.

"WHAT WE DO" must contain exactly these bullets (keep any existing ones that
do not duplicate these):
 - Landscaping: lawns, parks and gardens (public, home and office lawns)
 - Rockeries, fountains, showers and water features
 - Garden maintenance by trained gardeners
 - Water supply and filtration plants: installation and maintenance
 - Solid waste management: collection and disposal set-up
 - Environmental monitoring and compliance support
"HOW IT WORKS": 1) Assess the site and environment  2) Design the green or
treatment solution  3) Install and maintain regularly
"WHAT WE USE": Plants and turf, Filtration units and pumps, Pipes and
fountains, Waste collection systems
Animation: 09-environmental. Caption: "Filtering water and smoke, and a
plant growing".

PHOTOS ("FROM OUR SITES" gallery):
 - Our own photo first: DECL-14-concrete-park-path (caption: "Concrete
   walkway through a landscaped park").
 - Then stock images (illustrative) using the Prompt 0 Step 3 process for
   these searches: "landscape garden lawn", "rockery garden design",
   "fountain garden", "water filtration plant", "solid waste management
   recycling". Take 1 to 2 per search so the gallery has 6 to 8 items.
 - Captions, one short line each, e.g. "Lawn and garden landscaping",
   "Rockery and stone features", "Fountain and water feature",
   "Water filtration plant", "Waste collection and recycling" (all with
   "(illustrative)" for stock images).

Do not add anything about slaughterhouses, furnaces or other industrial
plants (not confirmed). Do not touch other service cards.

VERIFY: opened card shows animation, caption, 6 bullets, 3 steps, 4 tags,
gallery with captions below images, nothing overlapping.
```

---

## PROMPT 2: Recording 2, Geotechnical Engineering (47 seconds)

What he said: add more points to Geotechnical (structures, retaining walls and similar). The subject is wide, so research the standard content and write the relevant points.

```
TASK: Update ONLY the Geotechnical Engineering card (slug 02-geotechnical).

"WHAT WE DO": keep the two existing bullets ("Soil and Site Investigation",
"Geotechnical Investigation") and add:
 - Foundation recommendations: type, depth, bearing capacity
 - Retaining walls and earth-retaining structures
 - Slope stability and excavation support
 - Soil testing and laboratory reports
"HOW IT WORKS": 1) Drill and sample the ground  2) Test soil in the lab
3) Recommend a safe foundation
"WHAT WE USE": Boring rig, Soil samples and lab tests, Bearing capacity
tests, Survey equipment
Animation: 02-geotechnical. Caption: "A drill rig sampling the soil layers".

PHOTOS (our own, in this order): DECL-11-excavated-foundation-trench,
DECL-12-soil-profile-trench, DECL-30-strip-trench-excavation.
Captions are in /data/gallery.json (e.g. "Trench excavation showing soil
layers"). No stock photos needed.

Keep the wording short and plain: bullets max 8 words except the existing
ones. Do not touch other cards.
```

*Note:* the added bullets are standard industry points that I drafted, since he asked for researched content. Please have him approve them.

---

## PROMPT 4: Recording 4, Training and Internships as a SEPARATE section (82 seconds)

What he said: training section for carpenters, masons and plumbers (technical training), internships for students and fresh engineers, certificate-type programmes in Civil, Mechanical and Electrical, and interested people can apply. **Event Management is excluded** (separate company later).

```
TASK: Add a NEW, SEPARATE section called "Training & Internships" to the
Services page. It is NOT one of the 16 service cards and must not be merged
into any of them. Do not add Event Management or IT anywhere.

PLACEMENT: after the last service card and before the footer/contact area.
Give it a clear heading, a one-line intro, a thin divider above it, and the
anchor id "training". If the page has a sub-navigation or in-page links,
add a "Training" link; otherwise do not add navigation.

STYLE: reuse the service card/panel look and the Prompt 0 layout, but show it
OPEN by default (not collapsed), since it is a standalone section.

CONTENT (from /data/services-content.json, slug 17-training-and-internships):
Intro line: "Learn on real sites with qualified supervisors."
"WHAT WE OFFER":
 - Technical trade training: carpentry, masonry, plumbing
 - Internships for students and fresh engineers
 - Certificate programmes in Civil, Mechanical and Electrical
 - Hands-on learning on real sites
"HOW IT WORKS": 1) Register your interest  2) Train on real projects
3) Receive your certificate
"WHAT WE USE": Real site work, Qualified supervisors, Tools and safety gear,
Certificates
Animation: 17-training-and-internships (caption: "Bricklaying, skill steps
and a certificate").
PHOTOS ("FROM OUR SITES", captions under images): DECL-20-foundation-
brickwork and DECL-10-brick-boundary-wall, captioned "Practical site work".
CALL TO ACTION: a button "Register your interest" that goes to the existing
Contact page/form with the subject pre-filled as "Training / Internship
enquiry" (use a query parameter such as ?subject=training and read it in the
form). Do NOT build a new form or database.

NOTE: the exact wording of the certificate line is to be confirmed by the
owner; keep it in the data file so it is a one-line change.
```

---

## PROMPT 5: Recording 5, Mechanical Engineering and Engineering Tools and Mechanics (2.4 minutes, unclear in places)

What he said: use sample pictures; garden and rockery pictures for the landscaping part; for Mechanical, add mechanical instruments, machinery and spare parts, and the company can arrange or supply machines and parts. Pictures work better than text.

```
TASK: Update TWO cards: Mechanical Engineering (04-mechanical) and
Engineering Tools & Mechanics (16-engineering-tools-mechanics), using the
Prompt 0 layout.

04-mechanical, "WHAT WE DO":
 - Ductwork and air-handling (HVAC) design and installation
 - Mechanical machinery, instruments and spare parts
 - Equipment installation and commissioning
 - Maintenance and repair of mechanical systems
 Steps: Survey the load and layout / Select and design the equipment /
 Install, test and maintain. Tags: Air handlers and fans, Ducting and
 pipework, Pumps and machinery, Instruments and spare parts.
 Photos: DECL-19-aluminium-profiles-fabrication, then stock for
 "mechanical engineering machinery parts" and "hvac air handling unit
 ductwork" (illustrative).

16-engineering-tools-mechanics, "WHAT WE DO":
 - Engineering tools and measuring instruments
 - Machinery and heavy equipment: supply or arrange
 - Spare parts for machines
 - Calibration and maintenance
 - Fabrication support
 Steps: Tell us the tool or machine needed / We source or arrange it /
 Delivery, set-up and maintenance. Tags: Calipers and gauges, Gears and
 fasteners, Torque wrenches, Road rollers and excavators.
 Photos: DECL-13-road-roller-compaction, DECL-24-excavator-loading-truck,
 DECL-19-aluminium-profiles-fabrication, then stock for "engineering
 measuring tools caliper" and "machine spare parts workshop".
Captions under every image. Do not touch other cards.
```

*Note:* parts of this recording were hard to hear. The bullets are my best reading, so please confirm "supply or arrange" is the right claim.

---

## PROMPT 6: Recording 6, Interior Design, Furniture and Renovation (94 seconds)

What he said: add sample pictures for interior designing; furniture for offices and homes (buying, good quality, delivery); home decoration; and renovation of old houses and structures.

```
TASK: Update ONLY the Architectural Engineering card (slug 10-architectural).

"WHAT WE DO":
 - Architectural planning and floor plans
 - 3D massing and elevations
 - Interior design and decoration
 - Home and office furniture: supply, quality and delivery
 - Renovation of old houses and structures
"HOW IT WORKS": 1) Understand the brief and plot  2) Draw plans and 3D views
3) Build, furnish and hand over
"WHAT WE USE": Floor plans and 3D models, Furniture and finishes, Tiles,
marble and fittings, Renovation crews
Animation: 10-architectural.

PHOTOS (our own, in this order): DECL-03-bathroom-tile-fitout,
DECL-04-bathroom-wall-tiling, DECL-01-polished-marble-tile-flooring,
DECL-02-marble-staircase, DECL-07-green-wall-tile-detail. Then stock
(illustrative): "interior design living room", "office furniture",
"home furniture", "house renovation" (1 to 2 each).
Captions under every image.

OPTIONAL: below the gallery add a muted autoplaying showcase video
(/assets/media/videos/interiors-reel-clean.mp4, if present in the project)
in a narrow portrait frame with the heading "Interior showcase". Skip it if
the file is not in the project.
```

---

## PROMPT 7: Recording 7, Material Supply (2.4 minutes)

What he said: add pictures for the building materials: cement brands, aggregate from Sargodha, Margalla and Taxila, Chenab sand, bricks, concrete blocks, kerb stones, tiles, marble, steel, electrical items, doors and windows, aluminium and railings.

```
TASK: Update ONLY the Material Supply card (slug 13-material-supply).

"WHAT WE DO":
 - Cement from leading brands
 - Crush (aggregate): Sargodha, Margalla, Taxila
 - Sand: Chenab and other sources
 - Bricks, concrete blocks and kerb stones
 - Tiles and marble
 - Steel bars and sections
 - Electrical items
 - Doors, windows, aluminium and railings
"HOW IT WORKS": 1) Share your list and quantities  2) We source and quote
3) We deliver to site
"WHAT WE USE": Trucks and loaders, Cranes and lifting gear, Storage yards,
Quality checks
Animation: 13-material-supply.

GALLERY: make this one a "MATERIALS WE SUPPLY" grid: one tile per material
(label under each image, 1 to 3 words): Cement, Crush / Aggregate, Sand,
Bricks, Concrete Blocks, Kerb Stones, Tiles, Marble, Steel, Electrical,
Doors and Windows, Aluminium and Railings.
 - Use our own photos where we have them: DECL-01 (tiles/marble floor),
   DECL-02 (marble stairs), DECL-07 (wall tile), DECL-19 (aluminium).
 - For the rest use stock (illustrative) from the Prompt 0 Step 3 searches:
   cement bags construction, crushed stone aggregate, construction sand,
   red clay bricks, concrete blocks, kerb stones paving, steel rebar
   bundles, aluminium windows doors, metal railing, electrical cables
   switches. One image per tile, consistent 4:3 crop.
 - Click opens the lightbox with the label as caption.
Do not name specific cement brands unless I provide them. Do not touch other
cards.
```

*Note:* one aggregate source (I heard "Hanpur", possibly Haripur) was unclear, so I left it out of the bullets. Please confirm.

---

## PROMPT 8: Recording 8, Make the website appear in Google and ChatGPT searches (31 seconds)

What he said: when someone searches on Google or ChatGPT for what we do, our website link should come up.

```
TASK: Improve the technical SEO and "AI search readiness" of the whole
website. Do not change the visual design.

Business facts to use: Developex Engineering & Construction (Private)
Limited, Pakistan; website https://www.decl.com.pk; email
declpk@gmail.com; phone +92 3377 486 486; registered with SECP, PEC and
FBR; engineers, architects and constructors. The brand uses the tagline
"Innovation. Quality. Optimization." The company's location appears to be
Lahore (042 phone code): confirm with me before using a city name.

1. PER PAGE: a unique <title> (max 60 characters) and meta description (max
   155) written for people, one <h1> per page, logical h2/h3, canonical URL,
   Open Graph and Twitter card tags (use the logo or a service photo as the
   share image), lang attribute, favicon.
2. STRUCTURED DATA (JSON-LD, valid): Organization/GeneralContractor with the
   details above; one Service entry for each of the 16 services plus Training
   & Internships (generate from /data/services-content.json); BreadcrumbList.
   Add address only after I confirm it.
3. CONTENT: make sure all service text is in real HTML (not only inside
   images, canvases or videos) and is present in the server-rendered or
   pre-rendered output. If the site is client-side only, add prerendering
   or SSR for the public pages. Use the bullet text as the crawlable content.
4. IMAGES AND VIDEO: descriptive alt text on all photos (from gallery.json),
   width/height set, lazy loading, WebP; videos have posters and
   preload="none".
5. SPEED: target LCP under 2.5s and CLS under 0.1 on mobile; report the
   Lighthouse scores before and after.
6. FILES: /sitemap.xml (all public pages), /robots.txt (allow everything
   public, reference the sitemap, and do NOT block AI search crawlers such as
   OAI-SearchBot, GPTBot, ClaudeBot, PerplexityBot), and /llms.txt: a short
   plain-text summary of who we are, the services, contact details and key
   page URLs.
7. TARGET PHRASES to work naturally into titles, headings and intro lines
   (confirm city first): "construction company in <city>", "civil
   engineers, architects and constructors", "geotechnical investigation",
   "material supply", "landscaping and horticulture", "engineering
   training and internships".
8. Do not use hidden text, keyword stuffing, fake reviews or doorway pages.

Deliver a checklist of what was changed. Then list the OFF-SITE steps I must
do myself: verify the site in Google Search Console and Bing Webmaster Tools
and submit the sitemap; create and verify a Google Business Profile with
identical name, address and phone; list the company in trusted directories
(consistent details everywhere); ask clients for genuine reviews; link from
social profiles.
```

*Honest note:* no one can guarantee a Google ranking or that ChatGPT will name the company. This prompt makes the site easy for search engines and AI tools to find and read, but results also depend on time, reviews and off-site listings.

---

## PROMPT 10: Recording 10, Chemical Engineering (27 seconds)

What he said: in Chemical Engineering add paints, distemper and the chemicals used in construction.

```
TASK: Update ONLY the Chemical Engineering card (slug 06-chemical).

"WHAT WE DO":
 - Paints, distempers and coatings
 - Construction chemicals (waterproofing, bonding agents, admixtures)
 - Anti-termite treatment for foundations
 - Process vessels, piping and flow systems
 - Safe storage and handling guidance
"HOW IT WORKS": 1) Understand the surface or process  2) Choose the right
chemical or paint  3) Apply and check the result
"WHAT WE USE": Paints and distempers, Waterproofing chemicals,
Anti-termite solution and sprayers, Tanks and valves
Animation: 06-chemical.

PHOTOS: our own DECL-27-anti-termite-treatment (caption: "Anti-termite
chemical treatment in a foundation trench"), then stock (illustrative):
"paint buckets and brushes construction", "waterproofing membrane
construction".
Do not touch other cards.
```

*Note:* "Construction chemicals" details and the anti-termite bullet are my additions (the photo shows anti-termite spraying). Remove them if the company does not offer them.

---

## PROMPT 11: Recording 11, Keep everything short, visual and easy to scan (66 seconds)

What he said: it must be informative but easy, not overwhelming. Visitors do not spend long reading, so use bullet points, straight to the point, with visual aids such as animations, to show what services are offered, how they work and what they use. Anything not covered by photos should be shown as an animation or vector image with a short description and key points.

```
TASK: Make the Services page easy to scan, using the structure from Prompt 0.
Run this last as an audit and fix pass over ALL 17 entries.

RULES (apply and enforce):
 1. No paragraphs. Every card is: animation, one caption line, bullets,
    3 steps, up to 6 tags, optional gallery.
 2. Bullets: max 8 words each (existing bullets can stay), max 8 bullets per
    card, plain language, no jargon without need.
 3. "How it works": exactly 3 steps, max 6 words each.
 4. "What we use": max 6 short tags.
 5. Visual first: the animation sits at the top of every opened card, with
    its one-line caption. If a service has no photos, do not leave an empty
    gallery: the animation plus the 3 steps are the visual explanation.
 6. Cards stay collapsed by default (except the Training section), headers
    show only the title and icon so the whole list can be scanned quickly.
    Optionally allow only one card open at a time on mobile.
 7. Mobile first: 16px minimum body text, tap targets at least 44px, steps
    stack vertically, no horizontal scrolling except the photo swipe row.
 8. Consistent order everywhere: animation, WHAT WE DO, HOW IT WORKS,
    WHAT WE USE, FROM OUR SITES.
 9. Photos always have a caption under them. Stock images are labelled
    "(illustrative)".

AUDIT OUTPUT: a table listing, for each of the 17 entries, bullet count,
longest bullet (words), step lengths, tag count, photo count, and whether
anything overlaps or clips at 360px, 768px and 1440px. Fix every violation,
then re-run the table.
```

---

## Recordings 3 and 9: no website change

- **Recording 3** (Information Technology): leave out. IT will be a separate company later.
- **Recording 9** (the IT setup): confirms the same. Do not include the IT setup for now.
- **Event Management** (inside recording 4): leave out for the same reason.

If any of these change later, tell me and I will write the prompt.
