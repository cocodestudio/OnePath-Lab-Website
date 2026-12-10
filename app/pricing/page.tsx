import { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { PageHero, SectionHeader, FaqSection, BottomCtaBand } from '../components/PagePrimitives'
import { Check, ArrowRight, Mail, Phone } from 'lucide-react'

export const metadata: Metadata = {
    title: 'Pathology Lab Software Price in India | LIS & LIMS Plans from ₹499/mo - OnePath Lab',
    description: 'Transparent pathology lab software price in India with zero setup fees. 6-Month Plan at ₹3,999 (₹666/mo), 1-Year Plan at ₹5,999 (₹499/mo — under ₹500/month), and Enterprise plans. Includes analyzer interfacing, WhatsApp reports, ABDM M1, and a 7-day free trial.',
    keywords: [
        'pathology lab software price',
        'pathology software price in India',
        'pathology lab software price in India',
        'LIS software price in India',
        'LIMS software price in India',
        'diagnostic centre software price',
        'pathology software monthly pricing',
        'pathology software annual price',
        'pathology software under 500 rupees',
        'pathology software with no setup fee',
        'affordable pathology software India',
        'laboratory software subscription plans',
    ],
    alternates: {
        canonical: 'https://onepathlab.com/pricing',
    },
    openGraph: {
        title: 'OnePath Lab LIS Pricing | Transparent Pathology Software Plans',
        description: 'No per-test fees, no expensive server AMC. Explore our 6-Month, 1-Year, and Custom Multi-Year Enterprise Organization plans.',
        url: 'https://onepathlab.com/pricing',
        siteName: 'OnePath Lab LIS',
        locale: 'en_IN',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'OnePath Lab LIS Pricing & Plans',
        description: 'Cloud LIS starting at ₹3,999 for 6 months. Machine interfacing, WhatsApp reports, and ABDM M1 certification included.',
    },
}

const pricingFaqs = [
    {
        q: 'What is the pathology lab software price in India with OnePath Lab?',
        a: 'OnePath offers two standard subscription plans with zero setup fees: 6-Month Growth at ₹3,999 total (₹666/month) and 1-Year Pro at ₹5,999 total (₹499/month effective, under ₹500/month). Multi-branch hospital chains can request custom multi-year enterprise pricing.',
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
        q: 'What happens when included WhatsApp report credits finish?',
        a: 'You can top up WhatsApp credits directly inside your dashboard at ₹0.25 per message without interrupting patient report delivery.',
    },
    {
        q: 'How does the Enterprise Organization plan work for multi-year contracts?',
        a: 'Diagnostic chains and hospital networks seeking 2-year, 3-year, or 5-year agreements receive volume pricing, dedicated account managers, and custom HIS/EHR API integrations. Call or email our enterprise desk for a tailored agreement.',
    },
    {
        q: 'Can we upgrade from the 6-Month plan to the 1-Year or Enterprise plan later?',
        a: 'Yes. You can switch plans anytime from account settings, and the pro-rated remaining balance applies toward your upgrade.',
    },
]

const comparisonRows: Array<{ cat?: string; f?: string; p6?: string; p1?: string; pe?: string }> = [
    { cat: 'Capacity & infrastructure' },
    { f: 'Daily patient registrations', p6: 'Unlimited', p1: 'Unlimited', pe: 'Unlimited' },
    { f: 'Diagnostic report generation', p6: 'Unlimited', p1: 'Unlimited', pe: 'Unlimited' },
    { f: 'Concurrent staff logins', p6: 'Unlimited', p1: 'Unlimited', pe: 'Unlimited' },
    { f: 'Multi-branch hub & spoke server', p6: 'Up to 3 centers', p1: 'Unlimited centers', pe: 'Unlimited + multi-city' },
    { f: 'Automated cloud backups', p6: 'Daily snapshots', p1: 'Hourly + daily snapshots', pe: 'Continuous replication' },

    { cat: 'Analyzer interfacing & hardware' },
    { f: 'Bi-directional machine bridge (200+ analyzers)', p6: 'Included (ASTM / HL7)', p1: 'Included (ASTM / HL7)', pe: 'Custom protocols & local nodes' },
    { f: 'Barcode tube accessioning', p6: 'Yes (EDTA, serum, etc.)', p1: 'Yes', pe: 'Yes + high-speed batching' },
    { f: 'Zero-typing result injection', p6: 'Yes', p1: 'Yes', pe: 'Yes' },

    { cat: 'Front-desk & reagent inventory' },
    { f: 'Front-desk receptionist portal', p6: 'Yes (edit locks active)', p1: 'Yes (multi-counter queues)', pe: 'Enterprise front-office' },
    { f: 'Reagent stock & expiry alerts', p6: 'Batch & expiry tracking', p1: '2–8°C cold-chain & alerts', pe: 'Multi-warehouse purchase orders' },

    { cat: 'ABDM (Govt. of India) & ABHA' },
    { f: 'ABDM Milestone 1 (M1) certified', p6: 'Yes', p1: 'Yes', pe: 'Yes' },
    { f: 'Instant ABHA ID creation (Aadhaar / mobile)', p6: 'Yes', p1: 'Yes', pe: 'Yes' },
    { f: 'National Health Locker (PHR) sync', p6: 'Yes', p1: 'Yes', pe: 'Yes' },
    { f: 'Govt. DHIS cash incentive reports', p6: 'Standard', p1: 'Real-time tracking', pe: 'Automated treasury exports' },

    { cat: 'AI clinical copilot & safety' },
    { f: 'AI out-of-range clinical impression', p6: 'Standard', p1: 'Dual Gemini + Groq AI', pe: 'Custom clinical rules' },
    { f: 'Historical delta checks', p6: 'Not included', p1: 'Yes (auto-flagged)', pe: 'Multi-facility history' },
    { f: 'Critical panic value alerts', p6: 'Not included', p1: 'Yes (instant alert)', pe: 'SMS, WhatsApp & audio alarm' },

    { cat: 'Patient experience & reporting' },
    { f: 'WhatsApp Business API credits', p6: '1,500 credits', p1: '3,500 credits', pe: 'Custom volume + sender ID' },
    { f: 'Dynamic authenticity verification QR', p6: 'Yes', p1: 'Yes', pe: 'Yes' },
    { f: 'Digital pathologist signatures', p6: 'Yes', p1: 'Yes', pe: 'Multi-tier sign-off matrix' },

    { cat: 'B2B franchise & billing' },
    { f: 'Prepaid partner wallet (deduct-and-print)', p6: 'Up to 3 centers', p1: 'Unlimited centers', pe: 'Unlimited + credit lines' },
    { f: 'Multi-tier referral commissions', p6: 'Yes', p1: 'Yes', pe: 'Yes + automated payout sync' },
    { f: 'Financial MIS & GST billing', p6: 'Yes', p1: 'Yes', pe: 'Yes + ERP export' },

    { cat: 'Support & onboarding' },
    { f: 'Free historical data migration', p6: 'Within 48 hrs', p1: 'Priority (within 24 hrs)', pe: 'Dedicated engineer on-call' },
    { f: 'Support response SLA', p6: 'Within 2 hours', p1: '< 15 min priority', pe: 'Dedicated manager (< 10 min)' },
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
                        price: '3999',
                        priceCurrency: 'INR',
                        priceValidUntil: '2027-12-31',
                        availability: 'https://schema.org/InStock',
                        url: 'https://onepathlab.com/pricing',
                    },
                    {
                        '@type': 'Offer',
                        name: '1-Year Pro Plan',
                        price: '5999',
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
                    title="Pathology lab software pricing in India, starting at ₹499/month"
                    subtitle="Compare our 6-month (₹3,999), 1-year (₹5,999 — under ₹500/month), and Enterprise LIS plans. Zero setup fee, no per-patient royalties, and free 7-day trial."
                    badges={['Unlimited patients & tests', '200+ analyzers included', 'ABDM M1 certified', 'No setup fee']}
                />

                {/* Plans Grid with Aligned Price Baselines */}
                <section className="section-band-white" style={{ paddingTop: 64 }}>
                    <div className="site-container">
                        <div className="pricing-grid">
                            {/* Plan 1: 6-Month Growth */}
                            <article className="plan-panel">
                                <div className="plan-header">
                                    <div className="plan-meta-row">
                                        <span className="plan-tier-tag">Starter lab</span>
                                    </div>
                                    <h2 className="plan-name">6-Month Growth</h2>
                                    <p className="plan-summary">
                                        For new diagnostic labs and solo pathologists moving off paper or desktop installs.
                                    </p>
                                </div>

                                <div className="plan-price-block">
                                    <div className="plan-price-row">
                                        <span className="plan-price tabular-nums">₹3,999</span>
                                        <span className="plan-period">for 6 months</span>
                                    </div>
                                    <div className="plan-effective tabular-nums">
                                        ₹666 / month equivalent · All core modules included
                                    </div>
                                </div>

                                <ul className="plan-features">
                                    {[
                                        'Unlimited patients & pathology reports',
                                        '200+ machine interfacing (Sysmex, Mindray, Erba)',
                                        '1,500 WhatsApp reports with verification QR',
                                        'Govt. ABDM / ABHA M1 integration',
                                        'B2B franchise portal (up to 3 collection centers)',
                                        'AI out-of-range clinical detection',
                                        'Daily cash, UPI & patient dues reconciliation',
                                        'GST billing & tax invoice generation',
                                        'Front-desk receptionist portal & barcode queue',
                                        'Reagent inventory & expiry alerts',
                                        'WhatsApp & phone support',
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
                                        <span className="plan-tier-tag is-accent">Recommended · Complete suite</span>
                                    </div>
                                    <h2 className="plan-name">1-Year Pro</h2>
                                    <p className="plan-summary">
                                        For established diagnostic centers maximizing throughput, AI delta safety, and DHIS claims.
                                    </p>
                                </div>

                                <div className="plan-price-block">
                                    <div className="plan-price-row">
                                        <span className="plan-price tabular-nums">₹5,999</span>
                                        <span className="plan-period">for 12 months</span>
                                    </div>
                                    <div className="plan-effective is-accent tabular-nums">
                                        ₹499 / month equivalent · Save 38% vs half-yearly
                                    </div>
                                </div>

                                <ul className="plan-features">
                                    {[
                                        'Everything in 6-Month Growth, plus:',
                                        '3,500 included WhatsApp reports',
                                        'Dual AI copilot with delta checks & panic alerts',
                                        'Unlimited B2B franchise centers & prepaid wallets',
                                        'Full ABDM M1 + HFR sync for DHIS cash rewards',
                                        'Custom doctor digital signatures & QR watermarks',
                                        'Multi-counter front-desk reception terminals',
                                        'Cold-chain (2–8°C) reagent stock logs',
                                        'Priority cluster for rapid PDF rendering',
                                        'Priority 15-minute support SLA',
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

                            {/* Plan 3: Enterprise */}
                            <article className="plan-panel">
                                <div className="plan-header">
                                    <div className="plan-meta-row">
                                        <span className="plan-tier-tag">Multi-year &amp; hospital chains</span>
                                    </div>
                                    <h2 className="plan-name">Enterprise Organization</h2>
                                    <p className="plan-summary">
                                        For diagnostic chains and hospital networks requiring 2- to 5-year locked pricing.
                                    </p>
                                </div>

                                <div className="plan-price-block">
                                    <div className="plan-price-row">
                                        <span className="plan-price">Custom quote</span>
                                    </div>
                                    <div className="plan-effective">
                                        Volume licensing for 2- to 5-year agreements
                                    </div>
                                </div>

                                <ul className="plan-features">
                                    {[
                                        'Unlimited hub & spoke collection center network',
                                        'Dedicated local analyzer middleware nodes',
                                        'Custom HIS / EHR / HL7 / FHIR API integration',
                                        'Dedicated WhatsApp API sender ID (Green Tick support)',
                                        'Multi-branch consolidated financial MIS',
                                        'Multi-tier pathologist authorization matrix',
                                        'Custom letterhead layouts & white-label portals',
                                        'Dedicated account manager (< 10 min critical SLA)',
                                        'On-site or structured remote staff training',
                                        'Priority custom engineering requests',
                                    ].map((feat) => (
                                        <li key={feat} className="plan-feat-item">
                                            <Check size={16} strokeWidth={1.5} className="plan-check" aria-hidden="true" />
                                            <span>{feat}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                                    <a
                                        href="mailto:support@onepathlab.com?subject=Enterprise%20Multi-Year%20Inquiry%20for%20OnePath%20LIS"
                                        className="btn-primary"
                                        style={{ width: '100%' }}
                                    >
                                        <Mail size={15} strokeWidth={1.5} aria-hidden="true" />
                                        <span>Email enterprise sales</span>
                                    </a>
                                    <a href="tel:+919045757272" className="btn-secondary tabular-nums" style={{ width: '100%' }}>
                                        <Phone size={15} strokeWidth={1.5} aria-hidden="true" />
                                        <span>Call +91 9045757272</span>
                                    </a>
                                </div>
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
                                    Side-by-side comparison of 6-Month Growth, 1-Year Pro, and Enterprise plans
                                </caption>
                                <thead>
                                    <tr>
                                        <th scope="col" style={{ width: '38%' }}>Capability</th>
                                        <th scope="col" style={{ width: '20%' }}>6-Month (₹3,999)</th>
                                        <th scope="col" style={{ width: '22%', color: 'var(--brand-navy)', fontWeight: 600 }}>1-Year Pro (₹5,999)</th>
                                        <th scope="col" style={{ width: '20%' }}>Enterprise</th>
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
