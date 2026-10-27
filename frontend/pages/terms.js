import Layout from '../components/Layout'
import Link from 'next/link'

const SITE_URL = 'https://www.decl.com.pk'

export default function Terms() {
  return (
    <Layout
      title="Terms of Use – DECL | Developex Engineering & Construction (Pvt) Ltd"
      description="Terms of Use for Developex Engineering & Construction (Private) Limited. Read our terms and conditions for using the DECL website and services."
      canonicalUrl={SITE_URL + '/terms/'}
      ogImage="/media/hero-services.jpg"
      ogType="website"
      breadcrumbs={[
        { name: 'Home', url: SITE_URL + '/' },
        { name: 'Terms of Use', url: SITE_URL + '/terms/' },
      ]}
    >
      <section className="page-hero">
        <div className="page-hero-bg page-hero-terms"></div>
        <div className="page-hero-overlay"></div>
        <div className="page-hero-inner">
          <div className="page-hero-breadcrumb">
            <Link href="/">Home</Link> / <span>Terms of Use</span>
          </div>
          <h1 className="page-hero-title">Terms of <span className="accent">Use</span></h1>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="content-inner">
            <h2>Acceptance of Terms</h2>
            <p>By accessing and using this website, you accept and agree to be bound by these Terms of Use. If you do not agree with any part of these terms, you should not use our website.</p>

            <h2>Use of Content</h2>
            <p>All content on this website — including text, images, graphics, logos, and project descriptions — is the property of Developex Engineering & Construction (Private) Limited unless otherwise stated. You may not reproduce, distribute, or modify any content without prior written permission.</p>

            <h2>Accuracy of Information</h2>
            <p>We strive to ensure that all information on our website is accurate and up-to-date. However, we make no warranties regarding the completeness or accuracy of the content. Project details, timelines, and specifications are subject to change without notice.</p>

            <h2>Intellectual Property</h2>
            <p>All trademarks, service marks, and trade names displayed on this website are the property of DECL. Unauthorized use of any intellectual property is strictly prohibited.</p>

            <h2>Limitation of Liability</h2>
            <p>DECL shall not be liable for any direct, indirect, incidental, or consequential damages arising from your use of this website or reliance on any information provided herein.</p>

            <h2>External Links</h2>
            <p>Our website may contain links to third-party websites. We are not responsible for the content or practices of these external sites and encourage you to review their respective terms and policies.</p>

            <h2>Changes to Terms</h2>
            <p>We reserve the right to update these Terms of Use at any time. Changes will be posted on this page, and continued use of the website constitutes acceptance of the updated terms.</p>

            <h2>Contact</h2>
            <p>For questions about these Terms of Use, please contact us at declpk@gmail.com or call +92 42 37180101.</p>
          </div>
        </div>
      </section>
    </Layout>
  )
}
