import { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { PageHero, SectionHeader, FaqSection, BottomCtaBand } from '../components/PagePrimitives'
import { ArrowRight, Wallet, CreditCard, ScanBarcode } from 'lucide-react'

export const metadata: Metadata = {
    title: 'B2B Pathology Lab Management & Collection Centre Software | OnePath Lab',
    description: 'B2B pathology lab management software and collection centre LIS in India. Manage multi-branch labs, satellite collection centres, outsourcing, tiered rate lists, and prepaid partner wallets with deduct-and-print control.',
    keywords: [
        'B2B pathology lab management software',
        'collection centre management software',
        'pathology collection centre software',
        'multi branch pathology software',
        'pathology outsourcing management software',
        'pathology referral management software',
        'prepaid partner wallet lab software',
        'b2b rate list pathology',
    ],
    alternates: {
        canonical: 'https://onepathlab.com/b2b-franchise',
    },
    openGraph: {
        title: 'B2B Franchise & Collection Center LIS | OnePath Lab',
        description: 'Grow your diagnostic network risk-free. Manage satellite collection centers with prepaid partner wallets and automated deduct-and-print rules.',
        url: 'https://onepathlab.com/b2b-franchise',
        siteName: 'OnePath Lab LIS',
        locale: 'en_IN',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'B2B Franchise & Prepaid Partner Wallet LIS | OnePath Lab',
        description: 'Eliminate overdue receivables from collection centers with OnePath automated prepaid wallet LIS.',
    },
}

const franchiseFaqs = [
    {
        q: 'How does the deduct-and-print prepaid wallet eliminate bad debts?',
        a: 'Each satellite collection center maintains a prepaid digital wallet recharged via UPI or card. When a center clicks to print or dispatch a finalized report, OnePath deducts the B2B wholesale fee automatically. If the balance is zero, printing pauses until top-up.',
    },
    {
        q: 'Can collection centers view reports from our main lab or other centers?',
        a: 'No. Strict tenant and branch partitioning ensures each collection center only accesses patients registered at its own branch.',
    },
    {
        q: 'Can we configure separate B2B rate lists per partner?',
        a: 'Yes. Multi-tier rate lists let you assign distinct fixed rate cards or percentage margins to individual collection centers, hospitals, and corporate accounts.',
    },
    {
        q: 'How do collection centers dispatch physical tubes to the hub lab?',
        a: 'Centers generate a digital sample batch dispatch sheet with tube barcodes. Your central accession desk scans the batch barcode to acknowledge receipt of all samples at once.',
    },
    {
        q: 'Can partners display their own collection center address on reports?',
        a: 'Yes. You can enable custom center headers and contact details while keeping the central laboratory’s pathologist digital signature and accreditation header.',
    },
]

const franchisePillars = [
    {
        icon: <Wallet size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: 'Prepaid wallet & deduct-and-print',
        desc: 'Centers top up their balance online via UPI or QR. Printing or WhatsApp dispatch deducts the wholesale test rate in real time and pauses when balance reaches zero.',
    },
    {
        icon: <CreditCard size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: 'Multi-tier B2B rate lists',
        desc: 'Assign distinct pricing slabs for collection centers, corporate clients, and doctor referrals with automated commission calculation.',
    },
    {
        icon: <ScanBarcode size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: 'Sample transit logistics',
        desc: 'Centers generate barcoded batch dispatch manifests so the central hub acknowledges incoming courier batches, tube counts, and cold-chain status in one scan.',
    },
]

export default function B2bFranchisePage() {
    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://onepathlab.com' },
                    { '@type': 'ListItem', position: 2, name: 'Features', item: 'https://onepathlab.com/lis-software' },
                    { '@type': 'ListItem', position: 3, name: 'B2B Franchise & Wallet', item: 'https://onepathlab.com/b2b-franchise' },
                ],
            },
            {
                '@type': 'TechArticle',
                headline: 'B2B Franchise & Collection Center LIS with Prepaid Partner Wallet',
                description: 'Hub-and-spoke diagnostic laboratory management with prepaid partner wallet and automated deduct-and-print rules.',
                author: { '@type': 'Organization', name: 'OnePath Lab' },
            },
            {
                '@type': 'FAQPage',
                mainEntity: franchiseFaqs.map((f) => ({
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
                    eyebrow="Hub & spoke B2B collection centre network"
                    title="B2B pathology lab & collection centre management software"
                    subtitle="Run 5 to 500+ satellite collection centres and franchise branches without overdue receivables. Prepaid deduct-and-print wallets, custom B2B rate lists, and outsourced batch tracking built in."
                    actions={
                        <>
                            <Link href="/trial" className="btn-primary">
                                <span>Start 7-day free trial</span>
                                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                            </Link>
                            <a href="tel:+919045757272" className="btn-secondary tabular-nums">
                                Call franchise team: +91 9045757272
                            </a>
                        </>
                    }
                    metrics={[
                        { metric: '0%', label: 'Unpaid dues', detail: 'Prepaid deduct-and-print authorization' },
                        { metric: 'Unlimited', label: 'Collection centers', detail: 'Supported on Pro & Enterprise' },
                        { metric: '1-click UPI', label: 'Wallet recharge', detail: 'Instant credit via PayU, UPI & PhonePe' },
                        { metric: 'Barcoded', label: 'Sample logistics', detail: 'Cold-chain batch dispatch & intake' },
                    ]}
                />

                <section className="section-band-white">
                    <div className="site-container">
                        <SectionHeader
                            eyebrow="Cashflow protection"
                            title="Built-in settlement controls for B2B hubs"
                        />

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 16 }}>
                            {franchisePillars.map((card) => (
                                <div key={card.title} className="surface-card" style={{ background: 'var(--bg-page)' }}>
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
                                        marginBottom: 16,
                                    }}>
                                        {card.icon}
                                    </span>
                                    <h3 style={{ fontSize: 16.5, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 8 }}>{card.title}</h3>
                                    <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>{card.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <FaqSection eyebrow="B2B network FAQs" title="Franchise & wallet questions" faqs={franchiseFaqs} alternate={true} />

                <BottomCtaBand
                    title="Expand your collection center network without credit risk"
                    subtitle="Test prepaid partner wallets and tiered B2B rate cards in your lab during a 7-day trial."
                    secondaryLabel="Call franchise team (+91 9045757272)"
                />
            </main>
            <Footer />
        </>
    )
}
