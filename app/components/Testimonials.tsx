import { SectionHeader } from './PagePrimitives'

const testimonials = [
    {
        name: 'Dr. Abdul Qadir',
        lab: 'New Life Nursing Home',
        initials: 'AQ',
        text: 'The bi-directional machine interfacing connected our cell counter in 15 minutes. Manual typing by technicians stopped immediately, and reports dispatch on WhatsApp without transcription errors.',
    },
    {
        name: 'Dr. Mozzam Rasheed',
        lab: 'Darul Shifa Clinic',
        initials: 'MR',
        text: 'ABDM M1 integration helped us sync records with ABHA and claim DHIS incentives directly. Patients appreciate receiving instant WhatsApp reports with verification QR codes.',
    },
    {
        name: 'Dr. A Raheem',
        lab: 'Child Health Care',
        initials: 'AR',
        text: 'Our previous offline software crashed regularly during morning rush hours. OnePath runs smoothly in the browser across all terminals.',
    },
    {
        name: 'Dr. Samshad Malik',
        lab: 'City Diagnostic Centre',
        initials: 'SM',
        text: 'Managing collection centers with the B2B prepaid wallet eliminated payment follow-ups because margins auto-deduct before report printing.',
    },
    {
        name: 'Dr. M Hamid',
        lab: 'Zarrah Clinic',
        initials: 'MH',
        text: 'Authorizing reports from mobile while traveling saves hours every week, and support replies quickly whenever our staff needs configuration help.',
    },
    {
        name: 'Dr. Saleem Ahmad',
        lab: 'Shifa Clinic',
        initials: 'SA',
        text: 'The AI delta checks caught multiple critical patient variances early, and the support team resolves onboarding questions promptly.',
    },
    {
        name: 'Dr. Shadan',
        lab: 'Healthcare Diagnostics',
        initials: 'DS',
        text: 'Tube barcode accessioning and custom report letterheads work reliably at a straightforward annual price.',
    },
    {
        name: 'Dr. Abdullah',
        lab: 'Bhura Zarrah Health Care',
        initials: 'DA',
        text: 'It saves us over 3 hours of manual data entry daily. Counter settlement and GST invoicing make evening reconciliation effortless.',
    },
]

export default function Testimonials() {
    const leadQuotes = testimonials.slice(0, 2)
    const restQuotes = testimonials.slice(2)

    return (
        <section className="section-band-white">
            <div className="site-container">
                <SectionHeader
                    eyebrow="Lab endorsements · 4.9 / 5 rating across 248 reviews"
                    title="What pathologists and lab directors report"
                    subtitle="Feedback from diagnostic centers and nursing homes running daily accessions on OnePath."
                    maxWidth={680}
                />

                {/* Top 2 Lead Endorsements */}
                <div className="quotes-lead-grid">
                    {leadQuotes.map((item) => (
                        <figure key={item.name} className="quote-card lead">
                            <blockquote className="quote-body lead">&ldquo;{item.text}&rdquo;</blockquote>
                            <figcaption className="quote-meta">
                                <span className="quote-avatar">{item.initials}</span>
                                <div>
                                    <div className="quote-author">{item.name}</div>
                                    <div className="quote-lab">{item.lab}</div>
                                </div>
                            </figcaption>
                        </figure>
                    ))}
                </div>

                {/* Remaining 6 Compact Endorsements */}
                <div className="quotes-grid">
                    {restQuotes.map((item) => (
                        <figure key={item.name} className="quote-card">
                            <blockquote className="quote-body">&ldquo;{item.text}&rdquo;</blockquote>
                            <figcaption className="quote-meta">
                                <span className="quote-avatar">{item.initials}</span>
                                <div>
                                    <div className="quote-author">{item.name}</div>
                                    <div className="quote-lab">{item.lab}</div>
                                </div>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>

            <style>{`
                .quotes-lead-grid {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 16px;
                    margin-bottom: 16px;
                }
                .quotes-grid {
                    display: grid;
                    grid-template-columns: repeat(3, minmax(0, 1fr));
                    gap: 16px;
                }
                .quote-card {
                    margin: 0;
                    padding: 24px;
                    background: var(--bg-page);
                    border: 1px solid var(--border-hairline);
                    border-radius: 14px;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                    gap: 20px;
                }
                .quote-card.lead {
                    background: var(--bg-surface);
                    box-shadow: var(--shadow-sm);
                }
                .quote-body {
                    margin: 0;
                    font-size: 14px;
                    line-height: 1.65;
                    color: var(--text-secondary);
                }
                .quote-body.lead {
                    font-size: 15.5px;
                    color: var(--text-primary);
                }
                .quote-meta {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding-top: 16px;
                    border-top: 1px solid var(--border-hairline);
                }
                .quote-avatar {
                    width: 36px;
                    height: 36px;
                    border-radius: 8px;
                    background: var(--bg-raised);
                    color: var(--brand-navy);
                    font-family: var(--font-mono), monospace;
                    font-size: 12px;
                    font-weight: 500;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                }
                .quote-author {
                    font-size: 14px;
                    font-weight: 500;
                    color: var(--text-primary);
                }
                .quote-lab {
                    font-size: 12.5px;
                    color: var(--text-muted);
                }
                @media (max-width: 960px) {
                    .quotes-lead-grid,
                    .quotes-grid {
                        grid-template-columns: 1fr 1fr;
                    }
                }
                @media (max-width: 640px) {
                    .quotes-lead-grid,
                    .quotes-grid {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>
        </section>
    )
}
