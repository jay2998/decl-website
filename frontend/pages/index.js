import { useState, useEffect, useRef } from 'react'
import Layout from '../components/Layout'
import Link from 'next/link'

const SERVICES = [
  { icon: 'fa-building', name: 'Structural Engineering', desc: 'Resilient, code-compliant structures for commercial, industrial, and residential projects across Pakistan.' },
  { icon: 'fa-clipboard-list', name: 'Construction Management', desc: 'End-to-end project management — timely execution, strict budget control, and quality assurance at every stage.' },
  { icon: 'fa-road', name: 'Infrastructure Development', desc: 'Heavy civil engineering including roads, bridges, drainage systems, and utility networks nationwide.' },
  { icon: 'fa-users', name: 'Specialized Manpower', desc: 'Skilled engineers, technical personnel, and trained workforce for demanding construction environments.' },
  { icon: 'fa-coins', name: 'Project Financing', desc: 'Structured financial solutions from initial feasibility through to project completion for large-scale investments.' },
  { icon: 'fa-certificate', name: 'Quality Assurance', desc: 'Rigorous QA/QC protocols ensuring full compliance with national regulations and international engineering standards.' },
  { icon: 'fa-leaf', name: 'Sustainability Practices', desc: 'Green building designs, renewable energy integration, and eco-friendly materials for a better tomorrow.' },
  { icon: 'fa-shield-halved', name: 'Safety Management', desc: 'Stringent safety protocols, regular workforce training, and a zero-incident culture on every project site.' },
]

const PORTFOLIO = [
  {
    img: 'https://images.pexels.com/photos/15767414/pexels-photo-15767414.jpeg?auto=compress&cs=tinysrgb&w=800',
    cat: 'Residential Construction',
    name: 'Gulshan Apartments, Lahore',
    desc: 'A G+3 residential building comprising 8 modern two-bedroom apartments in Gulshan-e-Ravi, Lahore. Completed within 14 months with RCC framed structure and quality finishes.',
    details: [
      'G+3 residential building, 8 apartment units',
      'RCC framed structure with brick masonry',
      'Terrazzo flooring & quality sanitary fixtures',
      'Dedicated parking area & backup generator',
    ],
    img2: 'https://images.pexels.com/photos/14546924/pexels-photo-14546924.jpeg?auto=compress&cs=tinysrgb&w=800',
    scope: '3,200 sq.ft · Gulshan-e-Ravi · Turnkey',
  },
  {
    img: 'https://images.pexels.com/photos/12843084/pexels-photo-12843084.jpeg?auto=compress&cs=tinysrgb&w=800',
    cat: 'Educational Infrastructure',
    name: 'Allied School Building, Gujranwala',
    desc: 'Designed and constructed a 2-storey school building with 12 classrooms, admin block, and library for a private school chain. Delivered in 10 months from groundbreaking.',
    details: [
      '2-storey RCC framed building',
      '12 classrooms + admin & staff rooms',
      'Library, computer lab & science room',
      'Completed in 10 months on budget',
    ],
    img2: 'https://images.pexels.com/photos/14546924/pexels-photo-14546924.jpeg?auto=compress&cs=tinysrgb&w=800',
    scope: '8,000 sq.ft · Gujranwala · Structural',
  },
  {
    img: 'https://images.pexels.com/photos/37687676/pexels-photo-37687676.jpeg?auto=compress&cs=tinysrgb&w=800',
    cat: 'Commercial Construction',
    name: 'City Plaza, Sialkot',
    desc: 'A G+3 commercial plaza featuring 16 retail shops with glass front fa\u00e7ade and basement storage. Developed for a private investor in Sialkot\u2019s growing commercial district.',
    details: [
      'G+3 commercial building, 16 retail shops',
      'Glass front fa\u00e7ade with modern signage',
      'Basement storage area for tenants',
      'Dedicated service entrance & parking',
    ],
    img2: 'https://images.pexels.com/photos/30991704/pexels-photo-30991704.jpeg?auto=compress&cs=tinysrgb&w=800',
    scope: '6,400 sq.ft · Sialkot · Turnkey',
  },
]

const STATS = [
  { num: 10, suffix: '+', label: 'Years of Experience', desc: 'A decade of delivering engineering excellence across Pakistan.' },
  { num: 35, suffix: '+', label: 'Projects Completed', desc: 'Successful multi-million rupee projects spanning public and private sectors.' },
  { num: 80, suffix: '+', label: 'Skilled Professionals', desc: 'Highly qualified engineers, project managers, and technical workforce.' },
  { num: 95, suffix: '%', label: 'Client Satisfaction', desc: 'Consistently exceeding expectations across every phase of delivery.' },
  { num: 40, suffix: '+', label: 'Happy Clients', desc: 'Trusted by leading developers, government agencies, and private firms.' },
]

function AnimatedStat({ stat }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const counted = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !counted.current) {
        counted.current = true
        const target = stat.num
        const step = Math.max(1, Math.floor(target / 40))
        let current = 0
        const interval = setInterval(() => {
          current += step
          if (current >= target) {
            setCount(target)
            clearInterval(interval)
          } else {
            setCount(current)
          }
        }, 30)
      }
    }, { threshold: 0.5 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [stat.num])

  return (
    <div className="stat-card reveal" ref={ref}>
      <div className="stat-num">{count || stat.num}<span className="acc">{stat.suffix}</span></div>
      <div className="stat-label">{stat.label}</div>
      <div className="stat-desc">{stat.desc}</div>
    </div>
  )
}

function PortfolioModal({ project, onClose }) {
  if (!project) return null
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}><i className="fa-solid fa-xmark"></i></button>
        <div className="modal-grid">
          <div className="modal-images">
            <img src={project.img} alt={project.name} />
            {project.img2 && <img src={project.img2} alt={project.name} />}
          </div>
          <div className="modal-info">
            <span className="modal-cat">{project.cat}</span>
            <h3 className="modal-title">{project.name}</h3>
            <p className="modal-desc">{project.desc}</p>
            <ul className="modal-details">
              {project.details.map((d, i) => (
                <li key={i}><i className="fa-solid fa-check"></i> {d}</li>
              ))}
            </ul>
            {project.video && (
              <video className="modal-video" autoPlay muted loop playsInline>
                <source src={project.video} type="video/mp4" />
              </video>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  const [selected, setSelected] = useState(null)

  return (
    <Layout title="DECL – Developex Engineering & Construction (Pvt) Ltd">
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg">
          <video autoPlay muted loop playsInline poster="https://images.pexels.com/photos/4170184/pexels-photo-4170184.jpeg?auto=compress&cs=tinysrgb&w=1600">
            <source src="https://videos.pexels.com/video-files/16227945/16227945-hd_1920_1080_25fps.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-brand">
            <div className="hero-logo-circle">
              <img src="/media/LogoDECL.png" alt="DECL Logo" />
            </div>
            <div className="hero-brand-text">
              <div className="hero-company-name">Developex Engineering {'&'} Construction Pvt Ltd</div>
              <div className="hero-eyebrow">Engineering Excellence · Lahore, Pakistan</div>
            </div>
          </div>
          <h1 className="hero-title">Building Pakistan's<br /><span className="accent">Future</span> Infrastructure</h1>
          <p className="hero-desc">DECL delivers turnkey construction, heavy civil engineering, and professional facility management — built to international safety and quality standards.</p>
          <div className="hero-actions">
            <Link href="/contact" className="btn-primary">Get a Quote <i className="fa-solid fa-arrow-right"></i></Link>
            <a href="#services" className="btn-secondary">Explore Services</a>
            <Link href="/portfolio" className="btn-ghost">View Portfolio</Link>
          </div>
          <div className="hero-trust">
            <span className="hero-trust-item"><i className="fa-solid fa-circle-check"></i> International Safety Compliance</span>
            <span className="hero-trust-sep"></span>
            <span className="hero-trust-item"><i className="fa-solid fa-circle-check"></i> Nationwide Coverage</span>
            <span className="hero-trust-sep"></span>
            <span className="hero-trust-item"><i className="fa-solid fa-circle-check"></i> Turnkey Delivery</span>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services-section" id="services">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-label">What We Offer</span>
            <h2 className="section-title">Our Services</h2>
            <p className="section-intro">End-to-end engineering and construction services — from structural design to sustainable facility management across Pakistan.</p>
          </div>

          <div className="services-grid reveal">
            {SERVICES.slice(0, 4).map((s, i) => (
              <div className="service-card" key={i}>
                <div className="service-icon-wrap"><i className={`fa-solid ${s.icon}`}></i></div>
                <div className="service-name">{s.name}</div>
                <div className="service-desc">{s.desc}</div>
              </div>
            ))}
          </div>
          <div className="services-grid services-row2 reveal">
            {SERVICES.slice(4, 8).map((s, i) => (
              <div className="service-card service-row2-card" key={i}>
                <div className="service-icon-wrap"><i className={`fa-solid ${s.icon}`}></i></div>
                <div className="service-name">{s.name}</div>
                <div className="service-desc">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* COMPANY OVERVIEW */}
      <section className="overview-section" id="about">
        <div className="container">
          <div className="overview-grid">
            <div className="overview-img-wrap reveal">
              <img src="/media/ConstructionDECL.png" alt="DECL construction project" loading="lazy" />
              <div className="overview-badge">
                <div className="overview-badge-icon"><i className="fa-solid fa-building-columns"></i></div>
                <div>
                  <div className="overview-badge-num">35+</div>
                  <div className="overview-badge-text">Projects Delivered</div>
                </div>
              </div>
            </div>
            <div className="reveal">
              <span className="section-label">Who We Are</span>
              <h2 className="section-title">Company Overview</h2>
              <p className="section-intro">Headquartered in Lahore, DECL delivers turnkey construction, infrastructure development, and professional facility management across Pakistan — bridging heavy civil engineering with elite project execution, unmatched safety, and complete client satisfaction.</p>
              <div className="feature-list">
                <div className="feature-item">
                  <div className="feature-icon"><i className="fa-solid fa-building"></i></div>
                  <div>
                    <div className="feature-name">Turnkey Infrastructure Solutions</div>
                    <div className="feature-desc">Complete project delivery from design through to handover, nationwide.</div>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon"><i className="fa-solid fa-shield"></i></div>
                  <div>
                    <div className="feature-name">International Safety Compliance</div>
                    <div className="feature-desc">All sites operate under globally recognized health, safety, and environment standards.</div>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon"><i className="fa-solid fa-user-tie"></i></div>
                  <div>
                    <div className="feature-name">Led by Atiq Ur Rehman</div>
                    <div className="feature-desc">Visionary leadership with decades of experience in Pakistan's construction sector.</div>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon"><i className="fa-solid fa-leaf"></i></div>
                  <div>
                    <div className="feature-name">Sustainable Engineering</div>
                    <div className="feature-desc">Eco-conscious designs integrating renewable energy and green materials into every framework.</div>
                  </div>
                </div>
              </div>
              <Link href="/about" className="btn-primary">Discover More <i className="fa-solid fa-arrow-right"></i></Link>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="process-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-label">How We Work</span>
            <h2 className="section-title">Our Process</h2>
            <p className="section-intro">A structured approach from concept to completion — ensuring quality, transparency, and timely delivery at every stage.</p>
          </div>
          <div className="process-grid reveal">
            <div className="process-step">
              <div className="process-num">01</div>
              <div className="process-body">
                <div className="process-icon"><i className="fa-solid fa-handshake"></i></div>
                <h3 className="process-title">Consultation {'&'} Planning</h3>
                <p className="process-desc">We begin with a thorough needs assessment, site evaluation, and feasibility study — aligning your vision with engineering reality.</p>
              </div>
            </div>
            <div className="process-arrow"><i className="fa-solid fa-chevron-right"></i></div>
            <div className="process-step">
              <div className="process-num">02</div>
              <div className="process-body">
                <div className="process-icon"><i className="fa-solid fa-pen-ruler"></i></div>
                <h3 className="process-title">Design {'&'} Engineering</h3>
                <p className="process-desc">Our engineering team develops detailed structural designs, MEP plans, and cost estimates — approved by PEC-certified professionals.</p>
              </div>
            </div>
            <div className="process-arrow"><i className="fa-solid fa-chevron-right"></i></div>
            <div className="process-step">
              <div className="process-num">03</div>
              <div className="process-body">
                <div className="process-icon"><i className="fa-solid fa-helmet-safety"></i></div>
                <h3 className="process-title">Construction {'&'} Execution</h3>
                <p className="process-desc">On-site execution begins with rigorous safety protocols, quality control, and regular progress reporting throughout the build phase.</p>
              </div>
            </div>
            <div className="process-arrow"><i className="fa-solid fa-chevron-right"></i></div>
            <div className="process-step">
              <div className="process-num">04</div>
              <div className="process-body">
                <div className="process-icon"><i className="fa-solid fa-circle-check"></i></div>
                <h3 className="process-title">Handover {'&'} Support</h3>
                <p className="process-desc">We deliver a fully documented project with post-construction support, maintenance guidance, and warranty assurance.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* VIDEO SHOWCASE */}
      <section style={{ padding: '80px 0', background: '#fff' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="section-header reveal">
            <span className="section-label">Our Work In Action</span>
            <h2 className="section-title">Project Showcase</h2>
          </div>
          <div className="reveal" style={{ display: 'flex', gap: 24, flexWrap: 'wrap', justifyContent: 'center', maxWidth: 1100, margin: '0 auto' }}>
            <div style={{ flex: '1 1 300px', minWidth: 280, maxWidth: 540 }}>
              <video autoPlay muted loop playsInline style={{ width: '100%', borderRadius: 12, boxShadow: '0 4px 20px rgba(0,0,0,0.12)' }}>
                <source src="/media/DECLConstructionVideo.mp4" type="video/mp4" />
              </video>
            </div>
            <div style={{ flex: '1 1 300px', minWidth: 280, maxWidth: 540 }}>
              <video autoPlay muted loop playsInline style={{ width: '100%', borderRadius: 12, boxShadow: '0 4px 20px rgba(0,0,0,0.12)' }}>
                <source src="/media/DECLVideo1.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* PORTFOLIO */}
      <section className="portfolio-section" id="portfolio">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-label">Our Work</span>
            <h2 className="section-title">Featured Portfolio</h2>
            <p className="section-intro">A selection of projects that define our standard of engineering and construction excellence across Pakistan. Click on any project to learn more.</p>
          </div>
          <div className="portfolio-grid">
            {PORTFOLIO.map((p, i) => (
              <div className="portfolio-card reveal" key={i} onClick={() => setSelected(p)}>
                <img src={p.img} alt={p.name} loading="lazy" />
                <div className="portfolio-overlay">
                  <span className="portfolio-cat">{p.cat}</span>
                  <span className="portfolio-name">{p.name}</span>
                  {p.scope && <span className="portfolio-scope">{p.scope}</span>}
                  <span className="portfolio-hint"><i className="fa-solid fa-plus-circle"></i> View project details</span>
                </div>
              </div>
            ))}
          </div>
          <div className="portfolio-cta reveal">
            <Link href="/portfolio" className="btn-secondary">View Full Portfolio <i className="fa-solid fa-arrow-right"></i></Link>
          </div>
        </div>
      </section>

      <PortfolioModal project={selected} onClose={() => setSelected(null)} />

      <div className="section-divider"></div>

      {/* STATS */}
      <section className="stats-section" id="features">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-label">By the Numbers</span>
            <h2 className="section-title">Key Features {'&'} Standards</h2>
            <p className="section-intro">The benchmarks that define our commitment to engineering excellence and client satisfaction across every project.</p>
          </div>
          <div className="stats-grid">
            {STATS.map((s, i) => (
              <AnimatedStat stat={s} key={i} />
            ))}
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
              <div className="cert-icon"><i className="fa-solid fa-certificate"></i></div>
              <div>
                <div className="cert-name">Pakistan Engineering Council</div>
                <div className="cert-desc">PEC Registered · Category C-A</div>
              </div>
            </div>
            <div className="cert-item">
              <div className="cert-icon"><i className="fa-solid fa-building-columns"></i></div>
              <div>
                <div className="cert-name">Securities {'&'} Exchange Commission</div>
                <div className="cert-desc">SECP Registered · Private Limited</div>
              </div>
            </div>
            <div className="cert-item">
              <div className="cert-icon"><i className="fa-solid fa-file-invoice"></i></div>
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
            <h2 className="cta-title">Ready to build something exceptional?</h2>
            <p className="cta-sub">Partner with DECL for your next infrastructure or construction project. Our teams are ready to deliver — on time, on budget, and to the highest international standards.</p>
          </div>
          <div className="cta-actions">
            <a href="mailto:declpk@gmail.com" className="btn-white"><i className="fa-solid fa-envelope"></i> Contact Us Today</a>
            <span className="cta-note">declpk@gmail.com{'\u00A0'}·{'\u00A0'}(042) 37180101{'\u00A0'}·{'\u00A0'}Lahore</span>
          </div>
        </div>
      </section>
    </Layout>
  )
}
