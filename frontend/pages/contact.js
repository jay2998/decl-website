import { useState, useEffect, useRef } from 'react'
import Layout from '../components/Layout'
import Link from 'next/link'

const SvgIcon = ({ name, size }) => {
  const s = size || 18
  const props = { width: s, height: s, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }
  const icons = {
    envelope: <svg {...props}><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 4L12 13 2 4"/></svg>,
    phone: <svg {...props}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
    mobile: <svg {...props}><rect x="7" y="2" width="10" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>,
    'location-dot': <svg {...props}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
    clock: <svg {...props}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
    globe: <svg {...props}><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
    'circle-check': <svg {...props}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>,
    'circle-exclamation': <svg {...props}><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
    'paper-plane': <svg {...props}><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
    'arrow-right': <svg {...props}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
  }
  return icons[name] || null
}

const LOCATIONS = [
  {
    city: 'Wapda Town, Lahore',
    tag: '(Head Office)',
    address: 'Wapda Town, Lahore, Punjab, Pakistan',
    phone: '+92 42 37180101',
    email: 'declpk@gmail.com',
    mobile: '+92 337 7486486',
  },
  {
    city: 'DHA Phase 8, Lahore',
    tag: '(Branch Office)',
    address: '137 A, Phase 8 DHA, Lahore, Pakistan',
    phone: '+92 42 37180101',
    email: 'declpk@gmail.com',
    mobile: '+92 337 7486486',
  },
  {
    city: 'DHA, Gujranwala',
    tag: '(Branch Office)',
    address: 'DHA, Gujranwala, Punjab, Pakistan',
    phone: '+92 42 37180101',
    email: 'declpk@gmail.com',
    mobile: '+92 337 7486486',
  },
]

const SUBJECT_LABELS = {
  general: 'General Inquiry',
  project: 'Project Discussion',
  partnership: 'Partnership',
  training: 'Training / Internship enquiry',
}

export default function Contact() {
  const subjectRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const params = new URLSearchParams(window.location.search)
    const subject = params.get('subject')
    if (subject && subjectRef.current) {
      // Select the matching option if it exists
      const select = subjectRef.current
      const option = Array.from(select.options).find((o) => o.value === subject)
      if (option) {
        select.value = subject
      } else {
        // If the query param value doesn't match an existing option,
        // add a temporary option at the top
        const tempOption = document.createElement('option')
        tempOption.value = subject
        tempOption.textContent = SUBJECT_LABELS[subject] || subject
        tempOption.selected = true
        select.insertBefore(tempOption, select.firstChild)
      }
    }
  }, [])

  return (
    <Layout
      title="Contact Us – DECL | Developex Engineering & Construction (Pvt) Ltd"
      description="Get in touch with DECL — head office in Wapda Town, Lahore, branch office in DHA Phase 8, Lahore. Call +92 42 37180101 or email declpk@gmail.com."
      canonicalUrl="https://www.decl.com.pk/contact/"
      ogImage="/media/hero-contact.jpg"
      ogType="website"
      breadcrumbs={[
        { name: 'Home', url: 'https://www.decl.com.pk/' },
        { name: 'Contact', url: 'https://www.decl.com.pk/contact/' },
      ]}
    >
      {/* PAGE HERO */}
      <section className="page-hero">
        <div className="page-hero-bg page-hero-contact"></div>
        <div className="page-hero-overlay"></div>
        <div className="page-hero-inner">
          <div className="page-hero-breadcrumb">
            <Link href="/">Home</Link> / <span>Contact</span>
          </div>
          <h1 className="page-hero-title">Contact <span className="accent">Us</span></h1>
          <p className="page-hero-desc">Have a question or want to start your next project? Reach out to us — we're here to help.</p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-label">Get In Touch</span>
            <h2 className="section-title">Let's Discuss Your Project</h2>
            <p className="section-intro">Reach out to our team and let's start a conversation about your engineering and construction needs.</p>
          </div>

          <div className="contact-grid reveal">
            <div className="contact-info-card">
              <div className="contact-info-title">Contact Information</div>
              <div className="contact-info-item">
                <div className="contact-info-icon"><SvgIcon name="envelope" size={16} /></div>
                <div>
                  <div className="contact-info-label">Email</div>
                  <div className="contact-info-value">declpk@gmail.com</div>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon"><SvgIcon name="phone" size={16} /></div>
                <div>
                  <div className="contact-info-label">Phone</div>
                  <div className="contact-info-value">+92 42 37180101</div>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon"><SvgIcon name="mobile" size={16} /></div>
                <div>
                  <div className="contact-info-label">Mobile / WhatsApp</div>
                  <div className="contact-info-value">+92 337 7486486</div>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon"><SvgIcon name="location-dot" size={16} /></div>
                <div>
                  <div className="contact-info-label">Address</div>
                  <div className="contact-info-value">Wapda Town, Lahore, Punjab, Pakistan (Head Office)</div>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon"><SvgIcon name="clock" size={16} /></div>
                <div>
                  <div className="contact-info-label">Business Hours</div>
                  <div className="contact-info-value">Mon–Fri 9:00 AM – 6:00 PM</div>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon"><SvgIcon name="globe" size={16} /></div>
                <div>
                  <div className="contact-info-label">Website</div>
                  <div className="contact-info-value">www.decl.com.pk</div>
                </div>
              </div>
            </div>

            <div className="contact-form-card">
              <div className="contact-form-title">Send Us a Message</div>
              <div className="form-success" id="formSuccess">
                <span style={{ marginRight: 8 }}><SvgIcon name="circle-check" size={16} /></span>
                Thank you! Your message has been sent. We'll get back to you shortly.
              </div>
              <div className="form-error" id="formError">
                <span style={{ marginRight: 8 }}><SvgIcon name="circle-exclamation" size={16} /></span>
                Something went wrong. Please try again or email us directly.
              </div>
              <form id="contactForm" action="#" method="POST">
                <input type="hidden" name="_gotcha" style={{ display: 'none' }} />
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="name">Full Name</label>
                    <input type="text" id="name" name="name" className="form-input" placeholder="Your full name" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="email">Email Address</label>
                    <input type="email" id="email" name="email" className="form-input" placeholder="your@email.com" required />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="phone">Phone Number</label>
                    <input type="tel" id="phone" name="phone" className="form-input" placeholder="+92-xxx-xxxxxxx" />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="subject">Subject</label>
                    <select
                      id="subject"
                      name="subject"
                      className="form-select"
                      ref={subjectRef}
                    >
                      <option value="">Select a subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="project">Project Discussion</option>
                      <option value="partnership">Partnership</option>
                      <option value="training">Training / Internship enquiry</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="message">Message</label>
                  <textarea id="message" name="message" className="form-textarea" placeholder="Tell us about your project or inquiry..." required></textarea>
                </div>
                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 4 }}>
                  Send Message <SvgIcon name="paper-plane" size={16} />
                </button>
              </form>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 16, lineHeight: 1.6 }}>Looking to join the team? Send your CV directly to <a href="mailto:careers@decl.com.pk" style={{ color: 'var(--amber)', fontWeight: 600, textDecoration: 'none' }}>careers@decl.com.pk</a>.</p>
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
            <p className="section-intro">Visit our offices across Pakistan or get in touch with our team for your next project.</p>
          </div>
          <div className="locations-grid reveal">
            {LOCATIONS.map((loc, i) => (
              <div className="location-card" key={i}>
                <div className="location-city">
                  {loc.city}
                  {loc.tag && <span style={{ fontSize: 13, color: 'var(--amber)', fontWeight: 600 }}> {loc.tag}</span>}
                </div>
                <div className="location-detail">
                  <SvgIcon name="location-dot" size={13} />
                  <span>{loc.address}</span>
                </div>
                <div className="location-detail">
                  <SvgIcon name="phone" size={13} />
                  <span>{loc.phone}</span>
                </div>
                {loc.mobile && (
                  <div className="location-detail">
                    <SvgIcon name="mobile" size={13} />
                    <span>{loc.mobile}</span>
                  </div>
                )}
                <div className="location-detail">
                  <SvgIcon name="envelope" size={13} />
                  <span>{loc.email}</span>
                </div>
                <a href="https://wa.me/923377486486" className="location-btn">
                  Get In Touch <SvgIcon name="arrow-right" size={13} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* MAP */}
      <section style={{ padding: '96px 0', background: '#fff' }}>
        <div className="container">
          <div className="section-header reveal">
            <span className="section-label">Find Us</span>
            <h2 className="section-title">Our Location</h2>
            <p className="section-intro">Visit our head office in Wapda Town, Lahore — we're ready to discuss your next project.</p>
          </div>
          <div className="reveal" style={{ borderRadius: 14, overflow: 'hidden', boxShadow: '0 8px 28px rgba(26,58,92,0.12)' }}>
            <iframe
              src="https://www.google.com/maps?q=Developex+Engineering+%26+Construction+(Pvt)+Ltd+(DECL),+Wapda+Town,+Lahore,+Pakistan&output=embed&z=15"
              width="100%"
              height="400"
              style={{ border: 0, display: 'block' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="DECL Head Office - Wapda Town, Lahore"
            ></iframe>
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
            <a href="mailto:declpk@gmail.com" className="btn-white">Get in Touch <SvgIcon name="arrow-right" size={16} /></a>
            <span className="cta-note">declpk@gmail.com{'\u00A0'}·{'\u00A0'}+92 42 37180101{'\u00A0'}·{'\u00A0'}Wapda Town, Lahore</span>
          </div>
        </div>
      </section>

      {/* FORM SUBMIT JS */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            document.getElementById('contactForm').addEventListener('submit', async function(e) {
              e.preventDefault();
              var fd = new FormData(this);
              var btn = this.querySelector('button[type="submit"]');
              var orig = btn.innerHTML;
              btn.disabled = true;
              btn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
              try {
                var res = await fetch('/api/contact.php', { method: 'POST', body: fd });
                var text = await res.text();
                if (res.ok && text.includes('ok')) {
                  document.getElementById('formSuccess').style.display = 'block';
                  document.getElementById('formError').style.display = 'none';
                  this.reset();
                  setTimeout(function() {
                    document.getElementById('formSuccess').style.display = 'none';
                  }, 6000);
                } else {
                  throw new Error(text);
                }
              } catch(err) {
                document.getElementById('formError').style.display = 'block';
                document.getElementById('formSuccess').style.display = 'none';
              }
              btn.disabled = false;
              btn.innerHTML = orig;
            });
          `
        }}
      />
    </Layout>
  )
}
