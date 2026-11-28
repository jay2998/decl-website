import Layout from '../components/Layout'
import BackgroundVideo from '../components/BackgroundVideo'
import MediaVideo from '../components/MediaVideo'
import Link from 'next/link'

const SITE_URL = 'https://www.decl.com.pk'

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

const PROCESS_STEPS = [
  { num: '01', icon: 'fa-handshake', title: 'Consultation & Planning', desc: 'We begin with a thorough needs assessment, site evaluation, and feasibility study — aligning your vision with engineering reality.' },
  { num: '02', icon: 'fa-pen-ruler', title: 'Design & Engineering', desc: 'Our engineering team develops detailed structural designs, MEP plans, and cost estimates — approved by PEC-certified professionals.' },
  { num: '03', icon: 'fa-helmet-safety', title: 'Construction & Execution', desc: 'On-site execution begins with rigorous safety protocols, quality control, and regular progress reporting throughout the build phase.' },
  { num: '04', icon: 'fa-circle-check', title: 'Handover & Support', desc: 'We deliver a fully documented project with post-construction support, maintenance guidance, and warranty assurance.' },
]

const WHY_DECL = [
  {
    icon: 'fa-helmet-safety',
    title: 'Turnkey Delivery',
    desc: 'Design, construction and handover run by one accountable team — so you are not coordinating between contractors.',
  },
  {
    icon: 'fa-layer-group',
    title: 'In-House Disciplines',
    desc: 'Structural, civil, mechanical and electrical work executed by our own engineers and site crews.',
  },
  {
    icon: 'fa-clipboard-check',
    title: 'Documented Quality',
    desc: 'Material checks and inspection records at every stage, issued in writing before work moves to the next trade.',
  },
  {
    icon: 'fa-location-dot',
    title: 'National Reach',
    desc: 'Head office at 137A, Phase 8, DHA, Lahore, with additional locations in Wapda Town and DHA, Gujranwala, and services available nationwide.',
  },
]

export default function Home() {
  return (
    <Layout
      title="DECL – Developex Engineering & Construction (Pvt) Ltd"
      description="DECL is a Pakistan-based engineering and construction firm delivering turnkey infrastructure, structural engineering, and facility management from Lahore. Registered with PEC, SECP and FBR."
      canonicalUrl={SITE_URL + '/'}
      ogImage="/media/LogoDECL.png"
      ogType="website"
      breadcrumbs={[
        { name: 'Home', url: SITE_URL + '/' },
      ]}
      structuredData={[
        {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Developex Engineering & Construction (Private) Limited',
          alternateName: 'DECL',
          url: SITE_URL,
          email: 'declpk@gmail.com',
          telephone: '+92 42 37180101',
          address: {
            '@type': 'PostalAddress',
            streetAddress: '137A, Phase 8, DHA',
            addressLocality: 'Lahore',
            addressRegion: 'Punjab',
            addressCountry: 'PK',
          },
        },
      ]}
    >
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" aria-hidden="true">
          <BackgroundVideo
            src="/media/hero-machinery.mp4"
            className="hero-bg-video"
            objectPosition="center 58%"
          />
        </div>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-brandline">Developex Engineering {'&'} Construction Pvt Ltd <span className="hero-branddot">·</span> Modern Engineering <span className="hero-branddot">·</span> Pakistan</div>
          <div className="hero-values">
            <span>Innovation</span>
            <span>Quality</span>
            <span>Optimization</span>
          </div>
          <h1 className="hero-title">Building Pakistan's<br /><span className="accent">Future</span> Infrastructure</h1>
          <p className="hero-desc">A modern engineering firm delivering turnkey construction, heavy civil engineering, and facility management — agile teams, international standards, and a client-first approach for projects of any scale.</p>
          <div className="hero-actions">
            <Link href="/contact" className="btn-primary">Start a Project <i className="fa-solid fa-arrow-right"></i></Link>
            <a href="#services" className="btn-secondary">Explore Services</a>
          </div>
          <div className="hero-trust">
            <span className="hero-trust-item"><i className="fa-solid fa-circle-check"></i> International Safety Compliance</span>
            <span className="hero-trust-sep"></span>
            <span className="hero-trust-item"><i className="fa-solid fa-circle-check"></i> Nationwide Coverage</span>
            <span className="hero-trust-sep"></span>
            <span className="hero-trust-item"><i className="fa-solid fa-circle-check"></i> Agile Delivery</span>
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

          <div className="services-media reveal">
            <BackgroundVideo
              src="/media/DECL_Website_Video_01_Engineering.mp4"
              className="services-video"
              objectPosition="center"
            />
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* COMPANY OVERVIEW */}
      <section className="overview-section" id="about">
        <div className="container">
          <div className="overview-grid">
            <div className="overview-img-wrap overview-brand-wrap reveal">
              <img src="/media/LogoDECL.png" alt="Developex Engineering & Construction (DECL) identity logo" loading="lazy" width="1268" height="1280" />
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

      <div className="section-divider"></div>

      {/* PROCESS */}
      <section className="process-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-label">How We Work</span>
            <h2 className="section-title">Our Process</h2>
            <p className="section-intro">A structured approach from concept to completion — ensuring quality, transparency, and timely delivery at every stage.</p>
          </div>
          <div className="process-layout">
            <div className="process-media reveal">
              <BackgroundVideo
                src="/media/DECL_Website_Video_02_Process.mp4"
                className="process-video"
                objectPosition="center"
              />
            </div>
            <ol className="process-list reveal">
              {PROCESS_STEPS.map((step) => (
                <li className="process-row" key={step.num}>
                  <div className="process-row-icon"><i className={`fa-solid ${step.icon}`}></i></div>
                  <div className="process-row-body">
                    <div className="process-row-num">{step.num}</div>
                    <h3 className="process-row-title">{step.title}</h3>
                    <p className="process-row-desc">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* WHY DECL */}
      <section className="why-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-label">Why DECL</span>
            <h2 className="section-title">Built for Real-World Delivery</h2>
            <p className="section-intro">Headquartered in Lahore, serving major cities across Pakistan — what that means for the way we work.</p>
          </div>
          <div className="why-grid reveal">
            {WHY_DECL.map((item) => (
              <div className="why-card" key={item.title}>
                <div className="why-card-icon"><i className={`fa-solid ${item.icon}`}></i></div>
                <h3 className="why-card-title">{item.title}</h3>
                <p className="why-card-desc">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="why-cta reveal">
            <p className="why-cta-text">
              Have a site in mind? Send us the drawings or a rough brief — we will
              come back with feasibility, scope and cost.
            </p>
            <Link href="/contact" className="btn-primary">Talk to an Engineer <i className="fa-solid fa-arrow-right"></i></Link>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* OUR WORK */}
      <section className="showcase-section">
        <div className="container">
          <div className="showcase reveal">
            <div className="showcase-media">
              <MediaVideo
                src="/media/property-showcase.mp4"
                className="showcase-video"
                controls
                label="DECL property showcase: completed residential and commercial work"
              />
            </div>
            <div className="showcase-body">
              <span className="section-label">Our Work</span>
              <h2 className="showcase-title">See the work, not just the list</h2>
              <p className="showcase-text">
                A short walkthrough of finished properties — the finishes, the
                facades and the detailing our teams handle from first drawing to
                final handover.
              </p>
              <Link href="/services" className="btn-primary">
                What We Do <i className="fa-solid fa-arrow-right"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* OUR CLIENTS */}
      <section className="clients-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-label">Our Clients</span>
            <h2 className="section-title">Trusted to deliver</h2>
            <p className="section-intro">We value the organisations that trust DECL with their projects.</p>
          </div>
          <div className="clients-grid reveal">
            <div className="client-card">
              <img src="/media/DHAGujranwala.jpeg" alt="DHA Gujranwala logo" loading="lazy" decoding="async" />
              <span>DHA Gujranwala</span>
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
              <div className="cert-icon"><i className="fa-solid fa-certificate"></i></div>
              <div>
                <div className="cert-name">Pakistan Engineering Council</div>
                <div className="cert-desc">PEC Registered · Category C-4</div>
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
            <p className="cta-sub">We're taking on new projects. Whether it's a commercial build, infrastructure upgrade, or facility management — our teams are ready to deliver on time, on budget, to international standards.</p>
          </div>
          <div className="cta-actions">
            <a href="mailto:declpk@gmail.com" className="btn-white"><i className="fa-solid fa-envelope"></i> Start a Conversation</a>
            <span className="cta-note">declpk@gmail.com{'\u00A0'}·{'\u00A0'}+92 42 37180101{'\u00A0'}·{'\u00A0'}Lahore</span>
          </div>
        </div>
      </section>
    </Layout>
  )
}
