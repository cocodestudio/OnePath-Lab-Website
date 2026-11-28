'use client'

import React from 'react'

const labs = [
    'Indian Path Lab',
    'Star Pathology Lab',
    'Nosran Diagnostics',
    'Max Hospital',
    'Saksham Hospital',
    'Darul Shifa Clinic',
    'Zarrah Clinic',
    'New Life Nursing Home',
]

export default function TrustedBy() {
    const repeatedLabs = [...labs, ...labs]

    return (
        <section className="trusted-band" aria-label="Diagnostic centers using OnePath Lab">
            <div className="site-container">
                <div className="trusted-header">
                    <span className="trusted-dot" aria-hidden="true" />
                    <span className="trusted-title">
                        Trusted by 200+ pathology labs across India
                    </span>
                </div>
            </div>

            <div className="trusted-scroller">
                <div className="trusted-track">
                    {repeatedLabs.map((name, i) => (
                        <span key={`${name}-${i}`} className="trusted-item" aria-hidden={i >= labs.length}>
                            {name}
                        </span>
                    ))}
                </div>
            </div>

            <style>{`
                .trusted-band {
                    background: var(--bg-surface);
                    border-top: 1px solid var(--border-hairline);
                    border-bottom: 1px solid var(--border-hairline);
                    padding: 18px 0 22px;
                    overflow: hidden;
                }
                .trusted-header {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    margin-bottom: 14px;
                    text-align: center;
                }
                .trusted-dot {
                    width: 6px;
                    height: 6px;
                    border-radius: 50%;
                    background: var(--accent);
                    flex-shrink: 0;
                }
                .trusted-title {
                    font-size: 13px;
                    font-weight: 500;
                    color: var(--text-secondary);
                    letter-spacing: 0.01em;
                }
                .trusted-scroller {
                    position: relative;
                    overflow: hidden;
                    width: 100%;
                    mask-image: linear-gradient(to right, transparent, black 6%, black 94%, transparent);
                    -webkit-mask-image: linear-gradient(to right, transparent, black 6%, black 94%, transparent);
                }
                .trusted-track {
                    display: flex;
                    align-items: center;
                    width: max-content;
                    animation: trustedScroll 42s linear infinite;
                }
                .trusted-scroller:hover .trusted-track {
                    animation-play-state: paused;
                }
                .trusted-item {
                    padding: 0 32px;
                    font-size: 15px;
                    font-weight: 500;
                    color: var(--text-secondary);
                    white-space: nowrap;
                }
                @keyframes trustedScroll {
                    from {
                        transform: translateX(0);
                    }
                    to {
                        transform: translateX(-50%);
                    }
                }
                @media (max-width: 640px) {
                    .trusted-band {
                        padding: 16px 0 18px;
                    }
                    .trusted-item {
                        padding: 0 20px;
                        font-size: 14px;
                    }
                }
                @media (prefers-reduced-motion: reduce) {
                    .trusted-scroller {
                        mask-image: none;
                        -webkit-mask-image: none;
                    }
                    .trusted-track {
                        animation: none;
                        width: 100%;
                        flex-wrap: wrap;
                        justify-content: center;
                        gap: 12px 24px;
                        padding-inline: 16px;
                    }
                    .trusted-item {
                        padding: 0;
                    }
                    .trusted-item[aria-hidden='true'] {
                        display: none;
                    }
                }
            `}</style>
        </section>
    )
}
