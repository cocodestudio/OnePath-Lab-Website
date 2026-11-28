'use client'

import React from 'react'
import { MessageCircle } from 'lucide-react'

export default function WhatsAppWidget() {
    return (
        <aside
            aria-label="WhatsApp support"
            className="wa-dock"
        >
            <a
                href="https://wa.me/919045757272?text=Hi%2C%20I%20am%20interested%20in%20OnePath%20Lab%20LIS%20software.%20Can%20you%20share%20details%3F"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp with OnePath Lab"
                className="wa-pill"
            >
                <MessageCircle size={16} strokeWidth={1.5} className="wa-icon" aria-hidden="true" />
                <span className="wa-label">WhatsApp support</span>
            </a>

            <style>{`
                .wa-dock {
                    position: fixed;
                    bottom: 20px;
                    right: 20px;
                    z-index: 950;
                    pointer-events: none;
                }
                .wa-pill {
                    pointer-events: auto;
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    height: 40px;
                    padding: 0 16px;
                    border-radius: 8px;
                    background: var(--bg-surface);
                    color: var(--text-primary);
                    border: 1px solid var(--border-strong);
                    box-shadow: var(--shadow-md);
                    font-size: 13.5px;
                    font-weight: 500;
                    text-decoration: none;
                    transition: background-color 150ms var(--ease-out), border-color 150ms var(--ease-out), transform 150ms var(--ease-out);
                }
                .wa-pill:hover {
                    background: var(--bg-page);
                    border-color: rgba(15, 29, 46, 0.24);
                }
                .wa-pill:active {
                    transform: scale(0.98);
                }
                .wa-icon {
                    color: var(--positive);
                    flex-shrink: 0;
                }
                @media (max-width: 640px) {
                    .wa-dock {
                        bottom: 16px;
                        right: 16px;
                    }
                    .wa-label {
                        display: none;
                    }
                    .wa-pill {
                        width: 44px;
                        height: 44px;
                        padding: 0;
                        justify-content: center;
                        border-radius: 10px;
                    }
                }
            `}</style>
        </aside>
    )
}
