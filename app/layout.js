import '@fontsource-variable/newsreader/wght.css'
import '@fontsource-variable/newsreader/wght-italic.css'
import '@/css/tailwind.css'
import { ThemeProvider } from '@/components/ThemeProviderClient'
import LayoutWrapper from '@/components/LayoutWrapper'
import Script from 'next/script'
import siteMetadata from '@/data/siteMetadata'

export const metadata = {
  title: siteMetadata.title,
  description: siteMetadata.description,
  metadataBase: new URL(siteMetadata.siteUrl),
  openGraph: {
    type: 'website',
    locale: siteMetadata.locale || 'en_US',
    siteName: siteMetadata.title,
    images: [{ url: siteMetadata.socialBanner }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@shree_e30',
    images: [{ url: siteMetadata.socialBanner }],
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="apple-touch-icon" sizes="76x76" href="/static/favicons/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/static/favicons/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/static/favicons/favicon-16x16.png" />
        <link rel="manifest" href="/static/favicons/site.webmanifest" />
        <link rel="mask-icon" href="/static/favicons/safari-pinned-tab.svg" color="#5bbad5" />
        <meta name="msapplication-TileColor" content="#000000" />
        <meta
          name="google-site-verification"
          content="vKSVHMcjB0UHqDlUClBt58EHAMSlGsOLJTtR-Eoj_Wk"
        />
        <meta name="theme-color" content="#000000" />
        <link rel="alternate" type="application/rss+xml" href="/index.xml" />
        <Script
          data-goatcounter="https://shree.goatcounter.com/count"
          async
          src="//gc.zgo.at/count.js"
          strategy="afterInteractive"
        />
      </head>
      <body className="antialiased">
        <ThemeProvider attribute="class">
          <LayoutWrapper>{children}</LayoutWrapper>
        </ThemeProvider>
      </body>
    </html>
  )
}
