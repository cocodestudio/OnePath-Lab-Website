import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { PageHero } from '../components/PagePrimitives'
import { CreditCard, UserCheck, ShieldAlert, AlertTriangle, RefreshCw, Mail, FileText } from 'lucide-react'

const sections = [
    {
        icon: <FileText size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: '1. Acceptance of terms',
        content: [
            { head: 'Agreement to terms', body: 'By creating an account, accessing the OnePath Lab dashboard, or using any feature of our platform, you agree to be bound by these Terms and Conditions. If accepting on behalf of a company or institution, you confirm authority to do so.' },
            { head: 'Age and authorization', body: 'You must be at least 18 years old and legally authorized to operate a diagnostic laboratory under applicable Indian law (Clinical Establishments Act, 2010) to use our services.' },
            { head: 'Modifications', body: 'We may update these Terms and will notify account administrators via email at least 14 days before material changes take effect. Continued use after the effective date constitutes acceptance.' },
        ],
    },
    {
        icon: <UserCheck size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: '2. Account registration & responsibilities',
        content: [
            { head: 'Accurate information', body: 'You must provide accurate and current information during registration, including valid Clinical Establishment or NABL identifiers where applicable.' },
            { head: 'Account security', body: 'You are responsible for maintaining confidentiality of login credentials and must promptly notify support@onepathlab.com upon detecting unauthorized access.' },
            { head: 'User roles & access', body: 'Administrators manage staff permission levels and must promptly revoke access for departing personnel.' },
            { head: 'One account per lab center', body: 'Each physical laboratory location requires its own branch slot under a multi-center subscription.' },
        ],
    },
    {
        icon: <CreditCard size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: '3. Subscription, billing & payments',
        content: [
            { head: 'Subscription plans', body: 'OnePath Lab is offered on 6-month, annual, and custom multi-year enterprise plans published on the Pricing page and updated with 30 days’ notice.' },
            { head: 'Payment terms', body: 'Subscriptions are billed in advance via PayU India and licensed gateways. After 7 days of non-payment on renewal, accounts enter read-only mode, and after 30 days are suspended.' },
            { head: 'Refund policy', body: 'Annual plans are refundable within 7 days of initial paid start or renewal minus gateway transaction fees. Free trial accounts require no payment.' },
            { head: 'Taxes', body: 'Applicable GST (18%) is invoiced under Indian tax regulations, with GSTIN support for B2B tax invoices.' },
        ],
    },
    {
        icon: <ShieldAlert size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: '4. Data ownership, privacy & NABL compliance',
        content: [
            { head: 'Your data, your ownership', body: 'All patient records, test masters, templates, and financial ledgers remain your exclusive property. We claim zero ownership over laboratory data.' },
            { head: 'NABL alignment', body: 'Our QC module, TAT tracking, and audit trails align with ISO 15189:2022 documentation standards; formal accreditation remains the laboratory’s responsibility.' },
            { head: 'Data Processing Agreement', body: 'Accepting these Terms includes acceptance of our Data Processing Agreement governing personal health data under India’s DPDP Act, 2023.' },
            { head: 'Data backups', body: 'Automated backups run every 4 hours on AWS Mumbai infrastructure. In the event of platform failure, the latest snapshot is restored without charge.' },
        ],
    },
    {
        icon: <AlertTriangle size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: '5. Acceptable use & clinical responsibility',
        content: [
            { head: 'Permitted use', body: 'Licensed solely for registered diagnostic laboratories managing patient registration, analyzer ingestion, report authorization, billing, and QC.' },
            { head: 'Prohibited activities', body: 'You may not share credentials outside your organization, process tests for unlicensed entities, reverse-engineer or scrape platform services, or transmit unsolicited non-clinical spam.' },
            { head: 'AI decision support responsibility', body: 'AI-generated impressions are decision-support drafts only. Every diagnostic report must be reviewed and authorized by a qualified pathologist prior to patient release.' },
        ],
    },
    {
        icon: <RefreshCw size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: '6. Service availability, liability & termination',
        content: [
            { head: 'Uptime SLA', body: 'We target 99.9% monthly uptime outside scheduled off-peak maintenance windows (typically Sundays 2–5 AM IST).' },
            { head: 'Limitation of liability', body: 'Total aggregate liability shall not exceed subscription fees paid during the preceding 3 months.' },
            { head: 'Cancellation & retention', body: 'You may cancel anytime in Settings > Billing. Accounts remain active through the paid term, and data remains exportable for 30 days post-cancellation.' },
        ],
    },
    {
        icon: <FileText size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: '7. Digital services & third-party advertising (Google AdSense)',
        content: [
            { head: 'Public pages & digital notices', body: 'OnePath Lab public web pages may display relevant healthcare notices served via Google AdSense.' },
            { head: 'Health data confidentiality', body: 'Clinical test values, patient reports, and protected health information are strictly isolated and never accessible to advertising networks.' },
        ],
    },
    {
        icon: <FileText size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: '8. Governing law & dispute resolution',
        content: [
            { head: 'Applicable law', body: 'These Terms and Conditions are governed by and construed in accordance with the laws of India, including the Information Technology Act, 2000 and the DPDP Act, 2023.' },
            { head: 'Jurisdiction', body: 'Subject to amicable resolution via our support and grievance desk, disputes shall be subject to the exclusive jurisdiction of the competent courts in Ludhiana, Punjab.' },
        ],
    },
]

export default function TermsAndConditions() {
    return (
        <>
            <Navbar />
            <main id="main-content" tabIndex={-1} style={{ background: 'var(--bg-page)', minHeight: '100vh' }}>
                <PageHero
                    eyebrow="Last updated: June 2026"
                    title="Terms & conditions"
                    subtitle="Applies to all OnePath Lab accounts, diagnostic tenant workspaces, and subscriptions."
                    badges={['NABL aligned', 'DPDP Act compliant', 'ISO 27001 infrastructure']}
                />

                <section className="section-band-white" style={{ paddingTop: 48 }}>
                    <div className="site-container" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                        {/* Section Index */}
                        <nav aria-label="Terms sections" className="surface-card" style={{ background: 'var(--bg-page)', padding: 20 }}>
                            <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 12 }}>
                                Jump to section
                            </div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                                {sections.map((s, i) => (
                                    <a
                                        key={s.title}
                                        href={`#section-${i}`}
                                        style={{
                                            fontSize: 13,
                                            fontWeight: 500,
                                            color: 'var(--accent-ink)',
                                            background: 'var(--bg-surface)',
                                            border: '1px solid var(--border-hairline)',
                                            borderRadius: 6,
                                            padding: '5px 12px',
                                            textDecoration: 'none',
                                        }}
                                    >
                                        {s.title}
                                    </a>
                                ))}
                            </div>
                        </nav>

                        {/* Terms Sections */}
                        <div className="terms-sections-grid">
                        {sections.map((s, i) => (
                            <article key={s.title} id={`section-${i}`} className="surface-card" style={{ padding: 0, overflow: 'hidden', scrollMarginTop: 84 }}>
                                <div style={{
                                    padding: '20px 24px',
                                    borderBottom: '1px solid var(--border-hairline)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 12,
                                    background: 'var(--bg-page)',
                                }}>
                                    <span style={{
                                        width: 34,
                                        height: 34,
                                        borderRadius: 8,
                                        background: 'var(--bg-surface)',
                                        border: '1px solid var(--border-hairline)',
                                        color: 'var(--brand-navy)',
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexShrink: 0,
                                    }}>
                                        {s.icon}
                                    </span>
                                    <h2 style={{ fontSize: 18, fontWeight: 500, color: 'var(--text-primary)' }}>{s.title}</h2>
                                </div>

                                <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
                                    {s.content.map((c) => (
                                        <div key={c.head} style={{ paddingLeft: 16, borderLeft: '2px solid var(--border-strong)' }}>
                                            <h3 style={{ fontSize: 14.5, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 4 }}>{c.head}</h3>
                                            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7, margin: 0 }}>{c.body}</p>
                                        </div>
                                    ))}
                                </div>
                            </article>
                        ))}
                        </div>

                        {/* Legal Contact */}
                        <div className="surface-card" style={{ background: 'var(--bg-page)', display: 'flex', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap' }}>
                            <span style={{
                                width: 36,
                                height: 36,
                                borderRadius: 8,
                                background: 'var(--bg-surface)',
                                border: '1px solid var(--border-hairline)',
                                color: 'var(--brand-navy)',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                            }}>
                                <Mail size={18} strokeWidth={1.5} aria-hidden="true" />
                            </span>
                            <div style={{ flex: 1, minWidth: 220 }}>
                                <h3 style={{ fontSize: 16, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 6 }}>
                                    Legal or DPDP compliance questions
                                </h3>
                                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65, margin: '0 0 8px' }}>
                                    For Data Processing Agreements or inquiries to our Grievance Redressal Officer, email our legal desk. Queries are acknowledged within 72 hours.
                                </p>
                                <a href="mailto:support@onepathlab.com" style={{ fontSize: 14, fontWeight: 500, color: 'var(--accent-ink)', textDecoration: 'none' }}>
                                    support@onepathlab.com
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />

            <style>{`
                .terms-sections-grid {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 20px;
                    align-items: start;
                }
                @media (max-width: 920px) {
                    .terms-sections-grid {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>
        </>
    )
}
