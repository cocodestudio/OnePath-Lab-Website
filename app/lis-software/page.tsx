import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import LisStats from './LisStats'
import { PageHero, SectionHeader, BottomCtaBand } from '../components/PagePrimitives'
import {
    ArrowRight,
    Shield,
    Users,
    BarChart3,
    Smartphone,
    Lock,
    Server,
    Clock,
    Microscope,
    GitBranch,
    CreditCard,
    MessageSquare,
    TrendingUp,
    Database,
    Cpu,
    FlaskConical,
    AlertCircle,
    Check,
    Minus,
} from 'lucide-react'

export const metadata: Metadata = {
    title: 'Best Cloud LIS Software in India | Laboratory Information System | OnePath Lab',
    description: 'Modern, NABL ISO 15189 compliant cloud LIS software for diagnostic and pathology labs. Bi-directional machine interfacing for 200+ analyzers, WhatsApp report delivery, multi-branch control & DPDP compliance.',
    alternates: {
        canonical: 'https://onepathlab.com/lis-software',
    },
    openGraph: {
        title: 'Best Cloud LIS Software in India | OnePath Lab',
        description: 'Transform your pathology lab with automated machine interfacing, WhatsApp reports, and multi-tenant security.',
        url: 'https://onepathlab.com/lis-software',
        siteName: 'OnePath Lab',
        locale: 'en_IN',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Cloud LIS Software for Modern Pathology Labs | OnePath Lab',
        description: 'Automate your lab from patient registration to WhatsApp delivery in 4 minutes.',
    },
}

const coreFeatures = [
    { icon: <Cpu size={18} strokeWidth={1.5} aria-hidden="true" />, title: 'Smart rules engine', desc: 'Automated calculations for derived parameters, delta checks against patient history, and age- and gender-calibrated flagging.' },
    { icon: <Microscope size={18} strokeWidth={1.5} aria-hidden="true" />, title: 'Machine interfacing', desc: 'Bi-directional integration with 200+ analyzer models (Sysmex, Roche, Abbott, Mindray, Beckman). Results flow directly into reports.' },
    { icon: <Users size={18} strokeWidth={1.5} aria-hidden="true" />, title: 'Front-desk reception portal', desc: 'Patient intake terminal with barcode tube printing, cash and UPI billing, token queue display, and doctor-only edit locks.' },
    { icon: <FlaskConical size={18} strokeWidth={1.5} aria-hidden="true" />, title: 'Reagents & stock management', desc: 'Consumable inventory control with real-time valuation, 2–8°C cold-chain logs, batch tracking, and expiry alerts.' },
    { icon: <MessageSquare size={18} strokeWidth={1.5} aria-hidden="true" />, title: 'WhatsApp automation', desc: 'Reports dispatched to patients and referring doctors via WhatsApp, SMS, and email within seconds of digital authorization.' },
    { icon: <GitBranch size={18} strokeWidth={1.5} aria-hidden="true" />, title: 'Multi-branch management', desc: 'Manage multiple lab branches from one console. Each center maintains independent queues and billing with central MIS.' },
    { icon: <CreditCard size={18} strokeWidth={1.5} aria-hidden="true" />, title: 'Integrated billing & finance', desc: 'GST-compliant invoicing, corporate B2B billing, credit limits, doctor commissions, and daily counter closing tallies.' },
    { icon: <BarChart3 size={18} strokeWidth={1.5} aria-hidden="true" />, title: 'Real-time analytics', desc: 'Dashboards for turnaround time (TAT), test volume trends, revenue ledgers, referral metrics, and reagent consumption.' },
    { icon: <Smartphone size={18} strokeWidth={1.5} aria-hidden="true" />, title: 'Mobile-ready portals', desc: 'Web portals for phlebotomists (home collection), referring doctors, and patients accessible on any device.' },
]

const securityFeatures = [
    { icon: <Lock size={18} strokeWidth={1.5} aria-hidden="true" />, title: 'AES-256 encryption', desc: 'Patient records encrypted at rest with AES-256 and in transit over TLS 1.3.' },
    { icon: <Server size={18} strokeWidth={1.5} aria-hidden="true" />, title: 'AWS Mumbai infrastructure', desc: 'Hosted in AWS Asia Pacific (ap-south-1) with automated backups every 4 hours and 30-day retention.' },
    { icon: <Shield size={18} strokeWidth={1.5} aria-hidden="true" />, title: 'DPDP Act 2023 aligned', desc: 'Explicit consent architecture, purpose limitation, and data export compliance under Indian privacy law.' },
    { icon: <Database size={18} strokeWidth={1.5} aria-hidden="true" />, title: 'Multi-tenant isolation', desc: 'Every laboratory operates in an isolated tenant namespace enforced at the database layer.' },
    { icon: <Users size={18} strokeWidth={1.5} aria-hidden="true" />, title: 'Role-based access control', desc: 'Separate permissions for Admin, Pathologist, Technician, Receptionist, Accountant, and Doctor roles.' },
    { icon: <AlertCircle size={18} strokeWidth={1.5} aria-hidden="true" />, title: '24/7 monitoring', desc: 'Automated anomaly alerts and continuous uptime monitoring backing a 99.9% availability SLA.' },
]

const multiTenancyPoints = [
    { title: 'Complete data isolation', desc: 'Records, reports, staff, and configurations are scoped strictly by tenant ID so no lab can access another lab’s records.' },
    { title: 'Independent customization', desc: 'Configure test masters, reference ranges, report templates, letterheads, and fee schedules without affecting other tenants.' },
    { title: 'Separate audit trails', desc: 'Every creation, edit, and sign-off is logged in an immutable per-lab audit history formatted for NABL inspections.' },
    { title: 'Per-lab backup & recovery', desc: 'Snapshots remain isolated per laboratory so a point-in-time restore affects only your facility.' },
    { title: 'Predictable peak performance', desc: 'Morning collection spikes at one center do not degrade reporting latency across neighboring laboratories.' },
]

const comparisonData: Array<{ feature: string; onepath: boolean | string; offline: boolean | string; saas: boolean | string }> = [
    { feature: 'Cloud-based access anywhere', onepath: true, offline: false, saas: true },
    { feature: 'Bi-directional machine interfacing', onepath: true, offline: false, saas: false },
    { feature: 'Front-desk receptionist portal & queue', onepath: true, offline: false, saas: false },
    { feature: 'Reagents & stock expiry tracking', onepath: true, offline: false, saas: false },
    { feature: 'Auto-calculations & delta checks', onepath: true, offline: false, saas: false },
    { feature: 'WhatsApp report delivery', onepath: true, offline: false, saas: true },
    { feature: 'Multi-branch management', onepath: true, offline: false, saas: false },
    { feature: 'NABL QC module (ISO 15189)', onepath: true, offline: false, saas: false },
    { feature: 'Patient & doctor portals', onepath: true, offline: false, saas: false },
    { feature: 'B2B corporate billing', onepath: true, offline: false, saas: false },
    { feature: 'Real-time MIS analytics', onepath: true, offline: false, saas: true },
    { feature: 'ABHA / ABDM integration', onepath: true, offline: false, saas: false },
    { feature: 'Free data migration', onepath: true, offline: 'N/A', saas: false },
    { feature: 'AWS Mumbai cloud infrastructure', onepath: true, offline: false, saas: false },
    { feature: 'Per-lab data isolation', onepath: true, offline: true, saas: false },
    { feature: 'Automatic software updates', onepath: true, offline: false, saas: true },
    { feature: 'Starting price', onepath: '₹3,999 / 6 mo', offline: '₹25,000 upfront', saas: '₹5,999 / yr' },
]

const pipelineSteps = [
    { step: '01', time: '< 60 sec', title: 'Patient registration', desc: 'Receptionist registers patient with barcode generation, links referring doctor or corporate rate tier, and sends SMS confirmation.' },
    { step: '02', time: '< 2 min', title: 'Sample collection & accession', desc: 'Barcode scanned at collection with tube color and storage hints suggested automatically; phlebotomist home pickups sync live.' },
    { step: '03', time: 'Automated', title: 'Machine analysis', desc: 'Results stream from the analyzer via HL7 or ASTM interfacing while rules flag critical values and derived ratios compute automatically.' },
    { step: '04', time: '< 30 sec', title: 'Clinical validation', desc: 'Technician verifies fetched values against biological intervals and historical delta comparisons.' },
    { step: '05', time: '< 2 min', title: 'Pathologist approval', desc: 'Doctor reviews the draft report on desktop or mobile and applies a digital signature, locking the record against edits.' },
    { step: '06', time: '< 10 sec', title: 'Report delivery', desc: 'NABL-format PDF with verification QR dispatches automatically via WhatsApp, SMS, email, and the doctor portal.' },
]

const integrations = [
    { name: 'PayU India', desc: 'B2B wallet & UPI counter reconciliation' },
    { name: 'WhatsApp API', desc: 'Official Meta report & receipt delivery' },
    { name: 'ABHA / ABDM', desc: 'Health ID & National Health Locker sync' },
    { name: 'Sysmex', desc: 'Hematology analyzer bi-directional bridge' },
    { name: 'Roche Cobas', desc: 'Biochemistry & immunoassay sync' },
    { name: 'Mindray', desc: 'BC and BS series direct interfacing' },
    { name: 'Abbott', desc: 'Immunoassay middleware integration' },
    { name: 'EkaCare', desc: 'Prescription & PHR interoperability' },
]

function CompCell({ val }: { val: boolean | string }) {
    if (typeof val === 'string') {
        return <span className="tabular-nums" style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--text-primary)' }}>{val}</span>
    }
    if (val) {
        return (
            <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 26, height: 26, borderRadius: 6, background: 'var(--positive-bg)', color: 'var(--positive)' }} aria-label="Included">
                <Check size={15} strokeWidth={1.75} aria-hidden="true" />
            </span>
        )
    }
    return (
        <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 26, height: 26, color: 'var(--text-muted)' }} aria-label="Not included">
            <Minus size={15} strokeWidth={1.5} aria-hidden="true" />
        </span>
    )
}

export default function LISSoftware() {
    return (
        <>
            <Navbar />
            <main id="main-content" tabIndex={-1} style={{ background: 'var(--bg-page)', minHeight: '100vh' }}>
                <PageHero
                    eyebrow="Cloud Laboratory Information System (LIS / LIMS)"
                    title="Complete cloud LIS & LIMS software for Indian diagnostic centres"
                    subtitle="Automate patient intake, barcode sample tracking, bi-directional analyzer interfacing, pathology billing, clinical delta checks, NABL audit trails, and instant WhatsApp delivery from one cloud workspace."
                    actions={
                        <>
                            <a href="https://lis.onepathlab.com" target="_blank" rel="noreferrer" className="btn-primary">
                                <span>Open LIS portal</span>
                                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                            </a>
                            <Link href="/trial" className="btn-secondary">
                                Start 7-day free trial
                            </Link>
                        </>
                    }
                    badges={['NABL ISO 15189 ready', 'DPDP Act 2023 aligned', 'AWS Mumbai (ap-south-1)', 'ABDM M1 certified']}
                />

                <LisStats />

                {/* Core Capabilities */}
                <section className="section-band-white">
                    <div className="site-container">
                        <SectionHeader
                            eyebrow="Core capabilities"
                            title="One platform across reception, lab bench, and accounts"
                            subtitle="Built for single-center pathology labs and multi-branch diagnostic chains."
                        />

                        <div className="lis-card-grid">
                            {coreFeatures.map((f) => (
                                <article key={f.title} className="surface-card">
                                    <span className="lis-icon-box">{f.icon}</span>
                                    <h3 style={{ fontSize: 16.5, fontWeight: 500, color: 'var(--text-primary)', margin: '14px 0 8px' }}>
                                        {f.title}
                                    </h3>
                                    <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--text-secondary)', margin: 0 }}>
                                        {f.desc}
                                    </p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Multi-tenancy & Architecture */}
                <section className="section-band">
                    <div className="site-container">
                        <div className="lis-split-grid">
                            <div>
                                <SectionHeader
                                    eyebrow="Multi-tenant isolation"
                                    title="Every laboratory runs in an isolated database namespace"
                                    subtitle="More than 200 labs run on OnePath infrastructure with strict tenant isolation enforced at the database layer."
                                    maxWidth={560}
                                />

                                <ul className="tenant-points-list">
                                    {multiTenancyPoints.map((p) => (
                                        <li key={p.title} className="tenant-point-row">
                                            <span className="tenant-check">
                                                <Check size={14} strokeWidth={1.75} aria-hidden="true" />
                                            </span>
                                            <div>
                                                <div style={{ fontSize: 14.5, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 4 }}>
                                                    {p.title}
                                                </div>
                                                <div style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                                                    {p.desc}
                                                </div>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                                <div className="surface-card">
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14.5, fontWeight: 500, color: 'var(--text-primary)' }}>
                                            <Database size={16} strokeWidth={1.5} aria-hidden="true" />
                                            Tenant isolation ledger
                                        </span>
                                        <span className="font-mono-meta" style={{ fontSize: 12, color: 'var(--accent-ink)' }}>
                                            lab_id scoped
                                        </span>
                                    </div>

                                    {['Lab A · Sharma Diagnostics', 'Lab B · Apex Path Labs', 'Lab C · HealthFirst Center', 'Lab D · Metro Diagnostics'].map((lab, i) => (
                                        <div key={lab} style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            padding: '10px 12px',
                                            borderRadius: 8,
                                            background: i === 0 ? 'var(--accent-tint)' : 'var(--bg-page)',
                                            border: '1px solid var(--border-hairline)',
                                            marginBottom: 8,
                                            gap: 12,
                                        }}>
                                            <span style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--text-primary)' }}>{lab}</span>
                                            <span className="font-mono-meta" style={{ fontSize: 11.5, color: 'var(--positive)' }}>Isolated</span>
                                        </div>
                                    ))}

                                    <div style={{
                                        marginTop: 12,
                                        padding: '10px 12px',
                                        borderRadius: 8,
                                        background: 'var(--negative-bg)',
                                        border: '1px solid rgba(185, 28, 28, 0.2)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 8,
                                        fontSize: 12.5,
                                        fontWeight: 500,
                                        color: 'var(--negative)',
                                    }}>
                                        <Shield size={15} strokeWidth={1.5} aria-hidden="true" />
                                        <span>Cross-tenant queries blocked at ORM &amp; DB level</span>
                                    </div>
                                </div>

                                <div className="lis-mini-stats">
                                    {[
                                        { label: 'Uptime SLA', value: '99.9%', icon: <TrendingUp size={16} strokeWidth={1.5} aria-hidden="true" /> },
                                        { label: 'Backup interval', value: 'Every 4h', icon: <Clock size={16} strokeWidth={1.5} aria-hidden="true" /> },
                                        { label: 'Encryption', value: 'AES-256', icon: <Lock size={16} strokeWidth={1.5} aria-hidden="true" /> },
                                        { label: 'Data residency', value: 'India only', icon: <Server size={16} strokeWidth={1.5} aria-hidden="true" /> },
                                    ].map((st) => (
                                        <div key={st.label} className="surface-card" style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
                                            <span className="lis-icon-box" style={{ width: 32, height: 32 }}>{st.icon}</span>
                                            <div>
                                                <div className="tabular-nums" style={{ fontSize: 15, fontWeight: 500, color: 'var(--text-primary)' }}>{st.value}</div>
                                                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{st.label}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Security & Compliance */}
                <section className="section-band-white">
                    <div className="site-container">
                        <SectionHeader
                            eyebrow="Security & compliance"
                            title="Safeguards for patient clinical records"
                            subtitle="Patient demographics and diagnostic findings stay encrypted in Indian data centers."
                        />

                        <div className="lis-card-grid">
                            {securityFeatures.map((f) => (
                                <div key={f.title} className="surface-card" style={{ background: 'var(--bg-page)', display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                                    <span className="lis-icon-box" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-hairline)' }}>{f.icon}</span>
                                    <div>
                                        <h3 style={{ fontSize: 15.5, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 6 }}>{f.title}</h3>
                                        <p style={{ fontSize: 13.5, lineHeight: 1.6, color: 'var(--text-secondary)', margin: 0 }}>{f.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="compliance-strip">
                            <div>
                                <div style={{ fontSize: 18, fontWeight: 500, color: 'var(--text-on-ink)', marginBottom: 4 }}>
                                    Compliance standards
                                </div>
                                <div style={{ fontSize: 13.5, color: 'var(--text-on-ink-secondary)' }}>
                                    Built around Indian healthcare diagnostic and data protection mandates
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                                {['NABL ISO 15189', 'DPDP Act 2023', 'ISO 27001', 'HIPAA aligned', 'ABDM / ABHA'].map((cert) => (
                                    <span key={cert} className="font-mono-meta" style={{
                                        padding: '6px 12px',
                                        borderRadius: 6,
                                        background: 'rgba(255, 255, 255, 0.08)',
                                        border: '1px solid var(--border-ink)',
                                        color: 'var(--text-on-ink)',
                                        fontSize: 12.5,
                                    }}>
                                        {cert}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Comparison Matrix */}
                <section className="section-band">
                    <div className="site-container">
                        <SectionHeader
                            eyebrow="Benchmark comparison"
                            title="OnePath Cloud vs offline software and legacy SaaS"
                        />

                        <div className="table-scroll" role="region" aria-labelledby="lis-comp-caption" tabIndex={0}>
                            <table className="data-table">
                                <caption id="lis-comp-caption" className="visually-hidden">
                                    Feature comparison between OnePath Cloud LIS, offline LIS, and other SaaS alternatives
                                </caption>
                                <thead>
                                    <tr>
                                        <th scope="col" style={{ width: '46%' }}>Feature</th>
                                        <th scope="col" style={{ width: '18%', textAlign: 'center', color: 'var(--brand-navy)', fontWeight: 600 }}>OnePath</th>
                                        <th scope="col" style={{ width: '18%', textAlign: 'center' }}>Offline LIS</th>
                                        <th scope="col" style={{ width: '18%', textAlign: 'center' }}>Other SaaS</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {comparisonData.map((row) => (
                                        <tr key={row.feature}>
                                            <th scope="row">{row.feature}</th>
                                            <td style={{ textAlign: 'center' }}><CompCell val={row.onepath} /></td>
                                            <td style={{ textAlign: 'center' }}><CompCell val={row.offline} /></td>
                                            <td style={{ textAlign: 'center' }}><CompCell val={row.saas} /></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                {/* 4-Minute Pipeline */}
                <section className="section-band-white">
                    <div className="site-container">
                        <SectionHeader
                            eyebrow="4-minute pipeline"
                            title="From patient registration to WhatsApp delivery"
                            subtitle="Six logged stages replacing manual transcription across your lab."
                        />

                        <div className="lis-pipeline-grid">
                            {pipelineSteps.map((w) => (
                                <div key={w.step} className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                            <span className="font-mono-meta" style={{
                                                padding: '3px 8px',
                                                borderRadius: 6,
                                                background: 'var(--bg-raised)',
                                                color: 'var(--brand-navy)',
                                                fontSize: 12,
                                                fontWeight: 500,
                                            }}>
                                                Step {w.step}
                                            </span>
                                            <h3 style={{ fontSize: 16, fontWeight: 500, color: 'var(--text-primary)' }}>{w.title}</h3>
                                        </div>
                                        <span className="font-mono-meta" style={{
                                            fontSize: 12,
                                            color: 'var(--positive)',
                                            background: 'var(--positive-bg)',
                                            padding: '3px 8px',
                                            borderRadius: 6,
                                        }}>
                                            {w.time}
                                        </span>
                                    </div>
                                    <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                                        {w.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Integrations Grid */}
                <section className="section-band">
                    <div className="site-container">
                        <SectionHeader
                            eyebrow="Hardware & APIs"
                            title="Works with analyzers and gateways you already run"
                        />

                        <div className="lis-int-grid">
                            {integrations.map((item) => (
                                <div key={item.name} className="surface-card" style={{ padding: 20 }}>
                                    <div style={{ fontSize: 15, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 4 }}>{item.name}</div>
                                    <div style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{item.desc}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <BottomCtaBand
                    title="Start running your lab on OnePath Cloud"
                    subtitle="Test every feature free for 7 days with full onboarding and historical record migration."
                    primaryLabel="Start 7-day free trial"
                    primaryHref="/trial"
                    secondaryType="link"
                    secondaryLabel="Open LIS portal"
                    secondaryHref="https://lis.onepathlab.com"
                />
            </main>
            <Footer />

            <style>{`
                .lis-card-grid {
                    display: grid;
                    grid-template-columns: repeat(3, minmax(0, 1fr));
                    gap: 16px;
                }
                .lis-icon-box {
                    width: 36px;
                    height: 36px;
                    border-radius: 8px;
                    background: var(--bg-raised);
                    color: var(--brand-navy);
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                }
                .lis-split-grid {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 40px;
                    align-items: start;
                }
                .tenant-points-list {
                    list-style: none;
                    margin: 0;
                    padding: 0;
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                }
                .tenant-point-row {
                    display: flex;
                    align-items: flex-start;
                    gap: 12px;
                }
                .tenant-check {
                    width: 24px;
                    height: 24px;
                    border-radius: 6px;
                    background: var(--accent-tint);
                    color: var(--accent-ink);
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                    margin-top: 2px;
                }
                .lis-mini-stats {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 12px;
                }
                .compliance-strip {
                    margin-top: 24px;
                    background: var(--bg-ink);
                    border-radius: 14px;
                    padding: 28px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    flex-wrap: wrap;
                    gap: 20px;
                }
                .lis-int-grid {
                    display: grid;
                    grid-template-columns: repeat(4, minmax(0, 1fr));
                    gap: 16px;
                }
                .lis-pipeline-grid {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 14px;
                }
                @media (max-width: 960px) {
                    .lis-card-grid {
                        grid-template-columns: 1fr 1fr;
                    }
                    .lis-split-grid,
                    .lis-pipeline-grid {
                        grid-template-columns: 1fr;
                    }
                    .lis-int-grid {
                        grid-template-columns: 1fr 1fr;
                    }
                }
                @media (max-width: 600px) {
                    .lis-card-grid,
                    .lis-mini-stats,
                    .lis-int-grid {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>
        </>
    )
}
