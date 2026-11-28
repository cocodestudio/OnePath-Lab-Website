import React from 'react'
import Link from 'next/link'
import { ArrowRight, Phone, MessageCircle } from 'lucide-react'

export interface MetricItem {
    metric: string
    label: string
    detail: string
}

export interface FaqEntry {
    q: string
    a: string
}

export function PageHero({
    eyebrow,
    title,
    subtitle,
    metrics,
    actions,
    badges,
}: {
    eyebrow: string
    title: React.ReactNode
    subtitle: string
    metrics?: MetricItem[]
    actions?: React.ReactNode
    badges?: string[]
}) {
    return (
        <section className="page-hero-section">
            <div className="site-container">
                <div style={{ maxWidth: 1020 }}>
                    <div className="eyebrow-row" style={{ marginBottom: 20 }}>
                        <span className="status-dot" aria-hidden="true" />
                        <span>{eyebrow}</span>
                    </div>

                    <h1 style={{
                        fontSize: 'clamp(34px, 4.8vw, 52px)',
                        fontWeight: 500,
                        lineHeight: 1.08,
                        letterSpacing: '-0.025em',
                        color: 'var(--text-primary)',
                        marginBottom: 20,
                    }}>
                        {title}
                    </h1>

                    <p style={{
                        fontSize: 'clamp(16px, 1.8vw, 18px)',
                        lineHeight: 1.6,
                        color: 'var(--text-secondary)',
                        maxWidth: '48rem',
                        margin: 0,
                    }}>
                        {subtitle}
                    </p>

                    {actions && (
                        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 28 }}>
                            {actions}
                        </div>
                    )}

                    {badges && badges.length > 0 && (
                        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 24 }}>
                            {badges.map((badge) => (
                                <span key={badge} className="font-mono-meta" style={{
                                    fontSize: 12.5,
                                    color: 'var(--text-muted)',
                                }}>
                                    {badge}
                                </span>
                            ))}
                        </div>
                    )}
                </div>

                {metrics && metrics.length > 0 && (
                    <div className="page-metrics-grid">
                        {metrics.map((m) => (
                            <div key={m.label} className="page-metric-cell">
                                <div className="tabular-nums" style={{
                                    fontSize: 28,
                                    fontWeight: 500,
                                    color: 'var(--text-primary)',
                                    letterSpacing: '-0.02em',
                                    lineHeight: 1.1,
                                    marginBottom: 8,
                                }}>
                                    {m.metric}
                                </div>
                                <div style={{
                                    fontSize: 13.5,
                                    fontWeight: 500,
                                    color: 'var(--accent-ink)',
                                    marginBottom: 4,
                                }}>
                                    {m.label}
                                </div>
                                <div style={{
                                    fontSize: 13,
                                    color: 'var(--text-muted)',
                                    lineHeight: 1.5,
                                }}>
                                    {m.detail}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <style>{`
                .page-hero-section {
                    padding: 108px 0 64px;
                    background: var(--bg-page);
                }
                .page-metrics-grid {
                    margin-top: 48px;
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    background: var(--bg-surface);
                    border: 1px solid var(--border-hairline);
                    border-radius: 14px;
                    overflow: hidden;
                    box-shadow: var(--shadow-sm);
                }
                .page-metric-cell {
                    padding: 24px;
                    border-right: 1px solid var(--border-hairline);
                }
                .page-metric-cell:last-child {
                    border-right: none;
                }
                @media (max-width: 960px) {
                    .page-metrics-grid {
                        grid-template-columns: repeat(2, 1fr);
                    }
                    .page-metric-cell {
                        border-bottom: 1px solid var(--border-hairline);
                    }
                    .page-metric-cell:nth-child(2n) {
                        border-right: none;
                    }
                    .page-metric-cell:nth-child(n+3) {
                        border-bottom: none;
                    }
                }
                @media (max-width: 560px) {
                    .page-hero-section {
                        padding: 88px 0 48px;
                    }
                    .page-metrics-grid {
                        grid-template-columns: 1fr;
                    }
                    .page-metric-cell {
                        border-right: none;
                        border-bottom: 1px solid var(--border-hairline);
                    }
                    .page-metric-cell:last-child {
                        border-bottom: none;
                    }
                }
            `}</style>
        </section>
    )
}

export function SectionHeader({
    eyebrow,
    title,
    subtitle,
    maxWidth = 640,
}: {
    eyebrow?: string
    title: string
    subtitle?: string
    maxWidth?: number
}) {
    return (
        <div style={{ maxWidth, marginBottom: 40 }}>
            {eyebrow && (
                <div className="eyebrow-row" style={{ marginBottom: 16 }}>
                    <span className="status-dot" aria-hidden="true" />
                    <span>{eyebrow}</span>
                </div>
            )}
            <h2 style={{
                fontSize: 'clamp(26px, 3.2vw, 36px)',
                fontWeight: 500,
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
                color: 'var(--text-primary)',
                marginBottom: subtitle ? 12 : 0,
            }}>
                {title}
            </h2>
            {subtitle && (
                <p style={{
                    fontSize: 16,
                    lineHeight: 1.6,
                    color: 'var(--text-secondary)',
                    margin: 0,
                }}>
                    {subtitle}
                </p>
            )}
        </div>
    )
}

export function FaqSection({
    title,
    eyebrow,
    faqs,
    alternate = false,
}: {
    title: string
    eyebrow?: string
    faqs: FaqEntry[]
    alternate?: boolean
}) {
    return (
        <section className={alternate ? 'section-band' : 'section-band-white'}>
            <div className="site-container">
                <div className="prim-faq-layout">
                    <div>
                        <SectionHeader eyebrow={eyebrow} title={title} maxWidth={540} />
                    </div>
                    <div className="faq-list">
                        {faqs.map((faq, idx) => (
                            <details key={faq.q} className="faq-item" open={idx === 0}>
                                <summary>{faq.q}</summary>
                                <div className="faq-answer">{faq.a}</div>
                            </details>
                        ))}
                    </div>
                </div>
            </div>
            <style>{`
                .prim-faq-layout {
                    display: grid;
                    grid-template-columns: minmax(260px, 0.72fr) minmax(0, 1.38fr);
                    gap: 48px;
                    align-items: start;
                }
                @media (max-width: 960px) {
                    .prim-faq-layout {
                        grid-template-columns: 1fr;
                        gap: 8px;
                    }
                }
            `}</style>
        </section>
    )
}

export function BottomCtaBand({
    title,
    subtitle,
    primaryLabel = 'Start 7-day free trial',
    primaryHref = '/trial',
    secondaryType = 'phone',
    secondaryLabel = 'Call +91 9045757272',
    secondaryHref = 'tel:+919045757272',
}: {
    title: string
    subtitle: string
    primaryLabel?: string
    primaryHref?: string
    secondaryType?: 'phone' | 'whatsapp' | 'link'
    secondaryLabel?: string
    secondaryHref?: string
}) {
    const isExternalPrimary = primaryHref.startsWith('http')
    const isExternalSecondary = secondaryHref.startsWith('http')

    return (
        <section className="section-band-ink">
            <div className="site-container" style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 32,
            }}>
                <div style={{ maxWidth: 740 }}>
                    <h2 style={{
                        fontSize: 'clamp(26px, 3.4vw, 36px)',
                        fontWeight: 500,
                        lineHeight: 1.15,
                        color: 'var(--text-on-ink)',
                        marginBottom: 12,
                    }}>
                        {title}
                    </h2>
                    <p style={{
                        fontSize: 16,
                        lineHeight: 1.6,
                        color: 'var(--text-on-ink-secondary)',
                        margin: 0,
                    }}>
                        {subtitle}
                    </p>
                </div>

                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                    {isExternalPrimary ? (
                        <a href={primaryHref} target="_blank" rel="noreferrer" className="btn-ink-primary">
                            <span>{primaryLabel}</span>
                            <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                        </a>
                    ) : (
                        <Link href={primaryHref} className="btn-ink-primary">
                            <span>{primaryLabel}</span>
                            <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                        </Link>
                    )}

                    {secondaryType === 'whatsapp' ? (
                        <a href={secondaryHref} target="_blank" rel="noreferrer" className="btn-ink-secondary">
                            <MessageCircle size={16} strokeWidth={1.5} aria-hidden="true" />
                            <span>{secondaryLabel}</span>
                        </a>
                    ) : secondaryType === 'phone' ? (
                        <a href={secondaryHref} className="btn-ink-secondary tabular-nums">
                            <Phone size={16} strokeWidth={1.5} aria-hidden="true" />
                            <span>{secondaryLabel}</span>
                        </a>
                    ) : isExternalSecondary ? (
                        <a href={secondaryHref} target="_blank" rel="noreferrer" className="btn-ink-secondary">
                            <span>{secondaryLabel}</span>
                        </a>
                    ) : (
                        <Link href={secondaryHref} className="btn-ink-secondary">
                            <span>{secondaryLabel}</span>
                        </Link>
                    )}
                </div>
            </div>
        </section>
    )
}
