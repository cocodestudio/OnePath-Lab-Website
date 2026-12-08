'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import {
    ArrowLeft,
    Calendar,
    Clock,
    Share2,
    Check,
    BookOpen,
    ArrowRight,
    ChevronRight,
    Loader2,
    ShieldCheck,
} from 'lucide-react'
import { BlogPost, getApiOrigin, resolveBlogImageUrl, formatBlogDate } from '../../lib/blog-utils'

export default function BlogPostClient({
    id,
    initialBlog,
}: {
    id: string
    initialBlog?: BlogPost | null
}) {
    const [blog, setBlog] = useState<BlogPost | null>(initialBlog || null)
    const [relatedBlogs, setRelatedBlogs] = useState<BlogPost[]>([])
    const [isLoading, setIsLoading] = useState(Boolean(id) && !initialBlog)
    const [copied, setCopied] = useState(false)

    useEffect(() => {
        if (!id || initialBlog) {
            return
        }
        let isMounted = true

        const fetchArticle = async () => {
            setIsLoading(true)
            try {
                const apiOrigin = getApiOrigin()
                const res = await fetch(`${apiOrigin}/api/blogs/public/${id}`, {
                    headers: { Accept: 'application/json' },
                })

                if (res.ok) {
                    const json = await res.json()
                    if (isMounted && json.data) {
                        setBlog(json.data as BlogPost)
                        setRelatedBlogs((json.related as BlogPost[]) || [])
                        setIsLoading(false)
                        return
                    }
                }

                const allRes = await fetch(`${apiOrigin}/api/blogs/public`, {
                    headers: { Accept: 'application/json' },
                })

                if (allRes.ok && isMounted) {
                    const data = await allRes.json()
                    const list: BlogPost[] = Array.isArray(data) ? data : (data.data || [])
                    const found = list.find((b) => String(b.slug) === String(id) || String(b.id) === String(id))

                    if (found) {
                        setBlog(found)
                        setRelatedBlogs(list.filter((b) => b.id !== found.id).slice(0, 3))
                    }
                }
            } catch (err) {
                console.error('Error fetching article:', err)
            } finally {
                if (isMounted) setIsLoading(false)
            }
        }

        fetchArticle()
        return () => {
            isMounted = false
        }
    }, [id, initialBlog])

    const handleCopyLink = () => {
        if (typeof window !== 'undefined') {
            navigator.clipboard.writeText(window.location.href)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        }
    }

    return (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            {/* Top Breadcrumbs */}
            <div style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-hairline)', paddingTop: 68 }}>
                <div className="site-container" style={{ paddingBlock: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                    <nav aria-label="Breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--text-muted)' }}>
                        <Link href="/" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Home</Link>
                        <ChevronRight size={14} strokeWidth={1.5} aria-hidden="true" />
                        <Link href="/blogs" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Blogs</Link>
                        <ChevronRight size={14} strokeWidth={1.5} aria-hidden="true" />
                        <span style={{ color: 'var(--text-primary)', fontWeight: 500, maxWidth: 280, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {blog ? blog.title : 'Article'}
                        </span>
                    </nav>

                    <Link href="/blogs" className="btn-secondary" style={{ minHeight: 34, padding: '0 12px', fontSize: 13 }}>
                        <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
                        <span>All articles</span>
                    </Link>
                </div>
            </div>

            {isLoading ? (
                <div className="site-container" style={{ maxWidth: 820, paddingBlock: 96, textAlign: 'center', color: 'var(--text-secondary)' }}>
                    <Loader2 size={28} strokeWidth={1.5} className="post-spinner" aria-hidden="true" />
                    <p style={{ marginTop: 12 }}>Loading article...</p>
                </div>
            ) : !blog ? (
                <div className="site-container" style={{ maxWidth: 640, paddingBlock: 88, textAlign: 'center' }}>
                    <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, padding: 40 }}>
                        <span style={{ width: 44, height: 44, borderRadius: 10, background: 'var(--bg-raised)', color: 'var(--brand-navy)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                            <BookOpen size={20} strokeWidth={1.5} aria-hidden="true" />
                        </span>
                        <h1 style={{ fontSize: 22, fontWeight: 500, color: 'var(--text-primary)' }}>Article not found</h1>
                        <p style={{ color: 'var(--text-secondary)', fontSize: 14.5, margin: 0 }}>
                            The requested article may have been moved or updated. Browse our clinical knowledge directory.
                        </p>
                        <Link href="/blogs" className="btn-primary" style={{ marginTop: 6 }}>
                            <ArrowLeft size={15} strokeWidth={1.5} aria-hidden="true" />
                            <span>Return to articles</span>
                        </Link>
                    </div>
                </div>
            ) : (
                <article style={{ flex: 1, paddingBottom: 80 }}>
                    <header style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-hairline)', padding: '44px 0' }}>
                        <div className="site-container">
                            <div style={{ maxWidth: 960 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                                <span style={{ fontSize: 12.5, fontWeight: 500, color: 'var(--accent-ink)', background: 'var(--accent-tint)', padding: '3px 10px', borderRadius: 6 }}>
                                    {blog.category || 'Diagnostics'}
                                </span>
                                {Boolean(blog.featured) && blog.featured !== '0' && blog.featured !== 0 && (
                                    <span style={{ fontSize: 12.5, fontWeight: 500, color: 'var(--text-secondary)', background: 'var(--bg-page)', border: '1px solid var(--border-hairline)', padding: '3px 10px', borderRadius: 6 }}>
                                        Featured
                                    </span>
                                )}
                            </div>

                            <h1 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 500, color: 'var(--text-primary)', lineHeight: 1.15, letterSpacing: '-0.025em', marginBottom: 16 }}>
                                {blog.title}
                            </h1>

                            {blog.excerpt && (
                                <p style={{ fontSize: 'clamp(16px, 1.8vw, 18px)', color: 'var(--text-secondary)', lineHeight: 1.6, margin: '0 0 28px' }}>
                                    {blog.excerpt}
                                </p>
                            )}

                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, paddingTop: 20, borderTop: '1px solid var(--border-hairline)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                    <span className="font-mono-meta" style={{ width: 40, height: 40, borderRadius: 8, background: 'var(--brand-navy)', color: '#ffffff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 500 }}>
                                        OP
                                    </span>
                                    <div>
                                        <div style={{ fontWeight: 500, color: 'var(--text-primary)', fontSize: 14.5 }}>
                                            OnePath Clinical Editorial
                                        </div>
                                        <div className="tabular-nums" style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--text-muted)', fontSize: 12.5 }}>
                                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                                                <Calendar size={13} strokeWidth={1.5} aria-hidden="true" />
                                                {formatBlogDate(blog.created_at)}
                                            </span>
                                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                                                <Clock size={13} strokeWidth={1.5} aria-hidden="true" />
                                                {blog.read_time || blog.readTime || '5 min read'}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={handleCopyLink}
                                    className="btn-secondary"
                                    style={{ minHeight: 36, padding: '0 14px', fontSize: 13 }}
                                >
                                    {copied ? <Check size={14} strokeWidth={1.75} aria-hidden="true" /> : <Share2 size={14} strokeWidth={1.5} aria-hidden="true" />}
                                    <span>{copied ? 'Link copied' : 'Copy link'}</span>
                                </button>
                            </div>
                            </div>
                        </div>
                    </header>

                    <div className="site-container" style={{ marginTop: 36 }}>
                        {blog.image_url && (
                            <div style={{ borderRadius: 14, overflow: 'hidden', marginBottom: 36, border: '1px solid var(--border-hairline)', background: 'var(--bg-surface)' }}>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={resolveBlogImageUrl(blog.image_url)}
                                    alt={blog.title}
                                    style={{ width: '100%', maxHeight: 460, objectFit: 'cover', display: 'block' }}
                                />
                            </div>
                        )}

                        <div
                            className="blog-article-body"
                            dangerouslySetInnerHTML={{
                                __html: String(blog.content || blog.excerpt || '')
                                    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
                                    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '')
                                    .replace(/<(?:object|embed|svg|math|form|meta)\b[^>]*>(?:[\s\S]*?<\/(?:object|embed|svg|math|form)>)?/gi, '')
                                    .replace(/[\s/\\"'`]+on[a-zA-Z0-9_]+\s*=\s*(?:'[^']*'|"[^"]*"|`[^`]*`|[^\s>]+)/gi, '')
                                    .replace(/(href|src|xlink:href|action)\s*=\s*(['"]?)\s*(?:&#?\w+;|\s)*(?:javascript|vbscript):/gi, '$1=$2about:blank#blocked:')
                            }}
                        />

                        {/* Editorial Sign-off */}
                        <div className="surface-card" style={{ marginTop: 48, display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                            <span style={{ width: 38, height: 38, borderRadius: 8, background: 'var(--bg-raised)', color: 'var(--brand-navy)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                <ShieldCheck size={18} strokeWidth={1.5} aria-hidden="true" />
                            </span>
                            <div>
                                <h3 style={{ fontSize: 15.5, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 4 }}>
                                    Reviewed by OnePath clinical operations
                                </h3>
                                <p style={{ margin: 0, fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                                    Prepared by the OnePath LIS engineering and pathology workflow team for NABL-aligned diagnostic automation.
                                </p>
                            </div>
                        </div>

                        {/* CTA Block */}
                        <div style={{ background: 'var(--bg-ink)', borderRadius: 16, padding: 36, marginTop: 28, color: 'var(--text-on-ink)' }}>
                            <h2 style={{ fontSize: 'clamp(22px, 3vw, 28px)', fontWeight: 500, color: 'var(--text-on-ink)', marginBottom: 10 }}>
                                Modernize your diagnostic laboratory
                            </h2>
                            <p style={{ fontSize: 15, color: 'var(--text-on-ink-secondary)', maxWidth: 540, margin: '0 0 24px', lineHeight: 1.6 }}>
                                Connect 200+ analyzers, sync ABDM records, and deliver QR-verified WhatsApp reports during a 7-day free trial.
                            </p>
                            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                                <Link href="/trial" className="btn-ink-primary">
                                    <span>Start 7-day free trial</span>
                                    <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
                                </Link>
                                <Link href="/pricing" className="btn-ink-secondary">
                                    View pricing
                                </Link>
                            </div>
                        </div>

                        {relatedBlogs.length > 0 && (
                            <section style={{ marginTop: 56 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                                    <h2 style={{ fontSize: 20, fontWeight: 500, color: 'var(--text-primary)' }}>
                                        Related articles
                                    </h2>
                                    <Link href="/blogs" style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--accent-ink)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                                        <span>View all</span>
                                        <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
                                    </Link>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: 16 }}>
                                    {relatedBlogs.map((rel, i) => (
                                        <Link key={rel.id || i} href={`/blogs/${rel.slug || rel.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                                            <div className="surface-card" style={{ padding: 20, height: '100%', display: 'flex', flexDirection: 'column' }}>
                                                <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--accent-ink)', marginBottom: 8 }}>
                                                    {rel.category || 'Clinical'}
                                                </span>
                                                <h3 style={{ fontSize: 15.5, fontWeight: 500, color: 'var(--text-primary)', lineHeight: 1.4, margin: '0 0 12px', flex: 1 }}>
                                                    {rel.title}
                                                </h3>
                                                <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--accent-ink)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                                                    <span>Read</span>
                                                    <ArrowRight size={13} strokeWidth={1.5} aria-hidden="true" />
                                                </span>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>
                </article>
            )}

            <style>{`
                @keyframes postSpin {
                    100% {
                        transform: rotate(360deg);
                    }
                }
                .post-spinner {
                    animation: postSpin 1s linear infinite;
                    color: var(--accent-ink);
                }
                .blog-article-body {
                    font-size: 17px;
                    line-height: 1.75;
                    color: var(--text-primary);
                }
                .blog-article-body h2 {
                    font-size: clamp(21px, 2.6vw, 26px);
                    font-weight: 500;
                    color: var(--text-primary);
                    margin: 36px 0 14px;
                    padding-bottom: 8px;
                    border-bottom: 1px solid var(--border-hairline);
                }
                .blog-article-body h3 {
                    font-size: 19px;
                    font-weight: 500;
                    color: var(--text-primary);
                    margin: 26px 0 10px;
                }
                .blog-article-body p {
                    margin: 0 0 20px;
                    color: var(--text-secondary);
                }
                .blog-article-body strong {
                    color: var(--text-primary);
                    font-weight: 600;
                }
                .blog-article-body ul,
                .blog-article-body ol {
                    margin: 0 0 20px;
                    padding-left: 24px;
                    color: var(--text-secondary);
                }
                .blog-article-body li {
                    margin-bottom: 8px;
                }
                .blog-article-body blockquote {
                    margin: 24px 0;
                    padding: 16px 20px;
                    background: var(--bg-surface);
                    border-left: 3px solid var(--accent);
                    border-radius: 0 10px 10px 0;
                    color: var(--text-primary);
                }
                .blog-article-body blockquote p {
                    margin: 0;
                }
                .blog-article-body table {
                    width: 100%;
                    border-collapse: collapse;
                    margin: 24px 0;
                    border: 1px solid var(--border-hairline);
                    background: var(--bg-surface);
                    font-size: 14px;
                }
                .blog-article-body th,
                .blog-article-body td {
                    padding: 12px 16px;
                    border: 1px solid var(--border-hairline);
                    text-align: left;
                }
                .blog-article-body th {
                    background: var(--bg-page);
                    font-weight: 500;
                    color: var(--text-primary);
                }
                .blog-article-body code {
                    background: var(--bg-raised);
                    padding: 2px 6px;
                    border-radius: 4px;
                    font-size: 14px;
                    font-family: var(--font-mono), monospace;
                }
            `}</style>
        </div>
    )
}
