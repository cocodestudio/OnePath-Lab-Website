import { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { PageHero, SectionHeader, FaqSection, BottomCtaBand } from '../components/PagePrimitives'
import { ArrowRight, Send, QrCode, FileText } from 'lucide-react'

export const metadata: Metadata = {
    title: 'Pathology Software with WhatsApp Reports & QR Verification | OnePath Cloud LIS',
    description: 'Automatic lab report software with WhatsApp integration. Deliver digitally signed diagnostic PDF reports directly to patient and doctor WhatsApp in 4 seconds with QR verification and patient portal access.',
    keywords: [
        'pathology software with WhatsApp integration',
        'lab software with WhatsApp reports',
        'pathology report generation software',
        'automatic lab report software',
        'pathology software with digital signature',
        'pathology software with patient portal',
        'lab software with patient WhatsApp delivery',
        'whatsapp lab reports',
        'QR code report verification',
    ],
    alternates: {
        canonical: 'https://onepathlab.com/whatsapp-reports',
    },
    openGraph: {
        title: 'Automated WhatsApp Reports & QR Verification | OnePath Lab',
        description: 'Instant PDF report delivery on WhatsApp with digital signatures and smartphone QR verification in 4 seconds.',
        url: 'https://onepathlab.com/whatsapp-reports',
        siteName: 'OnePath Lab LIS',
        locale: 'en_IN',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Automated WhatsApp Lab Reports & Dynamic QR Verification',
        description: 'Deliver pathology reports instantly to patient WhatsApp with tamper-proof QR verification.',
    },
}

const whatsappFaqs = [
    {
        q: 'Does OnePath use the official Meta WhatsApp Business API?',
        a: 'Yes. OnePath dispatches reports through official Meta Cloud WhatsApp Business APIs rather than unofficial browser extensions, preventing number blocks and guaranteeing audit reliability.',
    },
    {
        q: 'How fast are reports delivered after authorization?',
        a: 'Within 4 seconds. The moment a pathologist clicks Authorize & Sign, OnePath renders the PDF and sends it to both the patient and the referring clinician.',
    },
    {
        q: 'How does dynamic QR verification work?',
        a: 'Every printed or WhatsApp PDF includes a cryptographic QR code. Scanning it with any smartphone camera opens your verified HTTPS report portal showing the authentic record directly from your lab vault.',
    },
    {
        q: 'Can we embed consultant digital signatures?',
        a: 'Yes. Pathologists, microbiologists, and biochemists upload authorized signatures that apply automatically with authorization timestamps meeting NABL ISO 15189 requirements.',
    },
    {
        q: 'What happens if a patient replies to the lab WhatsApp number?',
        a: 'Patients can request past reports, view fasting preparation instructions, or re-download payment receipts through the interactive WhatsApp menu.',
    },
]

const advantages = [
    {
        icon: <Send size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: 'Zero manual copy-pasting',
        desc: 'Staff never save patient phone numbers on personal phones or manually attach PDFs. Queueing, formatting, and dispatch run automatically.',
    },
    {
        icon: <QrCode size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: 'Smartphone QR authenticity pass',
        desc: 'Hospitals, airlines, or patients scan the report QR code with any camera to verify the genuine signed PDF on HTTPS.',
    },
    {
        icon: <FileText size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: 'Digital signatures & NABL trail',
        desc: 'Consultant signatures apply with authorization timestamps and lock the PDF against post-sign edits.',
    },
]

export default function WhatsappReportsPage() {
    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://onepathlab.com' },
                    { '@type': 'ListItem', position: 2, name: 'Features', item: 'https://onepathlab.com/lis-software' },
                    { '@type': 'ListItem', position: 3, name: 'WhatsApp Reports & QR', item: 'https://onepathlab.com/whatsapp-reports' },
                ],
            },
            {
                '@type': 'TechArticle',
                headline: 'Automated WhatsApp Pathology Reports & Dynamic QR Verification',
                description: 'Deliver diagnostic PDF reports to patient and doctor WhatsApp in seconds with tamper-proof QR verification and digital signatures.',
                author: { '@type': 'Organization', name: 'OnePath Lab' },
            },
            {
                '@type': 'FAQPage',
                mainEntity: whatsappFaqs.map((f) => ({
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
                    eyebrow="Official Meta WhatsApp Business API"
                    title="Pathology report software with WhatsApp integration & QR verification"
                    subtitle="Automatic lab report generation and WhatsApp delivery in under 4 seconds. Send pathologist-signed diagnostic PDFs straight to patients and referring doctors while cutting stationery costs."
                    actions={
                        <>
                            <Link href="/trial" className="btn-primary">
                                <span>Start 7-day free trial</span>
                                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                            </Link>
                            <a
                                href="https://api.whatsapp.com/send?phone=9045757272&text=Hello%20OnePath,%20send%20me%20a%20sample%20diagnostic%20report%20on%20WhatsApp"
                                target="_blank"
                                rel="noreferrer"
                                className="btn-secondary"
                            >
                                Request sample report on WhatsApp
                            </a>
                        </>
                    }
                    metrics={[
                        { metric: '< 4 sec', label: 'Dispatch latency', detail: 'Triggered on pathologist authorization' },
                        { metric: '98%', label: 'Patient open rate', detail: 'Delivered directly to WhatsApp' },
                        { metric: '₹8 / patient', label: 'Stationery savings', detail: 'Cuts pre-printed paper and toner' },
                        { metric: 'QR verified', label: 'Cryptographic check', detail: 'Scannable on any mobile camera' },
                    ]}
                />

                <section className="section-band-white">
                    <div className="site-container">
                        <SectionHeader
                            eyebrow="Patient experience"
                            title="Built for reliability and tamper-proof delivery"
                        />

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 16 }}>
                            {advantages.map((card) => (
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

                <FaqSection eyebrow="Delivery FAQs" title="WhatsApp dispatch questions" faqs={whatsappFaqs} alternate={true} />

                <BottomCtaBand
                    title="Send your first automated WhatsApp report in minutes"
                    subtitle="Your 7-day trial includes complimentary WhatsApp report credits so you can test instant delivery on your own phone."
                    secondaryType="whatsapp"
                    secondaryLabel="Request sample report"
                    secondaryHref="https://api.whatsapp.com/send?phone=9045757272&text=Hello%20OnePath,%20send%20me%20a%20sample%20diagnostic%20report%20on%20WhatsApp"
                />
            </main>
            <Footer />
        </>
    )
}
