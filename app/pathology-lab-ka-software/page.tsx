import SeoLandingTemplate from '../components/SeoLandingTemplate'
import { buildSeoMetadata } from '../lib/seo-schema'
import { seoLandingPages } from '../../data/seo-landing-pages'

const page = seoLandingPages['pathology-lab-ka-software']

export const metadata = buildSeoMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: page.slug,
    keywords: page.keywords,
})

export default function PathologyLabKaSoftwarePage() {
    return <SeoLandingTemplate page={page} />
}
