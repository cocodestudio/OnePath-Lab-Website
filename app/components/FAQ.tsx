'use client'

import React, { useState, useMemo } from 'react'
import { ChevronDown, Search, ArrowRight, X } from 'lucide-react'
import Link from 'next/link'
import { faqsData } from '../../data/faqs'
import { SectionHeader } from './PagePrimitives'

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0)
    const [searchQuery, setSearchQuery] = useState('')

    const filteredFaqs = useMemo(() => {
        const q = searchQuery.trim().toLowerCase()
        if (!q) return faqsData
        return faqsData.filter(
            (item) =>
                item.question.toLowerCase().includes(q) ||
                item.answer.toLowerCase().includes(q)
        )
    }, [searchQuery])

    const toggle = (i: number) => {
        setOpenIndex((prev) => (prev === i ? null : i))
    }

    return (
        <section id="faq" className="section-band">
            <div className="site-container">
                <div className="faq-layout">
                    <div className="faq-side">
                        <SectionHeader
                            eyebrow="Questions & documentation"
                            title="Answers on machine sync, ABDM, and billing"
                            subtitle="Clear technical and pricing details for lab owners, pathologists, and technicians."
                            maxWidth={540}
                        />

                        {/* Semantic Search Landmark */}
                        <search style={{ marginBottom: 20 }}>
                            <label htmlFor="faq-filter-input" className="visually-hidden">
                                Search frequently asked questions
                            </label>
                            <div className="faq-search-box">
                                <Search size={16} strokeWidth={1.5} className="faq-search-icon" aria-hidden="true" />
                                <input
                                    id="faq-filter-input"
                                    type="search"
                                    placeholder="Search questions"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="faq-search-input"
                                />
                                {searchQuery && (
                                    <button
                                        type="button"
                                        onClick={() => setSearchQuery('')}
                                        aria-label="Clear search"
                                        className="faq-clear-btn"
                                    >
                                        <X size={16} strokeWidth={1.5} aria-hidden="true" />
                                    </button>
                                )}
                            </div>
                        </search>

                        <div className="faq-footer-bar">
                            <span>Have a specific machine or multi-branch question?</span>
                            <Link href="/contact" className="faq-contact-link">
                                <span>Contact support</span>
                                <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
                            </Link>
                        </div>
                    </div>

                    <div className="faq-main">
                        {filteredFaqs.length > 0 ? (
                            <div className="faq-accordion">
                                {filteredFaqs.map((faq, i) => {
                                    const isOpen = searchQuery ? true : openIndex === i
                                    const panelId = `home-faq-panel-${i}`
                                    return (
                                        <div key={faq.question} className={`faq-card ${isOpen ? 'is-open' : ''}`}>
                                            <h3 className="faq-heading">
                                                <button
                                                    type="button"
                                                    onClick={() => toggle(i)}
                                                    aria-expanded={isOpen}
                                                    aria-controls={panelId}
                                                    className="faq-trigger"
                                                >
                                                    <span>{faq.question}</span>
                                                    <ChevronDown
                                                        size={18}
                                                        strokeWidth={1.5}
                                                        aria-hidden="true"
                                                        className={`faq-chevron ${isOpen ? 'is-open' : ''}`}
                                                    />
                                                </button>
                                            </h3>
                                            <div id={panelId} hidden={!isOpen} className="faq-panel">
                                                <p>{faq.answer}</p>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        ) : (
                            <div className="faq-empty">
                                <div className="faq-empty-title">No questions matching &ldquo;{searchQuery}&rdquo;</div>
                                <p className="faq-empty-sub">
                                    Speak with our clinical integration engineers directly on WhatsApp for machine compatibility or setup questions.
                                </p>
                                <a
                                    href={`https://wa.me/919045757272?text=Hi%2C%20I%20have%20a%20question%20about%20OnePath%20Lab%3A%20${encodeURIComponent(searchQuery)}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn-secondary"
                                >
                                    <span>Ask on WhatsApp</span>
                                    <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
                                </a>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <style>{`
                .faq-layout {
                    display: grid;
                    grid-template-columns: minmax(280px, 0.72fr) minmax(0, 1.38fr);
                    gap: 48px;
                    align-items: start;
                }
                .faq-side {
                    position: sticky;
                    top: 88px;
                }
                @media (max-width: 960px) {
                    .faq-layout {
                        grid-template-columns: 1fr;
                        gap: 24px;
                    }
                    .faq-side {
                        position: static;
                    }
                }
                .faq-search-box {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    height: 44px;
                    padding: 0 14px;
                    background: var(--bg-surface);
                    border: 1px solid var(--border-strong);
                    border-radius: 8px;
                    transition: border-color 150ms var(--ease-out);
                }
                .faq-search-box:focus-within {
                    border-color: var(--accent);
                }
                .faq-search-icon {
                    color: var(--text-muted);
                    flex-shrink: 0;
                }
                .faq-search-input {
                    width: 100%;
                    border: none;
                    background: transparent;
                    font-size: 14.5px;
                    color: var(--text-primary);
                    outline: none;
                }
                .faq-clear-btn {
                    background: transparent;
                    border: none;
                    color: var(--text-muted);
                    cursor: pointer;
                    padding: 4px;
                    display: inline-flex;
                    border-radius: 4px;
                }
                .faq-accordion {
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                }
                .faq-card {
                    background: var(--bg-surface);
                    border: 1px solid var(--border-hairline);
                    border-radius: 12px;
                    transition: border-color 150ms var(--ease-out);
                }
                .faq-card.is-open {
                    border-color: rgba(14, 138, 126, 0.35);
                }
                .faq-heading {
                    margin: 0;
                }
                .faq-trigger {
                    width: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 16px;
                    padding: 18px 20px;
                    background: transparent;
                    border: none;
                    text-align: left;
                    font-size: 15.5px;
                    font-weight: 500;
                    color: var(--text-primary);
                    cursor: pointer;
                    border-radius: 12px;
                }
                .faq-chevron {
                    color: var(--text-muted);
                    flex-shrink: 0;
                    transition: transform 180ms var(--ease-out);
                }
                .faq-chevron.is-open {
                    transform: rotate(180deg);
                    color: var(--accent-ink);
                }
                .faq-panel {
                    padding: 0 20px 20px;
                }
                .faq-panel p {
                    margin: 0;
                    font-size: 14.5px;
                    line-height: 1.65;
                    color: var(--text-secondary);
                }
                .faq-empty {
                    text-align: center;
                    padding: 40px 24px;
                    background: var(--bg-surface);
                    border: 1px solid var(--border-hairline);
                    border-radius: 12px;
                }
                .faq-empty-title {
                    font-size: 16px;
                    font-weight: 500;
                    color: var(--text-primary);
                    margin-bottom: 8px;
                }
                .faq-empty-sub {
                    font-size: 14px;
                    color: var(--text-secondary);
                    max-width: 440px;
                    margin: 0 auto 20px;
                    line-height: 1.6;
                }
                .faq-footer-bar {
                    margin-top: 24px;
                    padding: 18px 20px;
                    background: var(--bg-surface);
                    border: 1px solid var(--border-hairline);
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 16px;
                    flex-wrap: wrap;
                    font-size: 14px;
                    color: var(--text-secondary);
                }
                .faq-contact-link {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    color: var(--accent-ink);
                    font-weight: 500;
                    text-decoration: none;
                }
                .faq-contact-link:hover {
                    color: var(--brand-navy);
                }
            `}</style>
        </section>
    )
}
