import type { SeoLandingPageConfig } from '../app/components/SeoLandingTemplate'

export const seoLandingPages: Record<string, SeoLandingPageConfig> = {
    'small-lab-software': {
        slug: '/small-lab-software',
        breadcrumbName: 'Small Lab & Single-Doctor Software',
        metaTitle: 'Pathology Software for Small Lab & Single Doctor Diagnostic Centre | OnePath Lab',
        metaDescription:
            'Affordable cloud pathology software for small labs and single-doctor diagnostic centres in India. Starting at ₹499/month (₹5,999/year) with zero setup fee, billing, barcode tracking, WhatsApp reports, and 7-day free trial.',
        keywords: [
            'pathology software for small lab',
            'lab software for small diagnostic centre',
            'pathology software for single doctor lab',
            'affordable pathology lab software',
            'cheap pathology software',
            'pathology software under 500 rupees',
            'pathology lab software for PC',
            'pathology software with cloud backup',
            'LIS software for independent diagnostic labs',
            'blood test lab software',
        ],
        eyebrow: 'Built for independent & small diagnostic centres',
        heroTitle: 'Affordable pathology software for small labs & single-doctor centres',
        heroSubtitle:
            'Run your entire diagnostic laboratory from any Windows PC, laptop, or tablet starting at ₹499/month (1-Year Pro plan). Zero setup fees, automatic cloud backup, fast blood test reporting, and instant WhatsApp PDF delivery.',
        badges: ['₹499/month effective', 'Zero setup fee', 'Runs on any PC browser', '7-day free trial'],
        metrics: [
            { metric: '₹499/mo', label: '1-Year Pro effective rate', detail: '₹5,999/year or ₹3,999 / 6 mo' },
            { metric: '0', label: 'Setup & AMC fees', detail: 'No expensive server hardware' },
            { metric: '30 sec', label: 'Patient intake & bill', detail: 'Pre-loaded test & rate masters' },
            { metric: '4 hrs', label: 'AWS cloud backup', detail: 'Never lose records on PC crash' },
        ],
        problemsEyebrow: 'Why small labs switch from Word, Excel & desktop apps',
        problemsTitle: 'Eliminate manual report typing and hard-drive data loss',
        problemsSubtitle:
            'Independent pathology labs need fast turnaround without enterprise complexity or ₹25,000+ upfront licenses.',
        problems: [
            {
                keywordFocus: 'Manual report creation → pathology report software',
                problem: 'Hours wasted editing Word templates',
                solution:
                    'Pre-configured Hematology, Biochemistry, Thyroid, Lipid, and Urine test panels auto-format reference ranges by age and gender and compute derived ratios automatically.',
            },
            {
                keywordFocus: 'PC crashes → pathology software with cloud backup',
                problem: 'Risk of losing patient records on a single PC',
                solution:
                    'Encrypted AWS Mumbai cloud storage backs up every patient visit, bill, and report every 4 hours—accessible safely from your lab PC or mobile.',
            },
            {
                keywordFocus: 'High software cost → pathology software under 500 rupees',
                problem: 'Expensive per-report fees and annual AMCs',
                solution:
                    'Flat ₹5,999 annual plan (₹499/month) or ₹3,999 half-yearly plan with unlimited patients, unlimited staff logins, and zero per-test royalties.',
            },
        ],
        capabilitiesEyebrow: 'Everything a small diagnostic centre needs',
        capabilitiesTitle: 'Simple enough for 1 technician, scalable to 200+ samples/day',
        capabilitiesSubtitle:
            'Start with reception billing and PDF reporting on day one, then plug in analyzer interfacing and WhatsApp automation anytime.',
        capabilities: [
            {
                tag: 'PC & Cloud Ready',
                title: 'Works on existing Windows PC or laptop',
                description:
                    'No dedicated server required. Open OnePath in Chrome/Edge on any Windows 10/11 PC, Mac, or tablet and sign reports from home.',
            },
            {
                tag: 'Analyzer Ready',
                title: 'Connect CBC & Biochemistry machines',
                description:
                    'Included bridge connects Sysmex, Mindray, Erba, and 200+ analyzers directly to your cloud account so values never need manual re-typing.',
            },
            {
                tag: 'WhatsApp + QR',
                title: 'Instant patient WhatsApp & letterhead PDF',
                description:
                    'Cut pre-printed stationery costs by sending digitally signed PDF reports with QR verification directly to patients on WhatsApp.',
            },
        ],
        checklistTitle: 'Complete small-lab toolkit included in every plan',
        checklistSubtitle: 'No paid add-ons required for core daily pathology workflows.',
        checklistItems: [
            'Pre-loaded Indian pathology test directory (CBC, LFT, KFT, Lipid, Thyroid, HbA1c, Urine)',
            'Cash, UPI, card, and pending dues billing with GST invoice format',
            'Custom lab letterhead, digital pathologist signature, and verification QR code',
            'Barcode label printing for EDTA, serum, and fluoride sample tubes',
            'Free 24-hour data migration from Excel, MS Access, or legacy desktop software',
            '7-day unrestricted free trial with remote onboarding support on phone & WhatsApp',
        ],
        relatedTitle: 'Explore related OnePath capabilities',
        relatedLinks: [
            {
                label: 'Compare 6-Month & 1-Year pricing plans',
                href: '/pricing',
                note: 'See ₹3,999 half-yearly & ₹5,999 annual plan breakdown',
            },
            {
                label: 'Bi-directional machine interfacing',
                href: '/machine-interfacing',
                note: 'Connect Sysmex, Mindray, Erba & 200+ analyzers',
            },
            {
                label: 'Automated WhatsApp PDF reports',
                href: '/whatsapp-reports',
                note: 'Send signed reports with QR verification in 4 seconds',
            },
            {
                label: 'Pathology lab ka software (Hindi / Hinglish guide)',
                href: '/pathology-lab-ka-software',
                note: 'Pricing, features aur free trial ki poori jankari',
            },
        ],
        faqEyebrow: 'Small lab FAQ',
        faqTitle: 'Questions from independent & single-doctor labs',
        faqs: [
            {
                q: 'Which is the best affordable pathology lab software for a small lab in India?',
                a: 'OnePath Lab offers a full cloud LIS starting at ₹3,999 for 6 months or ₹5,999 for 1 year (₹499/month effective), with unlimited patients, machine interfacing, WhatsApp reporting, and zero setup fees.',
            },
            {
                q: 'Can I use OnePath pathology software on a single Windows PC?',
                a: 'Yes. You only need a standard Windows PC or laptop with an internet connection and Chrome/Edge browser. You can also authorize reports or check daily collections from your mobile phone.',
            },
            {
                q: 'Is there a free trial before paying?',
                a: 'Yes. You get a 7-day full-feature free trial with no credit card required and free remote setup assistance.',
            },
            {
                q: 'Can you migrate our existing test rates and patient history?',
                a: 'Yes. Our onboarding team imports your test master list, doctor list, and historical patient records from Excel or legacy software within 24 hours at zero extra cost.',
            },
        ],
        ctaTitle: 'Upgrade your small lab in under 15 minutes',
        ctaSubtitle: 'Start your 7-day free trial with pre-loaded test panels, billing, and WhatsApp reporting.',
    },

    'barcode-sample-tracking': {
        slug: '/barcode-sample-tracking',
        breadcrumbName: 'Barcode & Sample Tracking',
        metaTitle: 'Pathology Barcode & Laboratory Sample Tracking Software | OnePath Lab LIS',
        metaDescription:
            'Eliminate sample identification errors and delayed reports with OnePath barcode sample management, sample accessioning, vial tracking, and laboratory TAT monitoring software.',
        keywords: [
            'pathology software with barcode',
            'barcode sample management software',
            'laboratory sample tracking software',
            'lab sample management system',
            'sample accessioning software',
            'laboratory TAT management software',
            'laboratory TAT monitoring software',
            'lab barcode software',
        ],
        eyebrow: 'Zero-mixup specimen lifecycle',
        heroTitle: 'Barcode sample management & laboratory TAT tracking software',
        heroSubtitle:
            'Print tube-specific barcodes at reception or home collection, track every vial from accession to analyzer run, and monitor turnaround time (TAT) bottlenecks in real time.',
        badges: ['Thermal barcode labels', 'EDTA/Serum/Fluoride mapping', 'Live TAT alerts', 'Home pickup sync'],
        metrics: [
            { metric: '0%', label: 'Sample mix-up risk', detail: 'Unique vial barcode per tube type' },
            { metric: '< 2 sec', label: 'Label generation', detail: 'Auto-prints on bill confirmation' },
            { metric: '100%', label: 'Accession audit', detail: 'Logs collector, time & rejection reason' },
            { metric: 'Live', label: 'TAT monitoring', detail: 'Flags overdue benches automatically' },
        ],
        problemsEyebrow: 'Specimen & turnaround challenges solved',
        problemsTitle: 'Stop sample mix-ups, missing tubes, and delayed reports',
        problemsSubtitle:
            'Handwritten tube labels cause transcription errors and misplaced samples between reception, phlebotomy, and analyzer benches.',
        problems: [
            {
                keywordFocus: 'Sample identification errors → lab barcode software',
                problem: 'Handwritten labels smudging or mismatching',
                solution:
                    'OnePath automatically groups ordered tests by specimen container (EDTA, Plain Serum, Fluoride, Urine) and prints crisp barcode stickers with patient ID and test codes.',
            },
            {
                keywordFocus: 'Sample tracking → laboratory sample tracking software',
                problem: 'Unclear tube status between collection and lab bench',
                solution:
                    'Scan barcodes at phlebotomy pickup, collection-centre batch dispatch, and central lab accessioning to record exact chain-of-custody timestamps.',
            },
            {
                keywordFocus: 'Delayed reports → laboratory TAT software',
                problem: 'Patients calling for overdue reports',
                solution:
                    'Real-time TAT countdowns highlight pending samples approaching SLA limits so technicians prioritize urgent STAT panels before delays occur.',
            },
        ],
        capabilitiesEyebrow: 'Accessioning & specimen workflow',
        capabilitiesTitle: 'Connected from collection desk to bi-directional analyzer',
        capabilitiesSubtitle:
            'Barcode IDs feed directly into host-query analyzers so machines know which tests to run without manual worklists.',
        capabilities: [
            {
                tag: 'Smart Container Grouping',
                title: 'Automatic vacutainer & tube suggestions',
                description:
                    'When a patient books CBC + LFT + HbA1c, the system prompts the exact EDTA and Serum tubes needed and prints matching barcode labels.',
            },
            {
                tag: 'Host-Query Ready',
                title: 'Bi-directional analyzer barcode sync',
                description:
                    'Place the barcoded tube directly into your Sysmex, Mindray, or Roche analyzer rack; the analyzer queries ordered tests and pushes results back to the same patient ID.',
            },
            {
                tag: 'Rejection & Recollection',
                title: 'NABL sample rejection & TAT logs',
                description:
                    'Record hemolyzed, lipemic, or insufficient-quantity samples with timestamped reasons and notify collection centres for immediate re-collection.',
            },
        ],
        checklistTitle: 'Barcode & sample tracking features built in',
        checklistSubtitle: 'Works with standard thermal barcode printers (TSC, Zebra, TVS) via browser.',
        checklistItems: [
            'Instant barcode printing on patient registration and home collection booking',
            'Batch manifest barcode scanning for satellite collection-centre couriers',
            'Sample status stages: Collected → In-Transit → Accessioned → In-Process → Authorized',
            'Configurable sample rejection codes aligned with NABL ISO 15189 records',
            'Department-wise TAT SLA tracking (Hematology, Biochemistry, Serology, Microbiology)',
            'Phlebotomist mobile portal for doorstep sample collection updates',
        ],
        relatedTitle: 'Connected diagnostic workflow modules',
        relatedLinks: [
            {
                label: 'Bi-directional analyzer interfacing',
                href: '/machine-interfacing',
                note: 'Pair barcode tubes directly with 200+ lab analyzers',
            },
            {
                label: 'B2B collection centre & courier manifests',
                href: '/b2b-franchise',
                note: 'Track samples shipped from franchise branches',
            },
            {
                label: 'NABL quality control & audit trails',
                href: '/nabl-qc-compliance',
                note: 'Maintain complete specimen rejection and audit logs',
            },
        ],
        faqEyebrow: 'Barcode & TAT FAQ',
        faqTitle: 'Common questions on lab barcoding and sample tracking',
        faqs: [
            {
                q: 'Which barcode printers work with OnePath Lab LIS?',
                a: 'Any standard thermal barcode label printer (such as TSC, Zebra, TVS, or Citizen) installed on your Windows PC works directly with OnePath label templates.',
            },
            {
                q: 'Does OnePath automatically tell phlebotomists which tube colour to collect?',
                a: 'Yes. Each test in the master catalog maps to its container type (EDTA purple, Plain red/yellow, Fluoride grey, Citrate blue), and labels print automatically per required tube.',
            },
            {
                q: 'How does TAT monitoring reduce delayed reports?',
                a: 'Every test has an expected turnaround time. The lab workbench flags approaching and breached TAT samples so technicians and pathologists can clear bottlenecks early.',
            },
        ],
        ctaTitle: 'Eliminate specimen mix-ups in your lab',
        ctaSubtitle: 'Test automated barcode printing, accessioning, and TAT tracking free for 7 days.',
    },

    'lab-billing-referral': {
        slug: '/lab-billing-referral',
        breadcrumbName: 'Billing & Doctor Referral Portal',
        metaTitle: 'Pathology Billing Software & Doctor Referral Commission LIS | OnePath Lab',
        metaDescription:
            'Fast pathology billing software, GST invoicing, Cash/UPI counter tally, patient dues ledger, and automated doctor referral commission management with a dedicated Doctor Portal.',
        keywords: [
            'pathology billing software',
            'lab billing software',
            'pathology software with billing',
            'referral doctor management software for labs',
            'doctor commission management software',
            'pathology lab software with doctor portal',
            'pathology patient management software',
            'pathology patient history software',
            'lab billing software India',
        ],
        eyebrow: 'Counter billing, dues & referral management',
        heroTitle: 'Pathology billing & doctor referral commission software',
        heroSubtitle:
            'Handle patient intake, Cash/UPI split payments, pending dues recovery, GST tax receipts, and automated referring doctor commissions—plus give doctors their own live portal.',
        badges: ['Cash + UPI split billing', 'Pending dues ledger', 'Doctor referral portal', 'Patient visit history'],
        metrics: [
            { metric: '100%', label: 'Counter cash tally', detail: 'Exact Cash vs UPI shift closing' },
            { metric: '0', label: 'Commission disputes', detail: 'Auto-calculated doctor statements' },
            { metric: '30 sec', label: 'Registration & receipt', detail: 'Instant SMS/WhatsApp bill PDF' },
            { metric: 'Multi-year', label: 'Patient history', detail: 'Instant lookup by phone or ID' },
        ],
        problemsEyebrow: 'Front-desk & accounts problems solved',
        problemsTitle: 'Stop billing leakages, uncollected dues, and spreadsheet commissions',
        problemsSubtitle:
            'Manual registers and separate accounting spreadsheets hide unpaid patient balances and slow down monthly doctor payouts.',
        problems: [
            {
                keywordFocus: 'Billing errors → pathology billing software',
                problem: 'Cashier discrepancies & untracked discounts',
                solution:
                    'Role-locked billing records every discount, refund, Cash/UPI split, and back-dues collection against the exact staff login for clean end-of-day drawer closing.',
            },
            {
                keywordFocus: 'Referral commission calculation → doctor commission management software',
                problem: 'Hours spent computing doctor cuts in Excel',
                solution:
                    'Configure test-wise, panel-wise, or percentage referral slabs per doctor. Statements generate automatically with zero manual spreadsheet math.',
            },
            {
                keywordFocus: 'Historical patient data → pathology patient history software',
                problem: 'Lost repeat-patient records & duplicate profiles',
                solution:
                    'Search returning patients in seconds by phone number, patient ID, or ABHA number to view all previous bills, dues, and past lab trends.',
            },
        ],
        capabilitiesEyebrow: 'Reception, doctor portal & financial MIS',
        capabilitiesTitle: 'Built for counter speed and clean financial control',
        capabilitiesSubtitle:
            'Keep reception fast during morning rush while protecting billing integrity and doctor relationships.',
        capabilities: [
            {
                tag: 'Patient Management',
                title: 'Fast patient registration & dues control',
                description:
                    'Apply corporate, panel, or walk-in rate lists, collect partial advances, and automatically restrict final PDF download until pending patient dues are cleared if configured.',
            },
            {
                tag: 'Doctor Portal',
                title: 'Dedicated referring doctor web portal',
                description:
                    'Referring clinicians log in to view their referred patients’ live test status, download signed PDF reports, and review transparent referral summaries.',
            },
            {
                tag: 'Daily Accounts MIS',
                title: 'Shift closing & revenue analytics',
                description:
                    'Export daily Cash, UPI, card, B2B wallet, and pending balance registers to reconcile accounts in minutes every evening.',
            },
        ],
        checklistTitle: 'Billing, patient & referral features included',
        checklistSubtitle: 'Designed for Indian diagnostic counters and multi-doctor referral networks.',
        checklistItems: [
            'Walk-in, Home Collection, B2B Partner, and Corporate rate-card support',
            'Split payment recording (part Cash + part UPI/Card) with receipt printing',
            'Back-dues recovery ledger with date-wise audit visibility',
            'Automated doctor referral commission reports (test-level & percentage rules)',
            'WhatsApp & SMS delivery of payment receipts and finalized lab reports',
            'Patient historical report timeline powering AI delta checks',
        ],
        relatedTitle: 'See how billing connects across your lab',
        relatedLinks: [
            {
                label: 'B2B franchise & prepaid partner wallets',
                href: '/b2b-franchise',
                note: 'Automate deduct-and-print billing for collection centres',
            },
            {
                label: 'Automated WhatsApp reports & receipts',
                href: '/whatsapp-reports',
                note: 'Send bills and QR-verified reports directly on WhatsApp',
            },
            {
                label: 'View transparent subscription plans',
                href: '/pricing',
                note: 'All billing & doctor portal features included from ₹499/mo',
            },
        ],
        faqEyebrow: 'Billing & referral FAQ',
        faqTitle: 'Questions on pathology billing & doctor management',
        faqs: [
            {
                q: 'Can OnePath track Cash and UPI payments separately at the reception desk?',
                a: 'Yes. Every bill supports split payments across Cash, UPI, and Card, and the daily shift closing report separates exact Cash drawer totals from digital UPI receipts.',
            },
            {
                q: 'How does doctor referral commission calculation work?',
                a: 'You can set default percentage commissions or custom test-specific payouts per referring doctor. OnePath excludes discounted or cancelled tests per your rule and generates monthly payout statements automatically.',
            },
            {
                q: 'Do referring doctors get their own portal?',
                a: 'Yes. Referring physicians receive secure access to check patient report status, download signed PDFs, and compare past parameter history.',
            },
        ],
        ctaTitle: 'Bring 100% clarity to your lab billing and doctor payouts',
        ctaSubtitle: 'Try patient billing, dues recovery, and the Doctor Referral Portal free for 7 days.',
    },

    'nabl-qc-compliance': {
        slug: '/nabl-qc-compliance',
        breadcrumbName: 'NABL QC, Audit Trail & Inventory',
        metaTitle: 'NABL Compliant LIS Software India | Quality Control, Audit Trail & Reagent Stock - OnePath',
        metaDescription:
            'NABL ISO 15189 compliant LIS software in India with immutable pathology audit trails, digital pathologist signatures, QC workflows, and reagent inventory & expiry management.',
        keywords: [
            'NABL laboratory management software',
            'NABL compliant LIS software India',
            'NABL quality control software',
            'laboratory quality control software',
            'pathology audit trail software',
            'laboratory inventory management software',
            'pathology lab stock management software',
            'pathology software with digital signature',
            'secure cloud laboratory software',
        ],
        eyebrow: 'NABL ISO 15189 readiness & reagent control',
        heroTitle: 'NABL compliant LIS, audit trail & reagent inventory software',
        heroSubtitle:
            'Maintain immutable audit logs for every edit and authorization, enforce digital pathologist signatures, document QC checks, and track reagent batches with expiry and cold-chain alerts.',
        badges: ['Immutable audit trails', 'Digital signatures & QR', 'Reagent expiry alerts', 'AES-256 AWS Mumbai'],
        metrics: [
            { metric: '100%', label: 'Edit traceability', detail: 'User, timestamp & prior value logged' },
            { metric: 'ISO 15189', label: 'Workflow alignment', detail: 'Structured for NABL inspections' },
            { metric: '2–8°C', label: 'Cold-chain & stock', detail: 'Batch, lot & expiry tracking' },
            { metric: 'RBAC', label: 'Role-locked sign-off', detail: 'Only pathologists unlock & sign' },
        ],
        problemsEyebrow: 'Compliance & stock challenges solved',
        problemsTitle: 'Be inspection-ready without paper registers or reagent waste',
        problemsSubtitle:
            'NABL assessors verify traceability across sample rejection, range overrides, QC records, and reagent lot consumption.',
        problems: [
            {
                keywordFocus: 'Audit documentation → NABL laboratory software',
                problem: 'Untracked report edits & missing sign-off logs',
                solution:
                    'Every registration change, manual value edit, reference-range override, and pathologist digital signature is recorded in a tamper-evident audit trail.',
            },
            {
                keywordFocus: 'Quality-control documentation → laboratory quality control software',
                problem: 'Scattered QC registers across benches',
                solution:
                    'Maintain structured internal QC records, sample rejection documentation, and instrument calibration logs inside one searchable cloud workspace.',
            },
            {
                keywordFocus: 'Inventory and reagent shortages → laboratory inventory software',
                problem: 'Expired kits or sudden reagent stock-outs',
                solution:
                    'Track reagent lot numbers, supplier bills, per-test consumption deductions, and low-stock or near-expiry alerts before morning runs stall.',
            },
        ],
        capabilitiesEyebrow: 'Security, governance & stock control',
        capabilitiesTitle: 'Built on sovereign Indian cloud security and strict RBAC',
        capabilitiesSubtitle:
            'Protect patient clinical records under India’s DPDP Act while streamlining daily laboratory compliance.',
        capabilities: [
            {
                tag: 'Audit & RBAC',
                title: 'Role-based locks & digital signatures',
                description:
                    'Receptionists cannot alter verified results, and finalized reports carry authorized pathologist digital signatures with cryptographic QR verification.',
            },
            {
                tag: 'Reagent Stock',
                title: 'Lot-wise inventory & expiry warnings',
                description:
                    'Monitor hematology, biochemistry, and rapid-kit stock levels with batch numbers, expiry dates, and consumption visibility.',
            },
            {
                tag: 'Cloud Security',
                title: 'AWS Mumbai AES-256 & TLS 1.3 vault',
                description:
                    'Per-lab `lab_id` tenant isolation, encrypted database snapshots every 4 hours, and 30-day retention keep clinical data sovereign inside India.',
            },
        ],
        checklistTitle: 'NABL readiness & lab inventory controls included',
        checklistSubtitle: 'Structured digital workflows supporting clinical governance and zero stock-outs.',
        checklistItems: [
            'Immutable per-report audit history (who registered, edited, verified, and signed)',
            'Pathologist digital signature management and post-authorization edit lock',
            'Tamper-proof QR code on PDF reports linking to verified lab records',
            'Sample rejection logging with clinical reasons and recollection tracking',
            'Reagent batch/lot stock tracking with low-stock and expiry alerts',
            'Strict multi-tenant isolation & DPDP Act aligned patient data handling',
        ],
        relatedTitle: 'Explore compliance & clinical safety pages',
        relatedLinks: [
            {
                label: 'Dual AI clinical copilot & delta checks',
                href: '/ai-clinical-copilot',
                note: 'Automated panic value warnings and historical delta checks',
            },
            {
                label: 'Govt. ABDM & ABHA M1 compliance',
                href: '/abdm-abha',
                note: 'FHIR health locker sync and DHIS incentive tracking',
            },
            {
                label: 'Complete LIS architecture overview',
                href: '/lis-software',
                note: 'Inspect multi-tenant isolation and AWS Mumbai infrastructure',
            },
        ],
        faqEyebrow: 'NABL & inventory FAQ',
        faqTitle: 'Questions on NABL workflows, audit trails & reagent stock',
        faqs: [
            {
                q: 'How does OnePath support NABL ISO 15189 audits?',
                a: 'OnePath keeps immutable user audit logs for all registrations, result edits, sample rejections, and pathologist digital authorizations, alongside QR-verified PDF reports and structured QC documentation.',
            },
            {
                q: 'Can technicians edit a report after the pathologist authorizes it?',
                a: 'No. Once a pathologist signs off and locks a report, reception and technician roles cannot modify values without an authorized amendment flow logged in the audit trail.',
            },
            {
                q: 'Does OnePath track reagent stock and expiry dates?',
                a: 'Yes. You can log reagent batches, expiry dates, and stock consumption so the lab gets early alerts before critical kits run out or expire.',
            },
        ],
        ctaTitle: 'Digitize your lab audit trail and reagent stock',
        ctaSubtitle: 'Experience NABL-ready workflows, digital signatures, and inventory alerts in a 7-day free trial.',
    },

    'multi-branch-hospital-lis': {
        slug: '/multi-branch-hospital-lis',
        breadcrumbName: 'Multi-Branch & Hospital LIS',
        metaTitle: 'Multi-Branch Pathology & Hospital LIS Software | Diagnostic Chain ERP - OnePath',
        metaDescription:
            'Multi-location pathology lab management software, diagnostic chain ERP, hospital LIS software, and outsourcing management with real-time branch dashboards and analytics.',
        keywords: [
            'multi branch pathology software',
            'multi location lab management software',
            'pathology lab software for multiple branches',
            'diagnostic chain management software',
            'pathology outsourcing management software',
            'reference laboratory management software',
            'hospital laboratory software',
            'hospital LIS software',
            'lab software for hospital pathology department',
            'lab management ERP software',
            'pathology laboratory ERP',
            'laboratory dashboard and analytics software',
            'lab dashboard software',
        ],
        eyebrow: 'Multi-branch, reference lab & hospital pathology',
        heroTitle: 'Multi-branch diagnostic chain & hospital LIS software',
        heroSubtitle:
            'Unify multiple lab branches, hospital pathology departments, reference outsourcing workflows, and central MIS analytics in one cloud ERP built for multi-location scale.',
        badges: ['Multi-branch console', 'Hospital pathology LIS', 'Outsourcing tracker', 'Central MIS dashboard'],
        metrics: [
            { metric: 'Unlimited', label: 'Branches (1-Yr / Ent)', detail: 'Centralized master & local queues' },
            { metric: 'Real-time', label: 'Branch MIS dashboard', detail: 'Revenue, TAT & workload by centre' },
            { metric: 'B2B / Out', label: 'Outsourcing tracking', detail: 'Track sent-out tests & partner rates' },
            { metric: '99.9%', label: 'Cloud uptime SLA', detail: '24/7 hospital pathology continuity' },
        ],
        problemsEyebrow: 'Multi-centre & hospital operational gaps solved',
        problemsTitle: 'Central visibility across every branch, department, and outsourced test',
        problemsSubtitle:
            'Stop waiting until month-end to see branch collections, pending outsourced tests, or hospital pathology bottlenecks.',
        problems: [
            {
                keywordFocus: 'Multiple branches → multi branch pathology software',
                problem: 'Fragmented logins & inconsistent test rates across cities',
                solution:
                    'Manage master test catalogs, reference ranges, and branch-wise pricing from headquarters while giving each branch independent patient queues and counter closing.',
            },
            {
                keywordFocus: 'Outsourced test tracking → pathology outsourcing software',
                problem: 'Lost track of specialized tests sent to reference labs',
                solution:
                    'Tag outsourced tests (histopathology, molecular, specialized panels) to external reference laboratories, track dispatch/receipt dates, and reconcile B2B payable rates.',
            },
            {
                keywordFocus: 'Operational visibility → laboratory dashboard software',
                problem: 'Zero live visibility for lab owners & hospital directors',
                solution:
                    'Live MIS dashboards display branch-wise revenue, Cash vs UPI mix, department test volume, pending authorization queues, and TAT SLA metrics.',
            },
        ],
        capabilitiesEyebrow: 'Diagnostic chain ERP & hospital workflows',
        capabilitiesTitle: 'Built for diagnostic chains, reference labs, and hospital wings',
        capabilitiesSubtitle:
            'Flexible multi-tenant and multi-branch permissions scale cleanly from 2 branches to regional networks.',
        capabilities: [
            {
                tag: 'Hospital Pathology',
                title: 'OPD/IPD hospital LIS workflows',
                description:
                    'Handle high-throughput hospital pathology departments with STAT priority tagging, 24/7 analyzer bridging, and instant consultant doctor report access.',
            },
            {
                tag: 'Reference & Outsourcing',
                title: 'Sample outsourcing & hub-spoke routing',
                description:
                    'Route specialized samples from spoke centres to your central hub or partner reference labs with barcode manifests and consolidated patient PDFs.',
            },
            {
                tag: 'Executive Analytics',
                title: 'Laboratory dashboard & financial ERP',
                description:
                    'Monitor test profitability, referral doctor performance, branch collections, and enterprise multi-year growth from any browser.',
            },
        ],
        checklistTitle: 'Multi-branch & hospital LIS capabilities included',
        checklistSubtitle: 'Unified cloud architecture with per-branch operational autonomy.',
        checklistItems: [
            'Centralized test master and multi-tier branch/corporate rate lists',
            'Independent reception queues and counter cash closing per branch',
            'Outsourced test routing and reference-lab rate reconciliation',
            'Centralized pathologist review queue across multiple satellite centres',
            'Prepaid B2B franchise wallets with deduct-and-print credit protection',
            'Custom Enterprise Organization plans for multi-year hospital contracts',
        ],
        relatedTitle: 'Related enterprise & network modules',
        relatedLinks: [
            {
                label: 'B2B franchise & prepaid partner wallet',
                href: '/b2b-franchise',
                note: 'Eliminate collection-centre credit risk with deduct-and-print',
            },
            {
                label: 'Barcode sample tracking & TAT monitoring',
                href: '/barcode-sample-tracking',
                note: 'Track couriered batches and hub-spoke sample transit',
            },
            {
                label: 'Enterprise & annual pricing options',
                href: '/pricing',
                note: 'Compare 1-Year Pro and Custom Enterprise Organization plans',
            },
        ],
        faqEyebrow: 'Multi-branch & hospital FAQ',
        faqTitle: 'Questions from diagnostic chains & hospital labs',
        faqs: [
            {
                q: 'Can one pathologist authorize reports across multiple branches?',
                a: 'Yes. Pathologists can review and digitally sign pending reports across all connected branches from a single centralized authorization queue.',
            },
            {
                q: 'Does OnePath support outsourced tests sent to reference labs?',
                a: 'Yes. You can mark tests for outsourcing, track sample dispatch and report receipt from external reference labs, and include those findings in the patient’s unified report.',
            },
            {
                q: 'Is OnePath suitable for hospital pathology departments?',
                a: 'Yes. With 99.9% cloud uptime, 200+ bi-directional analyzer integrations, barcode accessioning, and fast STAT workflows, OnePath runs reliably for busy hospital labs.',
            },
        ],
        ctaTitle: 'Unify your diagnostic branches & hospital lab on one cloud',
        ctaSubtitle: 'Book a multi-branch walkthrough or start your 7-day trial today.',
    },

    'pathology-lab-ka-software': {
        slug: '/pathology-lab-ka-software',
        breadcrumbName: 'Pathology Lab Ka Software (Hindi/Hinglish)',
        metaTitle: 'Pathology Lab Ka Software | Report Banane, Billing & Price Guide India - OnePath Lab',
        metaDescription:
            'Best pathology lab ka software India me: blood test report banane ka software, lab billing software, barcode & WhatsApp report bhejne ki suvidha ₹499/month se shuru. Free 7-day demo lein.',
        keywords: [
            'pathology lab ka software',
            'pathology software kitne ka hai',
            'pathology report banane ka software',
            'lab billing software India',
            'pathology lab software in Hindi',
            'blood test report software',
            'pathology software demo',
            'sasta pathology lab software',
        ],
        eyebrow: 'Indian Lab Owners ke liye Asaan Guide (Hindi + Hinglish)',
        heroTitle: 'Pathology lab ka software — report, billing aur WhatsApp sab ek jagah',
        heroSubtitle:
            'Agar aap apni lab ke liye fast pathology report banane ka software, lab billing software, ya machine interfacing dhoondh rahe hain, to OnePath Cloud LIS ₹499/month (₹5,999/saal) se shuru hota hai — bina kisi setup fee ke.',
        badges: ['₹499/month (1-Year Plan)', '7 din ka free trial', 'WhatsApp PDF + QR', 'Hindi/English support'],
        metrics: [
            { metric: '₹3,999', label: '6-Month Growth Plan', detail: 'Sirf ₹666/mahina — sabhi features' },
            { metric: '₹5,999', label: '1-Year Pro Plan', detail: 'Sirf ₹499/mahina — sabse popular' },
            { metric: '4 sec', label: 'WhatsApp report delivery', detail: 'Doctor sign ke turant baad PDF' },
            { metric: '200+', label: 'Lab machines supported', detail: 'Sysmex, Mindray, Erba seedha connect' },
        ],
        problemsEyebrow: 'Lab chalane ki rozana ki dikkaton ka solution',
        problemsTitle: 'Word me report type karne aur hisab ki galti se azaadi paayein',
        problemsSubtitle:
            'Chhoti lab ho ya bada diagnostic centre — reception se lekar machine reading aur patient WhatsApp tak sab kuch automatic ho jata hai.',
        problems: [
            {
                keywordFocus: 'pathology report banane ka software',
                problem: 'MS Word ya purane software me slow report typing',
                solution:
                    'CBC, LFT, KFT, Thyroid, Lipid aur Urine ke sabhi normal ranges age aur gender ke hisab se pehle se set rehte hain. Machine se reading seedhe report me aati hai.',
            },
            {
                keywordFocus: 'pathology software kitne ka hai',
                problem: 'Mehnge offline software aur ₹25,000+ AMC kharch',
                solution:
                    'OnePath me koi bada server ya setup charge nahi lagta. 6 mahine ka plan ₹3,999 aur 1 saal ka plan ₹5,999 (₹499/month) hai, jisme unlimited patients aur cloud backup milta hai.',
            },
            {
                keywordFocus: 'lab billing software India',
                problem: 'Cash, UPI, udhari aur doctor commission ka hisab',
                solution:
                    'Har bill par Cash aur UPI alag-alag record hota hai, baki dues (udhari) track rehti hai, aur referring doctor ka commission automatically calculate ho jata hai.',
            },
        ],
        capabilitiesEyebrow: 'OnePath Lab Software me kya-kya milta hai',
        capabilitiesTitle: 'Aapki poori pathology lab ke liye complete cloud system',
        capabilitiesSubtitle:
            'Kisi bhi Windows PC, laptop ya mobile browser par chalayein — internet band hone par bhi machine bridge data save rakhta hai.',
        capabilities: [
            {
                tag: 'Seedha WhatsApp PDF',
                title: 'Patient aur Doctor ko turant WhatsApp report',
                description:
                    'Jaise hi pathologist digital sign approve karte hain, QR code verified PDF report seedhe patient aur doctor ke WhatsApp par pahunch jati hai.',
            },
            {
                tag: 'Machine Interfacing',
                title: 'Sysmex, Mindray, Erba se automatic reading',
                description:
                    'Hematology aur Biochemistry analyzers ko cable/LAN se connect karein — typing error khatam aur technician ke roz 3 ghante bachte hain.',
            },
            {
                tag: 'ABDM & NABL Ready',
                title: 'ABHA ID, Barcode aur Franchise Wallet',
                description:
                    'Tube barcode stickers print karein, ABHA ID banayein, aur collection centres ke liye prepaid deduct-and-print wallet chalayein.',
            },
        ],
        checklistTitle: '7 din ke Free Trial me aapko ye sab milta hai',
        checklistSubtitle: 'Koi credit card ya advance payment nahi — pehle khud chala kar dekhein.',
        checklistItems: [
            'Unlimited patient registration, GST billing aur Cash/UPI hisab',
            'Pre-loaded test rates & normal ranges + aapke lab letterhead par PDF',
            'WhatsApp par automatic report aur payment receipt delivery',
            'Barcode label printing aur referring doctor commission reports',
            'Purane software/Excel se free data transfer 24 ghante ke andar',
            'Phone aur WhatsApp par Hindi aur English dono me support (+91 9045757272)',
        ],
        relatedTitle: 'Aage check karne ke liye zaroori links',
        relatedLinks: [
            {
                label: 'Pricing & Plans dekhein (₹3,999 / ₹5,999)',
                href: '/pricing',
                note: '6-Month, 1-Year aur Enterprise plan ki poori comparison',
            },
            {
                label: '7-Day Free Trial shuru karein',
                href: '/trial',
                note: '30 second me account banayein — zero setup fee',
            },
            {
                label: 'Small Lab Software details (English)',
                href: '/small-lab-software',
                note: 'Single-doctor aur independent diagnostic centres ke liye',
            },
            {
                label: 'Machine Interfacing list (200+ Analyzers)',
                href: '/machine-interfacing',
                note: 'Dekhein kaun-kaun se CBC aur Biochemistry analyzers connect hote hain',
            },
        ],
        faqEyebrow: 'Aksar pooche jane wale sawal (FAQ)',
        faqTitle: 'Pathology lab software ke bare me common sawal',
        faqs: [
            {
                q: 'Pathology software kitne ka hai? (OnePath Lab Price)',
                a: 'OnePath Lab ka 6 mahine ka plan ₹3,999 (₹666/month) aur 1 saal ka plan ₹5,999 (₹499/month) hai. Isme zero setup fee hai aur unlimited patients, billing, barcode, ABDM aur machine interfacing shamil hai.',
            },
            {
                q: 'Kya ye chhoti pathology lab me normal Windows PC par chal jayega?',
                a: 'Haan, bilkul. Ye cloud software hai jo kisi bhi normal Windows 10/11 PC, laptop ya tablet ke Chrome browser par fast chalta hai. Alag se mehnge server ki zaroorat nahi hoti.',
            },
            {
                q: 'Kya isme blood test report banane aur WhatsApp par bhejne ki suvidha hai?',
                a: 'Haan. Aap apne lab ke letterhead, doctor digital signature aur QR code ke sath PDF report bana sakte hain aur 1 click me patient aur doctor ke WhatsApp par bhej sakte hain.',
            },
            {
                q: 'Kya demo ya free trial ke liye koi charge lagta hai?',
                a: 'Nahi. Aap 7 din ka poora free trial bina kisi credit card ya setup fee ke le sakte hain, aur hamari team phone/AnyDesk par poora setup kara degi.',
            },
        ],
        ctaTitle: 'Apni lab ke liye 7 din ka Free Trial aaj hi shuru karein',
        ctaSubtitle: 'Hamari team Hindi aur English me aapka test master, letterhead aur analyzer setup kara degi.',
    },
}
