'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowRight, Clock, Calendar, Search, Loader2, BookOpen, X } from 'lucide-react'
import { BlogPost, getApiOrigin, resolveBlogImageUrl, formatBlogDate } from '../lib/blog-utils'

export default function BlogsClient() {
    const [activeCategory, setActiveCategory] = useState('All')
    const [searchQuery, setSearchQuery] = useState('')
    const [blogs, setBlogs] = useState<BlogPost[]>([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        let isMounted = true
        const fetchBlogs = async () => {
            try {
                const apiOrigin = getApiOrigin()
                const controller = new AbortController()
                const timeoutId = setTimeout(() => controller.abort(), 4000)

                const response = await fetch(`${apiOrigin}/api/blogs/public`, {
                    method: 'GET',
                    headers: { Accept: 'application/json' },
                    signal: controller.signal,
                })
                clearTimeout(timeoutId)

                if (response.ok && isMounted) {
                    const data = await response.json()
                    if (Array.isArray(data)) {
                        setBlogs(data as BlogPost[])
                    } else if (data && Array.isArray(data.data)) {
                        setBlogs(data.data as BlogPost[])
                    }
                }
            } catch {
                // Backend offline locally — keep empty list gracefully
            } finally {
                if (isMounted) setIsLoading(false)
            }
        }
        fetchBlogs()
        return () => {
            isMounted = false
        }
    }, [])

    const categories = ['All', ...Array.from(new Set(blogs.map((blog) => blog.category).filter(Boolean) as string[]))]

    const filteredPosts = blogs.filter((post) => {
        const matchesCategory = activeCategory === 'All' || post.category === activeCategory
        const matchesSearch = post.title?.toLowerCase().includes(searchQuery.toLowerCase())
        return matchesCategory && matchesSearch
    })

    const featuredPost = filteredPosts.find((p) => Boolean(p.featured) && p.featured !== '0' && p.featured !== 0)
    const gridPosts = filteredPosts.filter((p) => !featuredPost || p !== featuredPost)

    return (
        <>
            {/* Editorial Header */}
            <section className="blogs-hero">
                <div className="site-container">
                    <div className="eyebrow-row" style={{ marginBottom: 20 }}>
                        <span className="status-dot" aria-hidden="true" />
                        <span>Pathology knowledge hub</span>
                    </div>

                    <h1 className="blogs-title">Clinical insights &amp; lab guides</h1>
                    <p className="blogs-subtitle">
                        Practical articles on analyzer interfacing, NABL ISO 15189 workflows, ABDM compliance, and pathology operations.
                    </p>

                    <div className="blogs-toolbar">
                        <search style={{ flex: '1 1 320px' }}>
                            <label htmlFor="blog-search-input" className="visually-hidden">
                                Search clinical articles
                            </label>
                            <div className="blog-search-box">
                                <Search size={16} strokeWidth={1.5} className="blog-search-icon" aria-hidden="true" />
                                <input
                                    id="blog-search-input"
                                    type="search"
                                    placeholder="Search articles"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="blog-search-input"
                                />
                                {searchQuery && (
                                    <button
                                        type="button"
                                        onClick={() => setSearchQuery('')}
                                        aria-label="Clear article search"
                                        className="blog-search-clear"
                                    >
                                        <X size={15} strokeWidth={1.5} aria-hidden="true" />
                                    </button>
                                )}
                            </div>
                        </search>

                        {categories.length > 1 && (
                            <div className="category-tabs" role="group" aria-label="Filter articles by category">
                                {categories.map((category) => {
                                    const active = activeCategory === category
                                    return (
                                        <button
                                            key={category}
                                            type="button"
                                            aria-pressed={active}
                                            onClick={() => setActiveCategory(category)}
                                            className={`cat-tab ${active ? 'is-active' : ''}`}
                                        >
                                            {category}
                                        </button>
                                    )
                                })}
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Articles Grid */}
            <section className="section-band-white" style={{ flex: 1 }}>
                <div className="site-container">
                    {isLoading ? (
                        <div className="blogs-state-box">
                            <Loader2 size={28} strokeWidth={1.5} className="blog-spinner" aria-hidden="true" />
                            <span>Loading diagnostic articles...</span>
                        </div>
                    ) : (
                        <>
                            {featuredPost && activeCategory === 'All' && !searchQuery && (
                                <Link href={`/blogs/${featuredPost.slug || featuredPost.id}`} className="featured-link">
                                    <article className="featured-article">
                                        {featuredPost.image_url ? (
                                            <div className="featured-media">
                                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                                <img
                                                    src={resolveBlogImageUrl(featuredPost.image_url)}
                                                    alt={featuredPost.title}
                                                    className="featured-img"
                                                />
                                            </div>
                                        ) : (
                                            <div className="featured-media is-fallback">
                                                <span className="font-mono-meta">{featuredPost.category || 'Clinical guide'}</span>
                                            </div>
                                        )}

                                        <div className="featured-body">
                                            <div className="article-meta-top">
                                                <span className="cat-chip">{featuredPost.category || 'Clinical'}</span>
                                                <span className="meta-date tabular-nums">
                                                    <Clock size={14} strokeWidth={1.5} aria-hidden="true" />
                                                    <span>{featuredPost.read_time || featuredPost.readTime || '5 min read'}</span>
                                                </span>
                                            </div>

                                            <h2 className="featured-heading">{featuredPost.title}</h2>
                                            {featuredPost.excerpt && <p className="featured-excerpt">{featuredPost.excerpt}</p>}

                                            <div className="featured-foot">
                                                <span className="meta-date tabular-nums">
                                                    <Calendar size={14} strokeWidth={1.5} aria-hidden="true" />
                                                    <span>{formatBlogDate(featuredPost.created_at)}</span>
                                                </span>
                                                <span className="read-link">
                                                    <span>Read article</span>
                                                    <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
                                                </span>
                                            </div>
                                        </div>
                                    </article>
                                </Link>
                            )}

                            {gridPosts.length > 0 ? (
                                <div className="blogs-grid">
                                    {gridPosts.map((post, i) => (
                                        <Link key={post.id || i} href={`/blogs/${post.slug || post.id}`} className="blog-card-link">
                                            <article className="blog-card">
                                                {post.image_url ? (
                                                    <div className="blog-card-media">
                                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                                        <img
                                                            src={resolveBlogImageUrl(post.image_url)}
                                                            alt={post.title}
                                                            className="blog-card-img"
                                                        />
                                                    </div>
                                                ) : (
                                                    <div className="blog-card-media is-fallback">
                                                        <span className="font-mono-meta">{post.category || 'Diagnostics'}</span>
                                                    </div>
                                                )}

                                                <div className="blog-card-body">
                                                    <div className="blog-card-meta tabular-nums">
                                                        <span className="cat-chip">{post.category || 'General'}</span>
                                                        <span className="meta-date">
                                                            <Clock size={13} strokeWidth={1.5} aria-hidden="true" />
                                                            <span>{post.read_time || post.readTime || '3 min read'}</span>
                                                        </span>
                                                    </div>

                                                    <h3 className="blog-card-title">{post.title}</h3>
                                                    {post.excerpt && <p className="blog-card-excerpt">{post.excerpt}</p>}

                                                    <div className="blog-card-foot">
                                                        <span className="meta-date tabular-nums">{formatBlogDate(post.created_at)}</span>
                                                        <span className="read-link">
                                                            <span>Read</span>
                                                            <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
                                                        </span>
                                                    </div>
                                                </div>
                                            </article>
                                        </Link>
                                    ))}
                                </div>
                            ) : (
                                !featuredPost && (
                                    <div className="blogs-state-box">
                                        <span className="empty-icon">
                                            <BookOpen size={20} strokeWidth={1.5} aria-hidden="true" />
                                        </span>
                                        <h2 style={{ fontSize: 18, fontWeight: 500, color: 'var(--text-primary)' }}>
                                            {searchQuery ? `No articles matching "${searchQuery}"` : 'No articles published yet'}
                                        </h2>
                                        <p style={{ fontSize: 14, color: 'var(--text-secondary)', maxWidth: 420, margin: 0 }}>
                                            {searchQuery
                                                ? 'Try a different keyword such as ABDM, Sysmex, or NABL.'
                                                : 'Articles published from the OnePath editorial console will appear here automatically.'}
                                        </p>
                                    </div>
                                )
                            )}
                        </>
                    )}
                </div>
            </section>

            <style>{`
                .blogs-hero {
                    padding: 108px 0 48px;
                    background: var(--bg-page);
                }
                .blogs-title {
                    font-size: clamp(32px, 4.4vw, 48px);
                    font-weight: 500;
                    letter-spacing: -0.025em;
                    line-height: 1.08;
                    color: var(--text-primary);
                    margin-bottom: 14px;
                }
                .blogs-subtitle {
                    font-size: 16.5px;
                    line-height: 1.6;
                    color: var(--text-secondary);
                    max-width: 36rem;
                    margin: 0 0 28px;
                }
                .blogs-toolbar {
                    display: flex;
                    align-items: center;
                    gap: 16px;
                    flex-wrap: wrap;
                }
                .blog-search-box {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    height: 44px;
                    padding: 0 14px;
                    background: var(--bg-surface);
                    border: 1px solid var(--border-strong);
                    border-radius: 8px;
                }
                .blog-search-box:focus-within {
                    border-color: var(--accent);
                }
                .blog-search-icon {
                    color: var(--text-muted);
                    flex-shrink: 0;
                }
                .blog-search-input {
                    width: 100%;
                    border: none;
                    background: transparent;
                    font-size: 14px;
                    color: var(--text-primary);
                    outline: none;
                }
                .blog-search-clear {
                    border: none;
                    background: transparent;
                    color: var(--text-muted);
                    cursor: pointer;
                    display: inline-flex;
                    padding: 4px;
                }
                .category-tabs {
                    display: flex;
                    gap: 8px;
                    flex-wrap: wrap;
                }
                .cat-tab {
                    height: 36px;
                    padding: 0 14px;
                    border-radius: 8px;
                    border: 1px solid var(--border-hairline);
                    background: var(--bg-surface);
                    color: var(--text-secondary);
                    font-size: 13.5px;
                    font-weight: 500;
                    cursor: pointer;
                    transition: background-color 150ms var(--ease-out), color 150ms var(--ease-out), border-color 150ms var(--ease-out);
                }
                .cat-tab:hover {
                    border-color: var(--border-strong);
                    color: var(--text-primary);
                }
                .cat-tab.is-active {
                    background: var(--brand-navy);
                    border-color: var(--brand-navy);
                    color: #ffffff;
                }
                .featured-link {
                    text-decoration: none;
                    color: inherit;
                    display: block;
                    margin-bottom: 32px;
                }
                .featured-article {
                    display: grid;
                    grid-template-columns: 1fr 1.1fr;
                    background: var(--bg-page);
                    border: 1px solid var(--border-hairline);
                    border-radius: 16px;
                    overflow: hidden;
                    transition: border-color 160ms var(--ease-out);
                }
                .featured-article:hover {
                    border-color: var(--border-strong);
                }
                .featured-media {
                    min-height: 280px;
                    background: var(--bg-ink);
                    overflow: hidden;
                }
                .featured-media.is-fallback {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: var(--text-on-ink-secondary);
                    font-size: 14px;
                }
                .featured-img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    display: block;
                }
                .featured-body {
                    padding: 32px;
                    display: flex;
                    flex-direction: column;
                }
                .article-meta-top {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    margin-bottom: 16px;
                }
                .cat-chip {
                    font-size: 12px;
                    font-weight: 500;
                    color: var(--accent-ink);
                    background: var(--accent-tint);
                    padding: 3px 10px;
                    border-radius: 6px;
                }
                .meta-date {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    font-size: 12.5px;
                    color: var(--text-muted);
                }
                .featured-heading {
                    font-size: clamp(22px, 2.5vw, 28px);
                    font-weight: 500;
                    color: var(--text-primary);
                    line-height: 1.25;
                    margin-bottom: 12px;
                }
                .featured-excerpt {
                    font-size: 14.5px;
                    line-height: 1.65;
                    color: var(--text-secondary);
                    margin: 0 0 24px;
                    flex: 1;
                }
                .featured-foot {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding-top: 16px;
                    border-top: 1px solid var(--border-hairline);
                }
                .read-link {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    font-size: 13.5px;
                    font-weight: 500;
                    color: var(--accent-ink);
                }
                .blogs-grid {
                    display: grid;
                    grid-template-columns: repeat(3, minmax(0, 1fr));
                    gap: 20px;
                }
                .blog-card-link {
                    text-decoration: none;
                    color: inherit;
                    display: block;
                }
                .blog-card {
                    height: 100%;
                    background: var(--bg-page);
                    border: 1px solid var(--border-hairline);
                    border-radius: 14px;
                    overflow: hidden;
                    display: flex;
                    flex-direction: column;
                    transition: border-color 160ms var(--ease-out);
                }
                .blog-card:hover {
                    border-color: var(--border-strong);
                }
                .blog-card-media {
                    height: 180px;
                    background: var(--bg-ink);
                    overflow: hidden;
                }
                .blog-card-media.is-fallback {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: var(--text-on-ink-secondary);
                    font-size: 13px;
                }
                .blog-card-img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    display: block;
                }
                .blog-card-body {
                    padding: 20px;
                    display: flex;
                    flex-direction: column;
                    flex: 1;
                }
                .blog-card-meta {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 8px;
                    margin-bottom: 12px;
                }
                .blog-card-title {
                    font-size: 17px;
                    font-weight: 500;
                    color: var(--text-primary);
                    line-height: 1.35;
                    margin-bottom: 8px;
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }
                .blog-card-excerpt {
                    font-size: 13.5px;
                    line-height: 1.6;
                    color: var(--text-secondary);
                    margin: 0 0 18px;
                    flex: 1;
                    display: -webkit-box;
                    -webkit-line-clamp: 3;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }
                .blog-card-foot {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding-top: 12px;
                    border-top: 1px solid var(--border-hairline);
                }
                .blogs-state-box {
                    padding: 64px 24px;
                    text-align: center;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 12px;
                    color: var(--text-secondary);
                    background: var(--bg-page);
                    border: 1px solid var(--border-hairline);
                    border-radius: 14px;
                }
                .empty-icon {
                    width: 44px;
                    height: 44px;
                    border-radius: 10px;
                    background: var(--bg-raised);
                    color: var(--brand-navy);
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                }
                .blog-spinner {
                    color: var(--accent-ink);
                    animation: spin 1s linear infinite;
                }
                @keyframes spin {
                    100% {
                        transform: rotate(360deg);
                    }
                }
                @media (max-width: 960px) {
                    .featured-article {
                        grid-template-columns: 1fr;
                    }
                    .blogs-grid {
                        grid-template-columns: 1fr 1fr;
                    }
                }
                @media (max-width: 600px) {
                    .blogs-hero {
                        padding: 88px 0 36px;
                    }
                    .blogs-grid {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>
        </>
    )
}
