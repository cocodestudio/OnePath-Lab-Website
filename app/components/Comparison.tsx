import { Check, Minus } from 'lucide-react'
import { SectionHeader } from './PagePrimitives'

const rows: Array<[string, boolean, boolean]> = [
    ['Govt. ABDM / ABHA M1 & DHIS cash incentives', true, false],
    ['Bi-directional machine interfacing (200+ analyzers)', true, false],
    ['Dual AI clinical copilot & delta checks', true, false],
    ['WhatsApp delivery with dynamic verification QR', true, false],
    ['Prepaid B2B franchise wallet (deduct-and-print)', true, false],
    ['Real-time financial MIS & counter closing', true, false],
    ['Multi-tier rate lists & referral commissions', true, false],
    ['Automated encrypted AWS cloud backups', true, false],
    ['NABL ISO 15189 audit trails & digital signatures', true, false],
    ['Barcode labeling for sample accessioning', true, false],
    ['Browser access across desktop, tablet & mobile', true, false],
    ['Zero-downtime automatic feature updates', true, false],
]

export default function Comparison() {
    return (
        <section className="section-band">
            <div className="site-container">
                <SectionHeader
                    eyebrow="System benchmark"
                    title="OnePath Cloud vs offline desktop LIS"
                    subtitle="Why 200+ diagnostic centers moved away from crash-prone single-PC installations."
                    maxWidth={720}
                />

                <div
                    className="table-scroll"
                    role="region"
                    aria-labelledby="home-comparison-caption"
                    tabIndex={0}
                >
                    <table className="data-table">
                        <caption id="home-comparison-caption" className="visually-hidden">
                            Comparison of OnePath Cloud LIS capabilities against offline desktop LIS software
                        </caption>
                        <thead>
                            <tr>
                                <th scope="col" style={{ width: '60%' }}>Core capability</th>
                                <th scope="col" style={{ width: '20%', textAlign: 'center', color: 'var(--brand-navy)', fontWeight: 600 }}>
                                    OnePath Cloud
                                </th>
                                <th scope="col" style={{ width: '20%', textAlign: 'center' }}>
                                    Offline desktop LIS
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map(([label, onePath, offline]) => (
                                <tr key={label}>
                                    <th scope="row">{label}</th>
                                    <td style={{ textAlign: 'center' }}>
                                        {onePath ? (
                                            <span className="status-mark is-yes" aria-label="Included">
                                                <Check size={16} strokeWidth={1.75} aria-hidden="true" />
                                            </span>
                                        ) : (
                                            <span className="status-mark is-no" aria-label="Not included">
                                                <Minus size={16} strokeWidth={1.5} aria-hidden="true" />
                                            </span>
                                        )}
                                    </td>
                                    <td style={{ textAlign: 'center' }}>
                                        {offline ? (
                                            <span className="status-mark is-yes" aria-label="Included">
                                                <Check size={16} strokeWidth={1.75} aria-hidden="true" />
                                            </span>
                                        ) : (
                                            <span className="status-mark is-no" aria-label="Not included">
                                                <Minus size={16} strokeWidth={1.5} aria-hidden="true" />
                                            </span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <style>{`
                .status-mark {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    width: 28px;
                    height: 28px;
                    border-radius: 6px;
                }
                .status-mark.is-yes {
                    background: var(--positive-bg);
                    color: var(--positive);
                }
                .status-mark.is-no {
                    color: var(--text-muted);
                }
            `}</style>
        </section>
    )
}
