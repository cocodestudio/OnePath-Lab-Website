import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { PageHero } from '../components/PagePrimitives'
import { ShieldCheck, Lock, Eye, Server, AlertCircle, Scale, UserCheck, FileText, Clock } from 'lucide-react'

const sections = [
    {
        icon: <Eye size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: '1. Information we collect',
        content: [
            { head: 'Account & lab registration information', body: 'When your diagnostic laboratory signs up, we collect the lab administrator’s name, email address, mobile phone number, lab business name, clinical establishment address, and billing details required to establish and maintain your cloud LIS tenant.' },
            { head: 'Patient health & clinical data (lab-entered)', body: 'Demographics and diagnostic information entered by your laboratory staff — including patient names, age, gender, contact phone numbers, test requests, sample collection timestamps, and pathology test results. This data is the exclusive property of your laboratory and patient. OnePath Lab acts strictly as a Data Processor under Indian law.' },
            { head: 'Government & health identifiers', body: 'Where opted by the patient and lab, ABHA numbers, ABHA PHR addresses, and transactional verification tokens under the Ayushman Bharat Digital Mission (ABDM). We adhere to National Health Authority (NHA) security guidelines for all health identifier sync.' },
            { head: 'Usage, telemetry & security audit logs', body: 'System activity logs (page navigations, feature usage, user login events, and diagnostic print/dispatch events) to maintain data integrity, security auditing, and fraud prevention.' },
        ],
    },
    {
        icon: <Scale size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: '2. Statutory compliance with DPDP Act (2026–2027)',
        content: [
            { head: 'Statutory roles: Data Processor vs. Data Fiduciary', body: 'Under India’s Digital Personal Data Protection (DPDP) Act, your diagnostic laboratory operates as the Data Fiduciary determining the purpose and lawful basis for collecting patient clinical data. OnePath Lab operates strictly as a Data Processor, acting on your laboratory’s documented instructions.' },
            { head: 'Purpose limitation & data minimization', body: 'Personal and clinical health data is processed solely for generating diagnostic reports, transmitting results to patients, managing lab finances, and facilitating clinical care.' },
            { head: 'Protection of children’s & minor data (Section 9)', body: 'Diagnostic records of patients under 18 years of age are processed only with verifiable parental or legal guardian consent obtained by the testing laboratory. OnePath Lab never undertakes behavioral tracking, profiling, or targeted advertising directed at minors.' },
            { head: 'Ayushman Bharat (ABDM) consent architecture', body: 'For laboratories participating in ABDM Milestone 1 (M1), digital health records are linked and shared with patient health lockers strictly via explicit token-based consent granted through government-approved channels.' },
        ],
    },
    {
        icon: <Server size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: '3. How we use your data',
        content: [
            { head: 'Diagnostic service delivery', body: 'To generate automated, pathologist-verified diagnostic reports, synchronize bi-directional analyzer machine data, deliver WhatsApp/SMS reports to patients on your behalf, and provide the LIS workflow.' },
            { head: 'AI clinical decision support', body: 'De-identified, non-traceable aggregate statistical data may be used only with explicit opt-in consent under clinical de-identification protocols.' },
            { head: 'Billing, invoicing & settlements', body: 'Managing subscription billing, generating GST-compliant tax invoices, and processing payments via PayU India and licensed banking gateways. Card credentials are never stored on our application servers.' },
            { head: 'Laboratory support & onboarding', body: 'To diagnose technical issues, configure analyzer bridges, and deliver onboarding and machine interfacing support to your lab staff.' },
        ],
    },
    {
        icon: <Lock size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: '4. Data security, encryption & sovereignty',
        content: [
            { head: 'Encryption in transit & at rest', body: 'All data exchanged between your browser and our cloud servers is protected with TLS 1.3 encryption. Patient records and medical databases are stored using AES-256 encryption at rest.' },
            { head: 'Sovereign Indian cloud infrastructure', body: 'Hosted entirely on ISO 27001, SOC 2 Type II certified cloud infrastructure located in the AWS Asia Pacific (Mumbai) region. Personal health data strictly resides within India.' },
            { head: 'Granular role-based access control (RBAC)', body: 'Enforces strict permission tiers ensuring phlebotomists, receptionists, technicians, and consulting pathologists access only the records required for their assigned role.' },
            { head: 'Automated backups & disaster recovery', body: 'Automated snapshots every 4 hours with encrypted 30-day multi-zone replication to preserve clinical continuity.' },
        ],
    },
    {
        icon: <AlertCircle size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: '5. Data sharing & third-party processors',
        content: [
            { head: 'WhatsApp & telecommunication providers', body: 'Official Meta WhatsApp Cloud API gateways receive only the verified recipient phone number and encrypted diagnostic report link to fulfill delivery under Data Processing Agreements (DPAs).' },
            { head: 'Zero commercial data selling or renting', body: 'We never sell, rent, monetize, or trade patient health records, laboratory financials, or contact details to third parties.' },
            { head: 'Statutory law enforcement disclosures', body: 'We may disclose data only if legally required under valid orders from Indian judicial courts or competent public health authorities, with prompt notification to the laboratory unless prohibited by law.' },
        ],
    },
    {
        icon: <UserCheck size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: '6. Data principal rights & medical record retention',
        content: [
            { head: 'Statutory medical retention vs. right to erasure', body: 'Under the Clinical Establishments Act and National Medical Commission (NMC) regulations, diagnostic investigation records must be maintained for mandatory medical retention periods (typically minimum 3 years). Non-clinical data and inactive account details can be erased upon written request under the DPDP Act.' },
            { head: 'Right to access & data portability', body: 'Authorized lab administrators can export full clinical histories, patient master lists, test catalogs, and financial ledgers in CSV and PDF formats anytime from Settings > Data Export.' },
            { head: 'Right to rectification & correction', body: 'Inaccurate patient demographics or test parameters can be rectified directly through authorized lab workflows, with revisions logged in immutable audit history.' },
            { head: 'Right to withdraw consent & nominate', body: 'Patients retain the statutory right to withdraw consent for non-essential communications and nominate an individual to exercise their rights under the Act.' },
        ],
    },
    {
        icon: <FileText size={18} strokeWidth={1.5} aria-hidden="true" />,
        title: '7. Advertising, cookies & third-party vendors (Google AdSense)',
        content: [
            { head: 'Third-party advertising & cookies', body: 'Third-party vendors, including Google, use cookies to serve ads based on a user’s prior visits to this or other websites.' },
            { head: 'Personalized advertising opt-out', body: 'Users may opt out of personalized advertising by visiting Google Ads Settings (https://www.google.com/settings/ads) or www.aboutads.info.' },
            { head: 'Zero patient clinical data sharing', body: 'Diagnostic test parameters, medical reports, and protected health information (PHI) are strictly isolated and never shared with advertising partners or ad networks.' },
        ],
    },
]

export default function PrivacyPolicy() {
    return (
        <>
            <Navbar />
            <main id="main-content" tabIndex={-1} style={{ background: 'var(--bg-page)', minHeight: '100vh' }}>
                <PageHero
                    eyebrow="Last updated: June 2026"
                    title="Privacy policy"
                    subtitle="How OnePath Lab handles your laboratory operational data and patient clinical records under Indian law."
                    badges={['NABL compliant', 'DPDP Act aligned', 'ISO 27001 infrastructure']}
                />

                <section className="section-band-white" style={{ paddingTop: 48 }}>
                    <div className="site-container" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                        {/* Commitment Summary */}
                        <div className="surface-card" style={{ background: 'var(--accent-tint)', borderColor: 'rgba(14, 138, 126, 0.24)' }}>
                            <h2 style={{ fontSize: 17, fontWeight: 500, color: 'var(--accent-ink)', marginBottom: 8 }}>
                                Our commitment to data stewardship
                            </h2>
                            <p style={{ fontSize: 14.5, color: 'var(--text-primary)', lineHeight: 1.7, margin: 0 }}>
                                At OnePath Lab, we process two categories of data: your lab’s operational records (staff, tests, billing) and your patients’ clinical health records. This document explains plainly what we collect, why we collect it, and how we isolate it.
                            </p>
                        </div>

                        {/* Policy Sections */}
                        <div className="legal-sections-grid">
                        {sections.map((s) => (
                            <article key={s.title} className="surface-card" style={{ padding: 0, overflow: 'hidden' }}>
                                <div style={{
                                    padding: '20px 24px',
                                    borderBottom: '1px solid var(--border-hairline)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 12,
                                    background: 'var(--bg-page)',
                                }}>
                                    <span style={{
                                        width: 34,
                                        height: 34,
                                        borderRadius: 8,
                                        background: 'var(--bg-surface)',
                                        border: '1px solid var(--border-hairline)',
                                        color: 'var(--brand-navy)',
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexShrink: 0,
                                    }}>
                                        {s.icon}
                                    </span>
                                    <h2 style={{ fontSize: 18, fontWeight: 500, color: 'var(--text-primary)' }}>{s.title}</h2>
                                </div>

                                <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
                                    {s.content.map((c) => (
                                        <div key={c.head} style={{ paddingLeft: 16, borderLeft: '2px solid var(--border-strong)' }}>
                                            <h3 style={{ fontSize: 14.5, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 4 }}>{c.head}</h3>
                                            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7, margin: 0 }}>{c.body}</p>
                                        </div>
                                    ))}
                                </div>
                            </article>
                        ))}
                        </div>

                        {/* Grievance Redressal Officer */}
                        <div className="surface-card" style={{ borderColor: 'var(--brand-navy)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                                <span style={{
                                    width: 36,
                                    height: 36,
                                    borderRadius: 8,
                                    background: 'var(--bg-raised)',
                                    color: 'var(--brand-navy)',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexShrink: 0,
                                }}>
                                    <ShieldCheck size={18} strokeWidth={1.5} aria-hidden="true" />
                                </span>
                                <div>
                                    <h2 style={{ fontSize: 18, fontWeight: 500, color: 'var(--text-primary)' }}>
                                        Statutory Grievance Redressal Officer (DPDP Act, 2023)
                                    </h2>
                                    <div style={{ fontSize: 13, color: 'var(--accent-ink)', fontWeight: 500 }}>
                                        Dedicated data protection &amp; redressal desk for India
                                    </div>
                                </div>
                            </div>

                            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 20 }}>
                                Under Sections 11, 13 &amp; 14 of the Digital Personal Data Protection (DPDP) Act, you or your patients may contact our Grievance &amp; Data Protection Officer regarding data access, correction, erasure, or withdrawal requests.
                            </p>

                            <div className="grievance-grid">
                                <div>
                                    <div className="grievance-label">Officer name</div>
                                    <div className="grievance-val">Mr. Moh Abuzar</div>
                                    <div className="grievance-sub">Grievance &amp; Data Protection Officer</div>
                                </div>
                                <div>
                                    <div className="grievance-label">Direct contact</div>
                                    <a href="mailto:support@onepathlab.com" style={{ display: 'block', fontSize: 14, fontWeight: 500, color: 'var(--accent-ink)', textDecoration: 'none', marginBottom: 2 }}>
                                        support@onepathlab.com
                                    </a>
                                    <a href="tel:+919045757272" className="tabular-nums" style={{ fontSize: 13.5, color: 'var(--text-primary)', textDecoration: 'none' }}>
                                        +91 90457 57272
                                    </a>
                                </div>
                                <div>
                                    <div className="grievance-label">Office address</div>
                                    <div className="grievance-sub" style={{ color: 'var(--text-primary)' }}>
                                        Street No 04, Tibba Road, Mayapuri Chowk, Ludhiana, Punjab 141007, India
                                    </div>
                                </div>
                            </div>

                            <div style={{
                                marginTop: 16,
                                padding: 16,
                                background: 'var(--bg-page)',
                                borderRadius: 10,
                                border: '1px solid var(--border-hairline)',
                                fontSize: 13.5,
                                color: 'var(--text-secondary)',
                                lineHeight: 1.65,
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 6 }}>
                                    <Clock size={15} strokeWidth={1.5} aria-hidden="true" />
                                    <span>Statutory redressal SLA</span>
                                </div>
                                <div>• Acknowledgment ticket issued within 72 hours of written receipt.</div>
                                <div>• Investigation and final resolution delivered within 15 business days.</div>
                                <div>• Appellate recourse: Data Principals may escalate unresolved matters to the Data Protection Board of India (DPBI).</div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />

            <style>{`
                .legal-sections-grid {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 20px;
                    align-items: start;
                }
                @media (max-width: 920px) {
                    .legal-sections-grid {
                        grid-template-columns: 1fr;
                    }
                }
                .grievance-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
                    gap: 16px;
                    padding: 16px 20px;
                    background: var(--bg-page);
                    border-radius: 10px;
                    border: 1px solid var(--border-hairline);
                }
                .grievance-label {
                    font-size: 12px;
                    color: var(--text-muted);
                    margin-bottom: 4px;
                }
                .grievance-val {
                    font-size: 14.5px;
                    font-weight: 500;
                    color: var(--text-primary);
                    margin-bottom: 2px;
                }
                .grievance-sub {
                    font-size: 13px;
                    color: var(--text-secondary);
                    line-height: 1.5;
                }
            `}</style>
        </>
    )
}
