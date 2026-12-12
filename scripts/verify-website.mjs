import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import ts from 'typescript'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const require = createRequire(import.meta.url)

function loadTsModule(relativePath) {
  const fullPath = path.join(ROOT, relativePath)
  const source = fs.readFileSync(fullPath, 'utf8')
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
  })
  const mod = { exports: {} }
  const fn = new Function('exports', 'require', 'module', outputText)
  fn(mod.exports, require, mod)
  return mod.exports
}

function collectSourceFiles(dir) {
  const results = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...collectSourceFiles(full))
    } else if (/\.(ts|tsx|css)$/.test(entry.name)) {
      results.push(full)
    }
  }
  return results
}

let passed = 0
let failed = 0

function test(name, fn) {
  try {
    fn()
    passed += 1
    console.log(`PASS: ${name}`)
  } catch (err) {
    failed += 1
    console.error(`FAIL: ${name}\n`, err)
  }
}

const apiClient = loadTsModule('app/lib/api-client.ts')
const blogUtils = loadTsModule('app/lib/blog-utils.ts')
const faqsMod = loadTsModule('data/faqs.ts')

test('getCleanLetterheadUrl handles invalid, data, and storage paths cleanly', () => {
  assert.equal(apiClient.getCleanLetterheadUrl(null), null)
  assert.equal(apiClient.getCleanLetterheadUrl(''), null)
  assert.equal(apiClient.getCleanLetterheadUrl('null'), null)
  assert.equal(apiClient.getCleanLetterheadUrl('undefined'), null)
  assert.equal(apiClient.getCleanLetterheadUrl('none'), null)
  assert.equal(apiClient.getCleanLetterheadUrl('blob:https://example.com/123'), null)

  const dataUrl = 'data:image/png;base64,AAA='
  assert.equal(apiClient.getCleanLetterheadUrl(dataUrl), dataUrl)
  assert.equal(apiClient.getCleanLetterheadUrl('https://cdn.onepathlab.com/lh.png'), 'https://cdn.onepathlab.com/lh.png')

  const relStorage = apiClient.getCleanLetterheadUrl('/storage/letterheads/1.png')
  assert.ok(relStorage && relStorage.endsWith('/storage/letterheads/1.png'))
})

test('blog-utils normalizes API origins, resolves image URLs, and formats dates safely', () => {
  assert.equal(blogUtils.getApiOrigin(undefined), 'http://127.0.0.1:8000')
  assert.equal(blogUtils.getApiOrigin('  '), 'http://127.0.0.1:8000')
  assert.equal(blogUtils.getApiOrigin('https://api.onepathlab.com/api'), 'https://api.onepathlab.com')
  assert.equal(blogUtils.getApiOrigin('https://api.onepathlab.com/api/lis/'), 'https://api.onepathlab.com')

  assert.equal(blogUtils.resolveBlogImageUrl(''), '')
  assert.equal(blogUtils.resolveBlogImageUrl(null), '')
  assert.equal(
    blogUtils.resolveBlogImageUrl('https://cdn.onepathlab.com/cover.png', 'https://api.onepathlab.com/api'),
    'https://cdn.onepathlab.com/cover.png'
  )
  assert.equal(
    blogUtils.resolveBlogImageUrl('/storage/blogs/cover.png', 'https://api.onepathlab.com/api'),
    'https://api.onepathlab.com/storage/blogs/cover.png'
  )
  assert.equal(
    blogUtils.resolveBlogImageUrl('blogs/cover.png', 'https://api.onepathlab.com/api'),
    'https://api.onepathlab.com/blogs/cover.png'
  )

  assert.equal(blogUtils.formatBlogDate(null), 'Recent editorial')
  assert.equal(blogUtils.formatBlogDate('not-a-date'), 'Recent editorial')
  const formatted = blogUtils.formatBlogDate('2026-01-15T10:00:00Z')
  assert.ok(formatted.includes('2026') && formatted.includes('Jan'))
})

test('faqs dataset is well-formed and complete', () => {
  assert.ok(Array.isArray(faqsMod.faqsData) && faqsMod.faqsData.length >= 6)
  for (const item of faqsMod.faqsData) {
    assert.equal(typeof item.question, 'string')
    assert.equal(typeof item.answer, 'string')
    assert.ok(item.question.trim().length > 10)
    assert.ok(item.answer.trim().length > 20)
  }
})

test('all App Router pages include accessible main-content landmark', () => {
  const routes = [
    'app/page.tsx',
    'app/lis-software/page.tsx',
    'app/machine-interfacing/page.tsx',
    'app/abdm-abha/page.tsx',
    'app/ai-clinical-copilot/page.tsx',
    'app/whatsapp-reports/page.tsx',
    'app/b2b-franchise/page.tsx',
    'app/why-onepath/page.tsx',
    'app/pricing/page.tsx',
    'app/blogs/page.tsx',
    'app/blogs/[id]/page.tsx',
    'app/about/page.tsx',
    'app/contact/page.tsx',
    'app/privacy-policy/page.tsx',
    'app/terms/page.tsx',
    'app/trial/page.tsx',
    'app/small-lab-software/page.tsx',
    'app/barcode-sample-tracking/page.tsx',
    'app/lab-billing-referral/page.tsx',
    'app/nabl-qc-compliance/page.tsx',
    'app/multi-branch-hospital-lis/page.tsx',
    'app/pathology-lab-ka-software/page.tsx',
  ]

  const seoTemplate = fs.readFileSync(path.join(ROOT, 'app/components/SeoLandingTemplate.tsx'), 'utf8')
  const templateHasMain = seoTemplate.includes('id="main-content"')

  for (const rel of routes) {
    const content = fs.readFileSync(path.join(ROOT, rel), 'utf8')
    const hasMain = content.includes('id="main-content"') || (content.includes('SeoLandingTemplate') && templateHasMain)
    assert.ok(
      hasMain,
      `${rel} must define id="main-content" on its primary landmark`
    )
  }

  assert.equal(fs.existsSync(path.join(ROOT, 'app/login')), false, 'app/login route must be removed')
})

test('typography, tokens, and skip-link are configured in layout.tsx and globals.css', () => {
  const layout = fs.readFileSync(path.join(ROOT, 'app/layout.tsx'), 'utf8')
  const globals = fs.readFileSync(path.join(ROOT, 'app/globals.css'), 'utf8')

  assert.ok(layout.includes('IBM_Plex_Sans') && layout.includes('IBM_Plex_Mono'))
  assert.ok(layout.includes('href="#main-content"') && layout.includes('skip-link'))
  assert.ok(globals.includes('--bg-page') && globals.includes('--accent') && globals.includes('prefers-reduced-motion'))
  assert.ok(!globals.includes('max-width: 1240px'), 'site-container should remain fluid edge-to-edge')
})

test('no slop tokens, emojis, transition-all, or distorted logo ratios exist in app source', () => {
  const files = collectSourceFiles(path.join(ROOT, 'app'))
  const bannedPatterns = [
    { label: 'Plus Jakarta Sans font literal', re: /Plus Jakarta Sans/ },
    { label: 'Purple AI accent #7c3aed', re: /#7c3aed/i },
    { label: 'Shimmer text effect', re: /shimmer-text/ },
    { label: 'Welcome back greeting', re: /Welcome back/ },
    { label: 'transition: all anti-pattern', re: /transition:\s*all\b/ },
    { label: 'Decorated emojis in JSX', re: /[🎉🚀📊⚡💎🛡️🇮🇳✅]/u },
    { label: 'Scoped styled-jsx blocks breaking Next/Link styles', re: /<style\s+jsx/ },
    { label: 'Internal /login links after route removal', re: /href="\/login"/ },
  ]

  for (const filePath of files) {
    const content = fs.readFileSync(filePath, 'utf8')
    const rel = path.relative(ROOT, filePath)
    for (const check of bannedPatterns) {
      assert.ok(!check.re.test(content), `${rel} matched banned pattern: ${check.label}`)
    }
    if (content.includes('src="/logo.png"')) {
      assert.ok(!content.includes('width={32}\n') && !content.includes('width={36}'), `${rel} has distorted /logo.png aspect ratio`)
    }
  }

  const trustedBy = fs.readFileSync(path.join(ROOT, 'app/components/TrustedBy.tsx'), 'utf8')
  assert.ok(!trustedBy.includes('Pause'), 'TrustedBy marquee should not show a pause control')

  const showcase = fs.readFileSync(path.join(ROOT, 'app/components/HorizontalShowcase.tsx'), 'utf8')
  assert.ok(!showcase.includes('Pause rotation'), 'HorizontalShowcase should not show a Pause rotation button')

  const trialForm = fs.readFileSync(path.join(ROOT, 'app/trial/TrialForm.tsx'), 'utf8')
  assert.ok(!trialForm.includes('Already registered'), 'TrialForm should not render Already registered prompt')
})

test('critical SEO files remain present and populated', () => {
  for (const rel of ['public/llms.txt', 'public/robots.txt', 'app/sitemap.ts']) {
    const content = fs.readFileSync(path.join(ROOT, rel), 'utf8')
    assert.ok(content.trim().length > 0, `${rel} must remain non-empty`)
  }

  const sitemap = fs.readFileSync(path.join(ROOT, 'app/sitemap.ts'), 'utf8')
  const seoSlugs = [
    '/small-lab-software',
    '/barcode-sample-tracking',
    '/lab-billing-referral',
    '/nabl-qc-compliance',
    '/multi-branch-hospital-lis',
    '/pathology-lab-ka-software',
  ]
  for (const slug of seoSlugs) {
    assert.ok(sitemap.includes(slug), `sitemap.ts must include ${slug}`)
  }

  const seoPages = loadTsModule('data/seo-landing-pages.ts')
  for (const key of seoSlugs.map((s) => s.slice(1))) {
    const cfg = seoPages.seoLandingPages[key]
    assert.ok(cfg, `Missing SEO landing page config for ${key}`)
    assert.ok(cfg.metaTitle.length >= 35 && cfg.metaTitle.length <= 65, `${key} metaTitle (${cfg.metaTitle.length}) must be 35-65 chars`)
    assert.ok(cfg.metaDescription.length >= 110 && cfg.metaDescription.length <= 160, `${key} metaDescription (${cfg.metaDescription.length}) must be 110-160 chars`)
    assert.ok(Array.isArray(cfg.faqs) && cfg.faqs.length >= 3, `${key} must define at least 3 FAQs`)
  }
})

test('all static page metadata titles and descriptions satisfy Bing and Google length limits', () => {
  const metadataFiles = [
    'app/layout.tsx',
    'app/lis-software/layout.tsx',
    'app/lis-software/page.tsx',
    'app/pricing/page.tsx',
    'app/trial/page.tsx',
    'app/whatsapp-reports/page.tsx',
    'app/machine-interfacing/page.tsx',
    'app/abdm-abha/page.tsx',
    'app/b2b-franchise/page.tsx',
    'app/ai-clinical-copilot/page.tsx',
    'app/why-onepath/page.tsx',
    'app/blogs/page.tsx',
    'app/about/page.tsx',
    'app/contact/page.tsx',
  ]

  for (const rel of metadataFiles) {
    const content = fs.readFileSync(path.join(ROOT, rel), 'utf8')
    const metaMatch = content.match(/export const metadata:\s*Metadata\s*=\s*\{[\s\S]*?(?=\n\s*openGraph:|\n\s*keywords:|\n\s*authors:|\n\s*alternates:)/)
    assert.ok(metaMatch, `${rel} must define top-level metadata title and description`)
    const block = metaMatch[0]
    const titleMatch = block.match(/title:\s*(['"`])([\s\S]*?)\1/)
    const descMatch = block.match(/description:\s*\r?\n?\s*(['"`])([\s\S]*?)\1/)
    assert.ok(titleMatch, `${rel} missing top-level metadata title`)
    assert.ok(descMatch, `${rel} missing top-level metadata description`)
    const tLen = titleMatch[2].length
    const dLen = descMatch[2].length
    assert.ok(tLen >= 35 && tLen <= 65, `${rel} title length ${tLen} out of 35-65 range`)
    assert.ok(dLen >= 110 && dLen <= 160, `${rel} description length ${dLen} out of 110-160 range`)
  }
})

test('privacy policy does not contain removed Google AdSense advertising clause', () => {
  const privacy = fs.readFileSync(path.join(ROOT, 'app/privacy-policy/page.tsx'), 'utf8')
  assert.ok(!/AdSense/i.test(privacy), 'privacy-policy/page.tsx must not reference AdSense')
  assert.ok(!/Advertising, cookies/i.test(privacy), 'privacy-policy/page.tsx must not include Advertising section')
  assert.ok(privacy.includes('Statutory compliance with DPDP Act'), 'Other privacy policy sections must remain intact')
})

test('pricing and trial pages reflect updated plans and policy popup', () => {
  const pricing = fs.readFileSync(path.join(ROOT, 'app/pricing/page.tsx'), 'utf8')
  assert.ok(pricing.includes('₹17,099'), 'pricing/page.tsx must show ₹17,099 for 6-month plan')
  assert.ok(pricing.includes('₹29,000'), 'pricing/page.tsx must show ₹29,000 for 1-year plan')
  assert.ok(pricing.includes('Custom Software'), 'pricing/page.tsx must include Custom Software plan')
  assert.ok(/white-labell?ing/i.test(pricing), 'pricing/page.tsx must describe white-labelling in Custom Software')

  const trialForm = fs.readFileSync(path.join(ROOT, 'app/trial/TrialForm.tsx'), 'utf8')
  assert.ok(!trialForm.includes('1st month free on activation'), 'TrialForm must not show 1st month free on activation')
  assert.ok(!trialForm.includes('Plan after 7-day trial'), 'TrialForm must not show pricing plan cards')
  assert.ok(trialForm.includes('trial-policy-modal'), 'TrialForm must include policy reminder popup modal')
})

console.log(`\nSummary: ${passed} passed, ${failed} failed`)
if (failed > 0) {
  process.exit(1)
}
