'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { SectionHeader } from '../components/PagePrimitives'

interface FAQItem {
    q: string
    a: string
}

const faqs: FAQItem[] = [
    {
        q: 'How long does onboarding take?',
        a: 'Most laboratories go live within 24–48 hours. On day one our onboarding specialist configures your test master, reference intervals, and letterhead. On day two your team completes a live training session alongside analyzer interfacing setup. Multi-branch networks with 3+ centers usually complete rollout in 3–5 business days.',
    },
    {
        q: 'Can we migrate data from our old software?',
        a: 'Yes, at zero cost. We import patient history, test masters, reference ranges, doctor lists, and billing ledgers from Excel, MS Access, MS SQL, and legacy LIS exports without disrupting your daily accessions.',
    },
    {
        q: 'Do you support machine interfacing for our analyzers?',
        a: 'We support 200+ analyzer models across 80+ brands including Sysmex, Mindray, Siemens, Roche Cobas, Abbott, Beckman Coulter, DiaSys, Erba, and Transasia using ASTM and HL7 over RS232 or LAN at no extra setup cost.',
    },
    {
        q: 'What happens after the 7-day trial ends?',
        a: 'Your workspace moves to read-only access for a 30-day grace period so existing reports remain viewable and exportable in CSV and PDF formats. No card is charged automatically.',
    },
    {
        q: 'Is there any setup or installation fee?',
        a: 'Zero setup, installation, or onboarding fees. All-inclusive subscription pricing covers test master configuration, custom report letterheads, machine interfacing setup, and staff training.',
    },
    {
        q: 'Where is patient diagnostic data stored?',
        a: 'All data resides in AWS Mumbai (ap-south-1) encrypted with TLS 1.3 in transit and AES-256 at rest, with automated backups every 4 hours, strict role-based permissions, and DPDP Act 2023 alignment.',
    },
    {
        q: 'Can we use OnePath on mobile devices and tablets?',
        a: 'Yes. OnePath runs across desktop, laptop, tablet, and smartphone browsers—including pathologist mobile sign-off and phlebotomist home-collection tracking.',
    },
    {
        q: 'Do you support multi-branch chains?',
        a: 'Yes. Multi-branch plans consolidate chain analytics while isolating each branch’s login queue, invoice numbering, and B2B prepaid wallet.',
    },
]

export default function ContactFaq() {
    const [openFaq, setOpenFaq] = useState<number | null>(0)

    return (
        <section className="section-band">
            <div className="site-container">
                <div className="contact-faq-layout">
                    <div>
                        <SectionHeader
                            eyebrow="Common questions"
                            title="Onboarding, migration & support details"
                            maxWidth={540}
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {faqs.map((faq, i) => {
                        const isOpen = openFaq === i
                        const panelId = `contact-faq-panel-${i}`
                        return (
                            <div
                                key={faq.q}
                                style={{
                                    background: 'var(--bg-surface)',
                                    borderRadius: 12,
                                    border: `1px solid ${isOpen ? 'rgba(14, 138, 126, 0.35)' : 'var(--border-hairline)'}`,
                                    transition: 'border-color 150ms var(--ease-out)',
                                }}
                            >
                                <h3 style={{ margin: 0 }}>
                                    <button
                                        type="button"
                                        onClick={() => setOpenFaq(isOpen ? null : i)}
                                        aria-expanded={isOpen}
                                        aria-controls={panelId}
                                        style={{
                                            width: '100%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            padding: '18px 20px',
                                            background: 'transparent',
                                            border: 'none',
                                            cursor: 'pointer',
                                            gap: 16,
                                            textAlign: 'left',
                                            fontSize: 15.5,
                                            fontWeight: 500,
                                            color: 'var(--text-primary)',
                                            borderRadius: 12,
                                        }}
                                    >
                                        <span>{faq.q}</span>
                                        <ChevronDown
                                            size={18}
                                            strokeWidth={1.5}
                                            aria-hidden="true"
                                            style={{
                                                color: isOpen ? 'var(--accent-ink)' : 'var(--text-muted)',
                                                transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                                                transition: 'transform 180ms var(--ease-out)',
                                                flexShrink: 0,
                                            }}
                                        />
                                    </button>
                                </h3>
                                <div id={panelId} hidden={!isOpen} style={{ padding: '0 20px 20px' }}>
                                    <p style={{ fontSize: 14.5, color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>
                                        {faq.a}
                                    </p>
                                </div>
                            </div>
                        )
                    })}
                    </div>
                </div>
            </div>
            <style>{`
                .contact-faq-layout {
                    display: grid;
                    grid-template-columns: minmax(260px, 0.72fr) minmax(0, 1.38fr);
                    gap: 48px;
                    align-items: start;
                }
                @media (max-width: 960px) {
                    .contact-faq-layout {
                        grid-template-columns: 1fr;
                        gap: 8px;
                    }
                }
            `}</style>
        </section>
    )
}
