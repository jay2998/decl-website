import { useState, useEffect } from 'react'
import Link from 'next/link'

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact', cta: true },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="navbar-inner">
        {/* ── Row 1: logo + navigation ── */}
        <div className="navbar-row">
          <Link href="/" aria-label="DECL Home" className="logo-link">
            <span className="logo-circle">
              <img src="/media/LogoDECL-mark.png" alt="DECL Logo" width="112" height="112" />
            </span>
            <span className="logo-title">DECL</span>
            <span className="logo-country">Pakistan</span>
          </Link>

          <ul className={`nav-links${open ? ' open' : ''}`}>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                {item.cta ? (
                  <Link href={item.href} className="nav-cta" onClick={close}>
                    {item.label}
                  </Link>
                ) : (
                  <Link href={item.href} className="nav-link" onClick={close}>
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <button
            className={`nav-toggle${open ? ' active' : ''}`}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <span></span><span></span><span></span>
          </button>
        </div>

        {/* ── Row 2 + 3: full company name, then the tagline ── */}
        <Link href="/" className="navbar-identity">
          <span className="navbar-company">Developex Engineering &amp; Construction (Private Limited)</span>
          <span className="navbar-tagline">Innovation &bull; Quality &bull; Optimization</span>
        </Link>
      </div>

      <style jsx>{`
        .navbar {
          position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
          /* Solid, so nothing on the page shows through the header. */
          background: #0a1a2e;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          /* Lighter gold than --amber so the tagline clears WCAG AA on the
             navy header (8.0:1) and reads as gold, like the badge lettering. */
          --gold: #e8a13c;
          --header-live: 190px;
          transition: box-shadow 0.3s ease;
        }
        .navbar.scrolled {
          box-shadow: 0 4px 30px rgba(0,0,0,0.45);
          --header-live: 148px;
        }
        .navbar-inner {
          max-width: 1200px; margin: 0 auto; padding: 12px 48px 14px;
          min-height: var(--header-live);
          transition: padding 0.3s ease;
        }
        .navbar-row {
          display: flex; align-items: center; justify-content: space-between;
          gap: 24px; min-height: 112px;
          transition: min-height 0.3s ease;
        }

        /* ── Logo ── */
        /* next/link does not receive the styled-jsx scoping class, so these two
           anchors are styled through :global() like .nav-link below. */
        .navbar-row :global(.logo-link) {
          display: inline-flex; align-items: center; gap: 18px;
          text-decoration: none; flex-shrink: 0;
        }
        .logo-circle {
          width: 112px; height: 112px; flex-shrink: 0;
          border-radius: 50%;
          /* The mark is already a circular seal, so it only needs a subtle
             hairline to lift it off the dark navbar. */
          border: 2px solid rgba(255,255,255,0.22);
          display: flex; align-items: center; justify-content: center;
          padding: 5px;
          transition: width 0.3s ease, height 0.3s ease, padding 0.3s ease;
        }
        .logo-circle img { width: 100%; height: 100%; object-fit: contain; border-radius: 50%; }
        .logo-title {
          font-family: 'Barlow', sans-serif;
          font-size: 42px; font-weight: 800; color: #ffffff;
          line-height: 1; letter-spacing: 1px;
          transition: font-size 0.3s ease;
        }
        .logo-country {
          font-family: 'Barlow', sans-serif;
          font-size: 18px; font-weight: 700; color: var(--gold);
          letter-spacing: 3px; text-transform: uppercase;
          margin-left: 14px; white-space: nowrap;
          transition: font-size 0.3s ease, margin-left 0.3s ease;
        }

        /* ── Company name + tagline ── */
        .navbar-inner :global(.navbar-identity) {
          display: block; margin-top: 6px; text-decoration: none;
          transition: margin-top 0.3s ease;
        }
        /* Fluid size, never wrapping: the string is ~26.5em wide, so
           1.11vw + 6px always leaves it inside the padded column at every
           width from 320px up, while still reaching 22px on a desktop. */
        .navbar-company {
          display: block;
          font-family: 'Barlow', sans-serif;
          font-size: clamp(10px, calc(1.11vw + 6px), 22px);
          font-weight: 700; color: #ffffff;
          line-height: 1.15; letter-spacing: 0.2px;
          white-space: nowrap;
          transition: font-size 0.3s ease;
        }
        .navbar-tagline {
          display: block; margin-top: 2px;
          font-family: 'Barlow', sans-serif;
          font-size: clamp(9.5px, calc(0.62vw + 7px), 15px);
          font-weight: 600; color: var(--gold);
          line-height: 1.2; letter-spacing: 0.16em;
          text-transform: uppercase; white-space: nowrap;
          transition: font-size 0.3s ease;
        }
        /* Scrolled: keep the logo, name and tagline on screen but give the
           page back some vertical room. */
        .navbar.scrolled .navbar-row { min-height: 83px; }
        .navbar.scrolled .navbar-inner { padding: 6px 48px 7px; }
        .navbar.scrolled .logo-circle { width: 83px; height: 83px; padding: 4px; }
        .navbar.scrolled .logo-title { font-size: 34px; }

        /* ── Nav links ── */
        .nav-links { display: flex; align-items: center; gap: 2px; list-style: none; flex-shrink: 0; }
        .nav-links :global(.nav-link) {
          font-size: 15px; font-weight: 600; color: #ffffff;
          text-decoration: none; white-space: nowrap;
          padding: 10px 20px; border-radius: 6px;
          transition: all 0.2s ease;
        }
        .nav-links :global(.nav-link:hover) { background: rgba(255,255,255,0.12); color: var(--gold); }
        .nav-links :global(.nav-cta) {
          font-size: 15px; font-weight: 700; color: #ffffff;
          text-decoration: none; white-space: nowrap;
          padding: 10px 24px; border-radius: 6px;
          background: #c8762a;
          transition: all 0.2s ease;
        }
        .nav-links :global(.nav-cta:hover) { background: #b06820; }
        /* ── Hamburger ── */
        .nav-toggle { display: none; flex-direction: column; gap: 5px; cursor: pointer; padding: 4px; background: none; border: none; }
        .nav-toggle span { display: block; width: 26px; height: 3px; background: #ffffff; border-radius: 2px; transition: all 0.3s ease; }
        .nav-toggle.active span:nth-child(1) { transform: rotate(45deg) translate(5px, 6px); }
        .nav-toggle.active span:nth-child(2) { opacity: 0; }
        .nav-toggle.active span:nth-child(3) { transform: rotate(-45deg) translate(5px, -6px); }

        @media (max-width: 1100px) {
          .navbar { --header-live: 161px; }
          .navbar.scrolled { --header-live: 126px; }
          .navbar-inner { padding: 10px 32px 12px; }
          .navbar-row { min-height: 94px; }
          .navbar-row :global(.logo-link) { gap: 14px; }
          .logo-circle { width: 94px; height: 94px; padding: 4px; }
          .logo-title { font-size: 34px; }
          .logo-country { font-size: 15px; letter-spacing: 2px; margin-left: 12px; }
          .nav-links :global(.nav-link) { font-size: 14px; padding: 8px 14px; }
          .nav-links :global(.nav-cta) { font-size: 14px; padding: 8px 18px; }
          .navbar.scrolled .navbar-row { min-height: 70px; }
          .navbar.scrolled .navbar-inner { padding: 5px 32px 6px; }
          .navbar.scrolled .logo-circle { width: 70px; height: 70px; }
          .navbar.scrolled .logo-title { font-size: 28px; }
          .navbar.scrolled .logo-country { font-size: 13px; }
        }
        @media (max-width: 768px) {
          .navbar { --header-live: 135px; }
          .navbar.scrolled { --header-live: 106px; }
          .navbar-inner { padding: 8px 16px; }
          .navbar-row { min-height: 82px; gap: 12px; }
          .navbar-row :global(.logo-link) { gap: 10px; }
          .logo-circle { width: 82px; height: 82px; padding: 4px; }
          .logo-title { font-size: 26px; letter-spacing: 0.5px; }
          .logo-country { font-size: 12px; letter-spacing: 2px; margin-left: 10px; }
          .navbar-inner :global(.navbar-identity) { margin-top: 4px; }
          /* Capped so the header is a predictable height across the whole
             phone range, which is what --header-live promises. */
          .navbar-company { font-size: clamp(10px, calc(1.11vw + 6px), 14.5px); }
          .navbar-tagline { font-size: clamp(9.5px, calc(0.62vw + 7px), 11.8px); letter-spacing: 0.1em; }
          /* Reclaim the row padding so the company name gets the full width. */
          .navbar-company { margin-left: -8px; margin-right: -8px; }
          .navbar-tagline { margin-left: -8px; margin-right: -8px; }
          .nav-links {
            /* Hangs off the live header height, so it stays flush whether or
               not the header has shrunk. */
            position: fixed; top: var(--header-live); left: 0; right: 0;
            background: #0a1a2e;
            flex-direction: column; padding: 20px; gap: 4px;
            border-bottom: 2px solid #c8762a;
            transform: translateY(-110%); opacity: 0;
            transition: transform 0.3s ease, opacity 0.3s ease;
            pointer-events: none;
          }
          .nav-links.open { transform: translateY(0); opacity: 1; pointer-events: auto; }
          .nav-links :global(.nav-link) { display: block; padding: 14px 20px; border-radius: 6px; font-size: 16px; color: #ffffff; }
          .nav-links :global(.nav-link:hover) { background: rgba(255,255,255,0.1); color: var(--gold); }
          .nav-links :global(.nav-cta) { display: block; text-align: center; margin-top: 6px; font-size: 16px; }
          .nav-toggle { display: flex; }
          .navbar.scrolled .navbar-row { min-height: 61px; }
          .navbar.scrolled .navbar-inner { padding: 4px 16px; }
          .navbar.scrolled .logo-circle { width: 61px; height: 61px; }
          .navbar.scrolled .logo-title { font-size: 21px; }
          .navbar.scrolled .logo-country { font-size: 10px; }
        }
      `}</style>
    </nav>
  )
}