import { useState, useEffect } from 'react'
import Link from 'next/link'

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Portfolio', href: '/portfolio' },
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
        <Link href="/" aria-label="DECL Home" className="logo-link">
          <div className="navbar-logo">
            <div className="logo-circle">
              <img src="/media/LogoDECL.png" alt="DECL Logo" />
            </div>
            <span className="logo-title">DECL</span>
            <span className="logo-divider">|</span>
            <span className="logo-sub">Developex Engineering & Construction</span>
          </div>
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

      <style jsx>{`
        .navbar {
          position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
          background: #0a1a2e;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          transition: box-shadow 0.3s ease;
        }
        .navbar.scrolled { box-shadow: 0 4px 30px rgba(0,0,0,0.35); }
        .navbar-inner {
          max-width: 1200px; margin: 0 auto; padding: 0 48px;
          display: flex; align-items: center; justify-content: space-between;
          height: 80px;
        }
        .navbar { min-height: 80px; }
        /* ── Logo ── */
        .logo-link { display: inline-flex; align-items: center; text-decoration: none; flex-shrink: 0; }
        .navbar-logo {
          display: flex; align-items: center; gap: 12px;
          flex-wrap: nowrap; white-space: nowrap;
        }
        .logo-circle {
          width: 54px; height: 54px; flex-shrink: 0;
          border-radius: 50%; background: #fff;
          border: 3px solid #c8762a;
          display: flex; align-items: center; justify-content: center;
          overflow: hidden; padding: 5px;
        }
        .logo-circle img { width: 100%; height: 100%; object-fit: contain; border-radius: 50%; }
        .logo-title {
          font-family: 'Barlow', sans-serif;
          font-size: 24px; font-weight: 800; color: #ffffff;
          line-height: 1; letter-spacing: 1px;
        }
        .logo-divider { font-size: 18px; color: rgba(255,255,255,0.15); font-weight: 300; }
        .logo-sub {
          font-size: 12px; font-weight: 500; color: rgba(255,255,255,0.55);
          letter-spacing: 0.5px; white-space: nowrap;
        }
        /* ── Nav links ── */
        .nav-links { display: flex; align-items: center; gap: 2px; list-style: none; flex-shrink: 0; }
        .nav-links :global(.nav-link) {
          font-size: 15px; font-weight: 600; color: #ffffff;
          text-decoration: none; white-space: nowrap;
          padding: 10px 20px; border-radius: 6px;
          transition: all 0.2s ease;
        }
        .nav-links :global(.nav-link:hover) { background: rgba(255,255,255,0.12); color: #c8762a; }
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
          .navbar-inner { padding: 0 32px; }
          .logo-circle { width: 46px; height: 46px; padding: 4px; }
          .logo-title { font-size: 20px; }
          .logo-sub { font-size: 10px; }
          .logo-divider { font-size: 16px; }
          .nav-links :global(.nav-link) { font-size: 14px; padding: 8px 14px; }
          .nav-links :global(.nav-cta) { font-size: 14px; padding: 8px 18px; }
        }
        @media (max-width: 768px) {
          .navbar-inner { padding: 0 20px; height: 68px; }
          .logo-circle { width: 48px; height: 48px; padding: 5px; border-width: 2px; }
          .logo-title { font-size: 16px; }
          .logo-sub { font-size: 9px; }
          .logo-divider { display: none; }
          .logo-sub { display: none; }
          .nav-links {
            position: fixed; top: 68px; left: 0; right: 0;
            background: #0a1a2e;
            flex-direction: column; padding: 20px; gap: 4px;
            border-bottom: 2px solid #c8762a;
            transform: translateY(-110%); opacity: 0;
            transition: transform 0.3s ease, opacity 0.3s ease;
            pointer-events: none;
          }
          .nav-links.open { transform: translateY(0); opacity: 1; pointer-events: auto; }
          .nav-links :global(.nav-link) { display: block; padding: 14px 20px; border-radius: 6px; font-size: 16px; color: #ffffff; }
          .nav-links :global(.nav-link:hover) { background: rgba(255,255,255,0.1); color: #c8762a; }
          .nav-links :global(.nav-cta) { display: block; text-align: center; margin-top: 6px; font-size: 16px; }
          .nav-toggle { display: flex; }
        }
      `}</style>
    </nav>
  )
}
