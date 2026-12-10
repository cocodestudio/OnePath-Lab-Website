import SeoLandingTemplate from '../components/SeoLandingTemplate'
import { buildSeoMetadata } from '../lib/seo-schema'
import { seoLandingPages } from '../../data/seo-landing-pages'

const page = seoLandingPages['multi-branch-hospital-lis']

export const metadata = buildSeoMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: page.slug,
    keywords: page.keywords,
})

export default function MultiBranchHospitalLisPage() {
    return <SeoLandingTemplate page={page} />
}
