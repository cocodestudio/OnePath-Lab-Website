import { Server, AlertCircle, UserCheck, FileSignature, Send } from 'lucide-react'
import { SectionHeader } from './PagePrimitives'

const steps = [
    {
        number: '01',
        icon: <Server size={16} strokeWidth={1.5} aria-hidden="true" />,
        title: 'Bi-directional machine bridge',
        desc: 'Test parameters flow from 200+ analyzers over ASTM and HL7 while reagent pack stock deducts automatically.',
    },
    {
        number: '02',
        icon: <AlertCircle size={16} strokeWidth={1.5} aria-hidden="true" />,
        title: 'AI delta checks & panic flags',
        desc: 'Derived parameters compute automatically, panic values trigger alerts, and readings compare against patient history.',
    },
    {
        number: '03',
        icon: <UserCheck size={16} strokeWidth={1.5} aria-hidden="true" />,
        title: 'Technician verification',
        desc: 'Lab technicians cross-check fetched results, tube barcodes, and reagent batch validity before draft release.',
    },
    {
        number: '04',
        icon: <FileSignature size={16} strokeWidth={1.5} aria-hidden="true" />,
        title: 'Digital signature & ABDM sync',
        desc: 'Pathologists authorize reports with digital signatures, linking FHIR diagnostic records to the ABDM Health Locker.',
    },
    {
        number: '05',
        icon: <Send size={16} strokeWidth={1.5} aria-hidden="true" />,
        title: 'WhatsApp & dynamic QR dispatch',
        desc: 'Final NABL-format PDF reports with cryptographic QR codes deliver to patient and doctor WhatsApp in seconds.',
    },
]

export default function Workflow() {
    return (
        <section id="workflow" className="section-band">
            <div className="site-container">
                <div className="workflow-layout">
                    <div className="workflow-intro">
                        <SectionHeader
                            eyebrow="Operational sequence"
                            title="Five steps from sample to signed PDF"
                            subtitle="Every step stays logged in an immutable NABL audit trail without manual re-typing."
                            maxWidth={540}
                        />
                    </div>

                    <ol className="workflow-list">
                        {steps.map((step, i) => (
                            <li key={step.number} className="workflow-row">
                                <div className="workflow-rail">
                                    <div className="workflow-badge font-mono-meta">
                                        {step.number}
                                    </div>
                                    {i < steps.length - 1 && <div className="workflow-line" aria-hidden="true" />}
                                </div>

                                <div className="workflow-card">
                                    <div className="workflow-card-head">
                                        <span className="workflow-icon">{step.icon}</span>
                                        <h3 className="workflow-title">{step.title}</h3>
                                    </div>
                                    <p className="workflow-desc">{step.desc}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>

            <style>{`
                .workflow-layout {
                    display: grid;
                    grid-template-columns: minmax(280px, 0.72fr) minmax(0, 1.38fr);
                    gap: 48px;
                    align-items: start;
                }
                .workflow-intro {
                    position: sticky;
                    top: 88px;
                }
                @media (max-width: 960px) {
                    .workflow-layout {
                        grid-template-columns: 1fr;
                        gap: 8px;
                    }
                    .workflow-intro {
                        position: static;
                    }
                }
                .workflow-list {
                    list-style: none;
                    margin: 0;
                    padding: 0;
                    display: flex;
                    flex-direction: column;
                }
                .workflow-row {
                    display: grid;
                    grid-template-columns: 44px minmax(0, 1fr);
                    gap: 16px;
                    align-items: stretch;
                }
                .workflow-rail {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                }
                .workflow-badge {
                    width: 40px;
                    height: 40px;
                    border-radius: 10px;
                    background: var(--bg-surface);
                    border: 1px solid var(--border-strong);
                    color: var(--brand-navy);
                    font-size: 13px;
                    font-weight: 500;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                }
                .workflow-line {
                    width: 1px;
                    flex: 1;
                    min-height: 20px;
                    background: var(--border-hairline);
                    margin: 6px 0;
                }
                .workflow-card {
                    background: var(--bg-surface);
                    border: 1px solid var(--border-hairline);
                    border-radius: 12px;
                    padding: 20px 24px;
                    margin-bottom: 16px;
                    box-shadow: var(--shadow-sm);
                }
                .workflow-row:last-child .workflow-card {
                    margin-bottom: 0;
                }
                .workflow-card-head {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    margin-bottom: 6px;
                }
                .workflow-icon {
                    color: var(--accent-ink);
                    display: inline-flex;
                    flex-shrink: 0;
                }
                .workflow-title {
                    font-size: 16.5px;
                    font-weight: 500;
                    color: var(--text-primary);
                }
                .workflow-desc {
                    font-size: 14px;
                    line-height: 1.6;
                    color: var(--text-secondary);
                    margin: 0;
                }
            `}</style>
        </section>
    )
}
