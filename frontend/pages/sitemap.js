import Layout from '../components/Layout'
import Link from 'next/link'

export default function Sitemap() {
  return (
    <Layout
      title="Sitemap – DECL | Developex Engineering & Construction (Pvt) Ltd"
      description="Sitemap for DECL website."
    >
      <section className="page-hero">
        <div className="page-hero-bg"></div>
        <div className="page-hero-overlay"></div>
        <div className="page-hero-inner">
          <div className="page-hero-breadcrumb">
            <Link href="/">Home</Link> / <span>Sitemap</span>
          </div>
          <h1 className="page-hero-title">Site<span className="accent">map</span></h1>
        </div>
      </section>

      <section className="sitemap-section">
        <div className="container">
          <div className="sitemap-grid">
            <div className="sitemap-col">
              <h2>Main Pages</h2>
              <ul>
                <li><Link href="/"><i className="fa-solid fa-house"></i> Home</Link></li>
                <li><Link href="/services"><i className="fa-solid fa-building"></i> Services</Link></li>
                <li><Link href="/about"><i className="fa-solid fa-users"></i> About Us</Link></li>
                <li><Link href="/portfolio"><i className="fa-solid fa-briefcase"></i> Portfolio</Link></li>
                <li><Link href="/contact"><i className="fa-solid fa-envelope"></i> Contact Us</Link></li>
              </ul>
            </div>
            <div className="sitemap-col">
              <h2>Legal</h2>
              <ul>
                <li><Link href="/privacy"><i className="fa-solid fa-shield"></i> Privacy Policy</Link></li>
                <li><Link href="/terms"><i className="fa-solid fa-file-contract"></i> Terms of Use</Link></li>
                <li><Link href="/sitemap"><i className="fa-solid fa-sitemap"></i> Sitemap</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
