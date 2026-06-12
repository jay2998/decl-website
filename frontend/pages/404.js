import Layout from '../components/Layout'
import Link from 'next/link'

export default function Custom404() {
  return (
    <Layout title="Page Not Found – DECL">
      <style>{`
        .notfound {
          min-height: 80vh;
          display: flex; align-items: center; justify-content: center;
          text-align: center; padding: 48px 24px;
        }
        .notfound-inner { max-width: 480px; }
        .notfound-code {
          font-family: 'Barlow', sans-serif;
          font-size: 120px; font-weight: 800; line-height: 1;
          color: var(--navy); margin-bottom: 8px;
        }
        .notfound-code span { color: var(--amber); }
        .notfound-title {
          font-family: 'Barlow', sans-serif;
          font-size: 28px; font-weight: 700; color: var(--navy);
          margin-bottom: 12px;
        }
        .notfound-desc {
          font-size: 15px; color: var(--text-muted);
          line-height: 1.7; margin-bottom: 32px;
        }
        .notfound-actions { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }
        @media (max-width: 540px) {
          .notfound-code { font-size: 80px; }
        }
      `}</style>

      <section className="notfound">
        <div className="notfound-inner">
          <div className="notfound-code">4<span>0</span>4</div>
          <div className="notfound-title">Page Not Found</div>
          <p className="notfound-desc">The page you are looking for doesn't exist or has been moved. Let's get you back on track.</p>
          <div className="notfound-actions">
            <Link href="/" className="btn-primary">Back to Home</Link>
            <Link href="/contact" className="btn-secondary">Contact Us</Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}
