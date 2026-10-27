# Services page UX redesign

Files touched:

| File | Change |
| --- | --- |
| `frontend/pages/services.js` | Rewritten service browser (accordion → filter/search + rail/cards + tabbed detail) |
| `frontend/styles/globals.css` | Dead accordion rules removed, section class renamed, new `svc-*` block appended |

Everything else is untouched: `Layout` props, ItemList JSON-LD (16 items, positions 1–16),
hero, Training / Interiors / Quality / CTA sections, `Lightbox`, `ServiceMedia`,
`ServiceGallery`, `MaterialSupplyGrid`, `SvgIcon`, `MediaVideo`.

---

## 1. What the page does now

- **Sticky filter bar** directly under the fixed navbar: category chips
  (All + 5 disciplines), search field with clear (×), and a result count.
  - Search matches title, bullets and `what_we_use`, case-insensitive, debounced **150 ms**.
  - Count is `Showing {n} of 16 services` in an `aria-live="polite"` region.
  - Empty state: `No services match "xyz"` + **Reset filters** button.
  - Bar is `position: sticky; top: --svc-sticky-top` and horizontally scrollable
    (chips row) below 1024 px.
- **One list, two layouts** — a single `svc-list` renders as:
  - `<1024 px`: 1-column card grid (2 columns ≥640 px) — icon, title, category,
    one-line first bullet, **View details**.
  - `≥1024 px`: sticky, independently scrolling 320 px left rail of compact rows
    (icon + title + active state).
- **Detail pane / bottom sheet** — one element (`.svc-sheet`), two modes:
  - `<1024 px`: `position: fixed` full-screen sheet — sticky header with the title
    and a 44 px close button, scroll-locked body, Esc, swipe-down, focus trap,
    focus restored to the card that opened it.
  - `≥1024 px`: `display: contents`, so `.svc-sheet-body` becomes grid column 2
    (the detail is never duplicated in the DOM).
- **Tabs**: Overview / How It Works / Tools & Methods / Gallery with
  `role="tablist|tab|tabpanel"`, `aria-selected`, roving `tabindex`, arrow /
  Home / End keys, automatic focus follow. Gallery is dropped when a service has
  no photos (or no material tiles for `13-material-supply`). Only the active
  panel is mounted, so `ServiceMedia` never exists inside a hidden panel; it is
  additionally gated by an IntersectionObserver wrapper (`LazyServiceMedia`) and
  keyed by slug so it reloads per service.
- **Detail nav**: Previous / Next buttons with neighbour titles across the full
  01–16 order (disabled as spacers at the ends) + inline
  **Request a quote for {title}** → `/contact?subject={slug}`.
  The existing training CTA and the section CTA are unchanged.
- **Training & Internships** is the last quick-list item (an `#training`
  anchor, excluded from filtering and from the count) and still renders as its
  own section below.
- **Deep links**: `#03-structural` and `#03-structural/gallery`.
  Selecting a service `pushState`s, changing a tab `replaceState`s, and
  `popstate` + `hashchange` are handled so browser Back steps through services
  (and Back past the first selection resets the view and closes the sheet).
  On load a matching hash selects the service, scrolls the rail/page so the item
  clears the navbar + sticky bar, and opens the sheet below 1024 px.

## 2. Changes and assumptions

1. **Sticky offsets use the *scrolled* navbar height** (148 / 126 / 106 px at
   1440 / 1100 / 768), not `--header-h` (190 / 161 / 135). The navbar shrinks on
   scroll, so `--header-h` leaves a 40 px gap. New variable `--svc-sticky-top`;
   the desktop rail additionally offsets by the measured bar height
   (`--svc-bar-h` = 68 px) so it sticks flush under the bar.
2. **Scroll offsets are measured at runtime** (bar `getBoundingClientRect().height`
   + `--svc-sticky-top` read from computed style) rather than hard-coded, so
   breakpoint changes can't desynchronise them.
3. **List item id is `svc-{slug}`** (not the raw slug) so the browser's native
   fragment scrolling never fights the JS scrolling on Back/Forward. All
   scrolling to a service is done in JS (rail-internal alignment + page scroll).
4. **Filters do not change the selected detail.** Typing narrows the list but the
   open detail keeps its service, so a reader is never thrown out of the
   paragraph they were on. The active item is re-aligned in the rail after
   filtering.
5. **Tab resets to Overview on every service change** (card click, prev/next,
   deep link). Predictable, and prevents a stale `gallery` tab landing on a
   service that has no photos.
6. **Closing the sheet does not touch history.** The hash keeps naming the
   selected service (still selected in the rail); Back from a closed sheet goes
   to the previous entry as usual. Esc / ✕ / swipe-down / resize-to-desktop all
   close it.
7. **Body scroll lock is owned by the page** (`sheetOpen || lightbox.open`), not
   by the Lightbox: `Lightbox` force-clears `document.body.style.overflow` on
   unmount, which would otherwise unlock the page while the sheet is still open.
   The Lightbox component itself is unchanged.
8. **The sheet's Esc/focus-trap effect is guarded by a ref** (`overlayOpenRef`)
   rather than a `lightbox.open` dependency, so opening the lightbox from inside
   the sheet does not re-run focus management and steal focus back out of it.
   Dialog ARIA (`role="dialog"`, `aria-modal`) is only set while the sheet is
   actually an overlay (i.e. below 1024 px).
9. **Legacy hashes**: `#structural-engineering` → `03-structural`,
   `#construction-management` → `12-construction-management`. The other legacy
   footer/FAQ anchors (`#infrastructure-development`, `#specialized-manpower`,
   `#project-financing`) have no matching service slug and are still ignored —
   that is a content decision, not a code one. `#17-training-and-internships`
   scrolls to the Training section.
10. **Unknown / non-service hashes are ignored** (`#training`, unrelated
    anchors): the current selection is preserved.
11. **`.reveal` is deliberately absent from the browser tree.** `.reveal` keeps
    `transform: translateY(0)` even when visible, and a transformed ancestor
    would break the sheet's `position: fixed`.
12. **Contrast**: the old amber `#c8762a` 11 px "Exactly What This Service
    Does" label is 3.4:1 (fails AA), so that heading now uses the existing navy
    `.service-block-label` (6.2:1). Amber is kept for non-text accents only
    (tab underline, active chip band, active item border, icons) where 3:1
    applies. `.svc-item-cat` uses `--text-muted` (7.4:1) rather than amber.
13. **Contact subject**: the quote CTA passes the raw slug
    (`/contact?subject=03-structural`). `contact.js` has labels only for
    `general / project / partnership / training`, so the dropdown shows the raw
    slug for service subjects — as specified.
14. **Section intro copy** was extended by one sentence to describe the new
    filter/search behaviour. Hero, other section copy and all SEO/JSON-LD
    output are byte-identical.
15. The **"Jump to service" `<select>` was removed** (it was the old nav
    mechanism). Its `services-quick-nav-*` classes had no CSS anywhere in the
    codebase, so nothing was deleted for it.
16. **Category chips are a single-selection group** (`aria-pressed`, not
    radio/checkbox roles) with "All" as the default; each service appears in
    exactly one discipline, so the counts per chip are 3 / 4 / 4 / 3 / 2.

## 3. CSS removed (now dead)

Section renamed `services-accordion-section` → `services-browser-section`.

Deleted selectors: `.accordion-wrap`, `.accordion-item` (incl. `:hover`,
`.open`, `.featured`), `.accordion-trigger`, `.accordion-header-left`,
`.accordion-title` (incl. `.open`, `.featured`), `.accordion-chevron`
(incl. `.open`), `.accordion-panel`, `.accordion-panel-inner`,
`.accordion-panel-body`, `.accordion-subtitle`, `.accordion-flag`,
`.accordion-blurb`, and their entries in the ≤768 / ≤540 responsive blocks.

Kept and reused: `.accordion-icon-wrap`, `.accordion-list`,
`.accordion-list-item`, `.accordion-check`, `.accordion-media`,
`.accordion-video`, `.accordion-media-caption`, `.service-block-label`,
`.service-steps`, `.service-tags`, `.service-gallery`, `.material-*`,
`.lightbox-*`.

Added: one `svc-*` block at the end of `globals.css` (mobile-first, comments on
the non-obvious parts) plus a `prefers-reduced-motion` block that also turns off
`html { scroll-behavior: smooth }`.

---

## 4. Manual test checklist

### Desktop (≥1024 px)

- [ ] Filter bar sticks directly under the shrunken navbar while scrolling; no
      gap and no overlap with the rail below it.
- [ ] Left rail sticks, scrolls internally; active row is amber-bordered with a
      navy icon tile and stays in view after selecting a hidden row.
- [ ] Cards become compact rows (no summary/CTA/category) — icon + title only.
- [ ] Right pane always shows the selected service; title (h3) + category
      visible above the tabs.
- [ ] Prev/Next show neighbour titles; disabled at 01 and 16; each updates the
      hash and the rail selection.
- [ ] Inline **Request a quote for {title}** → `/contact?subject={slug}`.
- [ ] Chips filter; count updates (`Showing n of 16`); search matches bullets
      and `what_we_use` (try `soil`, `duct`, `solar`, `survey`).
- [ ] Type nonsense → empty state + Reset filters restores all 16.
- [ ] Arrow keys move between tabs, focus follows, only one panel is in the DOM.
- [ ] Gallery tab hidden for services with no photos; `13-material-supply`
      shows the 12 material tiles; clicking a photo opens the Lightbox and its
      close restores focus and keeps the page scroll-locked state correct.
- [ ] Overview shows the looping animation only after the panel is visible;
      no `<video>` element exists while another tab is active.
- [ ] Selecting a service scrolls it into view without hiding it under the bar.

### Mobile / tablet (<1024 px)

- [ ] 1 column <640 px, 2 columns 640–1023 px.
- [ ] Card tap opens the full-screen sheet; page behind does not scroll.
- [ ] Sheet header is sticky, close (×) is 44 px, Esc closes, swipe-down from
      the top of the sheet body closes, focus lands on close and returns to the
      card on close.
- [ ] Prev/next inside the sheet change the service and the hash without
      closing the sheet; Back steps to the previous service, still open.
- [ ] Back past the first selection resets the list and closes the sheet.
- [ ] Chips row scrolls horizontally; no horizontal page scrollbar appears.
- [ ] Resizing wider while the sheet is open turns it into the two-pane layout
      (sheet overlay must not remain).
- [ ] Lightbox opened from the sheet covers the sheet and Esc closes the
      Lightbox first, then the sheet.

### Deep links (both breakpoints)

- [ ] `/services/` loads clean (no selection hash, no JS errors).
- [ ] `#03-structural` selects 03 and scrolls it clear of navbar + bar.
- [ ] `#03-structural/gallery` additionally activates the Gallery tab.
- [ ] `#12-construction-management/how-it-works` lands on the right tab.
- [ ] `#training` scrolls to the Training section and does not change the
      selected service.
- [ ] `#structural-engineering` and `#construction-management` resolve to the
      new slugs.
- [ ] Unknown hash (`#zzz`) leaves the page in its default state, no crash.
- [ ] Browser Back/Forward steps through services; changing tabs does not add
      history entries.

### Accessibility / performance / regression

- [ ] Tab through the bar: search → chips → count → list → detail; every control
      has a visible focus ring; all touch targets ≥44 px.
- [ ] Count text is announced by a screen reader when the filter changes.
- [ ] `role="tablist"` + `aria-selected` + `aria-controls`/`aria-labelledby`
      resolve to real ids; no duplicate ids in the DOM.
- [ ] With OS "reduce motion" on: no sheet/detail animation, no smooth scroll,
      animation poster only (video never loaded).
- [ ] DevTools: only the *active* service's animation is requested; gallery
      images are `loading="lazy"`.
- [ ] SEO intact: ItemList JSON-LD with 16 `Service` entries, canonical, OG and
      breadcrumb data unchanged.
- [ ] Training, Interiors, Quality and CTA sections render exactly as before;
      Footer/FAQ links still work.

---

## 5. Build

```powershell
powershell -ExecutionPolicy Bypass -File scripts\build-release.ps1
```

Produces `frontend-deploy.tar.gz`, `backend-deploy.tar.gz` and
`release-manifest.json` in the repo root.
