import { useEffect } from 'react'
import Head from 'next/head'
import Navbar from './Navbar'
import Footer from './Footer'
import WhatsAppFloat from './WhatsAppFloat'
import BackToTop from './BackToTop'

export default function Layout({ children, title, description }) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!els.length || !('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('visible'))
      return
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    els.forEach(el => observer.observe(el))
  }, [])

  return (
    <>
      <Head>
        <title>{title || 'DECL – Developex Engineering & Construction Pvt Ltd'}</title>
        <meta name="description" content={description || 'DECL delivers turnkey construction, heavy civil engineering, and professional facility management across Pakistan.'} />
      </Head>
      <Navbar />
      <main style={{ marginTop: 80 }}>{children}</main>
      <Footer />
      <WhatsAppFloat />
      <BackToTop />
    </>
  )
}
