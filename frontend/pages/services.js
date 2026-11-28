import { useState, useRef, useEffect, useCallback, useMemo } from 'react'
import Layout from '../components/Layout'
import MediaVideo from '../components/MediaVideo'
import Link from 'next/link'

import servicesContent from '../public/data/services-content.json'
import galleryContent from '../public/data/gallery.json'

const SERVICES = servicesContent.services
const GALLERY_MAP = {}
galleryContent.forEach(item => { GALLERY_MAP[item.id] = item })

const ICON_MAP = {
  '01-project-management': 'clipboard',
  '02-geotechnical': 'flask',
  '03-structural': 'building',
  '04-mechanical': 'gear',
  '05-electrical': 'zap',
  '06-chemical': 'flask',
  '07-agricultural': 'sprout',
  '08-water-resources': 'droplet',
  '09-environmental': 'leaf',
  '10-architectural': 'pen-ruler',
  '11-engineering-management': 'briefcase',
  '12-construction-management': 'hard-hat',
  '13-material-supply': 'truck',
  '14-horticulture': 'flower',
  '15-area-land-development': 'map',
  '16-engineering-tools-mechanics': 'wrench',
  '17-training-and-internships': 'users',
}

const TRAINING_SLUG = '17-training-and-internships'
const TRAINING_SERVICE = SERVICES.find(s => s.slug === TRAINING_SLUG)
const TRAINING_PHOTOS = [
  {
    title: 'Construction apprentice training',
    photos: [
      { src: '/media/construction_apprentice_bricklaying_training.png', alt: 'Construction apprentice learning bricklaying on site', caption: 'Construction apprentice bricklaying training' },
      { src: '/media/construction_apprentice_site_blueprint_training.png', alt: 'Construction apprentice studying a site blueprint', caption: 'Construction apprentice blueprint training' },
    ],
  },
  {
    title: 'Vocational carpentry training',
    photos: [
      { src: '/media/vocational_carpentry_planing_demo.png', alt: 'Trainee demonstrating carpentry planing', caption: 'Carpentry planing demonstration' },
      { src: '/media/vocational_carpentry_sawing_session.png', alt: 'Trainee practising a carpentry sawing technique', caption: 'Carpentry sawing session' },
    ],
  },
]
/* Training is a section of its own, never a card in the quick list. */
const SERVICE_CARDS = SERVICES.filter(s => s.slug !== TRAINING_SLUG)

/* ──────────────────────────────────────────────
   CATEGORIES
   Five disciplines used by the filter chips. A service can only be in one
   group, so a slug → label map is enough to label and filter every card.
   ────────────────────────────────────────────── */
const CATEGORY_GROUPS = [
  {
    id: 'planning',
    label: 'Planning & Management',
    slugs: ['01-project-management', '11-engineering-management', '12-construction-management'],
  },
  {
    id: 'design',
    label: 'Design & Engineering',
    slugs: ['03-structural', '04-mechanical', '05-electrical', '10-architectural'],
  },
  {
    id: 'site',
    label: 'Site & Environment',
    slugs: ['02-geotechnical', '08-water-resources', '09-environmental', '15-area-land-development'],
  },
  {
    id: 'process',
    label: 'Process & Agriculture',
    slugs: ['06-chemical', '07-agricultural', '14-horticulture'],
  },
  {
    id: 'supply',
    label: 'Supply & Support',
    slugs: ['13-material-supply', '16-engineering-tools-mechanics'],
  },
]

const CATEGORY_LABEL = {}
const CATEGORY_ID = {}
CATEGORY_GROUPS.forEach((group) => {
  group.slugs.forEach((slug) => {
    CATEGORY_LABEL[slug] = group.label
    CATEGORY_ID[slug] = group.id
  })
})

/* ──────────────────────────────────────────────
   DETAIL TABS
   The Gallery tab is dropped per service when there is nothing to show.
   ────────────────────────────────────────────── */
const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'tools', label: 'Tools & Methods' },
  { id: 'gallery', label: 'Gallery' },
]

/* Footer / FAQ still point at anchor names from the old page. */
const LEGACY_HASH_ALIASES = {
  'structural-engineering': '03-structural',
  'construction-management': '12-construction-management',
}

/* ──────────────────────────────────────────────
   HASH HELPERS  (#03-structural  ·  #03-structural/gallery)
   The URL is written with history.pushState (service) and
   history.replaceState (tab) so the back button steps through services
   without filling the history with every tab click.
   ────────────────────────────────────────────── */
function serviceHasGallery(service) {
  if (!service) return false
  if (service.slug === '13-material-supply') return MATERIAL_TILES.some(t => GALLERY_MAP[t.photoId])
  return (service.photo_ids || []).some(id => GALLERY_MAP[id])
}

function parseHash() {
  const raw = window.location.hash.replace(/^#/, '')
  if (!raw) return { empty: true }
  const [slugPart, tabPart] = raw.split('/')
  if (slugPart === TRAINING_SLUG) return { scrollId: 'training' }
  const slug = LEGACY_HASH_ALIASES[slugPart] || slugPart
  const service = SERVICE_CARDS.find(s => s.slug === slug)
  if (!service) return { unknown: true }
  let tab = tabPart || 'overview'
  if (!TABS.some(t => t.id === tab)) tab = 'overview'
  if (tab === 'gallery' && !serviceHasGallery(service)) tab = 'overview'
  return { slug, tab }
}

function hashFor(slug, tabId) {
  return `#${slug}${tabId && tabId !== 'overview' ? `/${tabId}` : ''}`
}

function syncHash(slug, tabId, replace) {
  const next = hashFor(slug, tabId)
  if (window.location.hash === next) return
  if (replace) window.history.replaceState(null, '', next)
  else window.history.pushState(null, '', next)
}

/* The navbar shrinks once the page is scrolled, so the sticky bar hangs off
   the *live* header height defined in styles/globals.css. */
function isWideViewport() {
  return typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches
}

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/* ──────────────────────────────────────────────
   SVG Icon component
   ────────────────────────────────────────────── */
const SvgIcon = ({ name, size }) => {
  const s = size || 20
  const props = { width: s, height: s, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }
  const icons = {
    'chevron-down': <svg {...props}><polyline points="6 9 12 15 18 9" /></svg>,
    'check': <svg {...props}><polyline points="4 12 9 17 20 6" /></svg>,
    'arrow-right': <svg {...props}><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>,
    'building': <svg {...props}><rect x="4" y="2" width="16" height="20" rx="2" /><rect x="7" y="6" width="2" height="2" rx="0.5" /><rect x="11" y="6" width="2" height="2" rx="0.5" /><rect x="15" y="6" width="2" height="2" rx="0.5" /><rect x="7" y="10" width="2" height="2" rx="0.5" /><rect x="11" y="10" width="2" height="2" rx="0.5" /><rect x="15" y="10" width="2" height="2" rx="0.5" /><rect x="9" y="18" width="6" height="4" rx="0.5" /></svg>,
    'clipboard': <svg {...props}><rect x="5" y="3" width="14" height="18" rx="2" /><line x1="9" y1="8" x2="15" y2="8" /><line x1="9" y1="12" x2="15" y2="12" /><line x1="9" y1="16" x2="13" y2="16" /></svg>,
    'gear': <svg {...props}><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>,
    'zap': <svg {...props}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>,
    'flask': <svg {...props}><path d="M9 3h6" /><path d="M10 3v7.4a2 2 0 0 1-.5 1.3L4 17a2 2 0 0 0-.5 1.5V20a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-1.5A2 2 0 0 0 20 17l-5.5-5.3a2 2 0 0 1-.5-1.3V3" /></svg>,
    'sprout': <svg {...props}><path d="M12 22V10" /><path d="M6 10c0-3.3 2.7-6 6-6s6 2.7 6 6" /><path d="M4 14c0-4.4 3.6-8 8-8" /><path d="M20 14c0-4.4-3.6-8-8-8" /></svg>,
    'droplet': <svg {...props}><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" /></svg>,
    'leaf': <svg {...props}><path d="M12 3c0 0 8 2 8 9s-8 9-8 9" /><path d="M12 3c0 0-8 2-8 9s8 9 8 9" /><path d="M12 3v18" /></svg>,
    'pen-ruler': <svg {...props}><path d="M12 3l2 2-8 8-2-2z" /><path d="M16 7l2 2-8 8-2-2z" /><path d="M7 17l-4 4" /><path d="M17 7l-4-4" /></svg>,
    'briefcase': <svg {...props}><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" /></svg>,
    'users': <svg {...props}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="8" cy="7" r="4" /><circle cx="18" cy="8" r="3" /><path d="M23 21v-2a3 3 0 0 0-3-3" /></svg>,
    'hard-hat': <svg {...props}><path d="M12 2a7 7 0 0 0-7 7v3" /><path d="M5 12a7 7 0 0 0 14 0" /><path d="M2 12h3" /><path d="M19 12h3" /><path d="M12 19v3" /><path d="M9 22h6" /></svg>,
    'truck': <svg {...props}><rect x="1" y="3" width="15" height="13" rx="1" /><path d="M16 8h4l3 3v5h-7V8z" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>,
    'flower': <svg {...props}><circle cx="12" cy="12" r="3" /><path d="M12 2a4 4 0 0 1 0 8" /><path d="M12 14a4 4 0 0 1 0 8" /><path d="M2 12a4 4 0 0 1 8 0" /><path d="M14 12a4 4 0 0 1 8 0" /><path d="M4.93 4.93a4 4 0 0 1 5.66 5.66" /><path d="M13.41 13.41a4 4 0 0 1 5.66 5.66" /><path d="M4.93 19.07a4 4 0 0 1 5.66-5.66" /><path d="M13.41 10.59a4 4 0 0 1 5.66-5.66" /></svg>,
    'map': <svg {...props}><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" /><line x1="8" y1="2" x2="8" y2="18" /><line x1="16" y1="6" x2="16" y2="22" /></svg>,
    'wrench': <svg {...props}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></svg>,
  }
  return icons[name] || <svg {...props}><circle cx="12" cy="12" r="10" /></svg>
}

/* ──────────────────────────────────────────────
   SERVICE MEDIA
   Looping animation. Mounted only while its panel is open,
   so collapsed cards cost nothing. Playback rules:
      collapsed  → no element at all
      opened     → load() once, then play()
      closed     → unmounted, cleanup pauses
      scrolled
        out of view→ paused, resumed on return while open
      tab hidden → paused
      reduced
        motion    → poster only, never loaded
   ────────────────────────────────────────────── */
function ServiceMedia({ service }) {
  const videoRef = useRef(null)
  const loadedRef = useRef(false)
  const onScreenRef = useRef(false)
  const [blocked, setBlocked] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return undefined

    /* Older engines ship matchMedia without every media query, so the call
       itself is feature-detected rather than assumed. */
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return undefined

    /* React only writes `muted` as a DOM property, and only once the element
       is already in the document. Mobile engines decide autoplay eligibility
       at insertion time, so a video that is merely "about to be muted" is
       rejected outright. Setting the attribute as well closes that gap. */
    video.defaultMuted = true
    video.muted = true
    video.setAttribute('muted', '')

    let cancelled = false
    let waiting = false

    const fire = () => {
      if (cancelled) return
      let started
      try {
        started = video.play()
      } catch (err) {
        /* The oldest mobile engines throw synchronously instead of returning
           a rejected promise. Treat both as "needs a gesture". */
        setBlocked(true)
        return
      }
      if (started && typeof started.then === 'function') {
        started
          .then(() => { if (!cancelled) setBlocked(false) })
          .catch(() => { if (!cancelled) setBlocked(true) })
      }
    }

    /* play() racing load() is cancelled on mobile — the reset aborts the
       pending call with an AbortError we would swallow and never retry. Wait
       for real data before starting. */
    const start = () => {
      if (cancelled) return
      if (video.readyState >= 3) { fire(); return }
      if (waiting) return
      waiting = true
      const onReady = () => {
        video.removeEventListener('canplay', onReady)
        waiting = false
        fire()
      }
      video.addEventListener('canplay', onReady)
    }

    if (!loadedRef.current) {
      video.load()
      loadedRef.current = true
    }
    start()

    let observer = null
    const setOnScreen = (on) => {
      if (cancelled) return
      onScreenRef.current = on
      if (on) start()
      else if (video.pause) video.pause()
    }

    if (typeof window.IntersectionObserver === 'function') {
      observer = new window.IntersectionObserver(
        (entries) => {
          let on = false
          for (let i = 0; i < entries.length; i += 1) {
            if (entries[i].isIntersecting) on = true
          }
          setOnScreen(on)
        },
        { threshold: 0.25 }
      )
      observer.observe(video)
    } else {
      /* No IntersectionObserver (older Android, iOS below 12.2). Constructing
         one throws, which used to abort the rest of this effect — so fall back
         to treating the mounted panel as on screen, since a panel only mounts
         while it is open. visibilitychange still covers backgrounding. */
      onScreenRef.current = true
    }

    const onVisibilityChange = () => {
      if (document.hidden) { if (video.pause) video.pause() }
      else if (onScreenRef.current) start()
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    return () => {
      cancelled = true
      if (observer) observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
      try { video.pause() } catch (err) { /* older engines */ }
    }
  }, [])

  /* Autoplay refused: the poster stays and one tap starts the loop, which is
     exactly the gesture these browsers ask for. */
  const playOnGesture = () => {
    const video = videoRef.current
    if (!video) return
    video.muted = true
    try {
      const started = video.play()
      if (started && typeof started.then === 'function') {
        started.then(() => setBlocked(false)).catch(() => {})
      }
    } catch (err) { /* oldest engines throw; the tap retries on the next one */ }
  }

  return (
    <>
      <div className="accordion-media">
        <video
          ref={videoRef}
          className="accordion-video"
          muted
          loop
          playsInline
          preload="none"
          poster={`/assets/animations/posters/${service.slug}.jpg`}
          role="img"
          aria-label={`Animated diagram: ${service.title}`}
          data-slug={service.slug}
        >
          <source src={`/assets/animations/webm/${service.slug}.webm`} type="video/webm" />
          <source src={`/assets/animations/mp4/${service.slug}.mp4`} type="video/mp4" />
        </video>
        {blocked && (
          <button type="button" className="accordion-video-play" onClick={playOnGesture} aria-label={`Play animation: ${service.title}`}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
              <polygon points="7 4 20 12 7 20 7 4" />
            </svg>
          </button>
        )}
      </div>
      {service.animation_caption && (
        <p className="accordion-media-caption">{service.animation_caption}</p>
      )}
    </>
  )
}

/* Mount gate for ServiceMedia: the <video> element does not exist until its
   panel has been on screen once. The detail pane is hidden (not unmounted)
   while the mobile sheet is closed, so this — not the tab logic alone — is
   what keeps a hidden panel from downloading anything.

   The observer watches the panel, not the host div: while unmounted the host
   has no content and therefore zero height, which is an unreliable IO target. */
function LazyServiceMedia({ service }) {
  const hostRef = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const host = hostRef.current
    if (!host || shown) return undefined
    if (!('IntersectionObserver' in window)) {
      setShown(true)
      return undefined
    }
    const target = host.parentElement || host
    const observer = new IntersectionObserver((entries) => {
      if (entries.some(entry => entry.isIntersecting)) {
        setShown(true)
        observer.disconnect()
      }
    }, { threshold: 0.05 })
    observer.observe(target)
    return () => observer.disconnect()
  }, [shown])

  return (
    <div className="svc-media-host" ref={hostRef}>
      {shown && <ServiceMedia key={service.slug} service={service} />}
    </div>
  )
}

/* ──────────────────────────────────────────────
   LIGHTBOX
   Full-image viewer with Esc / arrows / focus-trap / swipe.
   ────────────────────────────────────────────── */
function Lightbox({ photos, initialIndex, onClose }) {
  const [index, setIndex] = useState(initialIndex)
  const [closing, setClosing] = useState(false)
  const overlayRef = useRef(null)
  const closeRef = useRef(null)
  const prevRef = useRef(null)
  const nextRef = useRef(null)
  const touchStartRef = useRef(null)

  const goNext = useCallback(() => {
    setIndex((i) => (i + 1) % photos.length)
  }, [photos.length])

  const goPrev = useCallback(() => {
    setIndex((i) => (i - 1 + photos.length) % photos.length)
  }, [photos.length])

  const handleClose = useCallback(() => {
    setClosing(true)
    setTimeout(onClose, 250)
  }, [onClose])

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') handleClose()
      if (e.key === 'ArrowRight') goNext()
      if (e.key === 'ArrowLeft') goPrev()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [handleClose, goNext, goPrev])

  // Focus trap
  const handleTab = (e) => {
    if (e.key !== 'Tab') return
    const focusable = [closeRef.current, prevRef.current, nextRef.current].filter(Boolean)
    if (focusable.length === 0) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  const handleTouchStart = (e) => {
    touchStartRef.current = e.touches[0].clientX
  }
  const handleTouchEnd = (e) => {
    if (touchStartRef.current === null) return
    const diff = touchStartRef.current - e.changedTouches[0].clientX
    if (Math.abs(diff) > 50) {
      if (diff > 0) goNext()
      else goPrev()
    }
    touchStartRef.current = null
  }

  const photo = photos[index]

  return (
    <div
      ref={overlayRef}
      className={`lightbox-overlay${closing ? ' closing' : ''}`}
      onClick={handleClose}
      onKeyDown={handleTab}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="dialog"
      aria-modal="true"
      aria-label="Image lightbox"
    >
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <button
          ref={closeRef}
          className="lightbox-btn lightbox-close"
          onClick={handleClose}
          aria-label="Close lightbox"
        >
          ×
        </button>
        {photos.length > 1 && (
          <>
            <button
              ref={prevRef}
              className="lightbox-btn lightbox-prev"
              onClick={goPrev}
              aria-label="Previous image"
            >
              ‹
            </button>
            <button
              ref={nextRef}
              className="lightbox-btn lightbox-next"
              onClick={goNext}
              aria-label="Next image"
            >
              ›
            </button>
          </>
        )}
        <div className="lightbox-body">
          <picture>
            {photo.full_webp && <source srcSet={photo.full_webp} type="image/webp" />}
            <img
              src={photo.src || photo.full_jpg}
              alt={photo.alt}
              loading="eager"
              decoding="async"
              width={photo.full_size ? photo.full_size[0] : 1200}
              height={photo.full_size ? photo.full_size[1] : 900}
              className="lightbox-img"
            />
          </picture>
          <p className="lightbox-caption">{photo.caption}</p>
        </div>
      </div>
    </div>
  )
}

/* ──────────────────────────────────────────────
   SERVICE GALLERY
   Regular FROM OUR SITES gallery. Skips if no photos.
   ────────────────────────────────────────────── */
function ServiceGallery({ photoIds, onPhotoClick }) {
  const photos = photoIds.map((id) => GALLERY_MAP[id]).filter(Boolean)
  if (!photos.length) return null

  return (
    <div className="service-gallery">
      <p className="service-block-label">From Our Sites</p>
      <div className="service-gallery-grid">
        {photos.map((photo, i) => (
          <button
            key={photo.id}
            className="service-gallery-item"
            onClick={() => onPhotoClick(photos, i)}
          >
            <picture>
              <source srcSet={photo.thumb_webp} type="image/webp" />
              <img
                src={photo.thumb_jpg}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                width="640"
                height="480"
              />
            </picture>
            <span className="service-gallery-caption">{photo.caption}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

/* ──────────────────────────────────────────────
   MATERIAL SUPPLY GRID
   12 tiles with labels. Uses own photos where available.
   ────────────────────────────────────────────── */
const MATERIAL_TILES = [
  { label: 'Cement', photoId: 81 },
  { label: 'Crush / Aggregate', photoId: 83 },
  { label: 'Sand', photoId: 85 },
  { label: 'Bricks', photoId: 87 },
  { label: 'Concrete Blocks', photoId: 89 },
  { label: 'Kerb Stones', photoId: 57 },
  { label: 'Tiles', photoId: 1 },
  { label: 'Marble', photoId: 2 },
  { label: 'Steel', photoId: 92 },
  { label: 'Electrical', photoId: 62 },
  { label: 'Doors and Windows', photoId: 58 },
  { label: 'Aluminium and Railings', photoId: 19 },
]

function MaterialSupplyGrid({ onPhotoClick }) {
  const photos = MATERIAL_TILES.map((tile) => {
    const photo = GALLERY_MAP[tile.photoId]
    return photo ? { ...photo, caption: tile.label } : null
  }).filter(Boolean)

  return (
    <div className="service-gallery">
      <p className="service-block-label">Materials We Supply</p>
      <div className="material-grid">
        {MATERIAL_TILES.map((tile, i) => {
          const photo = GALLERY_MAP[tile.photoId]
          if (!photo) return null
          const lightboxIndex = photos.findIndex((p) => p.id === photo.id)
          return (
            <button
              key={i}
              className="material-tile"
              onClick={() => onPhotoClick(photos, lightboxIndex)}
            >
              <picture>
                <source srcSet={photo.thumb_webp} type="image/webp" />
                <img
                  src={photo.thumb_jpg}
                  alt={tile.label}
                  loading="lazy"
                  decoding="async"
                  width="640"
                  height="480"
                />
              </picture>
              <span className="material-tile-label">{tile.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

/* ──────────────────────────────────────────────
   SERVICE DETAIL
   Tabbed body shown in the right-hand pane (desktop) and in the bottom
   sheet (mobile). Only the active panel is rendered, so the animation is
   never mounted for a hidden tab.
   ────────────────────────────────────────────── */
function ServiceDetail({ service, tab, onTabChange, onPhotoClick, onNavigate, prev, next }) {
  const tabRefs = useRef({})
  const isMaterialSupply = service.slug === '13-material-supply'
  const tabs = TABS.filter(t => t.id !== 'gallery' || serviceHasGallery(service))
  const activeTab = tabs.some(t => t.id === tab) ? tab : 'overview'

  const handleTabKeyDown = (e) => {
    const current = tabs.findIndex(t => t.id === activeTab)
    let target = -1
    if (e.key === 'ArrowRight') target = (current + 1) % tabs.length
    else if (e.key === 'ArrowLeft') target = (current - 1 + tabs.length) % tabs.length
    else if (e.key === 'Home') target = 0
    else if (e.key === 'End') target = tabs.length - 1
    if (target < 0) return
    e.preventDefault()
    const id = tabs[target].id
    onTabChange(id)
    // Focus follows the selection (automatic activation) after the re-render.
    requestAnimationFrame(() => {
      const el = tabRefs.current[id]
      if (el) el.focus()
    })
  }

  return (
    <div className="svc-detail">
      <h3 className="svc-detail-title">{service.title}</h3>
      {CATEGORY_LABEL[service.slug] && (
        <p className="svc-detail-cat">{CATEGORY_LABEL[service.slug]}</p>
      )}

      <div className="svc-tabs" role="tablist" aria-label={`${service.title} sections`}>
        {tabs.map(t => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`svc-tab-${t.id}`}
            ref={(el) => { tabRefs.current[t.id] = el }}
            className={`svc-tab${t.id === activeTab ? ' active' : ''}`}
            aria-selected={t.id === activeTab}
            aria-controls={`svc-tabpanel-${t.id}`}
            tabIndex={t.id === activeTab ? 0 : -1}
            onClick={() => onTabChange(t.id)}
            onKeyDown={handleTabKeyDown}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div
        className="svc-tabpanel"
        role="tabpanel"
        id={`svc-tabpanel-${activeTab}`}
        aria-labelledby={`svc-tab-${activeTab}`}
        tabIndex={0}
      >
        {activeTab === 'overview' && (
          <>
            <LazyServiceMedia service={service} />
            <p className="service-block-label">Exactly What This Service Does</p>
            <ul className="accordion-list">
              {service.bullets.map((item, i) => (
                <li key={i} className="accordion-list-item">
                  <span className="accordion-check">
                    <SvgIcon name="check" size={14} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </>
        )}

        {activeTab === 'how-it-works' && (
          <>
            <p className="service-block-label">How It Works</p>
            <div className="service-steps">
              {service.how_it_works.map((step, i) => (
                <div key={i} className="service-step">
                  <span className="service-step-num">{i + 1}</span>
                  <span className="service-step-text">{step}</span>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === 'tools' && (
          <>
            <p className="service-block-label">What We Use</p>
            <div className="service-tags">
              {service.what_we_use.map((tag, i) => (
                <span key={i} className="service-tag">{tag}</span>
              ))}
            </div>
          </>
        )}

        {activeTab === 'gallery' && (
          isMaterialSupply ? (
            <MaterialSupplyGrid onPhotoClick={onPhotoClick} />
          ) : (
            <ServiceGallery photoIds={service.photo_ids} onPhotoClick={onPhotoClick} />
          )
        )}
      </div>

      <div className="svc-detail-nav">
        {prev ? (
          <button
            type="button"
            className="svc-nav-btn prev"
            onClick={(e) => onNavigate(prev.slug, e.currentTarget)}
          >
            <span className="svc-nav-dir">
              <span className="svc-nav-arrow" aria-hidden="true">
                <SvgIcon name="arrow-right" size={13} />
              </span>
              Previous
            </span>
            <span className="svc-nav-name">{prev.title}</span>
          </button>
        ) : <span className="svc-nav-spacer" aria-hidden="true" />}
        {next ? (
          <button
            type="button"
            className="svc-nav-btn next"
            onClick={(e) => onNavigate(next.slug, e.currentTarget)}
          >
            <span className="svc-nav-dir">
              Next
              <span className="svc-nav-arrow" aria-hidden="true">
                <SvgIcon name="arrow-right" size={13} />
              </span>
            </span>
            <span className="svc-nav-name">{next.title}</span>
          </button>
        ) : <span className="svc-nav-spacer" aria-hidden="true" />}
      </div>

      <div className="svc-detail-cta">
        <Link href={`/contact?subject=${service.slug}`} className="btn-primary">
          Request a quote for {service.title}
          <SvgIcon name="arrow-right" size={16} />
        </Link>
      </div>
    </div>
  )
}

/* ──────────────────────────────────────────────
   TRAINING SECTION
   Separate open-by-default section after the cards.
   ────────────────────────────────────────────── */
function TrainingPhotoGallery({ onPhotoClick }) {
  return (
    <div className="service-gallery training-photo-gallery">
      <p className="service-block-label">Training in Action</p>
      {TRAINING_PHOTOS.map((group) => (
        <div className="training-photo-group" key={group.title}>
          <h3 className="training-photo-heading">{group.title}</h3>
          <div className="service-gallery-grid">
            {group.photos.map((photo, index) => (
              <button
                key={photo.src}
                type="button"
                className="service-gallery-item"
                onClick={() => onPhotoClick(group.photos, index)}
              >
                <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" width="1200" height="900" />
                <span className="service-gallery-caption">{photo.caption}</span>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function TrainingSection({ service, onPhotoClick }) {
  const iconName = ICON_MAP[service.slug] || 'users'

  return (
    <div className="training-section" id="training">
      <div className="section-divider"></div>
      <div className="container">
        <div className="training-card">
          <div className="training-header">
            <span className="accordion-icon-wrap">
              <SvgIcon name={iconName} size={20} />
            </span>
            <h2 className="training-title">{service.title.replace(' (separate section)', '')}</h2>
          </div>
          <div className="training-body">
            <p className="training-intro">Learn on real sites with qualified supervisors.</p>

            <ServiceMedia service={service} />

            <p className="service-block-label">What We Offer</p>
            <ul className="accordion-list">
              {service.bullets.map((item, i) => (
                <li key={i} className="accordion-list-item">
                  <span className="accordion-check">
                    <SvgIcon name="check" size={14} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <p className="service-block-label">How It Works</p>
            <div className="service-steps">
              {service.how_it_works.map((step, i) => (
                <div key={i} className="service-step">
                  <span className="service-step-num">{i + 1}</span>
                  <span className="service-step-text">{step}</span>
                </div>
              ))}
            </div>

            <p className="service-block-label">What We Use</p>
            <div className="service-tags">
              {service.what_we_use.map((tag, i) => (
                <span key={i} className="service-tag">{tag}</span>
              ))}
            </div>

            <TrainingPhotoGallery onPhotoClick={onPhotoClick} />

            <ServiceGallery photoIds={service.photo_ids} onPhotoClick={onPhotoClick} />

            <div className="training-cta">
              <Link href="/contact?subject=training" className="btn-primary">
                Register your interest <SvgIcon name="arrow-right" size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ──────────────────────────────────────────────
   SERVICES PAGE
   ────────────────────────────────────────────── */
export default function Services() {
  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [selected, setSelected] = useState(SERVICE_CARDS[0].slug)
  const [tab, setTab] = useState('overview')
  const [sheetOpen, setSheetOpen] = useState(false)
  const [lightbox, setLightbox] = useState({ open: false, photos: [], index: 0 })

  const barRef = useRef(null)
  const railRef = useRef(null)
  const sheetRef = useRef(null)
  const sheetBodyRef = useRef(null)
  const closeBtnRef = useRef(null)
  const triggerRef = useRef(null)
  const overlayOpenRef = useRef(false)
  const deepLinkFrame = useRef(0)

  /* Debounced search: filtering waits ~150ms so the list and the live count
     only update once typing pauses. */
  useEffect(() => {
    const id = setTimeout(() => setDebouncedQuery(query), 150)
    return () => clearTimeout(id)
  }, [query])

  const filtered = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase()
    return SERVICE_CARDS.filter((service) => {
      if (category !== 'all' && CATEGORY_ID[service.slug] !== category) return false
      if (!q) return true
      if (service.title.toLowerCase().includes(q)) return true
      if ((service.bullets || []).some(b => b.toLowerCase().includes(q))) return true
      if ((service.what_we_use || []).some(t => t.toLowerCase().includes(q))) return true
      return false
    })
  }, [category, debouncedQuery])

  const activeService = SERVICE_CARDS.find(s => s.slug === selected) || SERVICE_CARDS[0]
  const activeIndex = SERVICE_CARDS.findIndex(s => s.slug === activeService.slug)
  const prevService = activeIndex > 0 ? SERVICE_CARDS[activeIndex - 1] : null
  const nextService = activeIndex < SERVICE_CARDS.length - 1 ? SERVICE_CARDS[activeIndex + 1] : null

  const openLightbox = useCallback((photos, index) => {
    setLightbox({ open: true, photos, index })
  }, [])

  const closeLightbox = useCallback(() => {
    setLightbox({ open: false, photos: [], index: 0 })
  }, [])

  const closeSheet = useCallback(() => {
    setSheetOpen(false)
  }, [])

  /* Selecting a service: reset to the default tab, write the hash (a new
     history entry, so Back steps through services) and, below 1024px, open
     the detail as the bottom sheet. */
  const openService = useCallback((slug, trigger) => {
    if (trigger) triggerRef.current = trigger
    setSelected(slug)
    setTab('overview')
    syncHash(slug, 'overview', false)
    if (!isWideViewport()) setSheetOpen(true)
  }, [])

  /* Tab changes replace the hash instead of pushing: Back should step
     through services, not through every tab a visitor clicked. */
  const changeTab = useCallback((tabId) => {
    setTab(tabId)
    syncHash(selected, tabId, true)
  }, [selected])

  const resetFilters = useCallback(() => {
    setQuery('')
    setDebouncedQuery('')
    setCategory('all')
  }, [])

  /* One scroll helper used by the deep link: align the item inside the
     desktop rail first, then position the page so the item clears the fixed
     navbar plus the sticky filter bar (both measured, no magic numbers). */
  const scrollServiceIntoView = useCallback((slug, { page = true } = {}) => {
    const item = document.getElementById(`svc-${slug}`)
    if (!item) return
    const rail = railRef.current
    if (rail && rail.scrollHeight > rail.clientHeight + 4) {
      const itemRect = item.getBoundingClientRect()
      const railRect = rail.getBoundingClientRect()
      if (itemRect.top < railRect.top) rail.scrollTop += itemRect.top - railRect.top - 8
      else if (itemRect.bottom > railRect.bottom) rail.scrollTop += itemRect.bottom - railRect.bottom + 8
    }
    if (!page) return
    const barHeight = barRef.current ? barRef.current.getBoundingClientRect().height : 0
    const sticky = parseFloat(
      getComputedStyle(document.documentElement).getPropertyValue('--svc-sticky-top')
    ) || 148
    const target = item.getBoundingClientRect().top + window.scrollY - (sticky + barHeight + 16)
    const max = document.documentElement.scrollHeight - window.innerHeight
    const top = Math.max(0, Math.min(target, max))
    if (Math.abs(window.scrollY - top) > 4) {
      window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    }
  }, [])

  /* Deep link on load + browser back/forward. Unknown hashes (the #training
     anchor, unmapped legacy links) leave the current selection alone. */
  useEffect(() => {
    const apply = (parsed, initial) => {
      if (parsed.slug) {
        setSelected(parsed.slug)
        setTab(parsed.tab)
        if (initial && !isWideViewport()) setSheetOpen(true)
        if (initial) {
          deepLinkFrame.current = requestAnimationFrame(() => scrollServiceIntoView(parsed.slug))
        }
      } else if (parsed.scrollId) {
        const el = document.getElementById(parsed.scrollId)
        if (el) el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
      } else if (parsed.empty && !initial) {
        // Back past the first selection: return to the default view.
        setSelected(SERVICE_CARDS[0].slug)
        setTab('overview')
        setSheetOpen(false)
      }
    }

    apply(parseHash(), true)

    const onHistoryNav = () => apply(parseHash(), false)
    window.addEventListener('popstate', onHistoryNav)
    window.addEventListener('hashchange', onHistoryNav)
    return () => {
      cancelAnimationFrame(deepLinkFrame.current)
      window.removeEventListener('popstate', onHistoryNav)
      window.removeEventListener('hashchange', onHistoryNav)
    }
  }, [scrollServiceIntoView])

  /* Single owner of the body scroll lock. The Lightbox clears overflow on
     close, so this effect re-asserts the lock whenever the sheet is still
     open underneath it. */
  useEffect(() => {
    const locked = sheetOpen || lightbox.open
    if (!locked) {
      document.body.style.overflow = ''
      return undefined
    }
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [sheetOpen, lightbox.open])

  /* Bottom sheet: focus in on open, Esc + focus trap while open, focus back
     to the triggering card on close. overlayOpenRef keeps the lightbox from
     re-running this effect (which would steal focus back out of it). */
  useEffect(() => {
    overlayOpenRef.current = lightbox.open
  }, [lightbox.open])

  useEffect(() => {
    if (!sheetOpen) return undefined
    const sheet = sheetRef.current
    const restoreTo = triggerRef.current
    const focusFrame = requestAnimationFrame(() => {
      if (closeBtnRef.current) closeBtnRef.current.focus({ preventScroll: true })
    })

    const onKey = (e) => {
      if (overlayOpenRef.current) return // the lightbox owns the keyboard now
      if (e.key === 'Escape') {
        e.preventDefault()
        closeSheet()
        return
      }
      if (e.key !== 'Tab' || !sheet) return
      const focusables = Array.prototype.slice.call(
        sheet.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter(el => el.offsetWidth > 0 || el.offsetHeight > 0)
      if (!focusables.length) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const inside = sheet.contains(document.activeElement)
      if (e.shiftKey && (!inside || document.activeElement === first)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && (!inside || document.activeElement === last)) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKey)
    return () => {
      cancelAnimationFrame(focusFrame)
      document.removeEventListener('keydown', onKey)
      if (restoreTo && document.contains(restoreTo)) {
        restoreTo.focus({ preventScroll: true })
      }
    }
  }, [sheetOpen, closeSheet])

  /* Widening the window past the two-pane breakpoint turns the sheet back
     into the desktop pane, so drop the overlay state instead of leaving a
     full-screen sheet hanging around. */
  useEffect(() => {
    if (!sheetOpen || typeof window === 'undefined') return undefined
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = (e) => { if (e.matches) setSheetOpen(false) }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [sheetOpen])

  /* Keep the active item visible inside the independently scrolling rail. */
  useEffect(() => {
    scrollServiceIntoView(selected, { page: false })
  }, [selected, category, debouncedQuery, scrollServiceIntoView])

  const handleOpen = (slug, trigger) => openService(slug, trigger)

  /* Swipe-down closes the sheet, but only from the top of its own scroll
     container and only on a mostly vertical gesture. */
  const touchStartRef = useRef(null)
  const handleTouchStart = (e) => {
    const body = sheetBodyRef.current
    touchStartRef.current = {
      y: e.touches[0].clientY,
      x: e.touches[0].clientX,
      atTop: !body || body.scrollTop <= 0,
    }
  }
  const handleTouchEnd = (e) => {
    const start = touchStartRef.current
    touchStartRef.current = null
    if (!start || !start.atTop) return
    const dy = e.changedTouches[0].clientY - start.y
    const dx = e.changedTouches[0].clientX - start.x
    if (dy > 70 && Math.abs(dy) > Math.abs(dx)) closeSheet()
  }

  const trainingService = TRAINING_SERVICE

  // Build structured data for services
  const serviceStructuredData = SERVICE_CARDS.map((s, i) => ({
    '@type': 'Service',
    '@id': `https://www.decl.com.pk/services/#${s.slug}`,
    name: s.title,
    description: s.bullets[0],
    provider: { '@type': 'GeneralContractor', name: 'DECL' },
    position: i + 1,
  }))

  return (
    <Layout
      title="Our Services – DECL | Developex Engineering & Construction (Pvt) Ltd"
      description="Explore DECL's 16 specialised engineering and construction services — geotechnical, structural, mechanical, electrical, environmental and more. Data-driven service cards with animations and galleries."
      canonicalUrl="https://www.decl.com.pk/services/"
      ogImage="/media/hero-services.jpg"
      ogType="website"
      breadcrumbs={[
        { name: 'Home', url: 'https://www.decl.com.pk/' },
        { name: 'Services', url: 'https://www.decl.com.pk/services/' },
      ]}
      structuredData={[
        {
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'DECL Engineering & Construction Services',
          description: '16 specialised services delivered by DECL across Pakistan.',
          itemListElement: serviceStructuredData,
        },
      ]}
    >
      <div className="services-page">
      {/* ── PAGE HERO ── */}
      <section className="page-hero">
        <div className="page-hero-bg page-hero-services"></div>
        <div className="page-hero-overlay"></div>
        <div className="page-hero-inner">
          <div className="page-hero-breadcrumb">
            <Link href="/">Home</Link> / <span>Services</span>
          </div>
          <h1 className="page-hero-title">Our <span className="accent">Services</span></h1>
          <p className="page-hero-desc">
            End-to-end engineering and construction expertise — 16 specialised disciplines
            delivering integrated solutions across Pakistan.
          </p>
        </div>
      </section>

      {/* ── FILTERABLE SERVICE BROWSER ── */}
      <section className="services-browser-section" id="services">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-label">What We Offer</span>
            <h2 className="section-title">Engineering Solutions That Scale</h2>
            <p className="section-intro">
              From geotechnical investigation to construction management — modern engineering
              services built for how projects actually get done today. Filter by discipline or
              search a capability to reach the right service in seconds.
            </p>
          </div>

          {/* Sticky filter bar: chips + search + live result count */}
          <div className="svc-filterbar" ref={barRef}>
            <div className="svc-filterbar-inner">
              <div className="svc-search">
                <label className="svc-visually-hidden" htmlFor="svc-search">
                  Search services
                </label>
                <input
                  id="svc-search"
                  className="svc-search-input"
                  type="search"
                  autoComplete="off"
                  placeholder="Search services, e.g. soil testing"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                {query && (
                  <button
                    type="button"
                    className="svc-search-clear"
                    onClick={resetFilters}
                    aria-label="Clear search"
                  >
                    ×
                  </button>
                )}
              </div>

              <div className="svc-chips" role="group" aria-label="Filter services by category">
                <button
                  type="button"
                  className={`svc-chip${category === 'all' ? ' active' : ''}`}
                  aria-pressed={category === 'all'}
                  onClick={() => setCategory('all')}
                >
                  All
                </button>
                {CATEGORY_GROUPS.map((group) => (
                  <button
                    key={group.id}
                    type="button"
                    className={`svc-chip${category === group.id ? ' active' : ''}`}
                    aria-pressed={category === group.id}
                    onClick={() => setCategory(group.id)}
                  >
                    {group.label}
                  </button>
                ))}
              </div>

              <p className="svc-count" aria-live="polite">
                Showing {filtered.length} of {SERVICE_CARDS.length} services
              </p>
            </div>
          </div>

          {/* Two-pane on desktop (rail + detail), card grid + sheet below 1024px */}
          <div className="svc-browser">
            <div className="svc-rail" ref={railRef}>
              <ul className="svc-list" aria-label="All services">
                {filtered.length === 0 && (
                  <li className="svc-list-item svc-list-item-empty">
                    <div className="svc-empty">
                      <p>
                        {debouncedQuery.trim()
                          ? <>No services match &ldquo;{debouncedQuery.trim()}&rdquo;.</>
                          : 'No services match this filter.'}
                      </p>
                      <button type="button" className="btn-secondary" onClick={resetFilters}>
                        Reset filters
                      </button>
                    </div>
                  </li>
                )}

                {filtered.map((service) => {
                  const isActive = service.slug === activeService.slug
                  return (
                    <li key={service.slug} id={`svc-${service.slug}`} className="svc-list-item">
                      <button
                        type="button"
                        className={`svc-item${isActive ? ' active' : ''}`}
                        aria-current={isActive ? 'true' : undefined}
                        onClick={(e) => handleOpen(service.slug, e.currentTarget)}
                      >
                        <span className="svc-item-head">
                          <span className="accordion-icon-wrap">
                            <SvgIcon name={ICON_MAP[service.slug] || 'building'} size={20} />
                          </span>
                          <span className="svc-item-title">{service.title}</span>
                        </span>
                        {CATEGORY_LABEL[service.slug] && (
                          <span className="svc-item-cat">{CATEGORY_LABEL[service.slug]}</span>
                        )}
                        <span className="svc-item-summary">{(service.bullets || [])[0]}</span>
                        <span className="svc-item-cta">
                          View details
                          <SvgIcon name="arrow-right" size={14} />
                        </span>
                      </button>
                    </li>
                  )
                })}

                {/* Last entry of the quick list: anchor to the section below */}
                <li className="svc-list-item">
                  <a className="svc-item" href="#training">
                    <span className="svc-item-head">
                      <span className="accordion-icon-wrap">
                        <SvgIcon name="users" size={20} />
                      </span>
                      <span className="svc-item-title">Training &amp; Internships</span>
                    </span>
                    <span className="svc-item-summary">
                      Learn on real sites with qualified supervisors.
                    </span>
                    <span className="svc-item-cta">
                      Jump to section
                      <SvgIcon name="arrow-right" size={14} />
                    </span>
                  </a>
                </li>
              </ul>
            </div>

            <div
              className={`svc-sheet${sheetOpen ? ' open' : ''}`}
              ref={sheetRef}
              role={sheetOpen ? 'dialog' : undefined}
              aria-modal={sheetOpen ? 'true' : undefined}
              aria-labelledby="svc-sheet-title"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div className="svc-sheet-bar">
                <h3 className="svc-sheet-title" id="svc-sheet-title">{activeService.title}</h3>
                <button
                  type="button"
                  className="svc-sheet-close"
                  ref={closeBtnRef}
                  onClick={closeSheet}
                  aria-label="Close service details"
                >
                  ×
                </button>
              </div>
              <div className="svc-sheet-body" ref={sheetBodyRef}>
                <ServiceDetail
                  key={activeService.slug}
                  service={activeService}
                  tab={tab}
                  onTabChange={changeTab}
                  onPhotoClick={openLightbox}
                  onNavigate={(slug, trigger) => openService(slug, trigger)}
                  prev={prevService}
                  next={nextService}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRAINING SECTION ── */}
      {trainingService && (
        <TrainingSection service={trainingService} onPhotoClick={openLightbox} />
      )}

      <div className="section-divider"></div>

      {/* ── INTERIORS REEL ── */}
      <section className="interiors-section">
        <div className="container">
          <div className="interiors-grid">
            <div className="interiors-frame-wrap reveal">
              <MediaVideo
                src="/media/interiors-reel-clean.mp4"
                className="interiors-video"
                captions={[]}
                label="DECL interior finishes reel: premium interior design and luxury finishing work"
              />
              <figure className="interiors-detail">
                <img
                  src="/media/housekitchen.png"
                  alt="DECL kitchen fit-out: stacked-stone feature wall, granite worktop and pendant lighting"
                  loading="lazy"
                  decoding="async"
                  width="1024"
                  height="980"
                />
                <figcaption>Kitchen fit-out — stonework, joinery and lighting</figcaption>
              </figure>
            </div>
            <div className="interiors-body reveal">
              <span className="section-label">Interior &amp; Luxury Finishes</span>
              <h2 className="section-title">Finishes you can feel</h2>
              <p className="section-intro">
                Interiors are where a build is judged. Our fit-out teams handle
                everything from gypsum and ceilings to joinery, tiling, paint and
                lighting — sequenced so each trade lands on a clean, prepared
                surface.
              </p>
              <ul className="interiors-list">
                <li><i className="fa-solid fa-check"></i> Gypsum, ceilings and cornices</li>
                <li><i className="fa-solid fa-check"></i> Imported tile, marble and stone work</li>
                <li><i className="fa-solid fa-check"></i> Modular and custom joinery</li>
                <li><i className="fa-solid fa-check"></i> Lighting, paint and final finishes</li>
              </ul>
              <div style={{ marginTop: 28 }}>
                <Link href="/contact" className="btn-primary">
                  Discuss Your Interiors <i className="fa-solid fa-arrow-right"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* ── QUALITY OF OUR WORK ── */}
      <section className="quality-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-label">Quality of Our Work</span>
            <h2 className="section-title">Compaction you can verify</h2>
            <p className="section-intro">
              Road bases fail from the bottom up. Every layer is compacted with
              the right equipment, in the right lifts, and checked before the next
              course goes down.
            </p>
          </div>

          <figure className="quality-figure reveal">
            <img
              src="/media/road-roller-hd.jpg"
              srcSet="/media/road-roller-hd.jpg 2168w"
              sizes="(max-width: 768px) 100vw, 700px"
              alt="DECL road roller compacting a road base"
              loading="lazy"
              decoding="async"
              width="2168"
              height="1712"
            />
            <figcaption>Road base compaction — plate compaction ahead of the final surface course.</figcaption>
          </figure>

          <figure className="quality-figure quality-figure-wide reveal">
            <img
              src="/media/road-roller-before-after.jpg"
              srcSet="/media/road-roller-before-after.jpg 2180w"
              sizes="(max-width: 1200px) 100vw, 1180px"
              alt="Before and after comparison of a compacted road surface"
              loading="lazy"
              decoding="async"
              width="2180"
              height="920"
            />
            <figcaption>Before / After</figcaption>
          </figure>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* ── CTA ── */}
      <section className="cta-section">
        <div className="cta-inner reveal">
          <div>
            <h2 className="cta-title">Ready to build something exceptional?</h2>
            <p className="cta-sub">
              We&apos;re taking on new projects. Whether it&apos;s a commercial build,
              infrastructure upgrade, or specialized engineering — our teams are ready to
              deliver on time, on budget, to international standards.
            </p>
          </div>
          <div className="cta-actions">
            <a href="mailto:declpk@gmail.com" className="btn-white">
              Start a Conversation <SvgIcon name="arrow-right" size={14} />
            </a>
            <span className="cta-note">
              declpk@gmail.com{'\u00A0'}·{'\u00A0'}+92 42 37180101{'\u00A0'}·{'\u00A0'}Lahore
            </span>
          </div>
        </div>
      </section>

      {/* ── LIGHTBOX ── */}
      {lightbox.open && (
        <Lightbox
          photos={lightbox.photos}
          initialIndex={lightbox.index}
          onClose={closeLightbox}
        />
      )}
      </div>
    </Layout>
  )
}
