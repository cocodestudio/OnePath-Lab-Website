import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Best LIS & LIMS Software in India | Pathology Laboratory Management System - OnePath Lab',
  description:
    'OnePath Lab is India’s cloud Laboratory Information System (LIS/LIMS) for clinical pathology labs, diagnostic centres, and hospital chains. Features bi-directional analyzer interfacing (ASTM/HL7), barcode sample tracking, WhatsApp report delivery, NABL ISO 15189 audit trails, and lab billing.',
  keywords: [
    'LIS software',
    'LIS software India',
    'LIMS software India',
    'best LIS software in India',
    'best pathology lab software in India',
    'laboratory information system',
    'diagnostic centre software',
    'pathology laboratory software',
    'pathology report generation software',
    'clinical laboratory software',
    'NABL compliant LIS software India',
    'ASTM HL7 analyzer interfacing',
    'blood test lab software',
    'pathology billing software',
    'laboratory dashboard and analytics software',
  ],
  alternates: {
    canonical: 'https://onepathlab.com/lis-software',
  },
  openGraph: {
    title: 'OnePath Lab | #1 AI-Powered Pathology Laboratory Information System (LIS)',
    description:
      'Supercharge your pathology laboratory with seamless machine interfacing, instant QR reports, NABL compliance, and smart billing. Start free trial today.',
    url: 'https://onepathlab.com/lis-software',
    siteName: 'OnePath Lab LIS',
    images: [
      {
        url: 'https://onepathlab.com/logo.png',
        width: 1200,
        height: 630,
        alt: 'OnePath Lab LIS Software Platform',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OnePath Lab LIS | Best Pathology Lab Software',
    description:
      'India’s top-rated Laboratory Information System (LIS) with automated machine interfacing and smart WhatsApp reports.',
    images: ['https://onepathlab.com/logo.png'],
  },
}

export default function LisSoftwareLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://onepathlab.com' },
          { '@type': 'ListItem', position: 2, name: 'LIS Software India', item: 'https://onepathlab.com/lis-software' },
        ],
      },
      {
        '@type': 'SoftwareApplication',
        name: 'OnePath Lab LIS',
        operatingSystem: 'Cloud, Web, Windows, macOS, Linux, Android, iOS',
        applicationCategory: 'HealthApplication, BusinessApplication',
        softwareVersion: '3.4.0',
        description:
          'Cloud Laboratory Information System (LIS/LIMS) for Indian diagnostic pathology labs, collection centres, and hospital networks.',
        url: 'https://onepathlab.com/lis-software',
        offers: {
          '@type': 'Offer',
          price: '3999',
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.9',
          reviewCount: '412',
          bestRating: '5',
        },
        publisher: {
          '@type': 'Organization',
          name: 'OnePath Lab Technologies',
          url: 'https://onepathlab.com',
          logo: 'https://onepathlab.com/logo.png',
        },
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  )
}
