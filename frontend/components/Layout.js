import { useEffect } from 'react'
import Head from 'next/head'
import Navbar from './Navbar'
import Footer from './Footer'
import WhatsAppFloat from './WhatsAppFloat'
import BackToTop from './BackToTop'

const SITE_URL = 'https://www.decl.com.pk'
const SITE_NAME = 'DECL – Developex Engineering & Construction (Pvt) Ltd'
const DEFAULT_OG_IMAGE = '/media/LogoDECL.png'

export default function Layout({
  children,
  title,
  description,
  canonicalUrl,
  ogImage,
  ogType = 'website',
  breadcrumbs,
  structuredData = [],
}) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!els.length || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('visible'))
      return
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    els.forEach((el) => observer.observe(el))
  }, [])

  const pageTitle = title || SITE_NAME
  const pageDesc =
    description || 'DECL delivers turnkey construction, heavy civil engineering, and professional facility management across Pakistan.'
  const canonical = canonicalUrl || SITE_URL + '/'
  const ogImg = ogImage || DEFAULT_OG_IMAGE

  // Organization structured data
  const organizationData = {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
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
      postalCode: '',
      addressCountry: 'PK',
    },
    openingHours: 'Mo-Fr 09:00-18:00',
    sameAs: ['https://wa.me/923377486486'],
  }

  // Breadcrumb structured data
  const breadcrumbData = breadcrumbs
    ? {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: crumb.name,
          item: crumb.url,
        })),
      }
    : null

  const allStructuredData = [
    organizationData,
    ...structuredData,
    breadcrumbData,
  ].filter(Boolean)

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <meta name="theme-color" content="#1e4a7a" />
        <link rel="canonical" href={canonical} />

        {/* Open Graph */}
        <meta property="og:site_name" content="DECL" />
        <meta property="og:type" content={ogType} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={ogImg} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="en_PK" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDesc} />
        <meta name="twitter:image" content={ogImg} />

        {/* JSON-LD structured data */}
        {allStructuredData.map((data, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
          />
        ))}
      </Head>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <WhatsAppFloat />
      <BackToTop />
    </>
  )
}
