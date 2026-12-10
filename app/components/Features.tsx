import Link from 'next/link'
import {
    Activity,
    ShieldCheck,
    Cpu,
    MessageSquare,
    Wallet,
    ScanBarcode,
    Users,
    Boxes,
    FileText,
    ArrowRight,
} from 'lucide-react'
import { SectionHeader } from './PagePrimitives'

const leadCapabilities = [
    {
        icon: <Activity size={18} strokeWidth={1.5} aria-hidden="true" />,
        protocol: 'ASTM E1394 · HL7 · RS232 / LAN',
        title: 'Bi-directional machine interfacing',
        desc: 'Direct local bridge connection with 200+ hematology, biochemistry, and immunoassay analyzers including Sysmex, Mindray, Erba, Roche, and Abbott. Readings flow directly into reports with zero manual typing.',
        href: '/machine-interfacing',
        linkText: 'Explore analyzer drivers',
    },
    {
        icon: <ShieldCheck size={18} strokeWidth={1.5} aria-hidden="true" />,
        protocol: 'ABDM M1 · HFR · HL7 FHIR',
        title: 'Ayushman Bharat ABDM & DHIS rewards',
        desc: 'Create 14-digit ABHA IDs via Aadhaar or mobile OTP, push signed diagnostic records to National Health Lockers, and compile monthly Government DHIS cash incentive claim sheets automatically.',
        href: '/abdm-abha',
        linkText: 'Explore ABDM compliance',
    },
]

const coreCapabilities = [
    {
        icon: <Cpu size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: 'Dual AI clinical copilot',
        desc: 'Dual Gemini and Groq engine drafts clinical impressions, checks historical deltas against prior visits, and triggers panic alerts.',
        href: '/ai-clinical-copilot',
    },
    {
        icon: <MessageSquare size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: 'WhatsApp & dynamic QR reports',
        desc: 'Dispatches doctor-signed PDF reports with cryptographic QR verification links via official Meta WhatsApp Business API.',
        href: '/whatsapp-reports',
    },
    {
        icon: <Wallet size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: 'B2B franchise & prepaid wallet',
        desc: 'Manage satellite collection centers with UPI wallet recharges, custom rate tiers, and automated deduct-and-print gating.',
        href: '/b2b-franchise',
    },
]

const operationalCapabilities = [
    {
        icon: <ScanBarcode size={16} strokeWidth={1.5} aria-hidden="true" />,
        title: 'Smart barcode accessioning',
        desc: 'Instant tube barcodes for EDTA, serum, and fluoride vials from intake to disposal.',
        href: '/barcode-sample-tracking',
    },
    {
        icon: <Users size={16} strokeWidth={1.5} aria-hidden="true" />,
        title: 'Front-desk billing & doctor portal',
        desc: '30-second intake, cash/UPI billing, doctor commissions, and strict report locks.',
        href: '/lab-billing-referral',
    },
    {
        icon: <Boxes size={16} strokeWidth={1.5} aria-hidden="true" />,
        title: 'Reagents & cold-chain stock',
        desc: 'Batch tracking, 2–8°C storage logs, low-stock warnings, and expiry alerts.',
        href: '/nabl-qc-compliance',
    },
    {
        icon: <FileText size={16} strokeWidth={1.5} aria-hidden="true" />,
        title: 'NABL ISO 15189 audit trail',
        desc: 'Immutable user logs, QC sign-offs, and role-based access control.',
        href: '/nabl-qc-compliance',
    },
]

export default function Features() {
    return (
        <section className="section-band">
            <div className="site-container">
                <SectionHeader
                    eyebrow="Laboratory architecture"
                    title="Built for clinical accuracy at every bench"
                    subtitle="Every operational layer from sample accession and machine sync to pathologist authorization and patient dispatch runs in one cloud system."
                    maxWidth={680}
                />

                {/* Tier 1: Two Lead Pillars (Asymmetric Focus) */}
                <div className="features-lead-grid">
                    {leadCapabilities.map((item) => (
                        <article key={item.title} className="lead-card">
                            <div className="lead-card-top">
                                <span className="icon-frame">{item.icon}</span>
                                <span className="font-mono-meta lead-protocol">{item.protocol}</span>
                            </div>
                            <h3 className="lead-title">{item.title}</h3>
                            <p className="lead-desc">{item.desc}</p>
                            <Link href={item.href} className="feature-link">
                                <span>{item.linkText}</span>
                                <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
                            </Link>
                        </article>
                    ))}
                </div>

                {/* Tier 2: Core Clinical Modules */}
                <div className="features-mid-grid">
                    {coreCapabilities.map((item) => (
                        <article key={item.title} className="mid-card">
                            <span className="icon-frame">{item.icon}</span>
                            <h3 className="mid-title">{item.title}</h3>
                            <p className="mid-desc">{item.desc}</p>
                            <Link href={item.href} className="feature-link">
                                <span>Learn more</span>
                                <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
                            </Link>
                        </article>
                    ))}
                </div>

                {/* Tier 3: Operational Controls Strip */}
                <div className="features-ops-grid">
                    {operationalCapabilities.map((item) => (
                        <Link key={item.title} href={item.href} className="ops-card">
                            <div className="ops-head">
                                <span className="ops-icon">{item.icon}</span>
                                <h3 className="ops-title">{item.title}</h3>
                            </div>
                            <p className="ops-desc">{item.desc}</p>
                        </Link>
                    ))}
                </div>
            </div>

            <style>{`
                .features-lead-grid {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 16px;
                    margin-bottom: 16px;
                }
                .lead-card {
                    background: var(--bg-surface);
                    border: 1px solid var(--border-hairline);
                    border-radius: 14px;
                    padding: 28px;
                    display: flex;
                    flex-direction: column;
                    box-shadow: var(--shadow-sm);
                    transition: border-color 160ms var(--ease-out);
                }
                .lead-card:hover {
                    border-color: var(--border-strong);
                }
                .lead-card-top {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 12px;
                    margin-bottom: 20px;
                    flex-wrap: wrap;
                }
                .icon-frame {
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
                .lead-protocol {
                    font-size: 12px;
                    color: var(--text-muted);
                }
                .lead-title {
                    font-size: 20px;
                    font-weight: 500;
                    color: var(--text-primary);
                    margin-bottom: 10px;
                    line-height: 1.25;
                }
                .lead-desc {
                    font-size: 14.5px;
                    line-height: 1.65;
                    color: var(--text-secondary);
                    margin: 0 0 20px;
                    flex: 1;
                }
                .feature-link {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    font-size: 13.5px;
                    font-weight: 500;
                    color: var(--accent-ink);
                    text-decoration: none;
                    width: fit-content;
                    transition: color 150ms var(--ease-out);
                }
                .feature-link:hover {
                    color: var(--brand-navy);
                }
                .features-mid-grid {
                    display: grid;
                    grid-template-columns: repeat(3, minmax(0, 1fr));
                    gap: 16px;
                    margin-bottom: 16px;
                }
                .mid-card {
                    background: var(--bg-surface);
                    border: 1px solid var(--border-hairline);
                    border-radius: 14px;
                    padding: 24px;
                    display: flex;
                    flex-direction: column;
                    box-shadow: var(--shadow-sm);
                    transition: border-color 160ms var(--ease-out);
                }
                .mid-card:hover {
                    border-color: var(--border-strong);
                }
                .mid-title {
                    font-size: 17px;
                    font-weight: 500;
                    color: var(--text-primary);
                    margin: 16px 0 8px;
                }
                .mid-desc {
                    font-size: 14px;
                    line-height: 1.6;
                    color: var(--text-secondary);
                    margin: 0 0 16px;
                    flex: 1;
                }
                .features-ops-grid {
                    display: grid;
                    grid-template-columns: repeat(4, minmax(0, 1fr));
                    background: var(--bg-surface);
                    border: 1px solid var(--border-hairline);
                    border-radius: 14px;
                    overflow: hidden;
                    box-shadow: var(--shadow-sm);
                }
                .ops-card {
                    padding: 20px;
                    border-right: 1px solid var(--border-hairline);
                    text-decoration: none;
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                    transition: background-color 150ms var(--ease-out);
                }
                .ops-card:last-child {
                    border-right: none;
                }
                .ops-card:hover {
                    background: var(--bg-page);
                }
                .ops-head {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }
                .ops-icon {
                    color: var(--brand-navy);
                    display: inline-flex;
                    flex-shrink: 0;
                }
                .ops-title {
                    font-size: 14.5px;
                    font-weight: 500;
                    color: var(--text-primary);
                }
                .ops-desc {
                    font-size: 13px;
                    line-height: 1.55;
                    color: var(--text-secondary);
                    margin: 0;
                }
                @media (max-width: 960px) {
                    .features-lead-grid,
                    .features-mid-grid {
                        grid-template-columns: 1fr;
                    }
                    .features-ops-grid {
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                    }
                    .ops-card {
                        border-bottom: 1px solid var(--border-hairline);
                    }
                    .ops-card:nth-child(2n) {
                        border-right: none;
                    }
                    .ops-card:nth-child(n + 3) {
                        border-bottom: none;
                    }
                }
                @media (max-width: 560px) {
                    .features-ops-grid {
                        grid-template-columns: 1fr;
                    }
                    .ops-card {
                        border-right: none;
                        border-bottom: 1px solid var(--border-hairline);
                    }
                    .ops-card:last-child {
                        border-bottom: none;
                    }
                }
            `}</style>
        </section>
    )
}
