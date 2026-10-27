import Layout from '../components/Layout'
import Link from 'next/link'

const SITE_URL = 'https://www.decl.com.pk'

export default function Privacy() {
  return (
    <Layout
      title="Privacy Policy – DECL | Developex Engineering & Construction (Pvt) Ltd"
      description="Privacy Policy for Developex Engineering & Construction (Private) Limited. Learn how DECL collects, uses, and protects your personal data."
      canonicalUrl={SITE_URL + '/privacy/'}
      ogImage="/media/hero-services.jpg"
      ogType="website"
      breadcrumbs={[
        { name: 'Home', url: SITE_URL + '/' },
        { name: 'Privacy Policy', url: SITE_URL + '/privacy/' },
      ]}
    >
      <section className="page-hero">
        <div className="page-hero-bg page-hero-privacy"></div>
        <div className="page-hero-overlay"></div>
        <div className="page-hero-inner">
          <div className="page-hero-breadcrumb">
            <Link href="/">Home</Link> / <span>Privacy Policy</span>
          </div>
          <h1 className="page-hero-title">Privacy <span className="accent">Policy</span></h1>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="content-inner">
            <h2>Information We Collect</h2>
            <p>When you contact us through our website forms, we collect the information you provide — including your name, email address, phone number, and project details. This information is used solely to respond to your inquiries and provide our services.</p>

            <h2>How We Use Your Information</h2>
            <p>We use the information you provide to:</p>
            <ul>
              <li>Respond to your inquiries and project requests</li>
              <li>Send relevant information about our services</li>
              <li>Improve our website and service offerings</li>
              <li>Comply with legal obligations</li>
            </ul>

            <h2>Data Protection</h2>
            <p>We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. Your data is stored securely and access is restricted to authorized personnel only.</p>

            <h2>Third-Party Sharing</h2>
            <p>We do not sell, trade, or rent your personal information to third parties. We may share data with trusted service providers who assist us in operating our website and conducting business, provided they agree to keep your information confidential.</p>

            <h2>Cookies</h2>
            <p>Our website may use cookies to enhance your browsing experience. You can choose to disable cookies through your browser settings, though this may affect certain functionality of the site.</p>

            <h2>Your Rights</h2>
            <p>You have the right to request access to, correction of, or deletion of your personal data held by us. To exercise these rights, please contact us at declpk@gmail.com.</p>

            <h2>Contact Us</h2>
            <p>If you have any questions about this Privacy Policy, please contact us at declpk@gmail.com or call +92 42 37180101.</p>
          </div>
        </div>
      </section>
    </Layout>
  )
}
