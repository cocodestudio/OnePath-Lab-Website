'use client'

import React, { useState, useEffect, useSyncExternalStore } from 'react'
import {
    ScanLine,
    Server,
    Cpu,
    MessageSquare,
    BarChart3,
    Check,
    ArrowRight,
} from 'lucide-react'
import Link from 'next/link'
import { SectionHeader } from './PagePrimitives'

interface Stage {
    step: string
    title: string
    category: string
    icon: React.ReactNode
    badge: string
    summary: string
    points: string[]
    mockData: {
        title: string
        status: string
        statusTone: 'accent' | 'positive' | 'warning'
        details: Array<{ label: string; value: string; highlight?: boolean }>
    }
}

const stages: Stage[] = [
    {
        step: '01',
        title: 'Receptionist intake & accession',
        category: 'Front-desk portal',
        icon: <ScanLine size={16} strokeWidth={1.5} aria-hidden="true" />,
        badge: '30-sec registration',
        summary: 'Dedicated front-desk workstation for fast patient registration, sample tube barcoding, GST billing, and doctor-locked editing permissions.',
        points: [
            'Role-based front-desk locks restrict non-doctor test modifications',
            'Instant barcode printing on EDTA, serum, and fluoride vials',
            'Cash and UPI counter receipts with automated GST invoices',
        ],
        mockData: {
            title: 'Reception terminal · REC-01',
            status: 'Billed & barcoded',
            statusTone: 'accent',
            details: [
                { label: 'Token queue', value: '#A-14 · Active' },
                { label: 'Collection vials', value: 'EDTA + Serum tube' },
                { label: 'Invoice', value: 'INV-2026-0891 (Paid)', highlight: true },
                { label: 'Edit protection', value: 'Doctor lock active' },
            ],
        },
    },
    {
        step: '02',
        title: 'Machine & reagent stock sync',
        category: 'Hardware bridge',
        icon: <Server size={16} strokeWidth={1.5} aria-hidden="true" />,
        badge: 'ASTM / HL7 bridge',
        summary: 'Bi-directional bridge with 200+ hematology, biochemistry, and immunoassay analyzers plus automated reagent pack batch deduction.',
        points: [
            'Supports Sysmex, Mindray, Roche, Abbott, and Erba instruments',
            'Readings flow directly into parameters without manual typing',
            'Tracks reagent batch expiry and 2–8°C cold-chain stock logs',
        ],
        mockData: {
            title: 'Analyzer feed · Sysmex XN-350',
            status: 'Bridge active',
            statusTone: 'positive',
            details: [
                { label: 'Protocol', value: 'ASTM E1394 / HL7' },
                { label: 'Sample ID', value: '#B-40892 (22 params)' },
                { label: 'Reagent batch', value: 'Cellpack DCL #891A', highlight: true },
                { label: 'Manual entry', value: '0% (Direct digital)' },
            ],
        },
    },
    {
        step: '03',
        title: 'AI validation & delta checks',
        category: 'Clinical rules engine',
        icon: <Cpu size={16} strokeWidth={1.5} aria-hidden="true" />,
        badge: 'Pathologist-in-the-loop',
        summary: 'Calculates derived ratios automatically, compares results against previous visits via delta checks, and flags critical values for pathologist sign-off.',
        points: [
            'Age- and gender-calibrated biological reference ranges',
            'Compares current values against past patient test history',
            'Flags panic thresholds before report authorization',
        ],
        mockData: {
            title: 'Delta matrix · Engine v3.2',
            status: 'Pending review',
            statusTone: 'warning',
            details: [
                { label: 'Parameter', value: 'Hemoglobin 8.2 g/dL' },
                { label: 'Delta shift', value: '-3.2 g/dL vs last visit', highlight: true },
                { label: 'AI impression', value: 'Microcytic hypochromic' },
                { label: 'Authorization', value: 'Pathologist sign-off' },
            ],
        },
    },
    {
        step: '04',
        title: 'WhatsApp & QR report dispatch',
        category: 'Patient delivery',
        icon: <MessageSquare size={16} strokeWidth={1.5} aria-hidden="true" />,
        badge: 'Meta WhatsApp API',
        summary: 'Digitally signed PDF reports with dynamic cryptographic QR verification codes sent directly to patient and referring doctor WhatsApp.',
        points: [
            'Official Meta WhatsApp Business Cloud API integration',
            'Scannable QR code on every report for authenticity checks',
            'Automatic SMS and email fallback links',
        ],
        mockData: {
            title: 'Dispatch gateway · Meta Cloud',
            status: 'Delivered',
            statusTone: 'positive',
            details: [
                { label: 'Recipient', value: '+91 98765 43210' },
                { label: 'Dispatch time', value: '3.4 seconds' },
                { label: 'Authenticity QR', value: 'Signed & verifiable', highlight: true },
                { label: 'Patient open rate', value: '98% average' },
            ],
        },
    },
    {
        step: '05',
        title: 'Multi-branch MIS & B2B wallet',
        category: 'Executive control',
        icon: <BarChart3 size={16} strokeWidth={1.5} aria-hidden="true" />,
        badge: 'Hub & spoke',
        summary: 'Monitor multiple collection centers from one dashboard with live revenue ledgers, doctor commission summaries, and prepaid deduct-and-print wallets.',
        points: [
            'Branch-wise filters, dues recovery, and counter closing tallies',
            'Prepaid B2B partner wallets pause printing when balance is zero',
            'Turnaround time (TAT) tracking per technician and center',
        ],
        mockData: {
            title: 'Multi-center control · 3 branches',
            status: 'All centers synced',
            statusTone: 'accent',
            details: [
                { label: 'Active branches', value: 'Main lab + 2 centers' },
                { label: 'Prepaid B2B wallet', value: 'Deduct-and-print on', highlight: true },
                { label: 'Average TAT', value: '38 minutes' },
                { label: 'Daily settlement', value: 'Cash + UPI reconciled' },
            ],
        },
    },
]

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

function subscribeReducedMotion(callback: () => void) {
    const mql = window.matchMedia(REDUCED_MOTION_QUERY)
    mql.addEventListener('change', callback)
    return () => mql.removeEventListener('change', callback)
}

export default function HorizontalShowcase() {
    const [activeIdx, setActiveIdx] = useState(0)
    const [interacting, setInteracting] = useState(false)
    const prefersReduced = useSyncExternalStore(
        subscribeReducedMotion,
        () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
        () => true
    )

    useEffect(() => {
        if (prefersReduced || interacting) return
        const timer = setTimeout(() => {
            setActiveIdx((prev) => (prev + 1) % stages.length)
        }, 6000)
        return () => clearTimeout(timer)
    }, [activeIdx, prefersReduced, interacting])

    const activeStage = stages[activeIdx]

    const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
            e.preventDefault()
            setActiveIdx((idx + 1) % stages.length)
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
            e.preventDefault()
            setActiveIdx((idx - 1 + stages.length) % stages.length)
        }
    }

    return (
        <section className="section-band-white">
            <div className="site-container">
                <SectionHeader
                    eyebrow="Diagnostic pipeline"
                    title="From sample intake to verified report"
                    subtitle="Inspect each stage of how OnePath automates reception, analyzer ingestion, delta validation, and WhatsApp delivery."
                    maxWidth={720}
                />

                <div
                    className="showcase-shell"
                    onMouseEnter={() => setInteracting(true)}
                    onMouseLeave={() => setInteracting(false)}
                    onFocusCapture={() => setInteracting(true)}
                    onBlurCapture={(e) => {
                        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                            setInteracting(false)
                        }
                    }}
                >
                    {/* Left: Stage Tablist */}
                    <div
                        role="tablist"
                        aria-label="Diagnostic pipeline stages"
                        className="stage-tablist"
                    >
                        {stages.map((stage, idx) => {
                            const isSelected = idx === activeIdx
                            return (
                                <button
                                    key={stage.step}
                                    type="button"
                                    role="tab"
                                    id={`stage-tab-${stage.step}`}
                                    aria-selected={isSelected}
                                    aria-controls={`stage-panel-${stage.step}`}
                                    tabIndex={isSelected ? 0 : -1}
                                    onClick={() => setActiveIdx(idx)}
                                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                                    className={`stage-tab-btn ${isSelected ? 'is-selected' : ''}`}
                                >
                                    <span className="stage-num font-mono-meta">{stage.step}</span>
                                    <span className="stage-text">
                                        <span className="stage-cat">{stage.category}</span>
                                        <span className="stage-title">{stage.title}</span>
                                    </span>
                                </button>
                            )
                        })}

                        <div className="stage-footer-link">
                            <Link href="/lis-software" className="full-suite-link">
                                <span>Explore full LIS architecture</span>
                                <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
                            </Link>
                        </div>
                    </div>

                    {/* Right: Active Stage Panel */}
                    <div
                        role="tabpanel"
                        id={`stage-panel-${activeStage.step}`}
                        aria-labelledby={`stage-tab-${activeStage.step}`}
                        className="stage-panel"
                    >
                        <div>
                            <div className="panel-meta-row">
                                <span className="panel-badge">
                                    {activeStage.icon}
                                    <span>{activeStage.badge}</span>
                                </span>
                                <span className="font-mono-meta panel-step-count">
                                    Stage {activeStage.step} / 05
                                </span>
                            </div>

                            <h3 className="panel-heading">{activeStage.title}</h3>
                            <p className="panel-summary">{activeStage.summary}</p>

                            <ul className="panel-points">
                                {activeStage.points.map((pt) => (
                                    <li key={pt} className="panel-point-row">
                                        <Check size={16} strokeWidth={1.5} className="panel-check" aria-hidden="true" />
                                        <span>{pt}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="telemetry-card">
                            <div className="telemetry-head">
                                <span className="font-mono-meta telemetry-title">{activeStage.mockData.title}</span>
                                <span className={`telemetry-status tone-${activeStage.mockData.statusTone}`}>
                                    {activeStage.mockData.status}
                                </span>
                            </div>
                            <div className="telemetry-grid">
                                {activeStage.mockData.details.map((item) => (
                                    <div key={item.label}>
                                        <div className="telemetry-label">{item.label}</div>
                                        <div className={`telemetry-val tabular-nums ${item.highlight ? 'is-highlight' : ''}`}>
                                            {item.value}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                .showcase-shell {
                    display: grid;
                    grid-template-columns: minmax(280px, 0.9fr) minmax(0, 1.35fr);
                    gap: 24px;
                    background: var(--bg-page);
                    border: 1px solid var(--border-hairline);
                    border-radius: 16px;
                    padding: 20px;
                }
                .stage-tablist {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                }
                .stage-tab-btn {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 12px 14px;
                    border-radius: 10px;
                    border: 1px solid transparent;
                    background: transparent;
                    text-align: left;
                    cursor: pointer;
                    width: 100%;
                    transition: background-color 150ms var(--ease-out), border-color 150ms var(--ease-out);
                }
                .stage-tab-btn:hover {
                    background: rgba(255, 255, 255, 0.7);
                }
                .stage-tab-btn.is-selected {
                    background: var(--bg-surface);
                    border-color: var(--border-strong);
                    box-shadow: var(--shadow-sm);
                }
                .stage-num {
                    width: 32px;
                    height: 32px;
                    border-radius: 6px;
                    background: var(--bg-raised);
                    color: var(--text-secondary);
                    font-size: 12.5px;
                    font-weight: 500;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                }
                .stage-tab-btn.is-selected .stage-num {
                    background: var(--brand-navy);
                    color: #ffffff;
                }
                .stage-text {
                    display: flex;
                    flex-direction: column;
                    min-width: 0;
                }
                .stage-cat {
                    font-size: 12px;
                    color: var(--text-muted);
                    margin-bottom: 2px;
                }
                .stage-tab-btn.is-selected .stage-cat {
                    color: var(--accent-ink);
                    font-weight: 500;
                }
                .stage-title {
                    font-size: 14px;
                    font-weight: 500;
                    color: var(--text-primary);
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }
                .stage-footer-link {
                    margin-top: auto;
                    padding-top: 8px;
                }
                .full-suite-link {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    padding: 8px 12px;
                    font-size: 13.5px;
                    font-weight: 500;
                    color: var(--accent-ink);
                    text-decoration: none;
                }
                .full-suite-link:hover {
                    color: var(--brand-navy);
                }
                .stage-panel {
                    background: var(--bg-surface);
                    border: 1px solid var(--border-hairline);
                    border-radius: 12px;
                    padding: 28px;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                    gap: 24px;
                    min-width: 0;
                }
                .panel-meta-row {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 12px;
                    margin-bottom: 16px;
                    flex-wrap: wrap;
                }
                .panel-badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    padding: 4px 10px;
                    border-radius: 6px;
                    background: var(--accent-tint);
                    color: var(--accent-ink);
                    font-size: 12.5px;
                    font-weight: 500;
                }
                .panel-step-count {
                    font-size: 12.5px;
                    color: var(--text-muted);
                }
                .panel-heading {
                    font-size: clamp(20px, 2.4vw, 26px);
                    font-weight: 500;
                    color: var(--text-primary);
                    margin-bottom: 10px;
                }
                .panel-summary {
                    font-size: 15px;
                    line-height: 1.6;
                    color: var(--text-secondary);
                    margin: 0 0 20px;
                }
                .panel-points {
                    list-style: none;
                    margin: 0;
                    padding: 0;
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                }
                .panel-point-row {
                    display: flex;
                    align-items: flex-start;
                    gap: 10px;
                    font-size: 14px;
                    color: var(--text-primary);
                    line-height: 1.5;
                }
                .panel-check {
                    color: var(--accent-ink);
                    margin-top: 3px;
                    flex-shrink: 0;
                }
                .telemetry-card {
                    background: var(--bg-page);
                    border: 1px solid var(--border-hairline);
                    border-radius: 10px;
                    padding: 16px;
                }
                .telemetry-head {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 12px;
                    padding-bottom: 12px;
                    border-bottom: 1px solid var(--border-hairline);
                    margin-bottom: 12px;
                    flex-wrap: wrap;
                }
                .telemetry-title {
                    font-size: 12.5px;
                    color: var(--text-secondary);
                }
                .telemetry-status {
                    font-size: 12px;
                    font-weight: 500;
                }
                .telemetry-status.tone-accent {
                    color: var(--accent-ink);
                }
                .telemetry-status.tone-positive {
                    color: var(--positive);
                }
                .telemetry-status.tone-warning {
                    color: var(--warning);
                }
                .telemetry-grid {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 12px 16px;
                }
                .telemetry-label {
                    font-size: 12px;
                    color: var(--text-muted);
                    margin-bottom: 2px;
                }
                .telemetry-val {
                    font-size: 13.5px;
                    font-weight: 500;
                    color: var(--text-primary);
                }
                .telemetry-val.is-highlight {
                    color: var(--accent-ink);
                }
                @media (max-width: 900px) {
                    .showcase-shell {
                        grid-template-columns: 1fr;
                        padding: 16px;
                    }
                    .stage-tablist {
                        flex-direction: row;
                        overflow-x: auto;
                        padding-bottom: 6px;
                    }
                    .stage-tab-btn {
                        flex: 0 0 auto;
                        width: auto;
                        min-width: 200px;
                    }
                    .stage-footer-link {
                        display: none;
                    }
                }
                @media (max-width: 560px) {
                    .stage-panel {
                        padding: 20px 16px;
                    }
                    .telemetry-grid {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>
        </section>
    )
}
