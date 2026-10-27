import Layout from '../components/Layout'
import MediaVideo from '../components/MediaVideo'
import Link from 'next/link'

const SITE_URL = 'https://www.decl.com.pk'

const SvgIcon = ({ name, size }) => {
  const s = size || 20
  const props = { width: s, height: s, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }
  const icons = {
    'fa-bullseye': <svg {...props}><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>,
    'fa-eye': <svg {...props}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>,
    'fa-handshake': <svg {...props}><path d="M20.42 4.58a5.4 5.4 0 0 0-7.65 0l-.77.78-.77-.78a5.4 5.4 0 0 0-7.65 0C1.46 6.7 1.33 10.28 4 13l8 8 8-8c2.67-2.72 2.54-6.3.42-8.42z" /></svg>,
    'fa-shield': <svg {...props}><path d="M12 2l8 3v7a8 8 0 0 1-8 7 8 8 0 0 1-8-7V5l8-3z" /></svg>,
    'fa-clock': <svg {...props}><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>,
    'fa-leaf': <svg {...props}><path d="M12 3c0 0 8 2 8 9s-8 9-8 9" /><path d="M12 3c0 0-8 2-8 9s8 9 8 9" /><path d="M12 3v18" /></svg>,
    'fa-hand-holding-dollar': <svg {...props}><path d="M4 14h-1a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h2" /><path d="M20 14h1a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><path d="M12 7a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" /><path d="M12 7v10" /><path d="M9 11h6" /></svg>,
    'fa-location-dot': <svg {...props}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
    'fa-phone': <svg {...props}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>,
    'fa-envelope': <svg {...props}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M2 4l10 8 10-8" /></svg>,
    'fa-arrow-right': <svg {...props}><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>,
    'fa-certificate': <svg {...props}><path d="M12 2l3 3 5-1-1 5 3 3-3 3 1 5-5-1-3 3-3-3-5 1 1-5-3-3 3-3-1-5 5 1z" /><circle cx="12" cy="12" r="3" /></svg>,
    'fa-building-columns': <svg {...props}><path d="M4 21h16" /><path d="M6 21V10l6-5 6 5v11" /><path d="M10 14h4v7h-4z" /></svg>,
    'fa-file-invoice': <svg {...props}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="8" y1="12" x2="16" y2="12" /><line x1="8" y1="16" x2="14" y2="16" /></svg>,
  }
  return icons[name] || <svg {...props}><circle cx="12" cy="12" r="10" /></svg>
}

export default function About() {
  return (
    <Layout
      title="About Us – DECL | Developex Engineering & Construction (Pvt) Ltd"
      description="Learn about DECL — a Pakistan-based engineering and construction firm registered with PEC, SECP and FBR. Headquartered in Wapda Town, Lahore with branches in DHA Phase 8 and Gujranwala."
      canonicalUrl={SITE_URL + '/about/'}
      ogImage="/media/hero-about.jpg"
      ogType="website"
      breadcrumbs={[
        { name: 'Home', url: SITE_URL + '/' },
        { name: 'About Us', url: SITE_URL + '/about/' },
      ]}
      structuredData={[
        {
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'About DECL',
          description: 'Learn about Developex Engineering & Construction (Private) Limited — who we are, what we do, and how to reach us.',
          mainEntity: {
            '@type': 'Organization',
            name: 'Developex Engineering & Construction (Private) Limited',
            alternateName: 'DECL',
            foundingDate: '2020',
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Wapda Town',
              addressLocality: 'Lahore',
              addressRegion: 'Punjab',
              addressCountry: 'PK',
            },
          },
        },
      ]}
    >
      {/* PAGE HERO */}
      <section className="page-hero">
        <div className="page-hero-bg page-hero-about"></div>
        <div className="page-hero-overlay"></div>
        <div className="page-hero-inner">
          <div className="page-hero-breadcrumb">
            <Link href="/">Home</Link> / <span>About Us</span>
          </div>
          <h1 className="page-hero-title">About <span className="accent">Us</span></h1>
          <p className="page-hero-desc">Learn more about our company, our mission, and the team that drives our success across Pakistan's engineering and construction landscape.</p>
        </div>
      </section>

      {/* ABOUT INTRO */}
      <section className="about-intro">
        <div className="container">
          <div className="about-intro-grid reveal">
            <div className="about-intro-img">
              <img src="/media/ConstructionDECL.png" alt="DECL reinforced concrete structure under construction" loading="lazy" width="939" height="553" />
            </div>
            <div className="about-intro-content">
              <span className="section-label">Who We Are</span>
              <h2 className="section-title">Company Overview</h2>
              <p className="section-intro">Headquartered in Wapda Town, Lahore, Developex Engineering {'&'} Construction (Private) Limited delivers turnkey construction, infrastructure development, and professional facility management across Pakistan. DECL bridges heavy civil engineering with modern project execution, rigorous safety, and complete client satisfaction.</p>
              <p className="section-intro" style={{ marginTop: 16 }}>Founded in 2020 on a commitment to quality and innovation, we've grown into a trusted partner for government agencies, private developers, and industrial clients. Our team of experienced engineers, project managers, and skilled workforce brings world-class standards to every project we undertake — with the agility and client focus of a modern firm.</p>
              <div style={{ marginTop: 28 }}>
                <Link href="/contact" className="btn-primary">Get in Touch <SvgIcon name="fa-arrow-right" size={14} /></Link>
              </div>
            </div>
          </div>

          <div className="brand-film reveal">
            <MediaVideo
              src="/media/decl-logo-intro.mp4"
              className="brand-film-video"
              loop={false}
              playOnce
              label="DECL brand introduction: the Developex Engineering and Construction logo"
            />
            <p className="brand-film-caption">
              Our identity in one short film — Developex Engineering {'&'} Construction (Pvt) Ltd.
            </p>
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="mission-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-label">Our Foundation</span>
            <h2 className="section-title">Mission {'&'} Values</h2>
            <p className="section-intro">The principles that guide every project, every partnership, and every decision we make.</p>
          </div>
          <div className="mission-grid reveal">
            <div className="mission-card">
              <div className="mission-icon"><SvgIcon name="fa-bullseye" size={22} /></div>
              <div className="mission-title">Our Mission</div>
              <div className="mission-desc">To deliver engineering and construction excellence that transforms communities — combining technical expertise with unwavering commitment to safety, quality, and client satisfaction.</div>
            </div>
            <div className="mission-card">
              <div className="mission-icon"><SvgIcon name="fa-eye" size={22} /></div>
              <div className="mission-title">Our Vision</div>
              <div className="mission-desc">To be Pakistan's most trusted engineering and construction partner — setting the standard for infrastructure development, innovation, and sustainable practices across the region.</div>
            </div>
            <div className="mission-card">
              <div className="mission-icon"><SvgIcon name="fa-handshake" size={22} /></div>
              <div className="mission-title">Our Commitment</div>
              <div className="mission-desc">Uncompromising quality, transparent communication, and a safety-first culture — ensuring every project is delivered on time, on budget, and to the highest international standards.</div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* KEY FEATURES */}
      <section className="features-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-label">Why Choose Us</span>
            <h2 className="section-title">Key Features</h2>
            <p className="section-intro">Discover the key features that set our engineering and construction services apart, ensuring client satisfaction and project success.</p>
          </div>
          <div className="features-grid reveal">
            <div className="feature-card">
              <div className="feature-card-icon"><SvgIcon name="fa-shield" size={18} /></div>
              <div className="feature-card-title">Safety First Culture</div>
              <div className="feature-card-desc">Internationally recognized safety protocols and a zero-incident approach on every project site.</div>
            </div>
            <div className="feature-card">
              <div className="feature-card-icon"><SvgIcon name="fa-clock" size={18} /></div>
              <div className="feature-card-title">On-Time Delivery</div>
              <div className="feature-card-desc">Proven project management systems ensuring timely completion without compromising quality or safety.</div>
            </div>
            <div className="feature-card">
              <div className="feature-card-icon"><SvgIcon name="fa-leaf" size={18} /></div>
              <div className="feature-card-title">Sustainable Practices</div>
              <div className="feature-card-desc">Eco-conscious designs integrating renewable energy and green materials into every framework.</div>
            </div>
            <div className="feature-card">
              <div className="feature-card-icon"><SvgIcon name="fa-hand-holding-dollar" size={18} /></div>
              <div className="feature-card-title">Cost Efficiency</div>
              <div className="feature-card-desc">Value engineering and structured financing to deliver premium results within budget constraints.</div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* LOCATIONS */}
      <section className="locations-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-label">Our Offices</span>
            <h2 className="section-title">Our Locations</h2>
            <p className="section-intro">Our head office and branch offices across Punjab, with projects delivered nationwide. Visit an office or get in touch with our team for your next project.</p>
          </div>
          <div className="locations-grid reveal">
            <div className="location-card">
              <div className="location-city">Wapda Town, Lahore <span style={{ fontSize: 13, color: 'var(--amber)', fontWeight: 600 }}>(Head Office)</span></div>
              <div className="location-detail"><SvgIcon name="fa-location-dot" size={13} /><span>Wapda Town, Lahore, Punjab, Pakistan</span></div>
              <div className="location-detail"><SvgIcon name="fa-phone" size={13} /><span>+92 42 37180101</span></div>
              <div className="location-detail"><SvgIcon name="fa-envelope" size={13} /><span>declpk@gmail.com</span></div>
              <a href="https://wa.me/923377486486" className="location-btn">Get In Touch <SvgIcon name="fa-arrow-right" size={13} /></a>
            </div>
            <div className="location-card">
              <div className="location-city">DHA Phase 8, Lahore <span style={{ fontSize: 13, color: 'var(--amber)', fontWeight: 600 }}>(Branch Office)</span></div>
              <div className="location-detail"><SvgIcon name="fa-location-dot" size={13} /><span>137 A, Phase 8 DHA, Lahore, Pakistan</span></div>
              <div className="location-detail"><SvgIcon name="fa-phone" size={13} /><span>+92 42 37180101</span></div>
              <div className="location-detail"><SvgIcon name="fa-envelope" size={13} /><span>declpk@gmail.com</span></div>
              <a href="https://wa.me/923377486486" className="location-btn">Get In Touch <SvgIcon name="fa-arrow-right" size={13} /></a>
            </div>
            <div className="location-card">
              <div className="location-city">DHA, Gujranwala <span style={{ fontSize: 13, color: 'var(--amber)', fontWeight: 600 }}>(Branch Office)</span></div>
              <div className="location-detail"><SvgIcon name="fa-location-dot" size={13} /><span>DHA, Gujranwala, Punjab, Pakistan</span></div>
              <div className="location-detail"><SvgIcon name="fa-phone" size={13} /><span>+92 337 7486486</span></div>
              <div className="location-detail"><SvgIcon name="fa-envelope" size={13} /><span>declpk@gmail.com</span></div>
              <a href="https://wa.me/923377486486" className="location-btn">Get In Touch <SvgIcon name="fa-arrow-right" size={13} /></a>
            </div>
          </div>
          <div className="locations-note reveal">
            <SvgIcon name="fa-location-dot" size={14} />
            <span>These are our offices. We also take on projects in cities and regions across Pakistan — reach out and we will confirm whether we can service your location.</span>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* CERTIFICATIONS */}
      <section className="certs-section">
        <div className="container reveal" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2.5, textTransform: 'uppercase', color: 'var(--amber)', marginBottom: 8 }}>Registered With</div>
          <h2 style={{ fontFamily: "'Barlow',sans-serif", fontSize: 28, fontWeight: 700, color: '#fff', marginBottom: 36, lineHeight: 1.2 }}>Regulatory Bodies {'&'} Certifications</h2>
          <div className="certs-grid">
            <div className="cert-item">
              <div className="cert-icon"><SvgIcon name="fa-certificate" size={20} /></div>
              <div>
                <div className="cert-name">Pakistan Engineering Council</div>
                <div className="cert-desc">PEC Registered · Category C-4</div>
              </div>
            </div>
            <div className="cert-item">
              <div className="cert-icon"><SvgIcon name="fa-building-columns" size={20} /></div>
              <div>
                <div className="cert-name">Securities {'&'} Exchange Commission</div>
                <div className="cert-desc">SECP Registered · Private Limited</div>
              </div>
            </div>
            <div className="cert-item">
              <div className="cert-icon"><SvgIcon name="fa-file-invoice" size={20} /></div>
              <div>
                <div className="cert-name">Federal Board of Revenue</div>
                <div className="cert-desc">FBR Registered · NTN / Sales Tax</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-inner reveal">
          <div>
            <h2 className="cta-title">Ready to work with us?</h2>
            <p className="cta-sub">We're taking on new projects. Whether it's a commercial build, infrastructure upgrade, or specialized manpower — our teams are ready to deliver on time, on budget, to international standards.</p>
          </div>
          <div className="cta-actions">
            <a href="mailto:declpk@gmail.com" className="btn-white">Start a Conversation <SvgIcon name="fa-arrow-right" size={14} /></a>
            <span className="cta-note">declpk@gmail.com{'\u00A0'}·{'\u00A0'}+92 42 37180101{'\u00A0'}·{'\u00A0'}Lahore</span>
          </div>
        </div>
      </section>
    </Layout>
  )
}
