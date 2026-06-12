import { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import Link from 'next/link'

const SvgIcon = ({ name, size }) => {
  const s = size || 20
  const props = { width: s, height: s, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }
  const icons = {
    'fa-bullseye': <svg {...props}><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>,
    'fa-eye': <svg {...props}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>,
    'fa-handshake': <svg {...props}><path d="M20.42 4.58a5.4 5.4 0 0 0-7.65 0l-.77.78-.77-.78a5.4 5.4 0 0 0-7.65 0C1.46 6.7 1.33 10.28 4 13l8 8 8-8c2.67-2.72 2.54-6.3.42-8.42z" /></svg>,
    'fa-trophy': <svg {...props}><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" /><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" /><path d="M6 5V3h12v2" /><path d="M6 5a6 6 0 0 0 12 0" /><path d="M12 15v3" /><path d="M8 21h8" /><path d="M12 18a4 4 0 0 0 4-4" /><path d="M8 14a4 4 0 0 0 4 4" /></svg>,
    'fa-shield': <svg {...props}><path d="M12 2l8 3v7a8 8 0 0 1-8 7 8 8 0 0 1-8-7V5l8-3z" /></svg>,
    'fa-user-tie': <svg {...props}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="8" cy="7" r="4" /><path d="M16 11l2 2 4-4" /><path d="M16 21v-2" /></svg>,
    'fa-clock': <svg {...props}><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>,
    'fa-leaf': <svg {...props}><path d="M12 3c0 0 8 2 8 9s-8 9-8 9" /><path d="M12 3c0 0-8 2-8 9s8 9 8 9" /><path d="M12 3v18" /></svg>,
    'fa-hand-holding-dollar': <svg {...props}><path d="M4 14h-1a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h2" /><path d="M20 14h1a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><path d="M12 7a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" /><path d="M12 7v10" /><path d="M9 11h6" /></svg>,
    'fa-star': <svg {...props}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>,
    'fa-location-dot': <svg {...props}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>,
    'fa-phone': <svg {...props}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>,
    'fa-envelope': <svg {...props}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M2 4l10 8 10-8" /></svg>,
    'fa-arrow-right': <svg {...props}><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>,
    'fa-certificate': <svg {...props}><path d="M12 2l3 3 5-1-1 5 3 3-3 3 1 5-5-1-3 3-3-3-5 1 1-5-3-3 3-3-1-5 5 1z" /><circle cx="12" cy="12" r="3" /></svg>,
    'fa-building-columns': <svg {...props}><path d="M4 21h16" /><path d="M6 21V10l6-5 6 5v11" /><path d="M10 14h4v7h-4z" /></svg>,
    'fa-file-invoice': <svg {...props}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="8" y1="12" x2="16" y2="12" /><line x1="8" y1="16" x2="14" y2="16" /></svg>,
  }
  return icons[name] || <svg {...props}><circle cx="12" cy="12" r="10" /></svg>
}

const TESTIMONIALS = [
  {
    quote: 'DECL transformed our vision into reality. Their team\'s professionalism and attention to detail on our Gulberg commercial project was exceptional. Completed 3 weeks ahead of schedule.',
    name: 'Muhammad Ali',
    role: 'CEO, Al-Rashid Developers',
    location: 'Lahore',
    avatar: '',
  },
  {
    quote: 'Having served 30 years in FWO, I know quality infrastructure when I see it. DECL\'s work on the Rawalpindi Cantonment project stands out for its durability and timely execution. Highly recommended.',
    name: 'Brig (R) Tariq Mahmood',
    role: 'Former Director',
    location: 'FWO, Rawalpindi',
    avatar: '',
  },
  {
    quote: 'DECL provided specialized manpower for our Clifton high-rise in Karachi. Skilled, punctual, and safety-conscious — exactly what my site needed. Will definitely work with them again.',
    name: 'Engr. Shahid Javed',
    role: 'Managing Director',
    location: 'Sindh Infrastructure Co., Karachi',
    avatar: '',
  },
]

export default function About() {
  const [testIndex, setTestIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setTestIndex(prev => (prev + 1) % TESTIMONIALS.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const t = TESTIMONIALS[testIndex]

  return (
    <Layout
      title="About Us – DECL | Developex Engineering & Construction (Pvt) Ltd"
      description="Learn about DECL — our mission, team, and track record in engineering and construction across Pakistan."
    >
      {/* PAGE HERO */}
      <section className="page-hero">
        <div className="page-hero-bg"></div>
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
              <img src="/media/garden.png" alt="DECL garden and landscaping project" loading="lazy" />
            </div>
            <div className="about-intro-img tall">
              <img src="/media/housekitchen.png" alt="DECL residential interior project" loading="lazy" />
            </div>
            <div className="about-intro-content">
              <span className="section-label">Who We Are</span>
              <h2 className="section-title">Company Overview</h2>
              <p className="section-intro">Headquartered at 19 D, Commercial Area, Sector D DHA Phase 6, Lahore, Developex Engineering {'&'} Construction (Private) Limited delivers turnkey construction, infrastructure development, and professional facility management across Pakistan. Under the leadership of our CEO, <strong>Atiq Ur Rehman</strong>, DECL bridges heavy civil engineering with elite project execution, unmatched safety, and complete client satisfaction.</p>
              <p className="section-intro" style={{ marginTop: 16 }}>Founded on a commitment to quality and innovation, we have grown into a trusted partner for government agencies, private developers, and industrial clients. Our team of experienced engineers, project managers, and skilled workforce brings world-class standards to every project we undertake.</p>
              <div style={{ marginTop: 28 }}>
                <Link href="/contact" className="btn-primary">Get in Touch <SvgIcon name="fa-arrow-right" size={14} /></Link>
              </div>
            </div>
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

      {/* STATS */}
      <section className="stats-banner">
        <div className="stats-grid reveal">
          <div className="stat-item">
            <div className="stat-num"><span style={{ whiteSpace: 'nowrap' }}>10<span className="acc">+</span></span></div>
            <div className="stat-label">Years of Experience</div>
          </div>
          <div className="stat-item">
            <div className="stat-num"><span style={{ whiteSpace: 'nowrap' }}>35<span className="acc">+</span></span></div>
            <div className="stat-label">Projects Delivered</div>
          </div>
          <div className="stat-item">
            <div className="stat-num"><span style={{ whiteSpace: 'nowrap' }}>80<span className="acc">+</span></span></div>
            <div className="stat-label">Skilled Professionals</div>
          </div>
          <div className="stat-item">
            <div className="stat-num"><span style={{ whiteSpace: 'nowrap' }}>8<span className="acc">+</span></span></div>
            <div className="stat-label">Industry Awards</div>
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
              <div className="feature-card-icon"><SvgIcon name="fa-trophy" size={18} /></div>
              <div className="feature-card-title">Proven Track Record</div>
              <div className="feature-card-desc">10+ years of successful project delivery across Pakistan's most demanding infrastructure and construction sectors.</div>
            </div>
            <div className="feature-card">
              <div className="feature-card-icon"><SvgIcon name="fa-shield" size={18} /></div>
              <div className="feature-card-title">Safety First Culture</div>
              <div className="feature-card-desc">Internationally recognized safety protocols and a zero-incident approach on every project site.</div>
            </div>
            <div className="feature-card">
              <div className="feature-card-icon"><SvgIcon name="fa-user-tie" size={18} /></div>
              <div className="feature-card-title">Expert Leadership</div>
              <div className="feature-card-desc">Atiq Ur Rehman leads a highly qualified team of engineers, project managers, and skilled workforce.</div>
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

      {/* FEATURED SUCCESS STORY — NHA */}
      <section style={{ padding: '96px 0', background: '#fff' }}>
        <div className="container">
          <div className="reveal" style={{ maxWidth: 900, margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 36, background: 'var(--navy-light)', borderRadius: 'var(--radius-lg)', padding: 44, border: '1px solid var(--border)' }}>
              <div style={{ flexShrink: 0, width: 100, height: 100, background: 'var(--navy)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', color: '#fff', textAlign: 'center', padding: 12 }}>
                <SvgIcon name="fa-certificate" size={28} />
                <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', color: 'var(--amber)', marginTop: 6 }}>NHA</div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                  <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: 2.5, textTransform: 'uppercase', color: 'var(--amber)' }}>Featured Success Story</span>
                  <span style={{ fontSize: 10, fontWeight: 600, color: 'var(--text-muted)', background: 'var(--bg)', padding: '3px 10px', borderRadius: 'var(--radius-sm)' }}>Public Sector</span>
                </div>
                <h3 style={{ fontFamily: "'Barlow',sans-serif", fontSize: 24, fontWeight: 700, color: 'var(--navy)', marginBottom: 12, lineHeight: 1.2 }}>G-11 Road Infrastructure — Islamabad</h3>
                <blockquote style={{ fontSize: 16, color: 'var(--text)', lineHeight: 1.8, fontStyle: 'italic', marginBottom: 20, borderLeft: '3px solid var(--amber)', paddingLeft: 20 }}>
                  &ldquo;We partnered with DECL for the G-11 road infrastructure project in Islamabad. Their engineering precision and safety standards exceeded NHA requirements. A reliable partner for public-sector work.&rdquo;
                </blockquote>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--amber)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 18, color: '#fff', flexShrink: 0 }}>A</div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--navy)' }}>Ayesha Khan</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Project Director, National Highway Authority</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials-section">
        <div className="testimonials-bg"></div>
        <div className="testimonials-overlay"></div>
        <div className="testimonials-inner reveal">
          <div className="testimonials-label">Client Testimonials</div>
          <h2 className="testimonials-title">What Our Clients Say</h2>
          <div className="testimonial-card">
            <div className="testimonial-stars">
              <SvgIcon name="fa-star" size={16} />
              <SvgIcon name="fa-star" size={16} />
              <SvgIcon name="fa-star" size={16} />
              <SvgIcon name="fa-star" size={16} />
              <SvgIcon name="fa-star" size={16} />
            </div>
            <div className="testimonial-quote">{t.quote}</div>
            <div className="testimonial-author">
              {t.avatar && <img className="testimonial-avatar" src={t.avatar} alt={t.name} />}
              {!t.avatar && <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'var(--amber)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 20, color: '#fff', flexShrink: 0 }}>{t.name.charAt(0)}</div>}
              <div>
                <div className="testimonial-name">{t.name}</div>
                <div className="testimonial-role">{t.role}</div>
                <div className="testimonial-location">{t.location}</div>
              </div>
            </div>
          </div>
          <div className="testimonial-nav">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                className={`testimonial-dot${i === testIndex ? ' active' : ''}`}
                onClick={() => setTestIndex(i)}
              ></button>
            ))}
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
            <p className="section-intro">Visit our offices across Pakistan or get in touch with our team for your next project.</p>
          </div>
          <div className="locations-grid reveal">
            <div className="location-card">
              <div className="location-city">Lahore <span style={{ fontSize: 13, color: 'var(--amber)', fontWeight: 600 }}>(Head Office)</span></div>
              <div className="location-detail"><SvgIcon name="fa-location-dot" size={13} /><span>19 D, Commercial Area, Sector D DHA Phase 6, Lahore, Pakistan</span></div>
              <div className="location-detail"><SvgIcon name="fa-phone" size={13} /><span>(042) 37180101</span></div>
              <div className="location-detail"><SvgIcon name="fa-envelope" size={13} /><span>declpk@gmail.com</span></div>
              <a href="https://wa.me/923377486486" className="location-btn">Get In Touch <SvgIcon name="fa-arrow-right" size={13} /></a>
            </div>
            <div className="location-card">
              <div className="location-city">Islamabad</div>
              <div className="location-detail"><SvgIcon name="fa-location-dot" size={13} /><span>45-B, Sector G-11/3, Islamabad 44000</span></div>
              <div className="location-detail"><SvgIcon name="fa-phone" size={13} /><span>+92-51-1234567</span></div>
              <div className="location-detail"><SvgIcon name="fa-envelope" size={13} /><span>declpk@gmail.com</span></div>
              <a href="https://wa.me/923377486486" className="location-btn">Get In Touch <SvgIcon name="fa-arrow-right" size={13} /></a>
            </div>
            <div className="location-card">
              <div className="location-city">Karachi</div>
              <div className="location-detail"><SvgIcon name="fa-location-dot" size={13} /><span>78-C, Clifton Block 5, Karachi 75600</span></div>
              <div className="location-detail"><SvgIcon name="fa-phone" size={13} /><span>+92-21-1234567</span></div>
              <div className="location-detail"><SvgIcon name="fa-envelope" size={13} /><span>declpk@gmail.com</span></div>
              <a href="https://wa.me/923377486486" className="location-btn">Get In Touch <SvgIcon name="fa-arrow-right" size={13} /></a>
            </div>
            <div className="location-card">
              <div className="location-city">Peshawar</div>
              <div className="location-detail"><SvgIcon name="fa-location-dot" size={13} /><span>12-A, University Road, Peshawar 25000</span></div>
              <div className="location-detail"><SvgIcon name="fa-phone" size={13} /><span>+92-91-1234567</span></div>
              <div className="location-detail"><SvgIcon name="fa-envelope" size={13} /><span>declpk@gmail.com</span></div>
              <a href="https://wa.me/923377486486" className="location-btn">Get In Touch <SvgIcon name="fa-arrow-right" size={13} /></a>
            </div>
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
                <div className="cert-desc">PEC Registered · Category C-A</div>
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
            <p className="cta-sub">Partner with DECL for your next infrastructure or construction project. Our teams are ready to deliver — on time, on budget, and to the highest international standards.</p>
          </div>
          <div className="cta-actions">
            <a href="mailto:declpk@gmail.com" className="btn-white">Get in Touch <SvgIcon name="fa-arrow-right" size={14} /></a>
            <span className="cta-note">declpk@gmail.com{'\u00A0'}·{'\u00A0'}(042) 37180101{'\u00A0'}·{'\u00A0'}Lahore</span>
          </div>
        </div>
      </section>
    </Layout>
  )
}
