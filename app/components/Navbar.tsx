'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
    X,
    Menu,
    ChevronDown,
    Activity,
    ShieldCheck,
    Cpu,
    MessageSquare,
    Building2,
    Layers,
    Info,
    Phone,
    MessageCircle,
    ArrowRight,
} from 'lucide-react'

interface SubItem {
    label: string
    href: string
    icon: React.ReactNode
    desc: string
}

interface NavLink {
    id: string
    label: string
    href: string
    dropdown: boolean
    subItems?: SubItem[]
}

const navLinks: NavLink[] = [
    {
        id: 'features',
        label: 'Features',
        href: '/lis-software',
        dropdown: true,
        subItems: [
            {
                label: 'Machine interfacing',
                href: '/machine-interfacing',
                icon: <Activity size={16} strokeWidth={1.5} aria-hidden="true" />,
                desc: 'Bi-directional sync with 200+ analyzers',
            },
            {
                label: 'Govt. ABDM / ABHA M1',
                href: '/abdm-abha',
                icon: <ShieldCheck size={16} strokeWidth={1.5} aria-hidden="true" />,
                desc: 'Health locker sync & DHIS incentives',
            },
            {
                label: 'Dual AI clinical copilot',
                href: '/ai-clinical-copilot',
                icon: <Cpu size={16} strokeWidth={1.5} aria-hidden="true" />,
                desc: 'Impressions & historical delta checks',
            },
            {
                label: 'WhatsApp reports & QR',
                href: '/whatsapp-reports',
                icon: <MessageSquare size={16} strokeWidth={1.5} aria-hidden="true" />,
                desc: 'Signed PDF delivery with verification QR',
            },
            {
                label: 'B2B franchise & wallet',
                href: '/b2b-franchise',
                icon: <Building2 size={16} strokeWidth={1.5} aria-hidden="true" />,
                desc: 'Multi-branch & deduct-and-print rules',
            },
            {
                label: 'Complete LIS suite',
                href: '/lis-software',
                icon: <Layers size={16} strokeWidth={1.5} aria-hidden="true" />,
                desc: 'Full laboratory workflow overview',
            },
        ],
    },
    { id: 'why', label: 'Why OnePath', href: '/why-onepath', dropdown: false },
    { id: 'pricing', label: 'Pricing', href: '/pricing', dropdown: false },
    { id: 'blogs', label: 'Blogs', href: '/blogs', dropdown: false },
    {
        id: 'company',
        label: 'Company',
        href: '/about',
        dropdown: true,
        subItems: [
            {
                label: 'About us',
                href: '/about',
                icon: <Info size={16} strokeWidth={1.5} aria-hidden="true" />,
                desc: 'Team, clinical story & timeline',
            },
            {
                label: 'Contact support',
                href: '/contact',
                icon: <Phone size={16} strokeWidth={1.5} aria-hidden="true" />,
                desc: 'Sales desk & 24/7 engineering line',
            },
        ],
    },
]

export default function Navbar() {
    const pathname = usePathname()
    const [scrolled, setScrolled] = useState(false)
    const [menuState, setMenuState] = useState<{ path: string; open: boolean }>({ path: pathname, open: false })
    const [dropdownState, setDropdownState] = useState<{ path: string; id: string | null }>({ path: pathname, id: null })
    const headerRef = useRef<HTMLElement>(null)
    const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

    const menuOpen = menuState.path === pathname && menuState.open
    const openDropdown = dropdownState.path === pathname ? dropdownState.id : null

    const setMenuOpen = (val: boolean | ((prev: boolean) => boolean)) => {
        setMenuState((prev) => {
            const currentOpen = prev.path === pathname && prev.open
            const nextOpen = typeof val === 'function' ? val(currentOpen) : val
            return { path: pathname, open: nextOpen }
        })
    }

    const setOpenDropdown = (val: string | null | ((prev: string | null) => string | null)) => {
        setDropdownState((prev) => {
            const currentId = prev.path === pathname ? prev.id : null
            const nextId = typeof val === 'function' ? val(currentId) : val
            return { path: pathname, id: nextId }
        })
    }

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => {
        if (menuOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = ''
        }
        return () => {
            document.body.style.overflow = ''
        }
    }, [menuOpen])

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setDropdownState((prev) => ({ ...prev, id: null }))
                setMenuState((prev) => ({ ...prev, open: false }))
            }
        }
        const onPointerDown = (e: MouseEvent) => {
            if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
                setDropdownState((prev) => ({ ...prev, id: null }))
            }
        }
        document.addEventListener('keydown', onKeyDown)
        document.addEventListener('mousedown', onPointerDown)
        return () => {
            document.removeEventListener('keydown', onKeyDown)
            document.removeEventListener('mousedown', onPointerDown)
        }
    }, [])

    const openMenuImmediate = (id: string) => {
        if (closeTimerRef.current) {
            clearTimeout(closeTimerRef.current)
            closeTimerRef.current = null
        }
        setOpenDropdown(id)
    }

    const scheduleMenuClose = () => {
        if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
        closeTimerRef.current = setTimeout(() => {
            setOpenDropdown(null)
        }, 120)
    }

    const isRouteActive = (link: NavLink) => {
        if (!link.dropdown) {
            return pathname === link.href || (link.href !== '/' && pathname?.startsWith(link.href + '/'))
        }
        return link.subItems?.some((sub) => pathname === sub.href) ?? false
    }

    return (
        <>
            <header
                ref={headerRef}
                className={`site-header ${scrolled ? 'is-scrolled' : ''}`}
            >
                <div className="site-container nav-inner">
                    {/* Brand */}
                    <Link href="/" className="brand-link" aria-current={pathname === '/' ? 'page' : undefined}>
                        <Image
                            src="/logo.png"
                            alt=""
                            width={30}
                            height={26}
                            style={{ width: 30, height: 26, objectFit: 'contain', flexShrink: 0 }}
                            priority
                        />
                        <span className="brand-wordmark">OnePath Lab</span>
                    </Link>

                    {/* Desktop Primary Nav */}
                    <nav className="desktop-nav" aria-label="Primary">
                        <ul className="desktop-nav-list">
                            {navLinks.map((link) => {
                                const active = isRouteActive(link)
                                const isOpen = openDropdown === link.id
                                const menuId = `nav-submenu-${link.id}`

                                if (!link.dropdown) {
                                    return (
                                        <li key={link.id}>
                                            <Link
                                                href={link.href}
                                                className={`nav-link-item ${active ? 'is-active' : ''}`}
                                                aria-current={pathname === link.href ? 'page' : undefined}
                                            >
                                                {link.label}
                                            </Link>
                                        </li>
                                    )
                                }

                                return (
                                    <li
                                        key={link.id}
                                        className="nav-dropdown-wrap"
                                        onMouseEnter={() => openMenuImmediate(link.id)}
                                        onMouseLeave={scheduleMenuClose}
                                        onBlur={(e) => {
                                            if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                                                setOpenDropdown(null)
                                            }
                                        }}
                                    >
                                        <button
                                            type="button"
                                            className={`nav-link-item ${active ? 'is-active' : ''}`}
                                            aria-expanded={isOpen}
                                            aria-controls={menuId}
                                            onClick={() => setOpenDropdown((prev) => (prev === link.id ? null : link.id))}
                                        >
                                            <span>{link.label}</span>
                                            <ChevronDown
                                                size={14}
                                                strokeWidth={1.5}
                                                aria-hidden="true"
                                                className={`nav-chevron ${isOpen ? 'is-open' : ''}`}
                                            />
                                        </button>

                                        {isOpen && (
                                            <div id={menuId} className="nav-dropdown-panel">
                                                <ul className="nav-dropdown-list">
                                                    {link.subItems?.map((sub) => {
                                                        const subActive = pathname === sub.href
                                                        return (
                                                            <li key={sub.href}>
                                                                <Link
                                                                    href={sub.href}
                                                                    className={`dropdown-item-link ${subActive ? 'is-active' : ''}`}
                                                                    aria-current={subActive ? 'page' : undefined}
                                                                    onClick={() => setOpenDropdown(null)}
                                                                >
                                                                    <span className="dropdown-icon-box">{sub.icon}</span>
                                                                    <span className="dropdown-text-wrap">
                                                                        <span className="dropdown-item-title">{sub.label}</span>
                                                                        <span className="dropdown-item-desc">{sub.desc}</span>
                                                                    </span>
                                                                </Link>
                                                            </li>
                                                        )
                                                    })}
                                                </ul>
                                            </div>
                                        )}
                                    </li>
                                )
                            })}
                        </ul>
                    </nav>

                    {/* Desktop Right Actions: Quiet Log In link + 1 Primary Button */}
                    <div className="desktop-actions">
                        <a href="https://lis.onepathlab.com/login" className="nav-login-link">
                            Log in
                        </a>
                        <Link href="/trial" className="nav-trial-btn">
                            Start free trial
                        </Link>
                    </div>

                    {/* Mobile Menu Trigger */}
                    <button
                        type="button"
                        onClick={() => setMenuOpen((v) => !v)}
                        className="mobile-menu-trigger"
                        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-nav-drawer"
                    >
                        {menuOpen ? <X size={18} strokeWidth={1.5} aria-hidden="true" /> : <Menu size={18} strokeWidth={1.5} aria-hidden="true" />}
                    </button>
                </div>
            </header>

            {/* Mobile Drawer Backdrop */}
            {menuOpen && (
                <div
                    className="mobile-backdrop"
                    onClick={() => setMenuOpen(false)}
                    aria-hidden="true"
                />
            )}

            {/* Mobile Slide-in Navigation */}
            <div
                id="mobile-nav-drawer"
                role="dialog"
                aria-modal="true"
                aria-label="Site navigation"
                className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
                hidden={!menuOpen}
            >
                <div className="mobile-drawer-header">
                    <Link href="/" onClick={() => setMenuOpen(false)} className="brand-link">
                        <Image
                            src="/logo.png"
                            alt=""
                            width={28}
                            height={24}
                            style={{ width: 28, height: 24, objectFit: 'contain', flexShrink: 0 }}
                        />
                        <span className="brand-wordmark" style={{ fontSize: 16 }}>OnePath Lab</span>
                    </Link>
                    <button
                        type="button"
                        onClick={() => setMenuOpen(false)}
                        aria-label="Close navigation menu"
                        className="mobile-close-btn"
                    >
                        <X size={18} strokeWidth={1.5} aria-hidden="true" />
                    </button>
                </div>

                <nav className="mobile-drawer-body" aria-label="Mobile">
                    {navLinks.map((link) => (
                        <MobileNavItem
                            key={link.id}
                            link={link}
                            pathname={pathname}
                            onClose={() => setMenuOpen(false)}
                        />
                    ))}

                    <div className="mobile-help-block">
                        <div className="mobile-help-title">Support</div>
                        <a
                            href="https://api.whatsapp.com/send?phone=9045757272&text=Hello, I need assistance with OnePath Lab."
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => setMenuOpen(false)}
                            className="mobile-support-link"
                        >
                            <MessageCircle size={16} strokeWidth={1.5} aria-hidden="true" />
                            <span>WhatsApp (+91 9045757272)</span>
                        </a>
                        <a
                            href="tel:+919045757272"
                            onClick={() => setMenuOpen(false)}
                            className="mobile-support-link"
                        >
                            <Phone size={16} strokeWidth={1.5} aria-hidden="true" />
                            <span>Call sales: +91 9045757272</span>
                        </a>
                    </div>
                </nav>

                <div className="mobile-drawer-footer">
                    <a
                        href="https://lis.onepathlab.com/login"
                        onClick={() => setMenuOpen(false)}
                        className="btn-secondary"
                        style={{ width: '100%' }}
                    >
                        Log in to LIS portal
                    </a>
                    <Link
                        href="/trial"
                        onClick={() => setMenuOpen(false)}
                        className="btn-primary"
                        style={{ width: '100%' }}
                    >
                        <span>Start 7-day free trial</span>
                        <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                </div>
            </div>

            <style>{`
                .site-header {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    z-index: 1000;
                    background: rgba(246, 248, 250, 0.92);
                    backdrop-filter: blur(12px);
                    -webkit-backdrop-filter: blur(12px);
                    border-bottom: 1px solid var(--border-hairline);
                    transition: background-color 150ms var(--ease-out), border-color 150ms var(--ease-out);
                }
                .site-header.is-scrolled {
                    background: rgba(255, 255, 255, 0.96);
                    border-bottom-color: rgba(15, 29, 46, 0.12);
                }
                .nav-inner {
                    height: 60px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 16px;
                }
                .brand-link {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    text-decoration: none;
                    flex-shrink: 0;
                    border-radius: 6px;
                    padding: 4px 2px;
                }
                .brand-wordmark {
                    font-size: 17px;
                    font-weight: 600;
                    letter-spacing: -0.02em;
                    color: var(--text-primary);
                    line-height: 1;
                    white-space: nowrap;
                }
                .desktop-nav {
                    display: flex;
                    align-items: center;
                }
                .desktop-nav-list {
                    list-style: none;
                    margin: 0;
                    padding: 0;
                    display: flex;
                    align-items: center;
                    gap: 4px;
                }
                .nav-dropdown-wrap {
                    position: relative;
                }
                .nav-link-item {
                    display: inline-flex;
                    align-items: center;
                    gap: 4px;
                    height: 36px;
                    padding: 0 12px;
                    border-radius: 8px;
                    border: none;
                    background: transparent;
                    color: var(--text-secondary);
                    font-size: 14px;
                    font-weight: 500;
                    text-decoration: none;
                    cursor: pointer;
                    white-space: nowrap;
                    transition: color 150ms var(--ease-out), background-color 150ms var(--ease-out);
                }
                .nav-link-item:hover {
                    color: var(--text-primary);
                    background: rgba(15, 29, 46, 0.05);
                }
                .nav-link-item.is-active {
                    color: var(--brand-navy);
                    background: rgba(15, 53, 87, 0.07);
                }
                .nav-chevron {
                    opacity: 0.65;
                    transition: transform 160ms var(--ease-out);
                }
                .nav-chevron.is-open {
                    transform: rotate(180deg);
                }
                .nav-dropdown-panel {
                    position: absolute;
                    top: calc(100% + 8px);
                    left: 0;
                    min-width: 288px;
                    background: var(--bg-surface);
                    border: 1px solid var(--border-strong);
                    border-radius: 12px;
                    padding: 8px;
                    box-shadow: var(--shadow-md);
                    z-index: 1200;
                }
                .nav-dropdown-panel::before {
                    content: '';
                    position: absolute;
                    left: 0;
                    right: 0;
                    bottom: 100%;
                    height: 10px;
                }
                .nav-dropdown-list {
                    list-style: none;
                    margin: 0;
                    padding: 0;
                    display: flex;
                    flex-direction: column;
                    gap: 2px;
                }
                .dropdown-item-link {
                    display: flex;
                    align-items: flex-start;
                    gap: 10px;
                    padding: 10px;
                    border-radius: 8px;
                    text-decoration: none;
                    transition: background-color 140ms var(--ease-out);
                }
                .dropdown-item-link:hover,
                .dropdown-item-link.is-active {
                    background: var(--bg-page);
                }
                .dropdown-icon-box {
                    width: 32px;
                    height: 32px;
                    border-radius: 6px;
                    background: var(--bg-raised);
                    color: var(--brand-navy);
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                }
                .dropdown-text-wrap {
                    display: flex;
                    flex-direction: column;
                    gap: 2px;
                }
                .dropdown-item-title {
                    font-size: 13.5px;
                    font-weight: 500;
                    color: var(--text-primary);
                    line-height: 1.3;
                }
                .dropdown-item-desc {
                    font-size: 12px;
                    color: var(--text-muted);
                    line-height: 1.35;
                }
                .desktop-actions {
                    display: flex;
                    align-items: center;
                    gap: 16px;
                    flex-shrink: 0;
                }
                .nav-login-link {
                    font-size: 14px;
                    font-weight: 500;
                    color: var(--text-secondary);
                    text-decoration: none;
                    padding: 6px 8px;
                    border-radius: 6px;
                    white-space: nowrap;
                    transition: color 150ms var(--ease-out);
                }
                .nav-login-link:hover {
                    color: var(--text-primary);
                }
                .nav-trial-btn {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    height: 36px;
                    padding: 0 16px;
                    border-radius: 8px;
                    background: var(--brand-navy);
                    color: #ffffff;
                    font-size: 13.5px;
                    font-weight: 500;
                    text-decoration: none;
                    white-space: nowrap;
                    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12);
                    transition: background-color 150ms var(--ease-out), transform 150ms var(--ease-out);
                }
                .nav-trial-btn:hover {
                    background: var(--brand-navy-hover);
                }
                .nav-trial-btn:active {
                    transform: scale(0.98);
                }
                .mobile-menu-trigger {
                    display: none;
                    align-items: center;
                    justify-content: center;
                    width: 40px;
                    height: 40px;
                    border-radius: 8px;
                    border: 1px solid var(--border-hairline);
                    background: var(--bg-surface);
                    color: var(--text-primary);
                    cursor: pointer;
                    flex-shrink: 0;
                }
                .mobile-backdrop {
                    position: fixed;
                    inset: 0;
                    z-index: 1010;
                    background: rgba(11, 21, 34, 0.42);
                }
                .mobile-drawer {
                    position: fixed;
                    top: 0;
                    right: 0;
                    bottom: 0;
                    width: min(320px, 88vw);
                    z-index: 1020;
                    background: var(--bg-surface);
                    border-left: 1px solid var(--border-hairline);
                    display: flex;
                    flex-direction: column;
                }
                .mobile-drawer-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 12px 16px;
                    border-bottom: 1px solid var(--border-hairline);
                }
                .mobile-close-btn {
                    width: 36px;
                    height: 36px;
                    border-radius: 8px;
                    border: 1px solid var(--border-hairline);
                    background: var(--bg-page);
                    color: var(--text-primary);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                }
                .mobile-drawer-body {
                    flex: 1;
                    overflow-y: auto;
                    padding: 16px;
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                }
                .mobile-help-block {
                    margin-top: 16px;
                    padding-top: 16px;
                    border-top: 1px solid var(--border-hairline);
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                }
                .mobile-help-title {
                    font-size: 12px;
                    font-weight: 500;
                    color: var(--text-muted);
                    padding-inline: 8px;
                }
                .mobile-support-link {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    padding: 10px 12px;
                    border-radius: 8px;
                    background: var(--bg-page);
                    border: 1px solid var(--border-hairline);
                    color: var(--text-primary);
                    font-size: 13.5px;
                    font-weight: 500;
                    text-decoration: none;
                }
                .mobile-drawer-footer {
                    padding: 16px;
                    border-top: 1px solid var(--border-hairline);
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                }
                @media (max-width: 920px) {
                    .nav-inner {
                        height: 56px;
                    }
                    .desktop-nav,
                    .desktop-actions {
                        display: none;
                    }
                    .mobile-menu-trigger {
                        display: inline-flex;
                    }
                }
            `}</style>
        </>
    )
}

function MobileNavItem({
    link,
    pathname,
    onClose,
}: {
    link: NavLink
    pathname: string | null
    onClose: () => void
}) {
    const [open, setOpen] = useState(false)

    if (!link.dropdown) {
        return (
            <Link
                href={link.href}
                onClick={onClose}
                aria-current={pathname === link.href ? 'page' : undefined}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    minHeight: 40,
                    padding: '8px 12px',
                    borderRadius: 8,
                    fontSize: 15,
                    fontWeight: 500,
                    color: pathname === link.href ? 'var(--brand-navy)' : 'var(--text-primary)',
                    background: pathname === link.href ? 'var(--bg-page)' : 'transparent',
                    textDecoration: 'none',
                }}
            >
                {link.label}
            </Link>
        )
    }

    return (
        <div>
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    minHeight: 40,
                    padding: '8px 12px',
                    borderRadius: 8,
                    border: 'none',
                    background: 'transparent',
                    fontSize: 15,
                    fontWeight: 500,
                    color: 'var(--text-primary)',
                    cursor: 'pointer',
                    textAlign: 'left',
                }}
            >
                <span>{link.label}</span>
                <ChevronDown
                    size={16}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    style={{
                        color: 'var(--text-muted)',
                        transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 160ms var(--ease-out)',
                    }}
                />
            </button>

            {open && (
                <div style={{ paddingLeft: 8, paddingBottom: 8, display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {link.subItems?.map((sub) => (
                        <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={onClose}
                            aria-current={pathname === sub.href ? 'page' : undefined}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 10,
                                padding: '8px 10px',
                                borderRadius: 8,
                                textDecoration: 'none',
                                background: pathname === sub.href ? 'var(--bg-page)' : 'transparent',
                                color: 'var(--text-primary)',
                                fontSize: 14,
                                fontWeight: 500,
                            }}
                        >
                            <span style={{ color: 'var(--text-secondary)', display: 'flex', flexShrink: 0 }}>
                                {sub.icon}
                            </span>
                            <span>{sub.label}</span>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    )
}
