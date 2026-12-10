import SeoLandingTemplate from '../components/SeoLandingTemplate'
import { buildSeoMetadata } from '../lib/seo-schema'
import { seoLandingPages } from '../../data/seo-landing-pages'

const page = seoLandingPages['small-lab-software']

export const metadata = buildSeoMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: page.slug,
    keywords: page.keywords,
})

export default function SmallLabSoftwarePage() {
    return <SeoLandingTemplate page={page} />
}
