import { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { PageHero, SectionHeader, FaqSection, BottomCtaBand } from '../components/PagePrimitives'
import { ArrowRight, Server } from 'lucide-react'

export const metadata: Metadata = {
    title: 'LIS Analyzer Integration & Machine Bridge | OnePath Lab',
    description: 'Bi-directional machine interfacing LIS for 200+ Sysmex, Mindray, Erba, Roche & Abbott analyzers over ASTM/HL7 with zero manual typing.',
    keywords: [
        'pathology software with machine interface',
        'LIS analyzer integration software',
        'laboratory instrument integration software',
        'bidirectional analyzer interfacing software',
        'analyzer integration LIS software',
        'automated LIS software',
        'machine interfacing LIS',
        'sysmex LIS integration',
        'mindray machine interface pathology',
        'erba chem analyzer LIS',
    ],
    alternates: {
        canonical: 'https://onepathlab.com/machine-interfacing',
    },
    openGraph: {
        title: 'Bi-directional Machine Interfacing LIS | 200+ Analyzers Supported',
        description: 'Eliminate manual typing errors with automated machine interfacing for Sysmex, Mindray, Erba, Roche, and Abbott instruments.',
        url: 'https://onepathlab.com/machine-interfacing',
        siteName: 'OnePath Lab LIS',
        locale: 'en_IN',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Bi-directional Machine Interfacing LIS | OnePath Lab',
        description: 'Instant ASTM/HL7 bridge software connecting your pathology analyzers directly into patient reports.',
    },
}

const interfacingFaqs = [
    {
        q: 'How does OnePath connect to our laboratory analyzers?',
        a: 'We install the lightweight OnePath Bridge Agent on a standard lab computer connected to your analyzer via RS232 serial (or USB-to-RS232) or a LAN Ethernet cable. The agent parses incoming packets and sends values straight to your cloud workspace.',
    },
    {
        q: 'What is the difference between uni-directional and bi-directional interfacing?',
        a: 'In uni-directional mode, the instrument sends completed readings to OnePath. In bi-directional mode, scanning a barcoded sample tube lets the analyzer query OnePath for ordered tests, run them, and transmit results back automatically.',
    },
    {
        q: 'Will older serial analyzers work with OnePath?',
        a: 'Yes. OnePath supports 200+ analyzer models across ASTM E1381/E1394, HL7, and proprietary serial protocols. If your analyzer outputs readings over COM or LAN, our engineering team configures it remotely in roughly 15 minutes.',
    },
    {
        q: 'Do we need a dedicated server computer?',
        a: 'No. Any standard Windows 10 or Windows 11 desktop or laptop (4 GB RAM) near your instruments runs the bridge agent in the background.',
    },
    {
        q: 'What happens if the lab internet disconnects during runs?',
        a: 'The local bridge stores raw analyzer frames in an encrypted SQLite buffer. When connectivity returns, buffered results sync automatically to your cloud database without data loss.',
    },
]

const supportedAnalyzers = [
    {
        category: 'Hematology analyzers (3-part & 5-part CBC)',
        brands: 'Sysmex (XN-L, XP-100, XP-300, KX-21), Mindray (BC-20s, BC-30s, BC-5000, BC-5150, BC-6000), Erba (Elite 580, H360, H560), Horiba (Yumizen H500, Microsemi CRP), Nihon Kohden Celltac, Abbott Cell-Dyn',
    },
    {
        category: 'Biochemistry analyzers (semi & fully automated)',
        brands: 'Erba (Chem 5X, Chem 7, EM 200, EM 360), Roche (Cobas c111, Cobas c311, Cobas 6000), Mindray (BS-120, BS-200, BS-240, BS-380), Beckman Coulter (AU480, AU680), Biosystems (BA400, A15, A25), Randox, Transasia',
    },
    {
        category: 'Immunoassay & CLIA analyzers',
        brands: 'Roche (Elecsys 2010, Cobas e411), Abbott (Architect i1000sr, Alinity i), Snibe (Maglumi 600, 800, 2000), Mindray (CL-900i, CL-1200i), Siemens (Centaur, Immulite), Bio-Rad',
    },
    {
        category: 'Electrolyte, coagulation & urine analyzers',
        brands: 'Cornley, Caretium, Stago Coagulation, Sysmex CA series, Erba ECL, Dirui Urine Analyzers, Urometer series, Medica EasyLyte',
    },
    {
        category: 'HbA1c, ESR & HPLC chromatography systems',
        brands: 'Bio-Rad (D-10, Variant II), Tosoh (G8, G11), Arkray Adams HA-8180, Alifax (Roller 20, Test 1), SD Biosensor F200, Meril AutoQuant',
    },
    {
        category: 'Blood gas (ABG), microbiology & POCT readers',
        brands: 'Radiometer (ABL80, ABL800), bioMérieux (Vitek 2, BacT/ALERT, Mini Vidas), Abbott i-STAT, Boditech Ichroma II, Siemens RAPIDPoint',
    },
]

const protocolSteps = [
    {
        step: '01',
        tag: 'Scan & accession',
        title: 'Tube barcode accessioning',
        desc: 'Patient intake generates a unique barcode label for EDTA or plain serum tubes before placing samples in the analyzer rack.',
    },
    {
        step: '02',
        tag: 'ASTM / HL7 query',
        title: 'Automated analyzer execution',
        desc: 'The analyzer reads the tube barcode, queries the worklist from OnePath, processes reagents, and emits raw frames over RS232 or TCP/IP.',
    },
    {
        step: '03',
        tag: 'Direct transfer',
        title: 'Report population & flagging',
        desc: 'OnePath Bridge parses the frame, populates every test parameter, and highlights abnormal values for pathologist review.',
    },
]

export default function MachineInterfacingPage() {
    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://onepathlab.com' },
                    { '@type': 'ListItem', position: 2, name: 'Features', item: 'https://onepathlab.com/lis-software' },
                    { '@type': 'ListItem', position: 3, name: 'Machine Interfacing', item: 'https://onepathlab.com/machine-interfacing' },
                ],
            },
            {
                '@type': 'TechArticle',
                headline: 'Bi-directional Machine Interfacing LIS | 200+ Analyzers',
                description: 'Automated laboratory analyzer interfacing middleware for Sysmex, Mindray, Erba, Roche, and Abbott instruments via ASTM and HL7.',
                author: { '@type': 'Organization', name: 'OnePath Lab' },
            },
            {
                '@type': 'FAQPage',
                mainEntity: interfacingFaqs.map((f) => ({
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
                    eyebrow="ASTM & HL7 analyzer integration middleware"
                    title="Bi-directional LIS analyzer integration & machine interfacing"
                    subtitle="Connect 200+ hematology, biochemistry, immunoassay, and electrolyte instruments straight to OnePath automated LIS software over RS232 serial or LAN TCP/IP with zero manual typing."
                    actions={
                        <>
                            <Link href="/trial" className="btn-primary">
                                <span>Start 7-day free trial</span>
                                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                            </Link>
                            <a href="tel:+919045757272" className="btn-secondary tabular-nums">
                                Call interfacing desk: +91 9045757272
                            </a>
                        </>
                    }
                    metrics={[
                        { metric: '200+', label: 'Supported models', detail: 'Sysmex, Mindray, Erba, Roche, Abbott' },
                        { metric: '< 1 sec', label: 'Packet ingestion', detail: 'Parsed right after instrument cycle' },
                        { metric: '0%', label: 'Transcription typos', detail: 'Direct digital value injection' },
                        { metric: '15 min', label: 'Remote setup', detail: 'Configured by OnePath engineers' },
                    ]}
                />

                {/* Protocol Workflow */}
                <section className="section-band-white">
                    <div className="site-container">
                        <SectionHeader
                            eyebrow="Protocol workflow"
                            title="From blood tube to final draft in three steps"
                        />

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 16 }}>
                            {protocolSteps.map((s) => (
                                <div key={s.step} className="surface-card" style={{ background: 'var(--bg-page)' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                                        <span className="font-mono-meta" style={{ fontSize: 13, fontWeight: 500, color: 'var(--brand-navy)' }}>
                                            Step {s.step}
                                        </span>
                                        <span className="font-mono-meta" style={{ fontSize: 12, color: 'var(--accent-ink)' }}>
                                            {s.tag}
                                        </span>
                                    </div>
                                    <h3 style={{ fontSize: 17, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 8 }}>{s.title}</h3>
                                    <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Analyzer Catalog */}
                <section className="section-band">
                    <div className="site-container">
                        <SectionHeader
                            eyebrow="Compatible instruments"
                            title="Pre-configured analyzer profiles"
                            subtitle="Included in every OnePath subscription with remote calibration support."
                        />

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))', gap: 16 }}>
                            {supportedAnalyzers.map((group) => (
                                <div key={group.category} className="surface-card">
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                                        <Server size={16} strokeWidth={1.5} style={{ color: 'var(--accent-ink)', flexShrink: 0 }} aria-hidden="true" />
                                        <h3 style={{ fontSize: 16, fontWeight: 500, color: 'var(--text-primary)' }}>{group.category}</h3>
                                    </div>
                                    <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>{group.brands}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <FaqSection
                    eyebrow="Technical FAQs"
                    title="Machine interfacing questions"
                    faqs={interfacingFaqs}
                    alternate={false}
                />

                <BottomCtaBand
                    title="Connect your lab analyzers in under 15 minutes"
                    subtitle="Start your 7-day trial and our interfacing engineers will configure your instrument bridge remotely."
                    secondaryLabel="Call interfacing engineer (+91 9045757272)"
                />
            </main>
            <Footer />
        </>
    )
}
