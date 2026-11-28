import type { Metadata } from 'next'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ContactFaq from './ContactFaq'
import { PageHero, SectionHeader } from '../components/PagePrimitives'
import { Mail, Phone, MapPin, MessageCircle, Clock, Check, Headphones, Settings, UserCog } from 'lucide-react'

export const metadata: Metadata = {
    title: 'Contact Sales & 24/7 Technical Support | OnePath Lab LIS',
    description: 'Get in touch with OnePath Lab. Connect with our dedicated sales & clinical onboarding engineers via WhatsApp, call (+91 9045757272), or email. 24/7 emergency support for active diagnostic laboratories.',
    alternates: {
        canonical: 'https://onepathlab.com/contact',
    },
    openGraph: {
        title: 'Contact Sales & 24/7 Technical Support | OnePath Lab LIS',
        description: 'Connect with OnePath Lab sales and onboarding engineers. 24/7 support for clinical diagnostics and pathology labs across India.',
        url: 'https://onepathlab.com/contact',
        siteName: 'OnePath Lab',
        locale: 'en_IN',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Contact OnePath Lab | 24/7 LIS Software Support',
        description: 'Need onboarding or machine interfacing assistance? Talk to certified LIS specialists.',
    },
}

const contactCards = [
    {
        icon: <Phone size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: 'Sales enquiry',
        sub: 'Speak with onboarding specialists',
        lines: [{ text: '+91 9045757272', href: 'tel:+919045757272' }],
        note: 'Mon–Sat, 8 AM to 9 PM IST',
    },
    {
        icon: <Mail size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: 'Email support',
        sub: 'Replies within 2 hours',
        lines: [{ text: 'support@onepathlab.com', href: 'mailto:support@onepathlab.com' }],
        note: 'Billing, onboarding & machine queries',
    },
    {
        icon: <MapPin size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: 'Head office',
        sub: 'Ludhiana, Punjab',
        lines: [{ text: 'Street No 04, Tibba Road, Mayapuri Chowk, Ludhiana 141007' }],
        note: 'By appointment',
    },
    {
        icon: <Clock size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: 'Support hours',
        sub: 'Engineering coverage',
        lines: [{ text: 'Mon–Sat: 8 AM – 9 PM · Sun: 10 AM – 6 PM' }],
        note: '24×7 emergency line for active labs',
    },
]

const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'OnePath Lab Contact & Support',
    url: 'https://onepathlab.com/contact',
    mainEntity: {
        '@type': 'Organization',
        name: 'OnePath Lab',
        url: 'https://onepathlab.com',
        contactPoint: [
            {
                '@type': 'ContactPoint',
                telephone: '+91-9045757272',
                contactType: 'sales',
                areaServed: 'IN',
                availableLanguage: ['English', 'Hindi'],
            },
            {
                '@type': 'ContactPoint',
                telephone: '+91-9045757272',
                contactType: 'technical support',
                areaServed: 'IN',
                availableLanguage: ['English', 'Hindi'],
            },
        ],
    },
}

export default function ContactSupport() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <Navbar />
            <main id="main-content" tabIndex={-1} style={{ background: 'var(--bg-page)', minHeight: '100vh' }}>
                <PageHero
                    eyebrow="Sales & clinical support"
                    title="Direct help from LIS and interfacing engineers"
                    subtitle="Whether you need a live demo, database migration from legacy software, or remote analyzer bridging, our team responds directly."
                />

                {/* Contact Cards */}
                <section style={{ paddingBottom: 64 }}>
                    <div className="site-container">
                        <div className="contact-cards-grid">
                            {contactCards.map((c) => (
                                <div key={c.title} className="surface-card">
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                                        <span style={{
                                            width: 36,
                                            height: 36,
                                            borderRadius: 8,
                                            background: 'var(--bg-raised)',
                                            color: 'var(--brand-navy)',
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            flexShrink: 0,
                                        }}>
                                            {c.icon}
                                        </span>
                                        <div>
                                            <div style={{ fontSize: 15, fontWeight: 500, color: 'var(--text-primary)' }}>{c.title}</div>
                                            <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{c.sub}</div>
                                        </div>
                                    </div>

                                    {c.lines.map((line) =>
                                        'href' in line && line.href ? (
                                            <a
                                                key={line.text}
                                                href={line.href}
                                                className="tabular-nums"
                                                style={{
                                                    display: 'block',
                                                    fontSize: 14.5,
                                                    fontWeight: 500,
                                                    color: 'var(--accent-ink)',
                                                    textDecoration: 'none',
                                                    marginBottom: 6,
                                                    wordBreak: 'break-word',
                                                }}
                                            >
                                                {line.text}
                                            </a>
                                        ) : (
                                            <div
                                                key={line.text}
                                                style={{
                                                    fontSize: 14,
                                                    fontWeight: 500,
                                                    color: 'var(--text-primary)',
                                                    marginBottom: 6,
                                                    lineHeight: 1.5,
                                                }}
                                            >
                                                {line.text}
                                            </div>
                                        )
                                    )}
                                    <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{c.note}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Immediate WhatsApp + Support Escalation */}
                <section className="section-band-white">
                    <div className="site-container">
                        <div className="contact-split-grid">
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                                <SectionHeader
                                    title="Need immediate assistance"
                                    subtitle="Message our official WhatsApp desk for demos, analyzer compatibility checks, or data export questions."
                                    maxWidth={480}
                                />

                                <a
                                    href="https://wa.me/919045757272?text=Hi%2C%20I%20want%20to%20know%20more%20about%20OnePath%20Lab%20software"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn-primary"
                                    style={{ width: 'fit-content' }}
                                >
                                    <MessageCircle size={16} strokeWidth={1.5} aria-hidden="true" />
                                    <span>Chat with sales / support</span>
                                </a>

                                <div className="surface-card" style={{ background: 'var(--bg-page)', marginTop: 8 }}>
                                    <div style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 14 }}>
                                        Service commitments
                                    </div>
                                    <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                                        {[
                                            'Free onboarding & zero-loss data migration',
                                            'Dedicated onboarding engineer during launch',
                                            'No long-term lock-in contracts',
                                            'Under 15-minute response SLA on active channels',
                                            'Staff training sessions for reception & technicians',
                                        ].map((pt) => (
                                            <li key={pt} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14, color: 'var(--text-secondary)' }}>
                                                <Check size={15} strokeWidth={1.75} style={{ color: 'var(--positive)', marginTop: 3, flexShrink: 0 }} aria-hidden="true" />
                                                <span>{pt}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <div className="surface-card" style={{ padding: 28 }}>
                                <h2 style={{ fontSize: 20, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 6 }}>
                                    Three-tier support escalation
                                </h2>
                                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6, margin: '0 0 24px' }}>
                                    Structured engineering escalation so day-to-day queries and hardware issues resolve quickly.
                                </p>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                                    {[
                                        {
                                            icon: <Headphones size={18} strokeWidth={1.5} aria-hidden="true" />,
                                            title: 'L1 Helpdesk & training',
                                            sla: '< 15 min SLA',
                                            desc: 'Daily operational queries, letterhead layout adjustments, billing questions, and staff walkthroughs.',
                                        },
                                        {
                                            icon: <Settings size={18} strokeWidth={1.5} aria-hidden="true" />,
                                            title: 'L2 Clinical engineering',
                                            sla: '< 2 hr SLA',
                                            desc: 'Analyzer interfacing setup, ASTM/HL7 bridge configuration, API integrations, and database imports.',
                                        },
                                        {
                                            icon: <UserCog size={18} strokeWidth={1.5} aria-hidden="true" />,
                                            title: 'L3 Account management',
                                            sla: 'Direct line',
                                            desc: 'Multi-branch expansion, custom workflow requirements, enterprise contracts, and renewal planning.',
                                        },
                                    ].map((tier, idx) => (
                                        <div
                                            key={tier.title}
                                            style={{
                                                display: 'flex',
                                                gap: 14,
                                                paddingTop: idx > 0 ? 20 : 0,
                                                borderTop: idx > 0 ? '1px solid var(--border-hairline)' : 'none',
                                            }}
                                        >
                                            <span style={{
                                                width: 36,
                                                height: 36,
                                                borderRadius: 8,
                                                background: 'var(--bg-raised)',
                                                color: 'var(--brand-navy)',
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                flexShrink: 0,
                                            }}>
                                                {tier.icon}
                                            </span>
                                            <div style={{ flex: 1 }}>
                                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 4, flexWrap: 'wrap' }}>
                                                    <h3 style={{ fontSize: 15.5, fontWeight: 500, color: 'var(--text-primary)' }}>{tier.title}</h3>
                                                    <span className="font-mono-meta" style={{ fontSize: 12, color: 'var(--accent-ink)', background: 'var(--accent-tint)', padding: '2px 8px', borderRadius: 6 }}>
                                                        {tier.sla}
                                                    </span>
                                                </div>
                                                <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>{tier.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <ContactFaq />
            </main>
            <Footer />

            <style>{`
                .contact-cards-grid {
                    display: grid;
                    grid-template-columns: repeat(4, minmax(0, 1fr));
                    gap: 16px;
                }
                .contact-split-grid {
                    display: grid;
                    grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.25fr);
                    gap: 40px;
                    align-items: start;
                }
                @media (max-width: 980px) {
                    .contact-cards-grid {
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                    }
                    .contact-split-grid {
                        grid-template-columns: 1fr;
                    }
                }
                @media (max-width: 560px) {
                    .contact-cards-grid {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>
        </>
    )
}
