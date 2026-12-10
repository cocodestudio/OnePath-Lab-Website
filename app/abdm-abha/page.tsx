import { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { PageHero, SectionHeader, FaqSection, BottomCtaBand } from '../components/PagePrimitives'
import { ArrowRight, HeartPulse, Database, Zap } from 'lucide-react'

export const metadata: Metadata = {
    title: 'ABDM Compliant Laboratory Software India & ABHA Integrated LIS | OnePath Lab',
    description: 'Diagnostic lab software with ABDM integration and ABHA M1 certification in India. Generate ABHA IDs via Aadhaar/Mobile OTP, sync FHIR diagnostic records to National Health Locker, and claim Govt DHIS cash incentives.',
    keywords: [
        'diagnostic lab software with ABDM integration',
        'LIS software with ABHA integration',
        'ABDM compliant laboratory software India',
        'ABDM integrated pathology laboratory software',
        'abdm certified lis',
        'abha integration pathology',
        'dhis cash incentive diagnostic lab',
        'HFR registered laboratory software',
    ],
    alternates: {
        canonical: 'https://onepathlab.com/abdm-abha',
    },
    openGraph: {
        title: 'Govt. ABDM & ABHA M1 Certified LIS | OnePath Lab',
        description: 'Empower your laboratory with official ABDM M1 integration. Issue ABHA IDs, push to National Health Locker, and claim Govt. DHIS cash rewards.',
        url: 'https://onepathlab.com/abdm-abha',
        siteName: 'OnePath Lab LIS',
        locale: 'en_IN',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Govt. ABDM M1 & ABHA Pathology LIS | OnePath Lab',
        description: 'Earn DHIS cash incentives and issue verified ABHA diagnostic reports with OnePath Cloud LIS.',
    },
}

const abdmFaqs = [
    {
        q: 'What is ABDM Milestone 1 (M1) certification?',
        a: 'Milestone 1 (M1) is the National Health Authority (NHA) certification authorizing digital health software to create ABHA IDs, verify existing ABHA addresses via Aadhaar or mobile OTP, and link patient demographics to lab records.',
    },
    {
        q: 'How does the Government Digital Health Incentive Scheme (DHIS) work?',
        a: 'Under the NHA DHIS scheme, diagnostic centers receive direct incentives per verified ABHA creation and linked health record. OnePath logs eligible transactions and compiles monthly reconciliation exports.',
    },
    {
        q: 'Can our lab generate ABHA IDs if a patient does not carry Aadhaar?',
        a: 'Yes. OnePath supports Aadhaar OTP verification, mobile OTP verification, and direct scanning of patient ABHA QR codes from Aarogya Setu or ABHA PHR apps.',
    },
    {
        q: 'How do patients view their diagnostic reports in the National Health Locker?',
        a: 'Once a pathologist authorizes the report, OnePath formats the clinical findings into HL7 FHIR JSON and transmits them over the ABDM gateway to the patient’s linked PHR app.',
    },
    {
        q: 'Does ABDM integration require extra technical setup from our lab?',
        a: 'Your lab only needs a Health Facility Registry (HFR) ID, which our onboarding team helps register in roughly 10 minutes. OnePath manages the cryptographic keys and NHA API bridges.',
    },
]

const abdmCapabilities = [
    {
        icon: <HeartPulse size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: 'Instant ABHA ID creation & verification',
        desc: 'Enter the patient’s 12-digit Aadhaar or mobile number at intake. After OTP verification, an official 14-digit ABHA ID and digital card link directly to the bill.',
    },
    {
        icon: <Database size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: 'Automated FHIR sync to Health Locker',
        desc: 'Upon pathologist authorization, OnePath packages clinical results into HL7 FHIR format and syncs them with the patient’s national PHR account.',
    },
    {
        icon: <Zap size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: 'DHIS incentive tracking & exports',
        desc: 'Every eligible ABHA transaction is logged automatically so you can export monthly DHIS reconciliation reports without manual spreadsheets.',
    },
]

export default function AbdmAbhaPage() {
    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://onepathlab.com' },
                    { '@type': 'ListItem', position: 2, name: 'Features', item: 'https://onepathlab.com/lis-software' },
                    { '@type': 'ListItem', position: 3, name: 'ABDM & ABHA M1', item: 'https://onepathlab.com/abdm-abha' },
                ],
            },
            {
                '@type': 'TechArticle',
                headline: 'Govt. ABDM & ABHA M1 Certified Pathology LIS',
                description: 'Complete guide to Ayushman Bharat Digital Mission (ABDM) Milestone 1 compliance and DHIS cash incentives for diagnostic laboratories.',
                author: { '@type': 'Organization', name: 'OnePath Lab' },
            },
            {
                '@type': 'FAQPage',
                mainEntity: abdmFaqs.map((f) => ({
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
                    eyebrow="NHA Milestone 1 (M1) & HFR certified"
                    title="ABDM compliant laboratory software & ABHA integrated LIS"
                    subtitle="Generate patient ABHA IDs in seconds, push verified HL7 FHIR reports to the National Health Locker, and track Government DHIS payouts directly inside OnePath."
                    actions={
                        <>
                            <Link href="/trial" className="btn-primary">
                                <span>Start 7-day free trial</span>
                                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                            </Link>
                            <a href="tel:+919045757272" className="btn-secondary tabular-nums">
                                Call ABDM desk: +91 9045757272
                            </a>
                        </>
                    }
                    metrics={[
                        { metric: 'Milestone 1', label: 'NHA certified engine', detail: 'ABHA generation & verification' },
                        { metric: 'Up to ₹500', label: 'Daily DHIS incentives', detail: 'Tracked per verified transaction' },
                        { metric: '10 sec', label: 'ABHA OTP creation', detail: 'Aadhaar & mobile number verification' },
                        { metric: 'HL7 FHIR', label: 'Interoperability', detail: 'Syncs with Aarogya Setu & ABHA apps' },
                    ]}
                />

                <section className="section-band-white">
                    <div className="site-container">
                        <SectionHeader
                            eyebrow="National health compliance"
                            title="Built directly into front-desk intake and pathologist sign-off"
                        />

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 16 }}>
                            {abdmCapabilities.map((card) => (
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

                <FaqSection eyebrow="Compliance FAQs" title="ABDM & ABHA questions" faqs={abdmFaqs} alternate={true} />

                <BottomCtaBand
                    title="Enable ABDM M1 compliance in your laboratory"
                    subtitle="Our team assists with Health Facility Registry (HFR) onboarding and DHIS setup during your 7-day free trial."
                    secondaryLabel="Call ABDM desk (+91 9045757272)"
                />
            </main>
            <Footer />
        </>
    )
}
