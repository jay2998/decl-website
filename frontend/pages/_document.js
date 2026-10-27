import { Html, Head, Main, NextScript } from 'next/document'

const SITE_URL = 'https://www.decl.com.pk'
const DEFAULT_OG_IMAGE = '/media/hero-services.jpg'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="preconnect" href="https://cdnjs.cloudflare.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://www.decl.com.pk" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Barlow:wght@500;600;700;800&display=swap" rel="stylesheet" />

        {/* Dedicated 64px favicon */}
        <link rel="icon" type="image/png" sizes="64x64" href="/media/favicon.png" />
        <link rel="shortcut icon" type="image/png" href="/media/favicon.png" />
        <link rel="apple-touch-icon" sizes="64x64" href="/media/favicon.png" />

        {/* Global meta */}
        <meta name="author" content="Developex Engineering & Construction (Private) Limited" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta name="geo.region" content="PK-PB" />
        <meta name="geo.placename" content="Lahore" />
        <meta name="ICBM" content="31.5497, 74.3436" />

        {/* Open Graph defaults */}
        <meta property="og:site_name" content="DECL" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={SITE_URL + '/'} />
        <meta property="og:image" content={DEFAULT_OG_IMAGE} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="en_PK" />

        {/* Twitter defaults */}
        <meta name="twitter:card" content="summary_large_image" />

        {/* AI search crawlers — explicitly allowed */}
        <meta name="openai-gptbot" content="index, follow" />
        <meta name="anthropic-claude" content="index, follow" />
        <meta name="perplexity" content="index, follow" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
