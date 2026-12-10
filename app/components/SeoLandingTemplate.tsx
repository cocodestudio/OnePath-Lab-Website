import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import Navbar from './Navbar'
import Footer from './Footer'
import {
    PageHero,
    SectionHeader,
    FaqSection,
    BottomCtaBand,
    type MetricItem,
    type FaqEntry,
} from './PagePrimitives'
import { buildSeoPageJsonLd } from '../lib/seo-schema'

export interface SeoProblemSolution {
    problem: string
    keywordFocus: string
    solution: string
}

export interface SeoCapabilityBlock {
    title: string
    description: string
    tag: string
}

export interface SeoRelatedLink {
    label: string
    href: string
    note: string
}

export interface SeoLandingPageConfig {
    slug: string
    breadcrumbName: string
    metaTitle: string
    metaDescription: string
    keywords: string[]
    eyebrow: string
    heroTitle: string
    heroSubtitle: string
    badges: string[]
    metrics: MetricItem[]
    problemsEyebrow: string
    problemsTitle: string
    problemsSubtitle: string
    problems: SeoProblemSolution[]
    capabilitiesEyebrow: string
    capabilitiesTitle: string
    capabilitiesSubtitle: string
    capabilities: SeoCapabilityBlock[]
    checklistTitle: string
    checklistSubtitle: string
    checklistItems: string[]
    relatedTitle: string
    relatedLinks: SeoRelatedLink[]
    faqEyebrow: string
    faqTitle: string
    faqs: FaqEntry[]
    ctaTitle: string
    ctaSubtitle: string
}

export default function SeoLandingTemplate({ page }: { page: SeoLandingPageConfig }) {
    const jsonLd = buildSeoPageJsonLd({
        pageTitle: page.metaTitle,
        pageDescription: page.metaDescription,
        path: page.slug,
        breadcrumbs: [
            { name: 'Home', path: '/' },
            { name: 'LIS Software', path: '/lis-software' },
            { name: page.breadcrumbName, path: page.slug },
        ],
        faqs: page.faqs,
    })

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Navbar />
            <main id="main-content" tabIndex={-1} style={{ background: 'var(--bg-page)', minHeight: '100vh' }}>
                <PageHero
                    eyebrow={page.eyebrow}
                    title={page.heroTitle}
                    subtitle={page.heroSubtitle}
                    badges={page.badges}
                    metrics={page.metrics}
                    actions={
                        <>
                            <Link href="/trial" className="btn-primary">
                                <span>Start 7-day free trial</span>
                                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                            </Link>
                            <Link href="/pricing" className="btn-secondary">
                                View pricing (from ₹499/mo)
                            </Link>
                        </>
                    }
                />

                {/* Operational Problems Solved */}
                <section className="section-band-white">
                    <div className="site-container">
                        <SectionHeader
                            eyebrow={page.problemsEyebrow}
                            title={page.problemsTitle}
                            subtitle={page.problemsSubtitle}
                            maxWidth={720}
                        />

                        <div className="seo-card-grid">
                            {page.problems.map((item) => (
                                <article key={item.problem} className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                                    <span className="font-mono-meta" style={{ fontSize: 12, color: 'var(--accent-ink)' }}>
                                        {item.keywordFocus}
                                    </span>
                                    <h3 style={{ fontSize: 17, fontWeight: 500, color: 'var(--text-primary)', margin: 0 }}>
                                        {item.problem}
                                    </h3>
                                    <p style={{ fontSize: 14, lineHeight: 1.65, color: 'var(--text-secondary)', margin: 0 }}>
                                        {item.solution}
                                    </p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Core Capabilities */}
                <section className="section-band">
                    <div className="site-container">
                        <SectionHeader
                            eyebrow={page.capabilitiesEyebrow}
                            title={page.capabilitiesTitle}
                            subtitle={page.capabilitiesSubtitle}
                            maxWidth={720}
                        />

                        <div className="seo-card-grid">
                            {page.capabilities.map((cap) => (
                                <article key={cap.title} className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                                    <span className="font-mono-meta" style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                                        {cap.tag}
                                    </span>
                                    <h3 style={{ fontSize: 17, fontWeight: 500, color: 'var(--text-primary)', margin: 0 }}>
                                        {cap.title}
                                    </h3>
                                    <p style={{ fontSize: 14, lineHeight: 1.65, color: 'var(--text-secondary)', margin: 0 }}>
                                        {cap.description}
                                    </p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Checklist + Related Internal Links */}
                <section className="section-band-white">
                    <div className="site-container">
                        <div className="seo-split-grid">
                            <div>
                                <SectionHeader
                                    eyebrow="Included workflow modules"
                                    title={page.checklistTitle}
                                    subtitle={page.checklistSubtitle}
                                    maxWidth={560}
                                />
                                <ul className="seo-checklist">
                                    {page.checklistItems.map((item) => (
                                        <li key={item} className="seo-check-row">
                                            <span className="seo-check-icon" aria-hidden="true">
                                                <Check size={14} strokeWidth={1.75} />
                                            </span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <aside className="surface-card" aria-label={page.relatedTitle}>
                                <h2 style={{ fontSize: 18, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 14 }}>
                                    {page.relatedTitle}
                                </h2>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                                    {page.relatedLinks.map((link) => (
                                        <Link key={link.href} href={link.href} className="seo-related-link">
                                            <div>
                                                <div style={{ fontSize: 14.5, fontWeight: 500, color: 'var(--text-primary)' }}>
                                                    {link.label}
                                                </div>
                                                <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>
                                                    {link.note}
                                                </div>
                                            </div>
                                            <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
                                        </Link>
                                    ))}
                                </div>
                            </aside>
                        </div>
                    </div>
                </section>

                <FaqSection
                    eyebrow={page.faqEyebrow}
                    title={page.faqTitle}
                    faqs={page.faqs}
                    alternate
                />

                <BottomCtaBand
                    title={page.ctaTitle}
                    subtitle={page.ctaSubtitle}
                    primaryLabel="Start 7-day free trial"
                    primaryHref="/trial"
                    secondaryType="phone"
                    secondaryLabel="Call +91 9045757272"
                    secondaryHref="tel:+919045757272"
                />
            </main>
            <Footer />

            <style>{`
                .seo-card-grid {
                    display: grid;
                    grid-template-columns: repeat(3, minmax(0, 1fr));
                    gap: 16px;
                }
                .seo-split-grid {
                    display: grid;
                    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
                    gap: 32px;
                    align-items: start;
                }
                .seo-checklist {
                    list-style: none;
                    margin: 0;
                    padding: 0;
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                }
                .seo-check-row {
                    display: flex;
                    align-items: flex-start;
                    gap: 10px;
                    font-size: 14.5px;
                    line-height: 1.55;
                    color: var(--text-primary);
                }
                .seo-check-icon {
                    width: 22px;
                    height: 22px;
                    border-radius: 6px;
                    background: var(--positive-bg);
                    color: var(--positive);
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                    margin-top: 2px;
                }
                .seo-related-link {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 12px;
                    padding: 12px 14px;
                    border-radius: 10px;
                    background: var(--bg-page);
                    border: 1px solid var(--border-hairline);
                    text-decoration: none;
                    color: var(--accent-ink);
                    transition: border-color 150ms var(--ease-out), background-color 150ms var(--ease-out);
                }
                .seo-related-link:hover {
                    border-color: var(--border-strong);
                    background: var(--bg-surface);
                }
                @media (max-width: 960px) {
                    .seo-card-grid {
                        grid-template-columns: 1fr;
                    }
                    .seo-split-grid {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>
        </>
    )
}
