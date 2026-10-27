import { useState } from 'react'
import Layout from '../components/Layout'
import Link from 'next/link'

const SITE_URL = 'https://www.decl.com.pk'

const SvgIcon = ({ name, size }) => {
  const s = size || 20
  const props = { width: s, height: s, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }
  const icons = {
    'fa-chevron-down': <svg {...props}><polyline points="6 9 12 15 18 9" /></svg>,
    'fa-arrow-right': <svg {...props}><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>,
  }
  return icons[name] || null
}

const FAQS = [
  {
    q: 'What types of projects does DECL undertake?',
    a: 'DECL handles turnkey construction, heavy civil engineering, infrastructure development (roads, bridges, drainage), structural engineering for commercial and residential buildings, facility management, and specialized manpower supply across Pakistan.',
  },
  {
    q: 'Which regulatory bodies is DECL registered with?',
    a: 'DECL is fully registered with the Pakistan Engineering Council (PEC), the Securities & Exchange Commission of Pakistan (SECP), and the Federal Board of Revenue (FBR) — ensuring full legal and professional compliance.',
  },
  {
    q: 'Where is DECL headquartered?',
    a: 'Our head office is in Wapda Town, Lahore, Pakistan. We also have a branch office at 137 A, Phase 8 DHA, Lahore, and one in DHA, Gujranwala.',
  },
  {
    q: 'How can I request a quote for my project?',
    a: 'You can call us at +92 42 37180101, email declpk@gmail.com, or fill out the contact form on our website. Our team will respond within 24 hours with a preliminary assessment and quote.',
  },
  {
    q: 'Does DECL work on government and public-sector projects?',
    a: 'Yes. DECL has extensive experience delivering public-sector infrastructure projects, including roads, drainage systems, and government buildings — following strict NHA and PEC guidelines.',
  },
  {
    q: 'What safety standards does DECL follow?',
    a: 'All DECL project sites operate under internationally recognized HSE frameworks. Our safety program includes:<ul style="padding-left:20px;margin:10px 0 0;list-style:disc"><li>OSHA-aligned site safety protocols</li><li>ISO 45001:2018 occupational health &amp; safety management</li><li>Daily toolbox talks and weekly safety drills</li><li>Full-time HSE officers on every project site</li><li>Mandatory PPE compliance and regular auditing</li></ul><p style="margin:10px 0 0">We maintain a zero-incident culture with continuous workforce training and third-party safety inspections.</p>',
  },
  {
    q: 'What is the typical project timeline?',
    a: 'Timelines vary by project scope. After an initial consultation and feasibility study, we provide a detailed project schedule with milestones. Our average delivery track record is on-time or ahead of schedule.',
  },
  {
    q: 'Does DECL provide post-construction support?',
    a: 'Absolutely. Every project includes a warranty period with post-construction support, maintenance guidance, and a dedicated point of contact for any issues that may arise after handover.',
  },
  {
    q: 'Can DECL arrange project financing?',
    a: 'Yes — we offer structured financial solutions covering feasibility studies, cost estimation, phased disbursement planning, and bank loan facilitation. Learn more on our <a href="/services#project-financing" style="color:var(--amber);font-weight:600;text-decoration:none">Project Financing page</a>.',
  },
  {
    q: 'How can I join the DECL team?',
    a: 'We\'re always looking for talented engineers, project managers, and skilled workers. Email your CV to <a href="mailto:careers@decl.com.pk" style="color:var(--amber);font-weight:600;text-decoration:none">careers@decl.com.pk</a> with the subject line "Application — [Your Role]" and our HR team will reach out.',
  },
]

function FaqItem({ faq, open, onClick }) {
  return (
    <div className={`faq-item${open ? ' open' : ''}`}>
      <button className="faq-question" onClick={onClick}>
        <span>{faq.q}</span>
        <SvgIcon name="fa-chevron-down" size={14} />
      </button>
      <div className="faq-answer" style={{ display: open ? 'block' : 'none' }}>
        <div dangerouslySetInnerHTML={{ __html: faq.a }} />
      </div>
    </div>
  )
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <Layout
      title="FAQ – DECL | Developex Engineering & Construction (Pvt) Ltd"
      description="Frequently asked questions about DECL's services, PEC registration, project process, safety standards, contact details and more."
      canonicalUrl={SITE_URL + '/faq/'}
      ogImage="/media/hero-services.jpg"
      ogType="website"
      breadcrumbs={[
        { name: 'Home', url: SITE_URL + '/' },
        { name: 'FAQ', url: SITE_URL + '/faq/' },
      ]}
    >
      <section className="page-hero">
        <div className="page-hero-bg page-hero-faq"></div>
        <div className="page-hero-overlay page-hero-overlay-strong"></div>
        <div className="page-hero-inner">
          <div className="page-hero-breadcrumb">
            <Link href="/">Home</Link> / <span>FAQ</span>
          </div>
          <h1 className="page-hero-title">Frequently Asked <span className="accent">Questions</span></h1>
        </div>
      </section>

      <section className="faq-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-label">Got Questions?</span>
            <h2 className="section-title">We Have Answers</h2>
            <p className="section-intro">Find answers to the most common questions about DECL's services, process, and policies.</p>
          </div>
          <div className="faq-wrap reveal">
            {FAQS.map((faq, i) => (
              <FaqItem key={i} faq={faq} open={openIndex === i} onClick={() => setOpenIndex(openIndex === i ? null : i)} />
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      <section className="cta-section">
        <div className="cta-inner reveal">
          <div>
            <h2 className="cta-title">Still have questions?</h2>
            <p className="cta-sub">Reach out to our team — we're happy to answer any questions about your project or our services.</p>
          </div>
          <div className="cta-actions">
            <Link href="/contact" className="btn-white">Contact Us <SvgIcon name="fa-arrow-right" size={16} /></Link>
            <span className="cta-note">declpk@gmail.com{'\u00A0'}·{'\u00A0'}+92 42 37180101</span>
          </div>
        </div>
      </section>
    </Layout>
  )
}
