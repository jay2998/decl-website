import Layout from '../components/Layout'
import Link from 'next/link'

const SvgIcon = ({ name, size }) => {
  const s = size || 20
  const props = { width: s, height: s, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }
  const icons = {
    'fa-building': <svg {...props}><rect x="4" y="2" width="16" height="20" rx="2" /><rect x="7" y="6" width="2" height="2" rx="0.5" /><rect x="11" y="6" width="2" height="2" rx="0.5" /><rect x="15" y="6" width="2" height="2" rx="0.5" /><rect x="7" y="10" width="2" height="2" rx="0.5" /><rect x="11" y="10" width="2" height="2" rx="0.5" /><rect x="15" y="10" width="2" height="2" rx="0.5" /><rect x="7" y="14" width="2" height="2" rx="0.5" /><rect x="11" y="14" width="2" height="2" rx="0.5" /><rect x="15" y="14" width="2" height="2" rx="0.5" /><rect x="9" y="18" width="6" height="4" rx="0.5" /></svg>,
    'fa-clipboard-list': <svg {...props}><rect x="5" y="3" width="14" height="18" rx="2" /><line x1="9" y1="8" x2="15" y2="8" /><line x1="9" y1="12" x2="15" y2="12" /><line x1="9" y1="16" x2="13" y2="16" /><path d="M9 3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2H9V3z" /></svg>,
    'fa-road': <svg {...props}><path d="M4 21L12 3l8 18" /><path d="M12 3v6" /><path d="M12 12v3" /><path d="M4 15h16" /></svg>,
    'fa-users': <svg {...props}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="8" cy="7" r="4" /><circle cx="18" cy="8" r="3" /><path d="M23 21v-2a3 3 0 0 0-3-3" /></svg>,
    'fa-coins': <svg {...props}><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><path d="M12 3v2" /><path d="M12 19v2" /><path d="M3 12h2" /><path d="M19 12h2" /></svg>,
    'fa-certificate': <svg {...props}><path d="M12 2l3 3 5-1-1 5 3 3-3 3 1 5-5-1-3 3-3-3-5 1 1-5-3-3 3-3-1-5 5 1z" /><circle cx="12" cy="12" r="3" /></svg>,
    'fa-leaf': <svg {...props}><path d="M12 3c0 0 8 2 8 9s-8 9-8 9" /><path d="M12 3c0 0-8 2-8 9s8 9 8 9" /><path d="M12 3v18" /></svg>,
    'fa-shield-halved': <svg {...props}><path d="M12 2l8 3v7a8 8 0 0 1-8 7 8 8 0 0 1-8-7V5l8-3z" /><path d="M12 2v18" /></svg>,
    'fa-check': <svg {...props} width={s} height={s}><polyline points="4 12 9 17 20 6" /></svg>,
    'fa-arrow-right': <svg {...props} width={s} height={s}><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>,
    'fa-building-columns': <svg {...props}><path d="M4 21h16" /><path d="M6 21V10l6-5 6 5v11" /><path d="M10 14h4v7h-4z" /></svg>,
    'fa-shield': <svg {...props}><path d="M12 2l8 3v7a8 8 0 0 1-8 7 8 8 0 0 1-8-7V5l8-3z" /></svg>,
    'fa-user-tie': <svg {...props}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="8" cy="7" r="4" /><path d="M16 11l2 2 4-4" /><path d="M16 21v-2" /></svg>,
    'fa-envelope': <svg {...props}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M2 4l10 8 10-8" /></svg>,
    'fa-phone': <svg {...props}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>,
    'fa-mobile': <svg {...props}><rect x="7" y="2" width="10" height="20" rx="2" /><line x1="12" y1="18" x2="12.01" y2="18" /></svg>,
    'fa-location-dot': <svg {...props}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>,
    'fa-globe': <svg {...props}><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>,
    'fa-circle-check': <svg {...props}><circle cx="12" cy="12" r="10" /><polyline points="8 12 11 15 16 9" /></svg>,
    'fa-plus-circle': <svg {...props}><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="16" /><line x1="8" y1="12" x2="16" y2="12" /></svg>,
    'fa-chevron-right': <svg {...props}><polyline points="9 6 15 12 9 18" /></svg>,
    'fa-handshake': <svg {...props}><path d="M20.42 4.58a5.4 5.4 0 0 0-7.65 0l-.77.78-.77-.78a5.4 5.4 0 0 0-7.65 0C1.46 6.7 1.33 10.28 4 13l8 8 8-8c2.67-2.72 2.54-6.3.42-8.42z" /></svg>,
    'fa-pen-ruler': <svg {...props}><path d="M12 3l2 2-8 8-2-2z" /><path d="M16 7l2 2-8 8-2-2z" /><path d="M7 17l-4 4" /><path d="M17 7l-4-4" /></svg>,
    'fa-helmet-safety': <svg {...props}><path d="M12 2a7 7 0 0 0-7 7v3" /><path d="M5 12a7 7 0 0 0 14 0" /><path d="M2 12h3" /><path d="M19 12h3" /><path d="M12 19v3" /><path d="M9 22h6" /></svg>,
    'fa-xmark': <svg {...props}><line x1="6" y1="6" x2="18" y2="18" /><line x1="18" y1="6" x2="6" y2="18" /></svg>,
  }
  return icons[name] || <svg {...props}><circle cx="12" cy="12" r="10" /><text x="12" y="16" textAnchor="middle" fontSize="12" fill="currentColor">?</text></svg>
}

const SERVICES = [
  { icon: 'fa-building', name: 'Structural Engineering', desc: 'Resilient, code-compliant structures for commercial, industrial, and residential projects across Pakistan.', href: '#structural-engineering' },
  { icon: 'fa-clipboard-list', name: 'Construction Management', desc: 'End-to-end project management — timely execution, strict budget control, and quality assurance at every stage.', href: '#construction-management' },
  { icon: 'fa-road', name: 'Infrastructure Development', desc: 'Heavy civil engineering including roads, bridges, drainage systems, and utility networks nationwide.', href: '#infrastructure-development' },
  { icon: 'fa-users', name: 'Specialized Manpower', desc: 'Skilled engineers, technical personnel, and trained workforce for demanding construction environments.', href: '#specialized-manpower' },
  { icon: 'fa-coins', name: 'Project Financing', desc: 'Structured financial solutions from initial feasibility through to project completion for large-scale investments.', href: '#project-financing' },
  { icon: 'fa-certificate', name: 'Quality Assurance', desc: 'Rigorous QA/QC protocols ensuring full compliance with national regulations and international engineering standards.', href: '#quality-assurance' },
  { icon: 'fa-leaf', name: 'Sustainability Practices', desc: 'Green building designs, renewable energy integration, and eco-friendly materials for a better tomorrow.', href: '#sustainability-practices' },
  { icon: 'fa-shield-halved', name: 'Safety Management', desc: 'Stringent safety protocols, regular workforce training, and a zero-incident culture on every project site.', href: '#safety-management' },
]

const TEAM = [
  { name: 'Atiq Ur Rehman', role: 'CEO & Founder', desc: 'Visionary leader with 20+ years of experience in Pakistan\'s engineering and construction sector.', img: '/images/AtiqUrRehman.png' },
  { name: 'Muhammad Usman', role: 'Director of Projects', desc: 'Specialist in large-scale project delivery, operational efficiency, and multi-site coordination.', img: 'https://images.pexels.com/photos/26692090/pexels-photo-26692090.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { name: 'Engr. Kamran Saeed', role: 'Chief Structural Engineer', desc: 'Expert in seismic design, structural analysis, and building code compliance for high-rise structures.', img: 'https://images.pexels.com/photos/8293670/pexels-photo-8293670.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { name: 'Sadia Parveen', role: 'Head of Safety & QA', desc: 'Ensuring ISO-compliant safety protocols and zero-incident project delivery across all sites.', img: 'https://images.pexels.com/photos/10341581/pexels-photo-10341581.jpeg?auto=compress&cs=tinysrgb&w=600' },
]

export default function Services() {
  return (
    <Layout
      title="Our Services – DECL | Developex Engineering & Construction (Pvt) Ltd"
      description="Explore DECL's full range of engineering and construction services — structural engineering, construction management, infrastructure development, and more across Pakistan."
    >
      {/* PAGE HERO */}
      <section className="page-hero">
        <div className="page-hero-bg"></div>
        <div className="page-hero-overlay"></div>
        <div className="page-hero-inner">
          <div className="page-hero-breadcrumb">
            <Link href="/">Home</Link> / <span>Services</span>
          </div>
          <h1 className="page-hero-title">Our <span className="accent">Services</span></h1>
          <p className="page-hero-desc">End-to-end engineering and construction expertise — from structural design to sustainable facility management across Pakistan.</p>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="services-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-label">What We Offer</span>
            <h2 className="section-title">Complete Engineering Solutions</h2>
            <p className="section-intro">Explore our range of services — from structural engineering to specialized manpower — designed to meet the diverse needs of our clients across Pakistan.</p>
          </div>
          <div className="services-grid reveal">
            {SERVICES.slice(0, 4).map((s, i) => (
              <a href={s.href || undefined} className="service-card" key={i} style={{ display: 'block', textDecoration: 'none' }}>
                <div className="service-icon-wrap"><SvgIcon name={s.icon} size={20} /></div>
                <div className="service-name">{s.name}</div>
                <div className="service-desc">{s.desc}</div>
              </a>
            ))}
          </div>
          <div className="services-grid services-row2 reveal">
            {SERVICES.slice(4, 8).map((s, i) => (
              <a href={s.href || undefined} className="service-card service-row2-card" key={i} style={{ display: 'block', textDecoration: 'none' }}>
                <div className="service-icon-wrap"><SvgIcon name={s.icon} size={20} /></div>
                <div className="service-name">{s.name}</div>
                <div className="service-desc">{s.desc}</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* COUNTERS */}
      <section className="counters-section">
        <div className="counters-grid reveal">
          <div className="counter-item">
            <div className="counter-num">10<span className="acc">+</span></div>
            <div className="counter-label">Years of Experience</div>
          </div>
          <div className="counter-item">
            <div className="counter-num">35<span className="acc">+</span></div>
            <div className="counter-label">Projects Completed</div>
          </div>
          <div className="counter-item">
            <div className="counter-num">80<span className="acc">+</span></div>
            <div className="counter-label">Skilled Professionals</div>
          </div>
          <div className="counter-item">
            <div className="counter-num">95<span className="acc">%</span></div>
            <div className="counter-label">Client Satisfaction</div>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* SERVICE DETAIL 1 */}
      <section className="service-detail-section" id="structural-engineering">
        <div className="container">
          <div className="service-detail-grid reveal">
            <div>
              <span className="section-label">Expertise</span>
              <h2 className="service-detail-title">Structural Engineering {'&'} Design</h2>
              <p className="service-detail-desc">Our structural engineering team delivers resilient, code-compliant designs for commercial, industrial, and residential projects. We combine advanced analysis software with decades of field experience to create structures that stand the test of time.</p>
              <ul className="service-detail-list">
                <li><SvgIcon name="fa-check" size={14} /> Seismic analysis and retrofitting</li>
                <li><SvgIcon name="fa-check" size={14} /> Steel and reinforced concrete design</li>
                <li><SvgIcon name="fa-check" size={14} /> Load testing and structural assessments</li>
                <li><SvgIcon name="fa-check" size={14} /> BIM-enabled collaborative workflows</li>
              </ul>
            </div>
            <div className="service-detail-img">
              <img src="https://images.pexels.com/photos/34629416/pexels-photo-34629416.jpeg?auto=compress&cs=tinysrgb&w=900" alt="Structural engineering" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE DETAIL 2 */}
      <section className="service-detail-section" id="construction-management">
        <div className="container">
          <div className="service-detail-grid reveal" style={{ direction: 'rtl' }}>
            <div style={{ direction: 'ltr' }}>
              <span className="section-label">Execution</span>
              <h2 className="service-detail-title">Construction Management</h2>
              <p className="service-detail-desc">From groundbreaking to handover, our project managers oversee every phase of construction — coordinating subcontractors, managing budgets, and ensuring strict adherence to timelines without compromising quality or safety.</p>
              <ul className="service-detail-list">
                <li><SvgIcon name="fa-check" size={14} /> End-to-end project planning and scheduling</li>
                <li><SvgIcon name="fa-check" size={14} /> Cost control and value engineering</li>
                <li><SvgIcon name="fa-check" size={14} /> Subcontractor procurement and coordination</li>
                <li><SvgIcon name="fa-check" size={14} /> Risk management and compliance reporting</li>
              </ul>
            </div>
            <div className="service-detail-img">
              <img src="https://images.pexels.com/photos/8961065/pexels-photo-8961065.jpeg?auto=compress&cs=tinysrgb&w=900" alt="Construction management" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE DETAIL 3 */}
      <section className="service-detail-section" id="infrastructure-development">
        <div className="container">
          <div className="service-detail-grid reveal">
            <div>
              <span className="section-label">Capacity</span>
              <h2 className="service-detail-title">Infrastructure Development</h2>
              <p className="service-detail-desc">We undertake large-scale civil infrastructure projects including roads, bridges, drainage systems, and utility networks. Our in-house heavy machinery fleet and experienced crews enable us to deliver on time, even in challenging terrain.</p>
              <ul className="service-detail-list">
                <li><SvgIcon name="fa-check" size={14} /> Highway and road network construction</li>
                <li><SvgIcon name="fa-check" size={14} /> Bridge and flyover engineering</li>
                <li><SvgIcon name="fa-check" size={14} /> Water supply and drainage systems</li>
                <li><SvgIcon name="fa-check" size={14} /> Utility corridor development</li>
              </ul>
            </div>
            <div className="service-detail-img">
              <img src="https://images.pexels.com/photos/1009926/pexels-photo-1009926.jpeg?auto=compress&cs=tinysrgb&w=900" alt="Infrastructure development" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE DETAIL 4 */}
      <section className="service-detail-section" id="specialized-manpower">
        <div className="container">
          <div className="service-detail-grid reveal" style={{ direction: 'rtl' }}>
            <div style={{ direction: 'ltr' }}>
              <span className="section-label">Workforce</span>
              <h2 className="service-detail-title">Specialized Manpower Supply</h2>
              <p className="service-detail-desc">We deploy skilled engineers, technical supervisors, and trained workers to construction sites across Pakistan. Our rigorous vetting process ensures every professional meets industry standards for safety, productivity, and quality workmanship.</p>
              <ul className="service-detail-list">
                <li><SvgIcon name="fa-check" size={14} /> Structural engineers {'&'} site supervisors</li>
                <li><SvgIcon name="fa-check" size={14} /> Welders, electricians {'&'} heavy equipment operators</li>
                <li><SvgIcon name="fa-check" size={14} /> 24/7 shift-based workforce deployment</li>
                <li><SvgIcon name="fa-check" size={14} /> On-site training {'&'} safety certification</li>
              </ul>
            </div>
            <div className="service-detail-img">
              <img src="https://images.pexels.com/photos/21207200/pexels-photo-21207200.jpeg?auto=compress&cs=tinysrgb&w=900" alt="Specialized manpower" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE DETAIL 5 */}
      <section className="service-detail-section" id="project-financing">
        <div className="container">
          <div className="service-detail-grid reveal">
            <div>
              <span className="section-label">Funding</span>
              <h2 className="service-detail-title">Project Financing {'&'} Feasibility</h2>
              <p className="service-detail-desc">We help clients structure viable financial pathways for their construction projects — from initial feasibility studies and cost estimation to phased disbursement planning and investor reporting. Our team works closely with banks and financial institutions to secure project funding.</p>
              <ul className="service-detail-list">
                <li><SvgIcon name="fa-check" size={14} /> Feasibility studies &amp; cost estimation</li>
                <li><SvgIcon name="fa-check" size={14} /> Phased disbursement &amp; milestone tracking</li>
                <li><SvgIcon name="fa-check" size={14} /> Bank &amp; institutional loan facilitation</li>
                <li><SvgIcon name="fa-check" size={14} /> Investor-grade reporting &amp; compliance</li>
              </ul>
            </div>
            <div className="service-detail-img">
              <img src="https://images.pexels.com/photos/11565004/pexels-photo-11565004.jpeg?auto=compress&cs=tinysrgb&w=900" alt="Project financing" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE DETAIL 6 */}
      <section className="service-detail-section" id="quality-assurance">
        <div className="container">
          <div className="service-detail-grid reveal" style={{ direction: 'rtl' }}>
            <div style={{ direction: 'ltr' }}>
              <span className="section-label">Standards</span>
              <h2 className="service-detail-title">Quality Assurance {'&'} Control</h2>
              <p className="service-detail-desc">DECL operates a comprehensive QA/QC framework aligned with ISO 9001 principles. Every project undergoes rigorous inspection at each milestone — from material testing and supplier audits to structural integrity checks and final handover documentation.</p>
              <ul className="service-detail-list">
                <li><SvgIcon name="fa-check" size={14} /> Material testing &amp; supplier qualification</li>
                <li><SvgIcon name="fa-check" size={14} /> In-process inspection &amp; milestone sign-offs</li>
                <li><SvgIcon name="fa-check" size={14} /> Non-destructive testing (NDT) &amp; weld inspection</li>
                <li><SvgIcon name="fa-check" size={14} /> Comprehensive as-built documentation</li>
              </ul>
            </div>
            <div className="service-detail-img">
              <img src="/media/ConstructionDECL.png" alt="Quality assurance" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE DETAIL 7 */}
      <section className="service-detail-section" id="sustainability-practices">
        <div className="container">
          <div className="service-detail-grid reveal">
            <div>
              <span className="section-label">Environment</span>
              <h2 className="service-detail-title">Sustainability Practices</h2>
              <p className="service-detail-desc">We integrate green building principles into every phase of design and construction — reducing environmental impact while improving energy efficiency and occupant comfort. From material selection to waste management, sustainability is embedded in our project delivery.</p>
              <ul className="service-detail-list">
                <li><SvgIcon name="fa-check" size={14} /> Energy-efficient building envelope design</li>
                <li><SvgIcon name="fa-check" size={14} /> Renewable energy integration (solar PV, biogas)</li>
                <li><SvgIcon name="fa-check" size={14} /> Rainwater harvesting &amp; greywater recycling</li>
                <li><SvgIcon name="fa-check" size={14} /> Construction waste reduction &amp; recycling</li>
              </ul>
            </div>
            <div className="service-detail-img">
              <img src="/media/garden.png" alt="Sustainability practices" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE DETAIL 8 */}
      <section className="service-detail-section" id="safety-management">
        <div className="container">
          <div className="service-detail-grid reveal" style={{ direction: 'rtl' }}>
            <div style={{ direction: 'ltr' }}>
              <span className="section-label">Protection</span>
              <h2 className="service-detail-title">Safety Management</h2>
              <p className="service-detail-desc">DECL enforces a zero-compromise approach to workplace safety. Every site operates under a documented HSE plan with dedicated safety officers, daily hazard assessments, and mandatory training for all workers — from labourers to senior engineers.</p>
              <ul className="service-detail-list">
                <li><SvgIcon name="fa-check" size={14} /> Site-specific HSE plans &amp; risk registers</li>
                <li><SvgIcon name="fa-check" size={14} /> Weekly safety drills &amp; incident reporting</li>
                <li><SvgIcon name="fa-check" size={14} /> PPE compliance &amp; disciplinary enforcement</li>
                <li><SvgIcon name="fa-check" size={14} /> Third-party safety audits &amp; certification</li>
              </ul>
            </div>
            <div className="service-detail-img">
              <img src="https://images.pexels.com/photos/21207200/pexels-photo-21207200.jpeg?auto=compress&cs=tinysrgb&w=900" alt="Safety management" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* TEAM */}
      <section className="team-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-label">Our People</span>
            <h2 className="section-title">Meet Our Team</h2>
            <p className="section-intro">The dedicated professionals driving the success of our projects through expertise, collaboration, and an unwavering commitment to quality.</p>
          </div>
          <div className="team-grid">
            {TEAM.map((m, i) => (
              <div className="team-card reveal" key={i}>
                <div className="team-card-img">
                  <img src={m.img} alt={m.name} loading="lazy" />
                </div>
                <div className="team-card-body">
                  <div className="team-card-name">{m.name}</div>
                  <div className="team-card-role">{m.role}</div>
                  <div className="team-card-desc">{m.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-inner reveal">
          <div>
            <h2 className="cta-title">Ready to start your project?</h2>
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
