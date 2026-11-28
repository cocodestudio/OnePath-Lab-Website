import { CreditCard, MessageCircle, FileText, Database, ShieldCheck, Zap } from 'lucide-react'
import { SectionHeader } from './PagePrimitives'

const integrations = [
    {
        icon: <CreditCard size={18} strokeWidth={1.5} aria-hidden="true" />,
        name: 'Payment gateways',
        desc: 'Direct integration with PayU India, UPI QR, and PhonePe to auto-reconcile patient collections and B2B invoices.',
    },
    {
        icon: <MessageCircle size={18} strokeWidth={1.5} aria-hidden="true" />,
        name: 'WhatsApp Business API',
        desc: 'Official Meta API integration for automated report dispatch, reminders, and digital payment receipts.',
    },
    {
        icon: <FileText size={18} strokeWidth={1.5} aria-hidden="true" />,
        name: 'Doctor referral portal',
        desc: 'Dedicated portal login for referring doctors to review patient reports and live commission statements.',
    },
    {
        icon: <Database size={18} strokeWidth={1.5} aria-hidden="true" />,
        name: 'LIS hardware middleware',
        desc: 'Local bridge agent supporting HL7 and ASTM protocols across 200+ analyzer models.',
    },
    {
        icon: <ShieldCheck size={18} strokeWidth={1.5} aria-hidden="true" />,
        name: 'ABHA & EHR sync',
        desc: 'Compliant with Ayushman Bharat Health Account (ABHA) to push verified reports to national health lockers.',
    },
    {
        icon: <Zap size={18} strokeWidth={1.5} aria-hidden="true" />,
        name: 'Universal REST API',
        desc: 'Authenticated API endpoints for lab websites or mobile apps to register orders and check report status.',
    },
]

export default function Integrations() {
    return (
        <section className="section-band-white">
            <div className="site-container">
                <SectionHeader
                    eyebrow="Ecosystem connectivity"
                    title="Connects your analyzers, gateways, and health records"
                    subtitle="Direct bridges between laboratory hardware, payment rails, and India's national health network."
                    maxWidth={640}
                />

                <div className="integrations-grid">
                    {integrations.map((item) => (
                        <div key={item.name} className="integration-item">
                            <span className="integration-icon">{item.icon}</span>
                            <div>
                                <h3 className="integration-title">{item.name}</h3>
                                <p className="integration-desc">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
                .integrations-grid {
                    display: grid;
                    grid-template-columns: repeat(3, minmax(0, 1fr));
                    background: var(--bg-surface);
                    border: 1px solid var(--border-hairline);
                    border-radius: 14px;
                    overflow: hidden;
                    box-shadow: var(--shadow-sm);
                }
                .integration-item {
                    padding: 24px;
                    display: flex;
                    align-items: flex-start;
                    gap: 16px;
                    border-right: 1px solid var(--border-hairline);
                    border-bottom: 1px solid var(--border-hairline);
                }
                .integration-item:nth-child(3n) {
                    border-right: none;
                }
                .integration-item:nth-child(n + 4) {
                    border-bottom: none;
                }
                .integration-icon {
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
                .integration-title {
                    font-size: 15.5px;
                    font-weight: 500;
                    color: var(--text-primary);
                    margin-bottom: 6px;
                }
                .integration-desc {
                    font-size: 13.5px;
                    line-height: 1.6;
                    color: var(--text-secondary);
                    margin: 0;
                }
                @media (max-width: 960px) {
                    .integrations-grid {
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                    }
                    .integration-item {
                        border-right: 1px solid var(--border-hairline);
                        border-bottom: 1px solid var(--border-hairline);
                    }
                    .integration-item:nth-child(3n) {
                        border-right: 1px solid var(--border-hairline);
                    }
                    .integration-item:nth-child(2n) {
                        border-right: none;
                    }
                    .integration-item:nth-child(n + 4) {
                        border-bottom: 1px solid var(--border-hairline);
                    }
                    .integration-item:nth-child(n + 5) {
                        border-bottom: none;
                    }
                }
                @media (max-width: 600px) {
                    .integrations-grid {
                        grid-template-columns: 1fr;
                    }
                    .integration-item,
                    .integration-item:nth-child(3n),
                    .integration-item:nth-child(2n) {
                        border-right: none;
                        border-bottom: 1px solid var(--border-hairline);
                    }
                    .integration-item:last-child {
                        border-bottom: none;
                    }
                }
            `}</style>
        </section>
    )
}
