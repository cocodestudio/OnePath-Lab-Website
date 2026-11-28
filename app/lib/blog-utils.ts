export interface BlogPost {
    id: string | number
    slug?: string
    title: string
    excerpt?: string
    content?: string
    category?: string
    image_url?: string
    read_time?: string
    readTime?: string
    featured?: boolean | number | string
    created_at?: string
}

export function getApiOrigin(envUrl = process.env.NEXT_PUBLIC_API_URL): string {
    if (!envUrl || !envUrl.trim()) {
        return 'http://127.0.0.1:8000'
    }
    return envUrl.trim().replace(/\/api\/lis\/?$/, '').replace(/\/api\/?$/, '')
}

export function resolveBlogImageUrl(url?: string | null, envUrl = process.env.NEXT_PUBLIC_API_URL): string {
    if (!url || typeof url !== 'string') return ''
    const trimmed = url.trim()
    if (!trimmed) return ''
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed
    const apiOrigin = getApiOrigin(envUrl)
    return `${apiOrigin}${trimmed.startsWith('/') ? '' : '/'}${trimmed}`
}

export function formatBlogDate(dateString?: string | null): string {
    if (!dateString) return 'Recent editorial'
    const parsed = new Date(dateString)
    if (Number.isNaN(parsed.getTime())) return 'Recent editorial'
    return parsed.toLocaleDateString('en-IN', {
        month: 'short',
        day: '2-digit',
        year: 'numeric',
    })
}
