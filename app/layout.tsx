import type { Metadata } from 'next'
import { IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'
import 'sileo/styles.css'
import { TopProgressBar } from './components/TopProgressBar'
import { SmoothScrolling } from './components/SmoothScrolling'
import GoogleAnalytics from './components/GoogleAnalytics'
import WhatsAppWidget from './components/WhatsAppWidget'
import { ToastProvider } from './components/ui/toast'

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-sans',
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-mono',
})

export const metadata: Metadata = {
  title: 'OnePath Lab | Best Pathology Lab Software & Cloud LIS Software in India',
  description: "India's cloud Pathology Lab Software & Laboratory Information System (LIS/LIMS) for diagnostic centres. Bi-directional analyzer interfacing (200+ models), barcode sample tracking, billing, ABDM/ABHA M1 integration, NABL audit trails, and automated WhatsApp PDF reports from ₹499/month.",
  keywords: [
    'pathology lab software',
    'pathology laboratory software',
    'diagnostic lab software',
    'diagnostic centre software',
    'LIS software India',
    'LIMS software India',
    'laboratory information system',
    'cloud based pathology software',
    'best pathology lab software in India',
    'pathology billing software',
    'pathology software with WhatsApp integration',
    'pathology software with barcode',
    'ABDM compliant laboratory software India',
    'NABL compliant LIS software India',
    'pathology lab software price in India',
    'LIS software free trial'
  ],
  authors: [{ name: 'OnePath Lab Technologies' }],
  creator: 'OnePath Lab',
  publisher: 'OnePath Lab',
  metadataBase: new URL('https://onepathlab.com'),
  alternates: {
    canonical: 'https://onepathlab.com',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'OnePath Lab | Cloud LIS & Pathology Lab Software in India',
    description: 'Automate analyzer interfacing across 200+ models, sync records via ABDM/ABHA, and deliver QR-verified PDF reports on WhatsApp. Trusted by 200+ labs.',
    url: 'https://onepathlab.com',
    siteName: 'OnePath Lab',
    images: [
      {
        url: '/logo.png',
        width: 532,
        height: 462,
        alt: 'OnePath Lab LIS',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OnePath Lab | Cloud LIS & Pathology Lab Software in India',
    description: 'Cloud LIS with bi-directional machine interfacing, ABDM M1 certification, dual AI interpretation, and instant WhatsApp reports.',
    images: ['/logo.png'],
    creator: '@OnePathLab',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://onepathlab.com/#software',
      name: 'OnePath Lab LIS',
      operatingSystem: 'Cloud, Web, Windows, Android, iOS',
      applicationCategory: 'HealthCareApplication',
      applicationSubCategory: 'Laboratory Information System (LIS)',
      description: 'Cloud Pathology Lab Software and Laboratory Information System (LIS/LIMS) for Indian diagnostic centres with analyzer interfacing, barcode tracking, billing, and ABDM integration.',
      url: 'https://onepathlab.com',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'INR',
        description: '7-Day Full Feature Free Trial'
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.9',
        ratingCount: '248',
        bestRating: '5',
        worstRating: '1'
      },
      featureList: [
        'Bi-directional Machine Interfacing for 200+ Analyzers (ASTM/HL7)',
        'Govt. of India ABDM / ABHA M1 & HFR Certified with DHIS Cash Incentives',
        'Dual AI Clinical Copilot with Auto-Interpretation & Delta Checks',
        'Instant WhatsApp PDF Reports with Doctor Digital Signature & Verification QR',
        'Multi-Branch & B2B Franchise Prepaid Wallet with Deduct-and-Print',
        'Dynamic Multi-Tier Rate Lists & Doctor Referral Commission Tracking',
        'NABL ISO 15189 Quality Control, Sample Barcoding & Full Audit Trails'
      ]
    },
    {
      '@type': 'Organization',
      '@id': 'https://onepathlab.com/#organization',
      name: 'OnePath Lab',
      url: 'https://onepathlab.com',
      logo: 'https://onepathlab.com/logo.png',
      sameAs: [
        'https://www.linkedin.com/company/cocodestudio',
        'https://www.instagram.com/cocodestudio/',
        'https://x.com/OnePathLab'
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+91-9045757272',
        contactType: 'customer support',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi']
      }
    }
  ]
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${ibmPlexSans.variable} ${ibmPlexMono.variable}`}>
      <head>
        <meta name="google-adsense-account" content="ca-pub-3071851906714660" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3071851906714660"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <GoogleAnalytics />
        <TopProgressBar />
        <ToastProvider>
          <SmoothScrolling>
            {children}
          </SmoothScrolling>
        </ToastProvider>
        <WhatsAppWidget />
      </body>
    </html>
  )
}
