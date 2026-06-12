import { useState } from 'react'
import Layout from '../components/Layout'
import Link from 'next/link'

const SvgIcon = ({ name, size }) => {
  const s = size || 20
  const props = { width: s, height: s, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }
  const icons = {
    'fa-building': <svg {...props}><rect x="4" y="2" width="16" height="20" rx="2" /><rect x="7" y="6" width="2" height="2" rx="0.5" /><rect x="11" y="6" width="2" height="2" rx="0.5" /><rect x="15" y="6" width="2" height="2" rx="0.5" /><rect x="7" y="10" width="2" height="2" rx="0.5" /><rect x="11" y="10" width="2" height="2" rx="0.5" /><rect x="15" y="10" width="2" height="2" rx="0.5" /><rect x="7" y="14" width="2" height="2" rx="0.5" /><rect x="11" y="14" width="2" height="2" rx="0.5" /><rect x="15" y="14" width="2" height="2" rx="0.5" /><rect x="9" y="18" width="6" height="4" rx="0.5" /></svg>,
    'fa-check': <svg {...props}><polyline points="4 12 9 17 20 6" /></svg>,
    'fa-arrow-right': <svg {...props}><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>,
    'fa-plus-circle': <svg {...props}><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="16" /><line x1="8" y1="12" x2="16" y2="12" /></svg>,
    'fa-xmark': <svg {...props}><line x1="6" y1="6" x2="18" y2="18" /><line x1="18" y1="6" x2="6" y2="18" /></svg>,
    'fa-envelope': <svg {...props}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M2 4l10 8 10-8" /></svg>,
    'fa-phone': <svg {...props}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>,
    'fa-mobile': <svg {...props}><rect x="7" y="2" width="10" height="20" rx="2" /><line x1="12" y1="18" x2="12.01" y2="18" /></svg>,
    'fa-location-dot': <svg {...props}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>,
    'fa-globe': <svg {...props}><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>,
  }
  return icons[name] || <svg {...props}><circle cx="12" cy="12" r="10" /></svg>
}

const PROJECTS = [
  {
    img: 'https://images.pexels.com/photos/15767414/pexels-photo-15767414.jpeg?auto=compress&cs=tinysrgb&w=800',
    cat: 'Residential Construction',
    filterGroup: 'Residential',
    name: 'Gulshan Apartments, Lahore',
    desc: 'A G+3 residential building comprising 8 modern two-bedroom apartments in Gulshan-e-Ravi, Lahore. Completed within 14 months with RCC framed structure and quality finishes.',
    techSummary: '120,000 sq.ft G+3 residential complex with earthquake-resistant RCC frame design and modern finishes.',
    details: [
      'G+3 residential building, 8 apartment units',
      'RCC framed structure with brick masonry',
      'Terrazzo flooring & quality sanitary fixtures',
      'Dedicated parking area & backup generator',
    ],
    img2: 'https://images.pexels.com/photos/14546924/pexels-photo-14546924.jpeg?auto=compress&cs=tinysrgb&w=800',
    scope: '120,000 sq.ft · Lahore · RCC Frame',
  },
  {
    img: 'https://images.pexels.com/photos/12843084/pexels-photo-12843084.jpeg?auto=compress&cs=tinysrgb&w=800',
    cat: 'Educational Infrastructure',
    filterGroup: 'Infrastructure',
    name: 'Allied School Building, Gujranwala',
    desc: 'Designed and constructed a 2-storey school building with 12 classrooms, admin block, and library for a private school chain. Delivered in 10 months from groundbreaking.',
    techSummary: '8,000 sq.ft 2-storey RCC school building with 12 classrooms, lab facilities, and admin block.',
    details: [
      '2-storey RCC framed building',
      '12 classrooms + admin & staff rooms',
      'Library, computer lab & science room',
      'Completed in 10 months on budget',
    ],
    img2: 'https://images.pexels.com/photos/14546924/pexels-photo-14546924.jpeg?auto=compress&cs=tinysrgb&w=800',
    scope: '8,000 sq.ft · Gujranwala · RCC Frame',
  },
  {
    img: 'https://images.pexels.com/photos/37687676/pexels-photo-37687676.jpeg?auto=compress&cs=tinysrgb&w=800',
    cat: 'Commercial Construction',
    filterGroup: 'Commercial & Industrial',
    name: 'City Plaza, Sialkot',
    desc: 'A G+3 commercial plaza featuring 16 retail shops with glass front fa\u00e7ade and basement storage. Developed for a private investor in Sialkot\u2019s growing commercial district.',
    techSummary: '6,400 sq.ft commercial plaza with glass fa\u00e7ade, 16 retail units, and basement storage.',
    details: [
      'G+3 commercial building, 16 retail shops',
      'Glass front fa\u00e7ade with modern signage',
      'Basement storage area for tenants',
      'Dedicated service entrance & parking',
    ],
    img2: 'https://images.pexels.com/photos/30991704/pexels-photo-30991704.jpeg?auto=compress&cs=tinysrgb&w=800',
    scope: '6,400 sq.ft · Sialkot · Steel Frame',
  },
  {
    img: 'https://images.pexels.com/photos/9092855/pexels-photo-9092855.jpeg?auto=compress&cs=tinysrgb&w=800',
    cat: 'Industrial Construction',
    filterGroup: 'Commercial & Industrial',
    name: 'Sana Textile Shed, Faisalabad',
    desc: 'Constructed a 15,000 sq ft pre-engineered steel shed for a textile unit, including concrete flooring, drainage, and an attached office block. Delivered in 8 months.',
    techSummary: '15,000 sq.ft pre-engineered steel building (PEB) framework designed for heavy textile machinery layout.',
    details: [
      '15,000 sq ft pre-engineered steel structure',
      'Reinforced concrete flooring & drainage',
      'Attached admin office & worker facilities',
      '8-month project duration',
    ],
    img2: 'https://images.pexels.com/photos/13261149/pexels-photo-13261149.jpeg?auto=compress&cs=tinysrgb&w=800',
    scope: '15,000 sq.ft · Faisalabad · PEB Steel',
  },
  {
    img: 'https://images.pexels.com/photos/17410714/pexels-photo-17410714.jpeg?auto=compress&cs=tinysrgb&w=800',
    cat: 'Luxury Residential',
    filterGroup: 'Residential',
    name: 'Custom Villa, DHA Lahore',
    desc: 'Designed and built a 2-kanal custom luxury villa with modern architecture, high-end finishes, and landscaped gardens for a private client in DHA Phase VI.',
    techSummary: '2-kanal luxury residence with imported finishes, marble flooring, and landscaped gardens.',
    details: [
      '2-kanal luxury residence',
      'Modern architectural design with glass fa\u00e7ade',
      'Imported finishes, marble flooring & woodwork',
      'Landscaped garden, boundary wall & driveway',
    ],
    img2: 'https://images.pexels.com/photos/8961526/pexels-photo-8961526.jpeg?auto=compress&cs=tinysrgb&w=800',
    scope: '2 Kanal · DHA Lahore · Custom Design',
  },
  {
    img: 'https://images.pexels.com/photos/17483503/pexels-photo-17483503.jpeg?auto=compress&cs=tinysrgb&w=800',
    cat: 'Community Infrastructure',
    filterGroup: 'Infrastructure',
    name: 'Neighborhood Mosque, Islamabad',
    desc: 'Built a 400-prayer capacity community mosque with single-dome design, marble flooring, and separate ablution areas. Completed for a local welfare trust in Sector G-11.',
    techSummary: '400-prayer capacity mosque with single dome, 40 ft minaret, and marble-finished prayer hall.',
    details: [
      '400-prayer capacity with separate ladies section',
      'Single-dome design with 40 ft minaret',
      'Marble flooring, woodwork & carpeted hall',
      'Wudu area, imam room & courtyard',
    ],
    img2: 'https://images.pexels.com/photos/1124649/pexels-photo-1124649.jpeg?auto=compress&cs=tinysrgb&w=800',
    scope: '400 capacity · Islamabad · Islamic Architecture',
  },
]

const FILTERS = ['All', 'Residential', 'Commercial & Industrial', 'Infrastructure']

function ProjectModal({ project, onClose }) {
  if (!project) return null
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}><SvgIcon name="fa-xmark" size={20} /></button>
        <div className="modal-grid">
          <div className="modal-images">
            <img src={project.img} alt={project.name} />
            {project.img2 && <img src={project.img2} alt={project.name} />}
          </div>
          <div className="modal-info">
            <span className="modal-cat">{project.cat}</span>
            <h3 className="modal-title">{project.name}</h3>
            {project.techSummary && <p className="modal-tech">{project.techSummary}</p>}
            <p className="modal-desc">{project.desc}</p>
            <ul className="modal-details">
              {project.details.map((d, i) => (
                <li key={i}><SvgIcon name="fa-check" size={14} /> {d}</li>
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

export default function Portfolio() {
  const [selected, setSelected] = useState(null)
  const [filter, setFilter] = useState('All')

  const filtered = filter === 'All' ? PROJECTS : PROJECTS.filter(p => p.filterGroup === filter)

  return (
    <Layout
      title="Our Portfolio – DECL | Developex Engineering & Construction (Pvt) Ltd"
      description="Explore DECL's completed projects across structural engineering, infrastructure, sustainability, construction management, manpower supply, and project financing."
    >
      {/* PAGE HERO */}
      <section className="page-hero">
        <div className="page-hero-bg"></div>
        <div className="page-hero-overlay"></div>
        <div className="page-hero-inner">
          <div className="page-hero-breadcrumb">
            <Link href="/">Home</Link> / <span>Portfolio</span>
          </div>
          <h1 className="page-hero-title">Our <span className="accent">Portfolio</span></h1>
          <p className="page-hero-desc">Explore our completed projects across structural engineering, infrastructure, sustainability, construction management, manpower supply, and project financing.</p>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* PORTFOLIO */}
      <section className="portfolio-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-label">Our Work</span>
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-intro">A selection of landmark projects delivered by DECL, showcasing our expertise across the full construction value chain.</p>
          </div>
          <div className="portfolio-filters reveal">
            {FILTERS.map((f, i) => (
              <button key={i} className={`portfolio-filter${filter === f ? ' active' : ''}`} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
          <div className="portfolio-grid">
            {filtered.map((p, i) => (
              <div className="portfolio-card reveal" key={i} onClick={() => setSelected(p)}>
                <img src={p.img} alt={p.name} loading="lazy" />
                <div className="portfolio-overlay">
                  <span className="portfolio-cat">{p.cat}</span>
                  <span className="portfolio-name">{p.name}</span>
                  {p.techSummary && <span className="portfolio-tech">{p.techSummary}</span>}
                  <span className="portfolio-hint"><SvgIcon name="fa-plus-circle" size={12} /> View project details</span>
                </div>
              </div>
            ))}
          </div>
          <div className="portfolio-cta reveal">
            <Link href="/contact" className="btn-primary">Start Your Project <SvgIcon name="fa-arrow-right" size={14} /></Link>
          </div>
        </div>
      </section>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />

      {/* COUNTERS */}
      <section className="counters-section">
          <div className="counters-grid reveal">
          <div className="counter-item">
            <div className="counter-num"><span style={{ whiteSpace: 'nowrap' }}><span className="acc">10</span>+</span></div>
            <div className="counter-label">Years of Experience</div>
          </div>
          <div className="counter-item">
            <div className="counter-num"><span style={{ whiteSpace: 'nowrap' }}><span className="acc">35</span>+</span></div>
            <div className="counter-label">Projects Delivered</div>
          </div>
          <div className="counter-item">
            <div className="counter-num"><span style={{ whiteSpace: 'nowrap' }}><span className="acc">80</span>+</span></div>
            <div className="counter-label">Skilled Professionals</div>
          </div>
          <div className="counter-item">
            <div className="counter-num"><span style={{ whiteSpace: 'nowrap' }}><span className="acc">95</span>%</span></div>
            <div className="counter-label">Client Satisfaction</div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-inner reveal">
          <div>
            <h2 className="cta-title">Let's Build Together</h2>
            <p className="cta-sub">Partner with DECL for your next engineering and construction project. From design to delivery, we bring expertise and reliability to every milestone.</p>
          </div>
          <div className="cta-actions">
            <Link href="/contact" className="btn-white">Get in Touch <SvgIcon name="fa-arrow-right" size={14} /></Link>
            <span className="cta-note">Free consultation {'&'} project estimate</span>
          </div>
        </div>
      </section>
    </Layout>
  )
}
