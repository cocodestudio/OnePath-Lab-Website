import { Metadata } from 'next'
import Image from 'next/image'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { PageHero, SectionHeader, BottomCtaBand } from '../components/PagePrimitives'
import {
    Target,
    Lightbulb,
    ShieldCheck,
    Users,
    Heart,
    Check,
    Microscope,
    Server,
    Clock,
} from 'lucide-react'

export const metadata: Metadata = {
    title: 'About OnePath Lab | Cloud Pathology Software Team India',
    description: 'OnePath Lab builds ABDM-certified cloud LIS software in Ludhiana, India for 200+ diagnostic centres, pathologists & lab technicians.',
    keywords: [
        'about onepath lab',
        'pathology software company india',
        'cloud LIS founders ludhiana',
        'indian healthcare software startup',
        'laboratory information system team',
    ],
    alternates: {
        canonical: 'https://onepathlab.com/about',
    },
    openGraph: {
        title: 'About OnePath Lab | The Story Behind India’s Smart Cloud LIS',
        description: 'Empowering 200+ pathology laboratories across India with seamless analyzer interfacing, ABDM sync, and automated WhatsApp reports.',
        url: 'https://onepathlab.com/about',
        siteName: 'OnePath Lab LIS',
        locale: 'en_IN',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'About OnePath Lab | Building the Future of Diagnostics in India',
        description: 'Cloud Laboratory Information System engineered for speed, accuracy, and patient trust.',
    },
}

const team = [
    { name: 'Mr. Moh Abuzar', role: 'CEO & Co-founder', initials: 'MA', image: '/team/moh-abuzar.jpg', desc: '6+ years in software engineering, bringing reliable cloud infrastructure to regional diagnostic labs.' },
    { name: 'Mr. Vishal M. Hingve', role: 'Medical Laboratory Technologist |  LIS Specialist', initials: 'MZ', image: '/team/dr-mohd-zaid.jpg', desc: 'MSc Pathology. Guides clinical reporting structures, biological intervals, and NABL compliance workflows.' },
    { name: 'Mr. Adeel Ahmad', role: 'Lead Architect', initials: 'AA', image: '/team/adeel-ahmad.jpg', desc: '6+ years building high-volume cloud systems, HL7/ASTM bridges, and multi-tenant LIS pipelines.' },
    { name: 'Dr. Muzammil', role: 'Head · Operations & Onboarding', initials: 'DM', image: '/team/dr-muzammil.jpg', desc: 'Trained and onboarded staff across 200+ laboratories with hands-on diagnostic workflow experience.' },
]

const milestones = [
    { year: '2024', title: 'Founded in Ludhiana', desc: 'Started with a clear mandate: replace crash-prone local desktop software with a browser-based laboratory reporting platform.' },
    { year: '2025', title: '100+ labs & analyzer bridge', desc: 'Crossed 100 diagnostic labs and shipped our RS232/TCP-IP bi-directional machine interfacing agent.' },
    { year: '2026', title: 'Dual AI & ABDM M1 certification', desc: 'Launched dual clinical delta checks, Government ABDM/ABHA M1 integration, and automated Meta WhatsApp PDF delivery.' },
    { year: 'Today', title: '200+ labs & NABL compliance suite', desc: 'Powering 100K+ monthly reports across India with multi-branch B2B wallets, ISO 15189 audit trails, and dedicated onboarding.' },
]

const values = [
    { icon: <Target size={18} strokeWidth={1.5} aria-hidden="true" />, title: 'Precision first', desc: 'In clinical diagnostics, a transposed digit harms a patient. Every calculation and analyzer transfer prioritizes accuracy.' },
    { icon: <ShieldCheck size={18} strokeWidth={1.5} aria-hidden="true" />, title: 'Strict data isolation', desc: 'HIPAA-aligned, AES-256 encrypted AWS Mumbai infrastructure keeping each laboratory tenant isolated at the database level.' },
    { icon: <Lightbulb size={18} strokeWidth={1.5} aria-hidden="true" />, title: 'Practical workflows', desc: 'Every module—from tube barcodes to prepaid partner wallets—eliminates measurable minutes from daily technician work.' },
    { icon: <Users size={18} strokeWidth={1.5} aria-hidden="true" />, title: 'Responsive support', desc: 'Labs cannot pause during morning specimen rush. Direct engineer onboarding and phone support keep centers running.' },
    { icon: <Heart size={18} strokeWidth={1.5} aria-hidden="true" />, title: 'Patient clarity', desc: 'Patients waiting on lab findings deserve clean, verifiable reports delivered without waiting in counter queues.' },
    { icon: <Check size={18} strokeWidth={1.5} aria-hidden="true" />, title: 'Accessible pricing', desc: 'Single-doctor clinics in Tier-3 towns receive the same analyzer interfacing and ABDM compliance as multi-branch chains.' },
    { icon: <Server size={18} strokeWidth={1.5} aria-hidden="true" />, title: 'Zero-downtime reliability', desc: 'Multi-zone AWS Mumbai architecture and automated 4-hour backups keep morning collection rushes uninterrupted.' },
    { icon: <Clock size={18} strokeWidth={1.5} aria-hidden="true" />, title: 'Continuous clinical updates', desc: 'New analyzer drivers, NABL report formats, and ABDM schema updates ship seamlessly with zero manual installs.' },
]

export default function AboutUs() {
    return (
        <>
            <Navbar />
            <main id="main-content" tabIndex={-1} style={{ background: 'var(--bg-page)', minHeight: '100vh' }}>
                <PageHero
                    eyebrow="Our mission & team"
                    title="Built in Ludhiana for diagnostic labs across India"
                    subtitle="OnePath Lab is a cloud Laboratory Information System engineered by healthcare software developers and pathology specialists to make enterprise lab automation reliable and affordable."
                    metrics={[
                        { metric: '200+', label: 'Labs onboarded', detail: 'Across India' },
                        { metric: '100K+', label: 'Reports / month', detail: 'Generated automatically' },
                        { metric: '99.9%', label: 'Uptime SLA', detail: 'AWS Mumbai cluster' },
                        { metric: '4.9 / 5', label: 'Lab rating', detail: 'From verified lab owners' },
                    ]}
                />

                {/* Our Story */}
                <section className="section-band-white">
                    <div className="site-container">
                        <div className="about-story-grid">
                            <div>
                                <SectionHeader
                                    eyebrow="Our story"
                                    title="Born from watching lab benches re-type machine screens"
                                    maxWidth={520}
                                />
                                <p style={{ fontSize: 15.5, color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: 16 }}>
                                    In 2024, our founders visited pathology labs across North India and observed the same daily bottleneck: technicians manually reading readings off cell counters, typing them into aging desktop software, printing stacks of paper, and handing envelopes across a counter.
                                </p>
                                <p style={{ fontSize: 15.5, color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: 16 }}>
                                    Patients waited hours for reports that could be verified and dispatched over WhatsApp in seconds. Diagnostic software had barely changed in a decade.
                                </p>
                                <p style={{ fontSize: 15.5, color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: 24 }}>
                                    We brought software architects and NABL-trained pathologists together to build a cloud-native LIS from the ground up.
                                </p>
                                <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                                    {[
                                        'Designed alongside active lab owners and technicians',
                                        'Direct bi-directional ASTM & HL7 analyzer interfacing',
                                        'Direct engineering support over WhatsApp and phone',
                                    ].map((pt) => (
                                        <li key={pt} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14.5, fontWeight: 500, color: 'var(--text-primary)' }}>
                                            <Check size={16} strokeWidth={1.75} style={{ color: 'var(--positive)', flexShrink: 0 }} aria-hidden="true" />
                                            <span>{pt}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                                {[
                                    { icon: <Microscope size={18} strokeWidth={1.5} aria-hidden="true" />, title: 'Built for Indian diagnostics', desc: 'Addresses real operational requirements—from NABL ISO 15189 logs to multi-tier referral commissions and ABDM M1 sync.' },
                                    { icon: <Server size={18} strokeWidth={1.5} aria-hidden="true" />, title: 'Cloud-first architecture', desc: 'No fragile local servers or manual pen-drive backups. Access your laboratory workstation safely from any modern browser.' },
                                    { icon: <Clock size={18} strokeWidth={1.5} aria-hidden="true" />, title: '4-second WhatsApp dispatch', desc: 'From pathologist digital authorization to QR-verified PDF arrival on patient phones in seconds.' },
                                ].map((card) => (
                                    <div key={card.title} className="surface-card" style={{ background: 'var(--bg-page)', display: 'flex', gap: 16, alignItems: 'flex-start' }}>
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
                                            {card.icon}
                                        </span>
                                        <div>
                                            <h3 style={{ fontSize: 15.5, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 4 }}>{card.title}</h3>
                                            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>{card.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Timeline */}
                <section className="section-band">
                    <div className="site-container">
                        <SectionHeader eyebrow="Journey" title="Milestones from 2024 to today" />

                        <div className="about-timeline-grid">
                            {milestones.map((m) => (
                                <div key={m.year} className="surface-card" style={{ display: 'flex', gap: 20, alignItems: 'flex-start', flexWrap: 'wrap' }}>
                                    <span className="font-mono-meta" style={{
                                        padding: '4px 10px',
                                        borderRadius: 6,
                                        background: 'var(--bg-raised)',
                                        color: 'var(--brand-navy)',
                                        fontSize: 13,
                                        fontWeight: 500,
                                        flexShrink: 0,
                                    }}>
                                        {m.year}
                                    </span>
                                    <div style={{ flex: 1, minWidth: 240 }}>
                                        <h3 style={{ fontSize: 16.5, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 6 }}>{m.title}</h3>
                                        <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>{m.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Core Values */}
                <section className="section-band-white">
                    <div className="site-container">
                        <SectionHeader
                            eyebrow="Principles"
                            title="What guides every engineering release"
                        />

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 16 }}>
                            {values.map((v) => (
                                <div key={v.title} className="surface-card" style={{ background: 'var(--bg-page)' }}>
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
                                        {v.icon}
                                    </span>
                                    <h3 style={{ fontSize: 16, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 6 }}>{v.title}</h3>
                                    <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>{v.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Leadership */}
                <section className="section-band">
                    <div className="site-container">
                        <SectionHeader eyebrow="Leadership" title="The team behind OnePath Lab" />

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: 16 }}>
                            {team.map((t) => (
                                <div key={t.name} className="surface-card team-card">
                                    <div className="team-avatar-shell">
                                        <div className="team-avatar-frame">
                                            <Image
                                                src={t.image}
                                                alt={`${t.name} — ${t.role}`}
                                                width={192}
                                                height={192}
                                                className="team-avatar-img"
                                            />
                                        </div>
                                    </div>
                                    <div style={{ fontSize: 16.5, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 2 }}>{t.name}</div>
                                    <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--accent-ink)', marginBottom: 10 }}>{t.role}</div>
                                    <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>{t.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <BottomCtaBand
                    title="Ready to move your lab onto OnePath"
                    subtitle="Start a 7-day trial with no credit card or talk directly with our clinical onboarding team."
                    secondaryType="link"
                    secondaryLabel="Talk to sales"
                    secondaryHref="/contact"
                />
            </main>
            <Footer />

            <style>{`
                .about-story-grid {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 48px;
                    align-items: start;
                }
                .about-timeline-grid {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 16px;
                }
                .team-card {
                    display: flex;
                    flex-direction: column;
                }
                .team-avatar-shell {
                    width: 104px;
                    height: 104px;
                    padding: 5px;
                    border-radius: 50% 50% 50% 18px;
                    background: linear-gradient(135deg, var(--brand-navy) 0%, var(--accent) 100%);
                    box-shadow: 0 10px 24px rgba(15, 53, 87, 0.14);
                    margin-bottom: 18px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .team-avatar-frame {
                    width: 100%;
                    height: 100%;
                    border-radius: 50%;
                    overflow: hidden;
                    background: var(--bg-surface);
                    border: 2.5px solid #ffffff;
                }
                .team-avatar-img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    object-position: center 15%;
                    display: block;
                    border-radius: 50%;
                }
                @media (max-width: 860px) {
                    .about-story-grid,
                    .about-timeline-grid {
                        grid-template-columns: 1fr;
                        gap: 24px;
                    }
                }
            `}</style>
        </>
    )
}
