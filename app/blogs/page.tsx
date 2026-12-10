import type { Metadata } from 'next'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import BlogsClient from './BlogsClient'
import LabProblemGuides from '../components/LabProblemGuides'

export const metadata: Metadata = {
    title: 'Pathology Lab Guides & LIS Insights Blog | OnePath Lab',
    description: 'Practical pathology lab software guides, analyzer interfacing tutorials, NABL ISO 15189 checklists & diagnostic workflow playbooks for India.',
    keywords: [
        'pathology lab software guides',
        'pathology software for small lab',
        'NABL laboratory software checklist',
        'LIS analyzer integration guide',
        'pathology lab ka software',
    ],
    alternates: {
        canonical: 'https://onepathlab.com/blogs',
    },
    openGraph: {
        title: 'Pathology & Clinical Laboratory Insights Blog | OnePath Lab',
        description: 'Actionable clinical guides, analyzer interfacing tutorials, and laboratory scaling strategies.',
        url: 'https://onepathlab.com/blogs',
        siteName: 'OnePath Lab',
        locale: 'en_IN',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'OnePath Lab Blog | Diagnostic Industry Insights',
        description: 'Articles on LIS software, analyzer automation, and pathology lab management.',
    },
}

export default function BlogsPage() {
    return (
        <>
            <Navbar />
            <main id="main-content" tabIndex={-1} style={{ background: 'var(--bg-page)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
                <BlogsClient />
                <LabProblemGuides />
            </main>
            <Footer />
        </>
    )
}
