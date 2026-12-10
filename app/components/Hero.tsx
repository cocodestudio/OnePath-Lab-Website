'use client'

import Link from 'next/link'
import {
    ArrowRight,
    Lock,
    Search,
    Activity,
    Users,
    Microscope,
    Boxes,
    FileText,
    Plus,
} from 'lucide-react'

const navItems = [
    { icon: <Activity size={16} strokeWidth={1.5} aria-hidden="true" />, label: 'Accession', active: true },
    { icon: <Users size={16} strokeWidth={1.5} aria-hidden="true" />, label: 'Reception desk', active: false },
    { icon: <Microscope size={16} strokeWidth={1.5} aria-hidden="true" />, label: 'Analysis', active: false },
    { icon: <Boxes size={16} strokeWidth={1.5} aria-hidden="true" />, label: 'Reagent stock', active: false },
    { icon: <FileText size={16} strokeWidth={1.5} aria-hidden="true" />, label: 'Reports', active: false },
]

const deltaPoints = [
    { month: 'Jul', val: 11.8, x: 24, y: 28 },
    { month: 'Aug', val: 11.4, x: 110, y: 36 },
    { month: 'Sep', val: 11.1, x: 196, y: 42 },
    { month: 'Oct', val: 10.6, x: 282, y: 52 },
    { month: 'Nov', val: 8.2, x: 368, y: 98 },
]

const recentQueue = [
    { id: '#B-40893', name: 'Priya Sharma', test: 'Thyroid panel', status: 'Processing', tone: 'warning' },
    { id: '#B-40891', name: 'Harpreet Singh', test: 'Lipid profile', status: 'Verified', tone: 'positive' },
    { id: '#B-40889', name: 'Asha Verma', test: 'CBC + ESR', status: 'Sent on WhatsApp', tone: 'accent' },
]

const trustMetrics = [
    { value: '200+', label: 'Labs onboarded', note: 'Across India' },
    { value: '100K+', label: 'Reports monthly', note: 'PDF & QR verified' },
    { value: '99.9%', label: 'Uptime SLA', note: 'AWS Mumbai region' },
    { value: '4.9 / 5', label: 'Lab rating', note: '248 verified reviews' },
]

export default function Hero() {
    return (
        <section className="hero-root">
            <div className="site-container">
                {/* ── Asymmetric Top Composition ── */}
                <div className="hero-top-grid enter-rise">
                    <div className="hero-copy-col">
                        <div className="eyebrow-row" style={{ marginBottom: 20 }}>
                            <span className="status-dot" aria-hidden="true" />
                            <span>ABDM M1 certified · 200+ analyzer models</span>
                        </div>

                        <h1 className="hero-headline">
                            Pathology lab software built for clinical speed
                        </h1>

                        <p className="hero-subhead">
                            Cloud LIS and diagnostic lab management software for India. Connect 200+ analyzers over ASTM/HL7, track barcoded samples, automate billing, and send QR-verified PDF reports on WhatsApp.
                        </p>

                        <div className="hero-actions">
                            <Link href="/trial" className="btn-primary">
                                <span>Start 7-day free trial</span>
                                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                            </Link>
                            <Link href="/pricing" className="btn-secondary">
                                View plans
                            </Link>
                        </div>
                    </div>

                    {/* Right Column: Compact 2x2 Clinical Ledger */}
                    <div className="hero-ledger" aria-label="Platform figures">
                        {trustMetrics.map((m) => (
                            <div key={m.label} className="ledger-cell">
                                <div className="ledger-value tabular-nums">{m.value}</div>
                                <div className="ledger-label">{m.label}</div>
                                <div className="ledger-note">{m.note}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ── Product Preview Window (LIS Workstation) ── */}
                <div className="workstation-frame enter-rise" style={{ animationDelay: '80ms' }}>
                    {/* Window Chrome */}
                    <div className="workstation-chrome">
                        <div className="chrome-dots" aria-hidden="true">
                            <span />
                            <span />
                            <span />
                        </div>
                        <div className="chrome-url font-mono-meta">
                            <Lock size={12} strokeWidth={1.5} aria-hidden="true" />
                            <span>lis.onepathlab.com</span>
                        </div>
                        <div className="chrome-spacer" aria-hidden="true" />
                    </div>

                    {/* App Header */}
                    <div className="app-topbar">
                        <div className="app-brand">
                            <span className="app-brand-name">OnePath LIS</span>
                            <span className="app-center-tag">Center 1 · Ludhiana</span>
                        </div>

                        <div className="app-search" aria-hidden="true">
                            <Search size={14} strokeWidth={1.5} />
                            <span className="app-search-text">Search patient, sample ID, phone</span>
                            <span className="app-keycap-group">
                                <kbd className="keycap">Ctrl</kbd>
                                <kbd className="keycap">K</kbd>
                            </span>
                        </div>

                        <div className="app-user">
                            <span className="status-dot" aria-hidden="true" />
                            <span className="app-user-name">Dr. Mohd Zaid</span>
                        </div>
                    </div>

                    {/* App Body */}
                    <div className="app-body">
                        {/* Sidebar */}
                        <aside className="app-sidebar" aria-label="Workstation navigation preview">
                            <div className="app-new-btn">
                                <Plus size={14} strokeWidth={1.5} aria-hidden="true" />
                                <span>New registration</span>
                            </div>

                            <div className="app-nav-label">Workspace</div>
                            <ul className="app-nav-list">
                                {navItems.map((item) => (
                                    <li
                                        key={item.label}
                                        className={`app-nav-row ${item.active ? 'is-active' : ''}`}
                                    >
                                        <span className="app-nav-icon">{item.icon}</span>
                                        <span>{item.label}</span>
                                    </li>
                                ))}
                            </ul>
                        </aside>

                        {/* Main Canvas */}
                        <div className="app-main">
                            {/* Stat Row: Numbers Only */}
                            <div className="app-stats-grid">
                                <div className="app-stat-card">
                                    <div className="app-stat-label">Reports today</div>
                                    <div className="app-stat-figure tabular-nums">128</div>
                                    <div className="app-stat-delta is-positive tabular-nums">+12% vs yesterday</div>
                                </div>
                                <div className="app-stat-card">
                                    <div className="app-stat-label">Pending validation</div>
                                    <div className="app-stat-figure tabular-nums">12</div>
                                    <div className="app-stat-delta is-positive tabular-nums">3 fewer vs yesterday</div>
                                </div>
                                <div className="app-stat-card">
                                    <div className="app-stat-label">Collections today</div>
                                    <div className="app-stat-figure tabular-nums">₹18,400</div>
                                    <div className="app-stat-delta is-positive tabular-nums">+8% vs yesterday</div>
                                </div>
                            </div>

                            {/* Bright Moment: Delta Chart + Live Sample Queue */}
                            <div className="app-detail-grid">
                                <div className="delta-panel">
                                    <div className="delta-header">
                                        <div>
                                            <div className="delta-title">
                                                Hemoglobin delta check · <span className="font-mono-meta">#B-40892</span>
                                            </div>
                                            <div className="delta-meta">
                                                Ramesh Kumar, 42M · Sysmex XN-350
                                            </div>
                                        </div>
                                        <div className="analyzer-live">
                                            <span className="status-dot" aria-hidden="true" />
                                            <span>ASTM synced</span>
                                        </div>
                                    </div>

                                    <div className="delta-body">
                                        <div className="delta-readout">
                                            <div className="delta-figure tabular-nums">
                                                8.2 <span className="delta-unit">g/dL</span>
                                            </div>
                                            <div className="delta-change tabular-nums">
                                                -2.4 g/dL vs October visit
                                            </div>
                                            <p className="delta-note">
                                                Flagged for pathologist review before WhatsApp release.
                                            </p>
                                        </div>

                                        {/* Clean SVG Trend Chart on Muted Grid */}
                                        <div className="delta-chart-wrap" aria-hidden="true">
                                            <svg viewBox="0 0 392 124" className="delta-svg">
                                                {/* Horizontal Gridlines */}
                                                <line x1="20" y1="24" x2="380" y2="24" stroke="rgba(15,29,46,0.08)" strokeDasharray="3 3" />
                                                <line x1="20" y1="62" x2="380" y2="62" stroke="rgba(15,29,46,0.08)" strokeDasharray="3 3" />
                                                <line x1="20" y1="100" x2="380" y2="100" stroke="rgba(15,29,46,0.08)" strokeDasharray="3 3" />

                                                {/* Reference Band (12 - 16 g/dL low threshold) */}
                                                <rect x="20" y="16" width="360" height="22" fill="rgba(14,138,126,0.07)" />

                                                {/* Trend Line */}
                                                <path
                                                    d="M 24 28 C 67 32, 85 34, 110 36 C 153 39, 171 40, 196 42 C 239 46, 257 48, 282 52 C 325 60, 345 86, 368 98"
                                                    fill="none"
                                                    stroke="#0f3557"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                />

                                                {/* Neutral Historical Nodes */}
                                                {deltaPoints.slice(0, 4).map((pt) => (
                                                    <g key={pt.month}>
                                                        <circle cx={pt.x} cy={pt.y} r="3.5" fill="#ffffff" stroke="#637388" strokeWidth="1.5" />
                                                        <text x={pt.x} y="118" textAnchor="middle" fill="#637388" fontSize="10" fontFamily="var(--font-mono), monospace">
                                                            {pt.month}
                                                        </text>
                                                    </g>
                                                ))}

                                                {/* Highlighted Alert Node */}
                                                <circle cx={368} cy={98} r="5" fill="#b45309" stroke="#ffffff" strokeWidth="2" />
                                                <text x={368} y="118" textAnchor="middle" fill="#0e1a2b" fontSize="10" fontWeight="500" fontFamily="var(--font-mono), monospace">
                                                    Nov
                                                </text>
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                <div className="queue-panel">
                                    <div className="queue-header">
                                        <span>Live accessions</span>
                                        <span className="font-mono-meta" style={{ color: 'var(--text-muted)', fontSize: 12 }}>Today</span>
                                    </div>
                                    <ul className="queue-list">
                                        {recentQueue.map((row) => (
                                            <li key={row.id} className="queue-row">
                                                <div style={{ minWidth: 0 }}>
                                                    <div className="queue-patient">{row.name}</div>
                                                    <div className="queue-test">
                                                        <span className="font-mono-meta">{row.id}</span> · {row.test}
                                                    </div>
                                                </div>
                                                <span className={`queue-status tone-${row.tone}`}>{row.status}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                .hero-root {
                    padding: 92px 0 36px;
                    background: var(--bg-page);
                }
                .hero-top-grid {
                    display: grid;
                    grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.9fr);
                    gap: 40px;
                    align-items: end;
                    margin-bottom: 36px;
                }
                .hero-copy-col {
                    min-width: 0;
                }
                .hero-headline {
                    font-size: clamp(34px, 4.6vw, 58px);
                    font-weight: 500;
                    line-height: 1.06;
                    letter-spacing: -0.028em;
                    color: var(--text-primary);
                    margin-bottom: 20px;
                    max-width: 17ch;
                }
                .hero-subhead {
                    font-size: clamp(16px, 1.7vw, 18px);
                    line-height: 1.6;
                    color: var(--text-secondary);
                    max-width: 42rem;
                    margin: 0 0 28px;
                }
                .hero-actions {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    flex-wrap: wrap;
                }
                .hero-ledger {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    background: var(--bg-surface);
                    border: 1px solid var(--border-hairline);
                    border-radius: 14px;
                    overflow: hidden;
                    box-shadow: var(--shadow-sm);
                }
                .ledger-cell {
                    padding: 20px;
                    border-right: 1px solid var(--border-hairline);
                    border-bottom: 1px solid var(--border-hairline);
                }
                .ledger-cell:nth-child(2n) {
                    border-right: none;
                }
                .ledger-cell:nth-child(n + 3) {
                    border-bottom: none;
                }
                .ledger-value {
                    font-size: 26px;
                    font-weight: 500;
                    color: var(--text-primary);
                    letter-spacing: -0.02em;
                    line-height: 1.1;
                    margin-bottom: 4px;
                }
                .ledger-label {
                    font-size: 13px;
                    font-weight: 500;
                    color: var(--text-primary);
                }
                .ledger-note {
                    font-size: 12px;
                    color: var(--text-muted);
                }

                /* Product Workstation Frame */
                .workstation-frame {
                    background: var(--bg-surface);
                    border: 1px solid var(--border-strong);
                    border-radius: 16px;
                    overflow: hidden;
                    box-shadow: var(--shadow-md);
                }
                .workstation-chrome {
                    display: grid;
                    grid-template-columns: 72px 1fr 72px;
                    align-items: center;
                    padding: 10px 16px;
                    background: var(--bg-page);
                    border-bottom: 1px solid var(--border-hairline);
                }
                .chrome-dots {
                    display: flex;
                    gap: 6px;
                }
                .chrome-dots span {
                    width: 9px;
                    height: 9px;
                    border-radius: 50%;
                    background: #d2dbe4;
                }
                .chrome-url {
                    justify-self: center;
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    padding: 3px 12px;
                    border-radius: 6px;
                    background: var(--bg-surface);
                    border: 1px solid var(--border-hairline);
                    font-size: 12px;
                    color: var(--text-muted);
                }
                .app-topbar {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 16px;
                    padding: 10px 16px;
                    border-bottom: 1px solid var(--border-hairline);
                    background: var(--bg-surface);
                }
                .app-brand {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    flex-shrink: 0;
                }
                .app-brand-name {
                    font-size: 14px;
                    font-weight: 600;
                    color: var(--text-primary);
                }
                .app-center-tag {
                    font-size: 12px;
                    color: var(--text-muted);
                    padding-left: 10px;
                    border-left: 1px solid var(--border-hairline);
                }
                .app-search {
                    flex: 1;
                    max-width: 360px;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    padding: 6px 10px;
                    border-radius: 8px;
                    background: var(--bg-page);
                    border: 1px solid var(--border-hairline);
                    color: var(--text-muted);
                    font-size: 12.5px;
                }
                .app-search-text {
                    flex: 1;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }
                .app-keycap-group {
                    display: inline-flex;
                    gap: 4px;
                }
                .keycap {
                    font-family: var(--font-mono), monospace;
                    font-size: 10.5px;
                    padding: 1px 5px;
                    border-radius: 4px;
                    background: var(--bg-surface);
                    border: 1px solid var(--border-strong);
                    color: var(--text-muted);
                }
                .app-user {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    font-size: 12.5px;
                    font-weight: 500;
                    color: var(--text-secondary);
                    flex-shrink: 0;
                }
                .app-body {
                    display: grid;
                    grid-template-columns: 204px minmax(0, 1fr);
                    background: var(--bg-page);
                }
                .app-sidebar {
                    background: var(--bg-surface);
                    border-right: 1px solid var(--border-hairline);
                    padding: 16px 12px;
                }
                .app-new-btn {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 6px;
                    height: 32px;
                    border-radius: 8px;
                    background: var(--brand-navy);
                    color: #ffffff;
                    font-size: 12.5px;
                    font-weight: 500;
                    margin-bottom: 16px;
                }
                .app-nav-label {
                    font-size: 12px;
                    color: var(--text-muted);
                    padding: 0 8px 6px;
                }
                .app-nav-list {
                    list-style: none;
                    margin: 0;
                    padding: 0;
                    display: flex;
                    flex-direction: column;
                    gap: 2px;
                }
                .app-nav-row {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    height: 32px;
                    padding: 0 8px;
                    border-radius: 8px;
                    font-size: 13px;
                    color: var(--text-secondary);
                }
                .app-nav-row.is-active {
                    background: var(--bg-page);
                    color: var(--text-primary);
                    font-weight: 500;
                    border: 1px solid var(--border-hairline);
                }
                .app-nav-icon {
                    display: inline-flex;
                    color: var(--text-muted);
                }
                .app-nav-row.is-active .app-nav-icon {
                    color: var(--accent-ink);
                }
                .app-main {
                    padding: 20px;
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                    min-width: 0;
                }
                .app-stats-grid {
                    display: grid;
                    grid-template-columns: repeat(3, minmax(0, 1fr));
                    gap: 12px;
                }
                .app-stat-card {
                    background: var(--bg-surface);
                    border: 1px solid var(--border-hairline);
                    border-radius: 10px;
                    padding: 16px;
                }
                .app-stat-label {
                    font-size: 12.5px;
                    color: var(--text-muted);
                    margin-bottom: 8px;
                }
                .app-stat-figure {
                    font-size: 26px;
                    font-weight: 500;
                    color: var(--text-primary);
                    line-height: 1.1;
                    letter-spacing: -0.02em;
                    margin-bottom: 6px;
                }
                .app-stat-delta {
                    font-size: 12px;
                }
                .app-stat-delta.is-positive {
                    color: var(--positive);
                }
                .app-detail-grid {
                    display: grid;
                    grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
                    gap: 12px;
                }
                .delta-panel,
                .queue-panel {
                    background: var(--bg-surface);
                    border: 1px solid var(--border-hairline);
                    border-radius: 10px;
                    padding: 16px;
                    min-width: 0;
                }
                .delta-header {
                    display: flex;
                    align-items: flex-start;
                    justify-content: space-between;
                    gap: 12px;
                    margin-bottom: 16px;
                    flex-wrap: wrap;
                }
                .delta-title {
                    font-size: 14px;
                    font-weight: 500;
                    color: var(--text-primary);
                    margin-bottom: 2px;
                }
                .delta-meta {
                    font-size: 12.5px;
                    color: var(--text-muted);
                }
                .analyzer-live {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    font-size: 12px;
                    color: var(--accent-ink);
                    font-weight: 500;
                    background: var(--accent-tint);
                    padding: 3px 10px;
                    border-radius: 6px;
                }
                .delta-body {
                    display: grid;
                    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.4fr);
                    gap: 16px;
                    align-items: center;
                }
                .delta-figure {
                    font-size: 28px;
                    font-weight: 500;
                    color: var(--text-primary);
                    line-height: 1;
                    margin-bottom: 6px;
                }
                .delta-unit {
                    font-size: 14px;
                    color: var(--text-muted);
                    font-weight: 400;
                }
                .delta-change {
                    font-size: 12.5px;
                    font-weight: 500;
                    color: var(--warning);
                    margin-bottom: 8px;
                }
                .delta-note {
                    font-size: 12.5px;
                    line-height: 1.5;
                    color: var(--text-secondary);
                    margin: 0;
                }
                .delta-chart-wrap {
                    width: 100%;
                }
                .delta-svg {
                    width: 100%;
                    height: auto;
                    display: block;
                }
                .queue-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding-bottom: 10px;
                    border-bottom: 1px solid var(--border-hairline);
                    font-size: 13.5px;
                    font-weight: 500;
                    color: var(--text-primary);
                }
                .queue-list {
                    list-style: none;
                    margin: 0;
                    padding: 0;
                }
                .queue-row {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 10px;
                    padding: 12px 0;
                    border-bottom: 1px solid var(--border-hairline);
                }
                .queue-row:last-child {
                    border-bottom: none;
                    padding-bottom: 0;
                }
                .queue-patient {
                    font-size: 13px;
                    font-weight: 500;
                    color: var(--text-primary);
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }
                .queue-test {
                    font-size: 12px;
                    color: var(--text-muted);
                }
                .queue-status {
                    font-size: 12px;
                    font-weight: 500;
                    white-space: nowrap;
                    flex-shrink: 0;
                }
                .queue-status.tone-warning {
                    color: var(--warning);
                }
                .queue-status.tone-positive {
                    color: var(--positive);
                }
                .queue-status.tone-accent {
                    color: var(--accent-ink);
                }

                @media (max-width: 980px) {
                    .hero-top-grid {
                        grid-template-columns: 1fr;
                        gap: 28px;
                    }
                    .hero-headline {
                        max-width: none;
                    }
                    .app-body {
                        grid-template-columns: 1fr;
                    }
                    .app-sidebar {
                        display: none;
                    }
                    .app-detail-grid {
                        grid-template-columns: 1fr;
                    }
                }
                @media (max-width: 680px) {
                    .hero-root {
                        padding: 76px 0 28px;
                    }
                    .workstation-chrome {
                        grid-template-columns: 44px 1fr 12px;
                    }
                    .app-search,
                    .app-center-tag {
                        display: none;
                    }
                    .app-main {
                        padding: 12px;
                    }
                    .app-stats-grid {
                        grid-template-columns: 1fr;
                    }
                    .delta-body {
                        grid-template-columns: 1fr;
                    }
                    .hero-actions {
                        width: 100%;
                    }
                    .hero-actions :global(a) {
                        flex: 1 1 auto;
                    }
                }
            `}</style>
        </section>
    )
}
