import { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { PageHero, SectionHeader, FaqSection, BottomCtaBand } from '../components/PagePrimitives'
import {
    ShieldCheck,
    Activity,
    Zap,
    ArrowRight,
    Server,
    Lock,
    Database,
    Award,
    Receipt,
    Network,
} from 'lucide-react'

export const metadata: Metadata = {
    title: 'Why OnePath? Best Cloud Pathology Lab Software vs Legacy Desktop LIMS in India',
    description: 'Compare OnePath Cloud Pathology Lab Software vs offline desktop LIMS. Built for pathologists, technicians, and NABL labs with 0% typing errors, 200+ analyzer sync, ABDM M1 certification, and 99.9% cloud uptime.',
    keywords: [
        'best pathology lab software in India',
        'cloud based pathology software',
        'online pathology lab software',
        'pathology software for pathologists',
        'laboratory software for technicians',
        'cloud lis vs offline lims',
        'nabl compliant lis software',
        'abdm certified lis software',
    ],
    alternates: {
        canonical: 'https://onepathlab.com/why-onepath',
    },
    openGraph: {
        title: 'Why OnePath Lab LIS? | Cloud LIS Built for Modern Diagnostic Centers',
        description: 'Stop data loss, eliminate manual typing errors, and earn Govt. ABDM DHIS incentives. Discover why 200+ labs trust OnePath Cloud LIS.',
        url: 'https://onepathlab.com/why-onepath',
        siteName: 'OnePath Lab LIS',
        locale: 'en_IN',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Why OnePath Lab LIS? | The Pathology Software Built for Growth',
        description: 'Zero manual typing, 200+ analyzer connections, instant WhatsApp reports, and certified ABDM M1 integration.',
    },
}

const whyFaqs = [
    {
        q: 'Can we migrate existing patient history and test menus from our old software?',
        a: 'Yes. Our deployment team migrates patient records, doctor referral ledgers, and customized test rate lists from Excel, MS Access, MS SQL, or legacy LIS exports into OnePath within 24 hours without lab downtime.',
    },
    {
        q: 'What happens if our lab internet disconnects during testing?',
        a: 'OnePath includes an offline-resilient local middleware cache. Your analyzer bridge continues buffering incoming machine results locally and syncs automatically once internet connectivity returns.',
    },
    {
        q: 'How does OnePath eliminate manual typing errors?',
        a: 'The OnePath Bridge Agent connects directly to hematology, biochemistry, and immunoassay instruments over RS232 COM ports or LAN Ethernet sockets so readings enter reports digitally.',
    },
    {
        q: 'Is OnePath certified for ABDM (Ayushman Bharat Digital Mission)?',
        a: 'Yes. OnePath is ABDM Milestone 1 (M1) certified, supporting Aadhaar/mobile OTP ABHA ID creation, National Health Locker sync, and DHIS cash incentive tracking.',
    },
    {
        q: 'Does OnePath meet NABL and ISO 15189 audit requirements?',
        a: 'Yes. Every technician entry, range override, and pathologist sign-off is stored in an immutable audit log alongside digital signatures and verification QR codes.',
    },
]

const flawPairs = [
    {
        icon: <Database size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: 'Hard drive crashes & lost patient history',
        offline: 'Local hard drives fail, suffer ransomware, or corrupt during power cuts—risking years of patient records and referral ledgers.',
        onepath: 'Encrypted AWS Mumbai storage with automated backups every 4 hours, accessible securely from any authorized browser.',
    },
    {
        icon: <Activity size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: 'Manual typing errors & slow bench entry',
        offline: 'Technicians read numbers off instrument screens and re-type them into desktop forms, risking transposed digits during peak rush.',
        onepath: 'Bi-directional machine interfacing across 200+ analyzers injects results directly into reports with 0% manual typing.',
    },
    {
        icon: <ShieldCheck size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: 'No ABDM compliance or DHIS incentives',
        offline: 'Desktop installs cannot connect to Ayushman Bharat gateways, create ABHA IDs, or push reports to patient Health Lockers.',
        onepath: 'Built-in ABDM Milestone 1 (M1) & HFR sync creates ABHA cards via OTP and tracks eligible Government DHIS rewards.',
    },
    {
        icon: <Zap size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: 'Stationery waste & manual WhatsApp sending',
        offline: 'Labs spend ₹6–₹10 per patient on pre-printed stationery and staff manually save contacts on phones to attach PDFs.',
        onepath: 'Official Meta WhatsApp Business API sends QR-verified PDFs within 4 seconds of pathologist authorization.',
    },
    {
        icon: <Network size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: 'Disconnected branches & partner ledgers',
        offline: 'Collection centers and referring doctors call reception for updates while referral commissions are calculated in spreadsheets.',
        onepath: 'Central multi-branch portal with doctor logins, real-time B2B prepaid wallets, and automated commission statements.',
    },
    {
        icon: <Receipt size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: 'High upfront licenses & mandatory AMCs',
        offline: 'Legacy vendors charge ₹25,000–₹60,000 upfront plus annual AMC fees and wait days to dispatch on-site support.',
        onepath: 'Predictable subscription starting at ₹3,999 for 6 months—inclusive of machine bridging, backups, updates, and remote support.',
    },
]

const comparisonRows = [
    { f: 'Analyzer interfacing (200+ models)', op: 'Included (bi-directional bridge)', off: 'Paid add-on or unavailable', erp: 'Custom integration extra' },
    { f: 'Front-desk receptionist portal', op: 'Included (intake, billing & queue)', off: 'Single shared login', erp: 'Complex manual setup' },
    { f: 'Reagent stock & expiry control', op: 'Included (2–8°C & batch alerts)', off: 'Paper register or Excel', erp: 'Separate paid module' },
    { f: 'ABDM Milestone 1 (M1) certified', op: 'Built-in (Health Locker sync)', off: 'Not supported', erp: 'Requires 3rd-party broker' },
    { f: 'Govt. DHIS cash incentive tracking', op: 'Automated claim exports', off: 'No support', erp: 'Manual reconciliation' },
    { f: 'WhatsApp Business API PDF delivery', op: 'Direct with verification QR', off: 'Manual copy-paste', erp: 'Per-message surcharge' },
    { f: 'Dual AI copilot & delta checks', op: 'Gemini + Groq clinical checks', off: 'None', erp: 'Static range limits only' },
    { f: 'B2B franchise & prepaid wallet', op: 'Integrated deduct-and-print', off: 'Manual paper ledger', erp: 'Manual invoicing' },
    { f: 'Device & OS requirements', op: 'Any browser (PC, Mac, tablet, phone)', off: 'Single Windows PC only', erp: 'On-premise local server' },
    { f: 'Automated cloud backups', op: 'Encrypted AWS snapshots every 4h', off: 'Manual USB backups', erp: 'On-site IT staff required' },
    { f: 'Pricing transparency', op: '₹3,999 / 6 mo or ₹5,999 / yr', off: '₹25,000 upfront + AMC', erp: '₹1,50,000+ setup fees' },
    { f: 'Support response SLA', op: '< 15 min via WhatsApp & phone', off: '3–5 days on-site visit', erp: 'Ticket queue' },
]

export default function WhyOnePathPage() {
    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://onepathlab.com' },
                    { '@type': 'ListItem', position: 2, name: 'Why OnePath', item: 'https://onepathlab.com/why-onepath' },
                ],
            },
            {
                '@type': 'SoftwareApplication',
                name: 'OnePath Lab LIS',
                applicationCategory: 'BusinessApplication',
                operatingSystem: 'Web, Cloud, Windows, macOS, Android, iOS',
                description: 'Modern cloud Laboratory Information System (LIS) with automated bi-directional machine interfacing, ABDM M1 certification, and WhatsApp report delivery.',
                offers: { '@type': 'Offer', price: '3999', priceCurrency: 'INR' },
            },
            {
                '@type': 'FAQPage',
                mainEntity: whyFaqs.map((f) => ({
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
                    eyebrow="Why 200+ pathology labs switched"
                    title="Stop risking lab operations on single-PC desktop software"
                    subtitle="Offline desktop installations expose diagnostic centers to drive failures, manual typing typos, and steep AMC bills. OnePath Cloud LIS consolidates machine interfacing, ABDM compliance, and WhatsApp dispatch in one reliable system."
                    actions={
                        <>
                            <Link href="/trial" className="btn-primary">
                                <span>Start 7-day free trial</span>
                                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                            </Link>
                            <Link href="/pricing" className="btn-secondary">
                                Compare plans
                            </Link>
                        </>
                    }
                    metrics={[
                        { metric: '99.9%', label: 'Cloud uptime SLA', detail: 'Zero local server crashes' },
                        { metric: '0%', label: 'Transcription typos', detail: 'Direct analyzer bridging' },
                        { metric: '3.5 hrs', label: 'Saved daily', detail: 'Automated intake & dispatch' },
                        { metric: '24 hrs', label: 'Free migration', detail: 'Zero-downtime data import' },
                    ]}
                />

                {/* Flaws vs OnePath Solution */}
                <section className="section-band-white">
                    <div className="site-container">
                        <SectionHeader
                            eyebrow="Structural differences"
                            title="Six hidden costs of running offline desktop LIMS"
                            subtitle="Compare how single-PC legacy software fails during peak morning runs versus OnePath Cloud."
                        />

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))', gap: 16 }}>
                            {flawPairs.map((item) => (
                                <div key={item.title} className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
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
                                            {item.icon}
                                        </span>
                                        <h3 style={{ fontSize: 16, fontWeight: 500, color: 'var(--text-primary)' }}>{item.title}</h3>
                                    </div>

                                    <div style={{ padding: '12px 14px', borderRadius: 8, background: 'var(--negative-bg)', border: '1px solid rgba(185, 28, 28, 0.14)' }}>
                                        <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--negative)', marginBottom: 4 }}>Offline limitation</div>
                                        <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55, margin: 0 }}>{item.offline}</p>
                                    </div>

                                    <div style={{ padding: '12px 14px', borderRadius: 8, background: 'var(--positive-bg)', border: '1px solid rgba(21, 128, 61, 0.16)', marginTop: 'auto' }}>
                                        <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--positive)', marginBottom: 4 }}>OnePath Cloud</div>
                                        <p style={{ fontSize: 13.5, color: 'var(--text-primary)', lineHeight: 1.55, margin: 0 }}>{item.onepath}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Head-to-Head Architecture Table */}
                <section className="section-band">
                    <div className="site-container">
                        <SectionHeader
                            eyebrow="Architecture matrix"
                            title="OnePath vs offline software and hospital ERPs"
                        />

                        <div className="table-scroll" role="region" aria-labelledby="why-matrix-caption" tabIndex={0}>
                            <table className="data-table" style={{ minWidth: 700 }}>
                                <caption id="why-matrix-caption" className="visually-hidden">
                                    Detailed comparison of OnePath Cloud LIS, legacy offline software, and hospital ERPs
                                </caption>
                                <thead>
                                    <tr>
                                        <th scope="col" style={{ width: '32%' }}>Capability</th>
                                        <th scope="col" style={{ width: '24%', color: 'var(--brand-navy)', fontWeight: 600 }}>OnePath Cloud LIS</th>
                                        <th scope="col" style={{ width: '22%' }}>Legacy offline LIS</th>
                                        <th scope="col" style={{ width: '22%' }}>Hospital ERP</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {comparisonRows.map((row) => (
                                        <tr key={row.f}>
                                            <th scope="row">{row.f}</th>
                                            <td style={{ color: 'var(--accent-ink)', fontWeight: 500 }}>{row.op}</td>
                                            <td style={{ color: 'var(--text-secondary)' }}>{row.off}</td>
                                            <td style={{ color: 'var(--text-secondary)' }}>{row.erp}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                {/* Compliance Pillars */}
                <section className="section-band-white">
                    <div className="site-container">
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 16 }}>
                            {[
                                { icon: <Award size={18} strokeWidth={1.5} aria-hidden="true" />, title: 'NABL & ISO 15189 ready', desc: 'Immutable audit trails recording technician entries, analyzer packets, and pathologist timestamps.' },
                                { icon: <Lock size={18} strokeWidth={1.5} aria-hidden="true" />, title: 'HIPAA & DPDP Act 2023', desc: 'Patient records encrypted in transit (TLS 1.3) and at rest (AES-256) with explicit consent flows.' },
                                { icon: <Server size={18} strokeWidth={1.5} aria-hidden="true" />, title: 'AWS Mumbai cluster', desc: 'Auto-scaling Indian cloud infrastructure built for peak morning specimen workloads.' },
                            ].map((c) => (
                                <div key={c.title} className="surface-card" style={{ background: 'var(--bg-page)' }}>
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
                                        marginBottom: 14,
                                    }}>
                                        {c.icon}
                                    </span>
                                    <h3 style={{ fontSize: 16, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 6 }}>{c.title}</h3>
                                    <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>{c.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <FaqSection eyebrow="Migration FAQs" title="Switching to OnePath" faqs={whyFaqs} alternate={true} />

                <BottomCtaBand
                    title="Move your lab onto OnePath Cloud in 24 hours"
                    subtitle="Start your 7-day full-feature trial with complimentary record migration and remote machine setup."
                    secondaryLabel="Call support (+91 9045757272)"
                />
            </main>
            <Footer />
        </>
    )
}
