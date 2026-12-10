import type { Metadata } from 'next'

export const SITE_URL = 'https://onepathlab.com'

export interface SeoFaqItem {
    q: string
    a: string
}

export interface BreadcrumbItem {
    name: string
    path: string
}

/**
 * Build consistent Next.js Metadata for OnePath Lab SEO landing pages.
 */
export function buildSeoMetadata({
    title,
    description,
    path,
    keywords,
    ogTitle,
    ogDescription,
}: {
    title: string
    description: string
    path: string
    keywords: string[]
    ogTitle?: string
    ogDescription?: string
}): Metadata {
    const canonical = `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
    return {
        title,
        description,
        keywords,
        alternates: {
            canonical,
        },
        openGraph: {
            title: ogTitle ?? title,
            description: ogDescription ?? description,
            url: canonical,
            siteName: 'OnePath Lab LIS',
            images: [
                {
                    url: `${SITE_URL}/logo.png`,
                    width: 532,
                    height: 462,
                    alt: 'OnePath Lab Pathology Software',
                },
            ],
            locale: 'en_IN',
            type: 'website',
        },
        twitter: {
            card: 'summary_large_image',
            title: ogTitle ?? title,
            description: ogDescription ?? description,
            images: [`${SITE_URL}/logo.png`],
            creator: '@OnePathLab',
        },
    }
}

/**
 * Build JSON-LD graph with BreadcrumbList, WebPage, and FAQPage nodes.
 */
export function buildSeoPageJsonLd({
    pageTitle,
    pageDescription,
    path,
    breadcrumbs,
    faqs,
}: {
    pageTitle: string
    pageDescription: string
    path: string
    breadcrumbs: BreadcrumbItem[]
    faqs: SeoFaqItem[]
}) {
    const pageUrl = `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'BreadcrumbList',
                itemListElement: breadcrumbs.map((b, idx) => ({
                    '@type': 'ListItem',
                    position: idx + 1,
                    name: b.name,
                    item: `${SITE_URL}${b.path === '/' ? '' : b.path}`,
                })),
            },
            {
                '@type': 'WebPage',
                name: pageTitle,
                description: pageDescription,
                url: pageUrl,
                inLanguage: 'en-IN',
                isPartOf: { '@id': `${SITE_URL}/#website` },
                about: { '@id': `${SITE_URL}/#software` },
            },
            {
                '@type': 'FAQPage',
                mainEntity: faqs.map((f) => ({
                    '@type': 'Question',
                    name: f.q,
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: f.a,
                    },
                })),
            },
        ],
    }
}
