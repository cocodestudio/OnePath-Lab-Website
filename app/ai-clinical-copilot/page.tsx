import { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { PageHero, SectionHeader, FaqSection, BottomCtaBand } from '../components/PagePrimitives'
import { ArrowRight, Activity, ShieldAlert, TrendingUp, AlertTriangle, FileText, Cpu } from 'lucide-react'

export const metadata: Metadata = {
    title: 'Dual AI Clinical Copilot for Pathology Labs | Auto-Impressions & Delta Checks | OnePath',
    description: 'Next-gen Dual Gemini + Groq AI Clinical Copilot for diagnostic laboratories. Generates instant clinical impressions, calculates patient delta checks against past history, and warns of critical panic values.',
    keywords: [
        'AI pathology software',
        'AI clinical copilot LIS',
        'auto interpretation lab reports',
        'delta check pathology software',
        'panic value alert LIMS',
        'dual gemini groq clinical AI',
        'diagnostic clinical decision support',
    ],
    alternates: {
        canonical: 'https://onepathlab.com/ai-clinical-copilot',
    },
    openGraph: {
        title: 'Dual AI Clinical Copilot for Pathology Labs | OnePath Lab',
        description: 'Empower pathologists with dual AI clinical intelligence: automatic impressions, historical delta checks, and instant panic value alerts.',
        url: 'https://onepathlab.com/ai-clinical-copilot',
        siteName: 'OnePath Lab LIS',
        locale: 'en_IN',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Dual AI Clinical Copilot for Pathology | OnePath Lab',
        description: 'Next-generation Gemini + Groq AI clinical decision support for diagnostic laboratories.',
    },
}

const aiFaqs = [
    {
        q: 'How does the Dual AI Clinical Copilot work?',
        a: 'OnePath combines Google Gemini clinical reasoning with low-latency Groq inference. When analyzer values populate a report, the engine checks cross-parameter correlations, patient demographics, and past visit history to draft remarks in under 500 ms.',
    },
    {
        q: 'Does the AI replace the signing pathologist?',
        a: 'No. OnePath enforces a pathologist-in-the-loop workflow. The copilot drafts clinical notes and flags delta changes, while final authorization and digital signature always require a qualified pathologist.',
    },
    {
        q: 'What is a historical delta check?',
        a: 'A delta check compares today’s reading against the same patient’s earlier laboratory visits—for instance, catching a sharp Hemoglobin drop or Creatinine rise within 48 hours before release.',
    },
    {
        q: 'What are critical panic value warnings?',
        a: 'Life-threatening threshold breaches (such as Potassium above 6.5 mEq/L, Platelets below 20,000/µL, or Blood Glucose below 45 mg/dL) trigger high-visibility warnings and priority alerts for treating clinicians.',
    },
    {
        q: 'Is patient clinical data used to train public models?',
        a: 'No. Inference requests run over zero-retention enterprise endpoints, keeping patient records compliant with HIPAA and India’s DPDP Act 2023.',
    },
]

const pillars = [
    {
        icon: <Cpu size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: 'Clinical impression drafts',
        desc: 'Evaluates correlated findings (such as low MCV, low MCH, elevated RDW, and low Ferritin) to draft concise remarks for one-click pathologist edit and approval.',
    },
    {
        icon: <TrendingUp size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: 'Historical patient delta checks',
        desc: 'Cross-checks each parameter against the patient’s past test visits to highlight abrupt shifts—such as a 30% Hemoglobin fall or Creatinine surge.',
    },
    {
        icon: <AlertTriangle size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: 'Critical panic value alerts',
        desc: 'Threshold breaches on electrolytes, platelets, or glucose display immediate review warnings so urgent cases escalate before dispatch.',
    },
    {
        icon: <Activity size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: 'Demographic reference calibration',
        desc: 'Biological reference intervals adjust automatically for neonatal, pediatric, adult, and geriatric age brackets as well as biological sex.',
    },
    {
        icon: <FileText size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: 'Multi-panel corroboration',
        desc: 'Reviews CBC, liver function, and renal panels together to surface differential notes for pathologist inspection.',
    },
    {
        icon: <ShieldAlert size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: 'Derived clinical ratio formulas',
        desc: 'Computes eGFR (CKD-EPI), De Ritis ratio (AST/ALT), Albumin-to-Globulin ratio, and Friedewald LDL automatically without manual math.',
    },
]

export default function AiClinicalCopilotPage() {
    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://onepathlab.com' },
                    { '@type': 'ListItem', position: 2, name: 'Features', item: 'https://onepathlab.com/lis-software' },
                    { '@type': 'ListItem', position: 3, name: 'AI Clinical Copilot', item: 'https://onepathlab.com/ai-clinical-copilot' },
                ],
            },
            {
                '@type': 'TechArticle',
                headline: 'Dual AI Clinical Copilot for Diagnostic Pathology',
                description: 'Clinical AI decision support engine combining Google Gemini and Groq for automated impressions, delta checks, and panic alerts.',
                author: { '@type': 'Organization', name: 'OnePath Lab' },
            },
            {
                '@type': 'FAQPage',
                mainEntity: aiFaqs.map((f) => ({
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
                    eyebrow="Dual Gemini + Groq decision support"
                    title="Clinical copilot for impressions and delta verification"
                    subtitle="Assist pathologists during high-volume morning reporting with automated impression drafts, historical delta comparisons, and immediate panic value alerts."
                    actions={
                        <>
                            <Link href="/trial" className="btn-primary">
                                <span>Start 7-day free trial</span>
                                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                            </Link>
                            <a href="tel:+919045757272" className="btn-secondary tabular-nums">
                                Talk to specialist: +91 9045757272
                            </a>
                        </>
                    }
                    metrics={[
                        { metric: '< 500 ms', label: 'Inference latency', detail: 'Dual-engine failover pipeline' },
                        { metric: '100%', label: 'History comparison', detail: 'Automatic delta checks across visits' },
                        { metric: 'Real-time', label: 'Panic threshold flags', detail: 'Immediate warning before release' },
                        { metric: 'Zero-retention', label: 'DPDP & HIPAA safe', detail: 'Never trains public models' },
                    ]}
                />

                <section className="section-band-white">
                    <div className="site-container">
                        <SectionHeader
                            eyebrow="Clinical guardrails"
                            title="Six automated checks before pathologist sign-off"
                        />

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: 16 }}>
                            {pillars.map((card) => (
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

                <FaqSection eyebrow="Clinical safety FAQs" title="AI clinical copilot questions" faqs={aiFaqs} alternate={true} />

                <BottomCtaBand
                    title="Equip your pathologists with delta checks and auto-ratios"
                    subtitle="Try the Dual AI Clinical Copilot across your live laboratory panels during a 7-day trial."
                    secondaryLabel="Talk with clinical team (+91 9045757272)"
                />
            </main>
            <Footer />
        </>
    )
}
