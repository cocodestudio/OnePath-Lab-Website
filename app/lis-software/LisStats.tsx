'use client'

export default function LisStats() {
    const stats = [
        { value: '200+', label: 'Labs onboarded', sub: 'Across India' },
        { value: '100K+', label: 'Reports / month', sub: 'Processed automatically' },
        { value: '99.9%', label: 'Uptime SLA', sub: 'AWS Mumbai cluster' },
        { value: '200+', label: 'Analyzer models', sub: 'ASTM & HL7 sync' },
    ]

    return (
        <section className="lis-stats-band" aria-label="OnePath LIS platform statistics">
            <div className="site-container">
                <div className="lis-stats-grid">
                    {stats.map((s) => (
                        <div key={s.label} className="lis-stat-cell">
                            <div className="lis-stat-val tabular-nums">{s.value}</div>
                            <div className="lis-stat-label">{s.label}</div>
                            <div className="lis-stat-sub">{s.sub}</div>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
                .lis-stats-band {
                    background: var(--bg-page);
                    padding-bottom: 48px;
                }
                .lis-stats-grid {
                    display: grid;
                    grid-template-columns: repeat(4, minmax(0, 1fr));
                    background: var(--bg-surface);
                    border: 1px solid var(--border-hairline);
                    border-radius: 14px;
                    overflow: hidden;
                    box-shadow: var(--shadow-sm);
                }
                .lis-stat-cell {
                    padding: 24px;
                    border-right: 1px solid var(--border-hairline);
                }
                .lis-stat-cell:last-child {
                    border-right: none;
                }
                .lis-stat-val {
                    font-size: 30px;
                    font-weight: 500;
                    color: var(--brand-navy);
                    letter-spacing: -0.02em;
                    line-height: 1.1;
                    margin-bottom: 6px;
                }
                .lis-stat-label {
                    font-size: 13.5px;
                    font-weight: 500;
                    color: var(--text-primary);
                    margin-bottom: 2px;
                }
                .lis-stat-sub {
                    font-size: 12.5px;
                    color: var(--text-muted);
                }
                @media (max-width: 900px) {
                    .lis-stats-grid {
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                    }
                    .lis-stat-cell {
                        border-bottom: 1px solid var(--border-hairline);
                    }
                    .lis-stat-cell:nth-child(2n) {
                        border-right: none;
                    }
                    .lis-stat-cell:nth-child(n + 3) {
                        border-bottom: none;
                    }
                }
                @media (max-width: 520px) {
                    .lis-stats-grid {
                        grid-template-columns: 1fr;
                    }
                    .lis-stat-cell {
                        border-right: none;
                        border-bottom: 1px solid var(--border-hairline);
                    }
                    .lis-stat-cell:last-child {
                        border-bottom: none;
                    }
                }
            `}</style>
        </section>
    )
}
