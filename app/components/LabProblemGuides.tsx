import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SectionHeader } from './PagePrimitives'

interface ProblemGuideItem {
    problem: string
    keyword: string
    summary: string
    href: string
    cta: string
}

const problemGuides: ProblemGuideItem[] = [
    {
        problem: 'Patient registration bottlenecks',
        keyword: 'Pathology patient management software',
        summary: '30-second reception intake with pre-loaded test panels, mobile lookup, and automated WhatsApp/SMS confirmation.',
        href: '/lab-billing-referral',
        cta: 'Billing & intake guide',
    },
    {
        problem: 'Sample identification errors',
        keyword: 'Lab barcode software',
        summary: 'Auto-print vacutainer-specific thermal barcode stickers (EDTA, Serum, Fluoride) on every bill.',
        href: '/barcode-sample-tracking',
        cta: 'Barcode workflow',
    },
    {
        problem: 'Lost tubes & sample tracking gaps',
        keyword: 'Laboratory sample tracking software',
        summary: 'Scan vials at doorstep pickup, collection-centre batch dispatch, and central lab accessioning.',
        href: '/barcode-sample-tracking',
        cta: 'Sample tracking',
    },
    {
        problem: 'Manual report creation',
        keyword: 'Pathology report generation software',
        summary: 'Auto-formatted CBC, LFT, KFT, Thyroid, and Lipid panels with age/sex reference intervals and derived ratios.',
        href: '/lis-software',
        cta: 'Reporting suite',
    },
    {
        problem: 'Billing errors & unpaid dues',
        keyword: 'Pathology billing software',
        summary: 'Cash/UPI split tally, back-dues recovery ledger, GST receipts, and staff shift reconciliation.',
        href: '/lab-billing-referral',
        cta: 'Lab billing details',
    },
    {
        problem: 'Constant report delivery phone calls',
        keyword: 'Lab software with WhatsApp reports',
        summary: 'Automatic Meta WhatsApp Business API PDF dispatch with verification QR within 4 seconds of authorization.',
        href: '/whatsapp-reports',
        cta: 'WhatsApp automation',
    },
    {
        problem: 'Referring doctor coordination',
        keyword: 'Pathology referral management software',
        summary: 'Dedicated Doctor Portal for referred clinicians to view live sample status and download signed PDFs.',
        href: '/lab-billing-referral',
        cta: 'Doctor portal',
    },
    {
        problem: 'Referral commission calculation',
        keyword: 'Doctor commission management software',
        summary: 'Automated test-wise or percentage commission statements replacing manual Excel sheets.',
        href: '/lab-billing-referral',
        cta: 'Commission ledger',
    },
    {
        problem: 'Collection centre receivables',
        keyword: 'Collection centre management software',
        summary: 'Prepaid partner wallets with deduct-and-print control so wholesale fees clear before report release.',
        href: '/b2b-franchise',
        cta: 'B2B franchise portal',
    },
    {
        problem: 'Outsourced test tracking',
        keyword: 'Pathology outsourcing software',
        summary: 'Route specialized tests to partner reference labs and track dispatch, receipt, and B2B billing.',
        href: '/multi-branch-hospital-lis',
        cta: 'Outsourcing workflow',
    },
    {
        problem: 'Multi-branch synchronization',
        keyword: 'Multi branch pathology software',
        summary: 'Centralize rate lists, master catalogs, and pathologist verification queues across all lab locations.',
        href: '/multi-branch-hospital-lis',
        cta: 'Multi-branch LIS',
    },
    {
        problem: 'Inventory & reagent shortages',
        keyword: 'Laboratory inventory software',
        summary: 'Track reagent lots, 2–8°C storage logs, per-test consumption, and near-expiry alerts.',
        href: '/nabl-qc-compliance',
        cta: 'Reagent stock',
    },
    {
        problem: 'Quality-control documentation',
        keyword: 'Laboratory quality control software',
        summary: 'Maintain structured internal QC records, sample rejection logs, and ISO 15189 documentation.',
        href: '/nabl-qc-compliance',
        cta: 'QC compliance',
    },
    {
        problem: 'Manual analyzer data entry',
        keyword: 'LIS analyzer integration',
        summary: 'Bi-directional ASTM & HL7 bridge for 200+ Sysmex, Mindray, Erba, Roche, and Abbott analyzers.',
        href: '/machine-interfacing',
        cta: 'Analyzer drivers',
    },
    {
        problem: 'Result transcription errors',
        keyword: 'Automated LIS software',
        summary: 'Direct instrument value injection plus AI clinical delta checks and critical panic value warnings.',
        href: '/ai-clinical-copilot',
        cta: 'AI clinical copilot',
    },
    {
        problem: 'Delayed pathology reports',
        keyword: 'Laboratory TAT software',
        summary: 'Live turnaround time (TAT) countdowns highlighting pending benches before SLA breaches.',
        href: '/barcode-sample-tracking',
        cta: 'TAT monitoring',
    },
    {
        problem: 'Scattered historical patient data',
        keyword: 'Pathology patient history software',
        summary: 'Multi-year patient visit timeline accessible by mobile number, patient ID, or ABHA number.',
        href: '/lab-billing-referral',
        cta: 'Patient history',
    },
    {
        problem: 'Lack of operational visibility',
        keyword: 'Laboratory dashboard software',
        summary: 'Real-time MIS dashboards for Cash vs UPI collections, branch workload, and department TAT.',
        href: '/multi-branch-hospital-lis',
        cta: 'Lab analytics',
    },
    {
        problem: 'Audit documentation gaps',
        keyword: 'NABL laboratory software',
        summary: 'Immutable user edit trails, role-locked report authorization, and digital pathologist signatures.',
        href: '/nabl-qc-compliance',
        cta: 'NABL audit trail',
    },
    {
        problem: 'Digital health record exchange',
        keyword: 'ABDM integrated LIS software',
        summary: 'NHA ABDM Milestone 1 (M1) certified ABHA creation, Health Locker FHIR sync, and DHIS tracking.',
        href: '/abdm-abha',
        cta: 'ABDM & ABHA M1',
    },
]

export default function LabProblemGuides() {
    return (
        <section className="section-band" aria-label="20 pathology lab problems and solutions">
            <div className="site-container">
                <SectionHeader
                    eyebrow="Operational playbooks"
                    title="20 pathology lab problems & how OnePath LIS solves each"
                    subtitle="Jump directly to the workflow guide matching your laboratory bottleneck — from small single-doctor labs to multi-branch diagnostic chains."
                    maxWidth={740}
                />

                <div className="problem-guides-grid">
                    {problemGuides.map((g) => (
                        <article key={g.problem} className="surface-card problem-guide-card">
                            <span className="font-mono-meta" style={{ fontSize: 11.5, color: 'var(--accent-ink)' }}>
                                {g.keyword}
                            </span>
                            <h3 style={{ fontSize: 16, fontWeight: 500, color: 'var(--text-primary)', margin: 0 }}>
                                {g.problem}
                            </h3>
                            <p style={{ fontSize: 13.5, lineHeight: 1.6, color: 'var(--text-secondary)', margin: 0, flex: 1 }}>
                                {g.summary}
                            </p>
                            <Link href={g.href} className="problem-guide-link">
                                <span>{g.cta}</span>
                                <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
                            </Link>
                        </article>
                    ))}
                </div>

                <div className="surface-card" style={{ marginTop: 24, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
                    <div>
                        <div style={{ fontSize: 16, fontWeight: 500, color: 'var(--text-primary)' }}>
                            Hindi / Hinglish Guide: Pathology Lab Ka Software &amp; Pricing
                        </div>
                        <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', margin: '4px 0 0' }}>
                            Pathology software kitne ka hai, blood test report banane ka software aur 7-day free trial ki poori jankari.
                        </p>
                    </div>
                    <Link href="/pathology-lab-ka-software" className="btn-secondary">
                        <span>Read Hindi / Hinglish guide</span>
                        <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                </div>
            </div>

            <style>{`
                .problem-guides-grid {
                    display: grid;
                    grid-template-columns: repeat(4, minmax(0, 1fr));
                    gap: 16px;
                }
                .problem-guide-card {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                    padding: 20px;
                }
                .problem-guide-link {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    font-size: 13.5px;
                    font-weight: 500;
                    color: var(--brand-navy);
                    text-decoration: none;
                    margin-top: 4px;
                }
                .problem-guide-link:hover {
                    color: var(--accent-ink);
                }
                @media (max-width: 1120px) {
                    .problem-guides-grid {
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                    }
                }
                @media (max-width: 600px) {
                    .problem-guides-grid {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>
        </section>
    )
}
