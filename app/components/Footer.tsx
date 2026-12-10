'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Phone, Mail, MapPin, ShieldCheck, Award, Lock } from 'lucide-react'

const footerLinks = {
    Features: [
        { label: 'Machine interfacing (200+)', href: '/machine-interfacing' },
        { label: 'ABDM / ABHA M1 & DHIS', href: '/abdm-abha' },
        { label: 'Dual AI clinical copilot', href: '/ai-clinical-copilot' },
        { label: 'WhatsApp reports & QR', href: '/whatsapp-reports' },
        { label: 'Barcode & sample tracking', href: '/barcode-sample-tracking' },
        { label: 'Billing & doctor referrals', href: '/lab-billing-referral' },
        { label: 'NABL QC & reagent stock', href: '/nabl-qc-compliance' },
        { label: 'B2B franchise & wallet', href: '/b2b-franchise' },
    ],
    Solutions: [
        { label: 'Complete LIS overview', href: '/lis-software' },
        { label: 'Small lab software', href: '/small-lab-software' },
        { label: 'Multi-branch & hospital LIS', href: '/multi-branch-hospital-lis' },
        { label: 'Pathology lab ka software', href: '/pathology-lab-ka-software' },
        { label: 'Why OnePath LIS', href: '/why-onepath' },
        { label: 'Pricing & plans', href: '/pricing' },
        { label: 'Start 7-day free trial', href: '/trial' },
        { label: 'Pathology knowledge hub', href: '/blogs' },
    ],
    Company: [
        { label: 'About OnePath', href: '/about' },
        { label: 'Contact support', href: '/contact' },
        { label: 'Privacy policy', href: '/privacy-policy' },
        { label: 'Terms & conditions', href: '/terms' },
    ],
}

const LinkedinSVG = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
)

const InstagramSVG = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
)

const XSVG = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.736l7.73-8.835L1.254 2.25H8.08l4.261 5.632 5.903-5.632zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
)

const socialLinks = [
    { label: 'LinkedIn', icon: <LinkedinSVG />, href: 'https://www.linkedin.com/company/cocodestudio' },
    { label: 'Instagram', icon: <InstagramSVG />, href: 'https://www.instagram.com/cocodestudio/' },
    { label: 'X', icon: <XSVG />, href: 'https://x.com/OnePathLab' },
]

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="site-container footer-main">
                <div className="footer-grid">
                    {/* Brand & Compliance */}
                    <div className="footer-brand">
                        <Link href="/" className="footer-brand-link">
                            <Image
                                src="/logo.png"
                                alt=""
                                width={30}
                                height={26}
                                style={{ width: 30, height: 26, objectFit: 'contain', flexShrink: 0 }}
                            />
                            <span className="footer-wordmark">OnePath Lab</span>
                        </Link>

                        <p className="footer-summary">
                            Cloud Laboratory Information System trusted by 200+ diagnostic centers across India for analyzer interfacing, ABDM sync, and patient reporting.
                        </p>

                        <ul className="cert-list">
                            <li className="cert-item">
                                <Award size={15} strokeWidth={1.5} aria-hidden="true" />
                                <span>ISO 27001:2022 infrastructure</span>
                            </li>
                            <li className="cert-item">
                                <ShieldCheck size={15} strokeWidth={1.5} aria-hidden="true" />
                                <span>HIPAA &amp; DPDP Act aligned</span>
                            </li>
                            <li className="cert-item">
                                <Lock size={15} strokeWidth={1.5} aria-hidden="true" />
                                <span>AES-256 encrypted AWS Mumbai vault</span>
                            </li>
                        </ul>
                    </div>

                    {/* Offices */}
                    <div>
                        <h4 className="footer-heading">Offices</h4>
                        <div className="office-list">
                            <div className="office-row">
                                <MapPin size={16} strokeWidth={1.5} className="footer-icon" aria-hidden="true" />
                                <div>
                                    <div className="office-title">Corporate headquarters</div>
                                    <div className="office-addr">
                                        Street No 04, Tibba Road, Mayapuri Chowk, Ludhiana, Punjab 141007
                                    </div>
                                </div>
                            </div>
                            <div className="office-row">
                                <MapPin size={16} strokeWidth={1.5} className="footer-icon" aria-hidden="true" />
                                <div>
                                    <div className="office-title">Branch office</div>
                                    <div className="office-addr">
                                        Main Market, Ambehta Peer, Saharanpur, Uttar Pradesh 247340
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="footer-heading">Contact</h4>
                        <div className="contact-list">
                            <a href="tel:+919045757272" className="contact-row tabular-nums">
                                <Phone size={15} strokeWidth={1.5} className="footer-icon" aria-hidden="true" />
                                <span>Sales: +91 9045757272</span>
                            </a>
                            <a href="tel:+919045757272" className="contact-row tabular-nums">
                                <Phone size={15} strokeWidth={1.5} className="footer-icon" aria-hidden="true" />
                                <span>Support: +91 9045757272</span>
                            </a>
                            <a href="mailto:support@onepathlab.com" className="contact-row">
                                <Mail size={15} strokeWidth={1.5} className="footer-icon" aria-hidden="true" />
                                <span>support@onepathlab.com</span>
                            </a>
                        </div>

                        <div className="social-row">
                            {socialLinks.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={s.label}
                                    className="social-btn"
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Link Columns */}
                    {Object.entries(footerLinks).map(([heading, links]) => (
                        <div key={heading}>
                            <h4 className="footer-heading">{heading}</h4>
                            <ul className="footer-link-list">
                                {links.map((link) => (
                                    <li key={link.label}>
                                        <Link href={link.href} className="footer-nav-link">
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            <div className="footer-bottom">
                <div className="site-container footer-bottom-inner">
                    <p className="copyright-text">
                        © {new Date().getFullYear()} OnePath Lab. All rights reserved.
                    </p>
                    <div className="credit-wrap">
                        <span>Engineered by</span>
                        <a
                            href="https://cocodestudio.com"
                            target="_blank"
                            rel="noreferrer"
                            className="credit-link"
                        >
                            CoCode Studio
                        </a>
                    </div>
                </div>
            </div>

            <style>{`
                .site-footer {
                    background: var(--bg-surface);
                    border-top: 1px solid var(--border-hairline);
                    width: 100%;
                }
                .footer-main {
                    padding-block: 64px 48px;
                }
                .footer-grid {
                    display: grid;
                    grid-template-columns: 1.5fr 1.15fr 1fr 0.9fr 0.85fr 0.75fr;
                    gap: 32px;
                }
                .footer-brand-link {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    text-decoration: none;
                    margin-bottom: 16px;
                }
                .footer-wordmark {
                    font-size: 18px;
                    font-weight: 600;
                    letter-spacing: -0.02em;
                    color: var(--text-primary);
                }
                .footer-summary {
                    font-size: 13.5px;
                    line-height: 1.6;
                    color: var(--text-secondary);
                    margin: 0 0 20px;
                    max-width: 300px;
                }
                .cert-list {
                    list-style: none;
                    margin: 0;
                    padding: 0;
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                }
                .cert-item {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    font-size: 12.5px;
                    color: var(--text-muted);
                }
                .footer-heading {
                    font-size: 13px;
                    font-weight: 600;
                    color: var(--text-primary);
                    margin: 0 0 16px;
                    letter-spacing: 0;
                }
                .office-list,
                .contact-list {
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                }
                .office-row {
                    display: flex;
                    align-items: flex-start;
                    gap: 8px;
                }
                .footer-icon {
                    color: var(--text-muted);
                    margin-top: 2px;
                    flex-shrink: 0;
                }
                .office-title {
                    font-size: 13px;
                    font-weight: 500;
                    color: var(--text-primary);
                    margin-bottom: 2px;
                }
                .office-addr {
                    font-size: 13px;
                    line-height: 1.55;
                    color: var(--text-secondary);
                }
                .contact-row {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    font-size: 13.5px;
                    color: var(--text-secondary);
                    text-decoration: none;
                    transition: color 150ms var(--ease-out);
                }
                .contact-row:hover {
                    color: var(--text-primary);
                }
                .social-row {
                    display: flex;
                    gap: 8px;
                    margin-top: 20px;
                }
                .social-btn {
                    width: 34px;
                    height: 34px;
                    border-radius: 8px;
                    border: 1px solid var(--border-hairline);
                    background: var(--bg-page);
                    color: var(--text-secondary);
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    text-decoration: none;
                    transition: background-color 150ms var(--ease-out), color 150ms var(--ease-out), border-color 150ms var(--ease-out);
                }
                .social-btn:hover {
                    background: var(--bg-raised);
                    color: var(--text-primary);
                    border-color: var(--border-strong);
                }
                .footer-link-list {
                    list-style: none;
                    margin: 0;
                    padding: 0;
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                }
                .footer-nav-link {
                    font-size: 13.5px;
                    color: var(--text-secondary);
                    text-decoration: none;
                    transition: color 150ms var(--ease-out);
                }
                .footer-nav-link:hover {
                    color: var(--text-primary);
                }
                .footer-bottom {
                    background: var(--bg-page);
                    border-top: 1px solid var(--border-hairline);
                    padding-block: 16px;
                }
                .footer-bottom-inner {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    flex-wrap: wrap;
                    gap: 12px;
                }
                .copyright-text {
                    margin: 0;
                    font-size: 13px;
                    color: var(--text-muted);
                }
                .credit-wrap {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    font-size: 13px;
                    color: var(--text-muted);
                }
                .credit-link {
                    color: var(--text-primary);
                    font-weight: 500;
                    text-decoration: none;
                }
                .credit-link:hover {
                    text-decoration: underline;
                }
                @media (max-width: 1120px) {
                    .footer-grid {
                        grid-template-columns: repeat(3, 1fr);
                    }
                }
                @media (max-width: 720px) {
                    .footer-grid {
                        grid-template-columns: 1fr 1fr;
                    }
                }
                @media (max-width: 520px) {
                    .footer-grid {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>
        </footer>
    )
}
