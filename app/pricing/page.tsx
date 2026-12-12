import { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { PageHero, SectionHeader, FaqSection, BottomCtaBand } from '../components/PagePrimitives'
import { Check, ArrowRight, Phone } from 'lucide-react'

export const metadata: Metadata = {
    title: 'Pathology Lab Software Price in India | OnePath Lab',
    description: 'Transparent pathology lab software pricing in India: ₹17,099/6 mo, ₹29,000/year, or custom white-label LIS. Zero setup fee & 7-day free trial.',
    keywords: [
        'pathology lab software price',
        'pathology software price in India',
        'pathology lab software price in India',
        'LIS software price in India',
        'LIMS software price in India',
        'diagnostic centre software price',
        'white label pathology software India',
        'custom pathology lab software',
        'pathology software annual price',
        'pathology software with no setup fee',
        'affordable pathology software India',
        'laboratory software subscription plans',
    ],
    alternates: {
        canonical: 'https://onepathlab.com/pricing',
    },
    openGraph: {
        title: 'OnePath Lab LIS Pricing | Transparent Pathology Software Plans',
        description: 'No per-test fees, no expensive server AMC. Explore our 6-Month (₹17,099), 1-Year (₹29,000), and Custom White-Label Software plans.',
        url: 'https://onepathlab.com/pricing',
        siteName: 'OnePath Lab LIS',
        locale: 'en_IN',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'OnePath Lab LIS Pricing & Plans',
        description: 'Cloud LIS starting at ₹17,099 for 6 months or ₹29,000/year, plus Custom White-Label Software built for your lab brand.',
    },
}

const pricingFaqs = [
    {
        q: 'What is the pathology lab software price in India with OnePath Lab?',
        a: 'OnePath offers two standard all-inclusive plans with zero setup fees: 6-Month Growth at ₹17,099 total and 1-Year Pro at ₹29,000 total (saving ₹5,198 compared to half-yearly billing). For labs and chains wanting their own brand identity and tailored workflows, we also build Custom White-Label Software.',
    },
    {
        q: 'What is the difference between the 6-Month and 1-Year plans?',
        a: 'Both the 6-Month (₹17,099) and 1-Year (₹29,000) plans include our complete Cloud LIS feature set — unlimited patients, 200+ analyzer interfacing, ABDM M1, Dual AI copilot, WhatsApp PDF reports, and B2B franchise wallets. The 1-Year plan gives you annual continuity and saves ₹5,198 over two 6-month renewals.',
    },
    {
        q: 'What is included in the Custom Software (White-Label) plan?',
        a: 'Under Custom Software, we develop and deploy the platform tailored to your requirements — complete white-labelling with your own logo, brand name, and custom domain, bespoke diagnostic workflows, custom HIS/ERP/API integrations, and dedicated cloud or on-premise hosting.',
    },
    {
        q: 'Are there any hidden costs, setup fees, or per-test royalties?',
        a: 'Zero. Unlike vendors who charge setup fees, per-patient fees, or per-report royalties, OnePath uses a flat subscription fee whether your lab registers 50 or 5,000 patients per day.',
    },
    {
        q: 'Do you charge extra for connecting lab analyzers?',
        a: 'No. Bi-directional machine interfacing for hematology, biochemistry, and immunoassay analyzers is included in every plan with remote configuration at zero setup fee.',
    },
    {
        q: 'Can we upgrade from the 6-Month plan to the 1-Year or Custom Software plan later?',
        a: 'Yes. You can switch plans anytime from account settings or request a custom white-label migration, and your remaining subscription balance is adjusted pro-rata.',
    },
]

const comparisonRows: Array<{ cat?: string; f?: string; p6?: string; p1?: string; pe?: string }> = [
    { cat: 'Capacity & infrastructure' },
    { f: 'Daily patient registrations & reports', p6: 'Unlimited', p1: 'Unlimited', pe: 'Unlimited (Dedicated infra)' },
    { f: 'Concurrent staff & pathologist logins', p6: 'Unlimited', p1: 'Unlimited', pe: 'Unlimited + custom RBAC' },
    { f: 'Multi-branch & B2B franchise network', p6: 'Unlimited centers', p1: 'Unlimited centers', pe: 'Unlimited + multi-city custom rules' },
    { f: 'Cloud hosting & automated backups', p6: 'AWS Mumbai + daily backups', p1: 'AWS Mumbai + hourly & daily', pe: 'Dedicated private cloud / on-prem' },

    { cat: 'Branding & white-label customization' },
    { f: 'Your own logo, brand name & custom domain', p6: 'Report letterhead & QR', p1: 'Report letterhead & QR', pe: '100% White-label software & portals' },
    { f: 'Custom feature & workflow development', p6: 'Standard LIS suite', p1: 'Standard LIS suite', pe: 'Built to your exact lab requirements' },
    { f: 'Custom HIS / EHR / ERP / Tally APIs', p6: 'Standard webhooks', p1: 'Standard webhooks', pe: 'Bespoke bi-directional integrations' },

    { cat: 'Analyzer interfacing & lab operations' },
    { f: 'Bi-directional machine sync (200+ analyzers)', p6: 'Included (ASTM / HL7)', p1: 'Included (ASTM / HL7)', pe: 'Custom protocols & local bridge nodes' },
    { f: 'Barcode tube accessioning & queue', p6: 'Included', p1: 'Included', pe: 'Included + high-speed batching' },
    { f: 'Front-desk portal & reagent stock alerts', p6: 'Included (2–8°C & expiry)', p1: 'Included (2–8°C & expiry)', pe: 'Multi-warehouse PO & custom alerts' },

    { cat: 'ABDM, AI copilot & patient reporting' },
    { f: 'Govt. ABDM M1, ABHA ID & DHIS incentives', p6: 'Included', p1: 'Included', pe: 'Included + treasury exports' },
    { f: 'Dual AI clinical copilot & delta checks', p6: 'Included + panic alerts', p1: 'Included + panic alerts', pe: 'Custom clinical rules & AI models' },
    { f: 'WhatsApp PDF reports & verification QR', p6: 'Included + digital sign', p1: 'Included + digital sign', pe: 'Own WhatsApp Green Tick sender ID' },

    { cat: 'Billing, support & onboarding' },
    { f: 'GST billing, referrals & prepaid wallets', p6: 'Included', p1: 'Included', pe: 'Custom payout & ERP accounting' },
    { f: 'Historical data migration & training', p6: 'Free remote onboarding', p1: 'Priority migration & training', pe: 'On-site / dedicated engineer team' },
    { f: 'Support response SLA', p6: 'Priority WhatsApp & phone', p1: 'Priority 15-min SLA', pe: 'Dedicated account manager (< 10 min)' },
]

export default function PricingPage() {
    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://onepathlab.com' },
                    { '@type': 'ListItem', position: 2, name: 'Pricing', item: 'https://onepathlab.com/pricing' },
                ],
            },
            {
                '@type': 'Product',
                name: 'OnePath Lab Cloud LIS',
                description: 'Cloud Laboratory Information System for diagnostic pathology labs with machine interfacing, ABDM M1 certification, and WhatsApp PDF delivery.',
                brand: { '@type': 'Brand', name: 'OnePath Lab' },
                offers: [
                    {
                        '@type': 'Offer',
                        name: '6-Month Growth Plan',
                        price: '17099',
                        priceCurrency: 'INR',
                        priceValidUntil: '2027-12-31',
                        availability: 'https://schema.org/InStock',
                        url: 'https://onepathlab.com/pricing',
                    },
                    {
                        '@type': 'Offer',
                        name: '1-Year Pro Plan',
                        price: '29000',
                        priceCurrency: 'INR',
                        priceValidUntil: '2027-12-31',
                        availability: 'https://schema.org/InStock',
                        url: 'https://onepathlab.com/pricing',
                    },
                ],
            },
            {
                '@type': 'FAQPage',
                mainEntity: pricingFaqs.map((f) => ({
                    '@type': 'Question',
                    name: f.q,
                    acceptedAnswer: { '@type': 'Answer', text: f.a },
                })),
            },
        ],
    }

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <Navbar />
            <main id="main-content" tabIndex={-1} style={{ background: 'var(--bg-page)', minHeight: '100vh' }}>
                <PageHero
                    eyebrow="Predictable subscription pricing · Zero setup fees"
                    title="Pathology lab software pricing built for every diagnostic lab"
                    subtitle="Compare our 6-month (₹17,099), 1-year (₹29,000), and Custom White-Label Software plans. Zero setup fee, no per-patient royalties, and a free 7-day trial."
                    badges={['Unlimited patients & tests', '200+ analyzers included', 'ABDM M1 certified', 'White-label option']}
                />

                {/* Plans Grid with Aligned Price Baselines */}
                <section className="section-band-white" style={{ paddingTop: 64 }}>
                    <div className="site-container">
                        <div className="pricing-grid">
                            {/* Plan 1: 6-Month Growth */}
                            <article className="plan-panel">
                                <div className="plan-header">
                                    <div className="plan-meta-row">
                                        <span className="plan-tier-tag">Half-yearly plan</span>
                                    </div>
                                    <h2 className="plan-name">6-Month Growth</h2>
                                    <p className="plan-summary">
                                        Complete Cloud LIS suite for diagnostic labs seeking flexible 6-month billing with zero setup fees.
                                    </p>
                                </div>

                                <div className="plan-price-block">
                                    <div className="plan-price-row">
                                        <span className="plan-price tabular-nums">₹17,099</span>
                                        <span className="plan-period">for 6 months</span>
                                    </div>
                                    <div className="plan-effective tabular-nums">
                                        ₹2,850 / month equivalent · Full LIS suite included
                                    </div>
                                </div>

                                <ul className="plan-features">
                                    {[
                                        'Unlimited patient registrations & diagnostic reports',
                                        'Bi-directional interfacing for 200+ lab analyzers (ASTM / HL7)',
                                        'Automated WhatsApp PDF report delivery with verification QR',
                                        'Govt. ABDM / ABHA M1 & HFR integration with DHIS tracking',
                                        'Dual AI clinical copilot with delta checks & panic alerts',
                                        'Multi-branch & B2B franchise portal with prepaid wallets',
                                        'Custom doctor digital signatures & branded letterheads',
                                        'Front-desk reception queues, barcode tube tracking & edit locks',
                                        'Reagent batch, 2–8°C cold-chain & expiry stock alerts',
                                        'GST billing, daily cash/UPI reconciliation & referral payouts',
                                        'Priority WhatsApp, phone & remote onboarding support',
                                    ].map((feat) => (
                                        <li key={feat} className="plan-feat-item">
                                            <Check size={16} strokeWidth={1.5} className="plan-check" aria-hidden="true" />
                                            <span>{feat}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Link href="/trial?plan=6month" className="btn-secondary" style={{ width: '100%' }}>
                                    <span>Start 7-day free trial</span>
                                    <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
                                </Link>
                            </article>

                            {/* Plan 2: 1-Year Pro (Recommended) */}
                            <article className="plan-panel is-recommended">
                                <div className="plan-header">
                                    <div className="plan-meta-row">
                                        <span className="plan-tier-tag is-accent">Recommended · Best annual value</span>
                                    </div>
                                    <h2 className="plan-name">1-Year Pro</h2>
                                    <p className="plan-summary">
                                        Full-year Cloud LIS access for established labs locking in annual savings and priority onboarding.
                                    </p>
                                </div>

                                <div className="plan-price-block">
                                    <div className="plan-price-row">
                                        <span className="plan-price tabular-nums">₹29,000</span>
                                        <span className="plan-period">for 12 months</span>
                                    </div>
                                    <div className="plan-effective is-accent tabular-nums">
                                        ₹2,417 / month equivalent · Save ₹5,198 vs half-yearly
                                    </div>
                                </div>

                                <ul className="plan-features">
                                    {[
                                        'All core & advanced LIS capabilities unlocked for 12 months:',
                                        'No caps on daily bookings, test panels, or concurrent staff logins',
                                        'Zero-typing machine sync across hematology, biochem & immunoassay',
                                        'Instant patient report dispatch on WhatsApp with tamper-proof QR',
                                        'ABHA ID creation, National Health Locker (PHR) & DHIS claims',
                                        'AI-assisted clinical impressions, historical trends & critical flags',
                                        'Hub-and-spoke collection center network with deduct-and-print wallet',
                                        'Digital pathologist sign-off, watermarks & multi-format PDF engine',
                                        'Multi-counter reception desk, sample barcoding & full audit trails',
                                        'Automated reagent consumption logs & cold-chain expiry tracking',
                                        'Tax-ready GST invoicing, doctor commission ledger & MIS reports',
                                        'Priority 15-minute SLA & fast historical data migration',
                                    ].map((feat, i) => (
                                        <li key={feat} className={`plan-feat-item ${i === 0 ? 'is-lead' : ''}`}>
                                            <Check size={16} strokeWidth={1.75} className="plan-check is-accent" aria-hidden="true" />
                                            <span>{feat}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Link href="/trial?plan=1year" className="btn-primary" style={{ width: '100%' }}>
                                    <span>Start 7-day free trial</span>
                                    <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
                                </Link>
                            </article>

                            {/* Plan 3: Custom Software (White-Label) */}
                            <article className="plan-panel">
                                <div className="plan-header">
                                    <div className="plan-meta-row">
                                        <span className="plan-tier-tag">White-label &amp; custom built</span>
                                    </div>
                                    <h2 className="plan-name">Custom Software</h2>
                                    <p className="plan-summary">
                                        Tailored pathology &amp; diagnostic software developed around your brand identity, logo, and custom workflows.
                                    </p>
                                </div>

                                <div className="plan-price-block">
                                    <div className="plan-price-row">
                                        <span className="plan-price">Custom quote</span>
                                    </div>
                                    <div className="plan-effective">
                                        100% white-labeled with your logo, name &amp; custom modules
                                    </div>
                                </div>

                                <ul className="plan-features">
                                    {[
                                        'Complete white-labelling with your brand name, logo & custom domain',
                                        'Branded doctor, B2B partner & patient report download portals',
                                        'Custom feature development & tailored diagnostic workflows',
                                        'Private cloud or on-premise server deployment with full ownership',
                                        'Custom HIS / EHR / Tally / HL7 / FHIR API integrations',
                                        'Your own official WhatsApp Business API sender ID (Green Tick)',
                                        'Bespoke report layouts, watermarks & multi-tier sign-off matrix',
                                        'Unlimited multi-city branches, franchises & custom billing rules',
                                        'Dedicated engineering team & account manager (< 10 min SLA)',
                                        'On-site / remote staff training & priority roadmap requests',
                                    ].map((feat) => (
                                        <li key={feat} className="plan-feat-item">
                                            <Check size={16} strokeWidth={1.5} className="plan-check" aria-hidden="true" />
                                            <span>{feat}</span>
                                        </li>
                                    ))}
                                </ul>

                                <a href="tel:+919045757272" className="btn-secondary tabular-nums" style={{ width: '100%' }}>
                                    <Phone size={15} strokeWidth={1.5} aria-hidden="true" />
                                    <span>Call +91 9045757272</span>
                                </a>
                            </article>
                        </div>
                    </div>
                </section>

                {/* Feature Breakdown Matrix */}
                <section className="section-band">
                    <div className="site-container">
                        <SectionHeader
                            eyebrow="Plan breakdown"
                            title="Compare capabilities side-by-side"
                        />

                        <div className="table-scroll" role="region" aria-labelledby="pricing-matrix-caption" tabIndex={0}>
                            <table className="data-table" style={{ minWidth: 720 }}>
                                <caption id="pricing-matrix-caption" className="visually-hidden">
                                    Side-by-side comparison of 6-Month Growth, 1-Year Pro, and Custom Software plans
                                </caption>
                                <thead>
                                    <tr>
                                        <th scope="col" style={{ width: '38%' }}>Capability</th>
                                        <th scope="col" style={{ width: '20%' }}>6-Month (₹17,099)</th>
                                        <th scope="col" style={{ width: '22%', color: 'var(--brand-navy)', fontWeight: 600 }}>1-Year Pro (₹29,000)</th>
                                        <th scope="col" style={{ width: '20%' }}>Custom Software</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {comparisonRows.map((row, idx) =>
                                        row.cat ? (
                                            <tr key={row.cat} className="cat-row">
                                                <th colSpan={4} scope="colgroup" className="cat-cell">
                                                    {row.cat}
                                                </th>
                                            </tr>
                                        ) : (
                                            <tr key={`${row.f}-${idx}`}>
                                                <th scope="row">{row.f}</th>
                                                <td style={{ color: 'var(--text-secondary)' }}>{row.p6}</td>
                                                <td style={{ color: 'var(--accent-ink)', fontWeight: 500 }}>{row.p1}</td>
                                                <td style={{ color: 'var(--text-secondary)' }}>{row.pe}</td>
                                            </tr>
                                        )
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                <FaqSection eyebrow="Billing FAQs" title="Frequently asked pricing questions" faqs={pricingFaqs} alternate={false} />

                <BottomCtaBand
                    title="Test OnePath free in your lab for 7 days"
                    subtitle="Verify analyzer interfacing and instant WhatsApp PDF delivery firsthand with zero financial commitment."
                    secondaryType="whatsapp"
                    secondaryLabel="Chat with sales on WhatsApp"
                    secondaryHref="https://api.whatsapp.com/send?phone=9045757272&text=Hello%20OnePath,%20I%20have%20questions%20regarding%20pricing"
                />
            </main>
            <Footer />

            <style>{`
                .pricing-grid {
                    display: grid;
                    grid-template-columns: repeat(3, minmax(0, 1fr));
                    gap: 20px;
                    align-items: stretch;
                }
                .plan-panel {
                    background: var(--bg-page);
                    border: 1px solid var(--border-hairline);
                    border-radius: 16px;
                    padding: 28px;
                    display: flex;
                    flex-direction: column;
                }
                .plan-panel.is-recommended {
                    background: var(--bg-surface);
                    border: 1.5px solid var(--brand-navy);
                    box-shadow: var(--shadow-md);
                }
                .plan-header {
                    min-height: 116px;
                    display: flex;
                    flex-direction: column;
                }
                .plan-meta-row {
                    margin-bottom: 12px;
                }
                .plan-tier-tag {
                    display: inline-flex;
                    align-items: center;
                    padding: 3px 10px;
                    border-radius: 6px;
                    background: var(--bg-raised);
                    color: var(--text-secondary);
                    font-size: 12px;
                    font-weight: 500;
                }
                .plan-tier-tag.is-accent {
                    background: var(--accent-tint);
                    color: var(--accent-ink);
                }
                .plan-name {
                    font-size: 22px;
                    font-weight: 500;
                    color: var(--text-primary);
                    margin-bottom: 8px;
                }
                .plan-summary {
                    font-size: 13.5px;
                    line-height: 1.55;
                    color: var(--text-secondary);
                    margin: 0;
                }
                .plan-price-block {
                    margin: 20px 0 24px;
                    padding: 20px 0;
                    border-top: 1px solid var(--border-hairline);
                    border-bottom: 1px solid var(--border-hairline);
                }
                .plan-price-row {
                    display: flex;
                    align-items: baseline;
                    gap: 8px;
                    margin-bottom: 6px;
                }
                .plan-price {
                    font-size: 36px;
                    font-weight: 500;
                    color: var(--text-primary);
                    letter-spacing: -0.025em;
                    line-height: 1;
                }
                .plan-period {
                    font-size: 13.5px;
                    color: var(--text-muted);
                }
                .plan-effective {
                    font-size: 13px;
                    font-weight: 500;
                    color: var(--text-secondary);
                }
                .plan-effective.is-accent {
                    color: var(--accent-ink);
                }
                .plan-features {
                    list-style: none;
                    margin: 0 0 28px;
                    padding: 0;
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                    flex: 1;
                }
                .plan-feat-item {
                    display: flex;
                    align-items: flex-start;
                    gap: 10px;
                    font-size: 13.5px;
                    line-height: 1.5;
                    color: var(--text-secondary);
                }
                .plan-feat-item.is-lead {
                    color: var(--text-primary);
                    font-weight: 500;
                }
                .plan-check {
                    color: var(--positive);
                    margin-top: 2px;
                    flex-shrink: 0;
                }
                .plan-check.is-accent {
                    color: var(--accent-ink);
                }
                .cat-row {
                    background: var(--bg-page);
                }
                .cat-cell {
                    font-size: 13px !important;
                    font-weight: 600 !important;
                    color: var(--brand-navy) !important;
                    background: var(--bg-page);
                }
                @media (max-width: 1020px) {
                    .pricing-grid {
                        grid-template-columns: 1fr;
                    }
                    .plan-header {
                        min-height: auto;
                    }
                }
            `}</style>
        </>
    )
}
