import Link from 'next/link'
import { ArrowRight, MessageCircle } from 'lucide-react'

export default function CTA() {
    return (
        <section className="section-band-ink">
            <div className="site-container">
                <div className="cta-grid">
                    <div>
                        <div className="cta-eyebrow">
                            <span className="status-dot" aria-hidden="true" />
                            <span>Zero setup fees · 24-hour migration</span>
                        </div>

                        <h2 className="cta-heading">
                            Ready to run your lab on OnePath
                        </h2>

                        <p className="cta-sub">
                            Join 200+ pathology labs using automated machine interfacing and WhatsApp report dispatch. Start a 7-day trial with no card required.
                        </p>

                        <div className="cta-actions">
                            <Link href="/trial" className="btn-ink-primary">
                                <span>Start 7-day free trial</span>
                                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                            </Link>
                            <a
                                href="https://api.whatsapp.com/send?phone=9045757272&text=Hello, I am interested in OnePath Lab software."
                                target="_blank"
                                rel="noreferrer"
                                className="btn-ink-secondary"
                            >
                                <MessageCircle size={16} strokeWidth={1.5} aria-hidden="true" />
                                <span>Chat on WhatsApp</span>
                            </a>
                        </div>
                    </div>

                    <div className="cta-contact-box">
                        <div className="cta-contact-row">
                            <span className="cta-contact-label">Sales helpline</span>
                            <a href="tel:+919045757272" className="cta-contact-val tabular-nums">
                                +91 9045757272
                            </a>
                        </div>
                        <div className="cta-contact-row">
                            <span className="cta-contact-label">Technical support</span>
                            <a href="tel:+919045757272" className="cta-contact-val tabular-nums">
                                +91 9045757272
                            </a>
                        </div>
                        <div className="cta-contact-row">
                            <span className="cta-contact-label">Email enquiries</span>
                            <a href="mailto:support@onepathlab.com" className="cta-contact-val">
                                support@onepathlab.com
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                .cta-grid {
                    display: grid;
                    grid-template-columns: minmax(0, 1.4fr) minmax(0, 0.85fr);
                    gap: 40px;
                    align-items: center;
                }
                .cta-eyebrow {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    font-size: 13px;
                    color: var(--text-on-ink-secondary);
                    margin-bottom: 16px;
                }
                .cta-heading {
                    font-size: clamp(28px, 3.8vw, 42px);
                    font-weight: 500;
                    line-height: 1.1;
                    color: var(--text-on-ink);
                    margin-bottom: 14px;
                }
                .cta-sub {
                    font-size: 16px;
                    line-height: 1.6;
                    color: var(--text-on-ink-secondary);
                    max-width: 34rem;
                    margin: 0 0 28px;
                }
                .cta-actions {
                    display: flex;
                    gap: 12px;
                    flex-wrap: wrap;
                }
                .cta-contact-box {
                    background: var(--bg-ink-card);
                    border: 1px solid var(--border-ink);
                    border-radius: 14px;
                    padding: 8px 24px;
                }
                .cta-contact-row {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 16px;
                    padding: 16px 0;
                    border-bottom: 1px solid var(--border-ink);
                    flex-wrap: wrap;
                }
                .cta-contact-row:last-child {
                    border-bottom: none;
                }
                .cta-contact-label {
                    font-size: 13px;
                    color: var(--text-on-ink-secondary);
                }
                .cta-contact-val {
                    font-size: 14.5px;
                    font-weight: 500;
                    color: var(--text-on-ink);
                    text-decoration: none;
                }
                .cta-contact-val:hover {
                    text-decoration: underline;
                }
                @media (max-width: 900px) {
                    .cta-grid {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>
        </section>
    )
}
