import { fmtLakh, fmtMultiplier, fmtNumber, fmtRupee } from './format'
import type { StripStage } from '../components/AttributionStrip'

export const heroFunnel: StripStage[] = [
  { value: 142000, format: fmtRupee, label: 'Marketing Spend' },
  { value: 428, format: fmtNumber, label: 'Leads' },
  { value: 217, format: fmtNumber, label: 'Appointments' },
  { value: 143, format: fmtNumber, label: 'Patients', tone: 'signal' },
  { value: 128, format: fmtLakh, label: 'Revenue', tone: 'revenue' },
  { value: 90, format: fmtMultiplier, label: 'Marketing ROI', tone: 'revenue' },
]

export const dentalFunnel: StripStage[] = [
  { value: 40000, format: fmtRupee, label: 'Spend' },
  { value: 80, format: fmtNumber, label: 'Leads' },
  { value: 35, format: fmtNumber, label: 'Appointments' },
  { value: 18, format: fmtNumber, label: 'Patients', tone: 'signal' },
  { value: 36, format: fmtLakh, label: 'Revenue', tone: 'revenue' },
  { value: 90, format: fmtMultiplier, label: 'ROAS', tone: 'revenue' },
]

export const dermFunnel: StripStage[] = [
  { value: 65000, format: fmtRupee, label: 'Spend' },
  { value: 156, format: fmtNumber, label: 'Leads' },
  { value: 71, format: fmtNumber, label: 'Consults' },
  { value: 44, format: fmtNumber, label: 'Patients', tone: 'signal' },
  { value: 91, format: fmtLakh, label: 'Revenue', tone: 'revenue' },
  { value: 140, format: fmtMultiplier, label: 'ROAS', tone: 'revenue' },
]

export const dashboardKpis = [
  { label: 'Marketing Spend', value: '₹1,42,000', sub: 'Aug 1 – Aug 31' },
  { label: 'Leads', value: '428', sub: '+12% vs last month' },
  { label: 'Appointments', value: '217', sub: '50.7% of leads' },
  { label: 'Completed Visits', value: '184', sub: '84.8% show rate' },
  { label: 'New Patients', value: '143', sub: '65.9% of leads' },
  { label: 'Treatment Revenue', value: '₹12.8L', sub: '+18% vs last month' },
  { label: 'Patient Acquisition Cost', value: '₹993', sub: 'per new patient' },
  { label: 'Marketing ROI', value: '9.0×', sub: 'revenue / spend' },
]

export const revenueBySource = [
  { name: 'Google Ads', value: 620000, color: 'var(--color-signal)' },
  { name: 'Meta Ads', value: 310000, color: 'var(--color-revenue)' },
  { name: 'SEO', value: 240000, color: 'var(--color-amber)' },
  { name: 'Other', value: 110000, color: 'var(--color-ink-faint)' },
]

export const attentionItems = [
  { level: 'high', text: '24 high-value leads not contacted', meta: 'over 24 hours old' },
  { level: 'mid', text: '17 appointments requiring follow-up', meta: 'no confirmation logged' },
  { level: 'mid', text: '11 no-shows this week', meta: 'eligible for recovery outreach' },
  { level: 'low', text: '₹2.7L estimated pipeline without recent activity', meta: 'last touch over 5 days ago' },
] as const

export const features = [
  {
    title: 'Marketing Attribution',
    description: 'Connect marketing campaigns to actual patient outcomes, not just click and form-fill counts.',
  },
  {
    title: 'Lead Intelligence',
    description: 'Understand every lead from first click to conversion, with a full record of what happened in between.',
  },
  {
    title: 'Revenue Attribution',
    description: 'Connect treatment revenue back to the marketing source and campaign that produced the patient.',
  },
  {
    title: 'Campaign ROI',
    description: 'See which campaigns produce valuable patients instead of cheap, low-intent leads.',
  },
  {
    title: 'Lead Recovery',
    description: 'Identify valuable leads that were never contacted, never followed up, or never booked.',
  },
  {
    title: 'Marketing Intelligence',
    description: 'Turn fragmented data spread across ad platforms and clinic tools into clear business decisions.',
  },
]

export const aiInsights = [
  'Google generated fewer leads than Meta this week, but produced 2.4× more treatment revenue.',
  'This lead appears highly interested but has not booked an appointment in 3 days.',
  'Campaign A is producing higher-value patients than Campaign B, at a similar cost per lead.',
  '24 high-value leads require follow-up before their intent window closes.',
]

export const integrationsPhase1 = [
  { name: 'Google Ads', category: 'Marketing' },
  { name: 'Meta Lead Ads', category: 'Marketing' },
  { name: 'Google Analytics', category: 'Analytics' },
  { name: 'Website Forms', category: 'Capture' },
  { name: 'UTM Tracking', category: 'Capture' },
  { name: 'CSV Import', category: 'Data' },
  { name: 'Webhooks', category: 'Data' },
  { name: 'WhatsApp Provider', category: 'Capture' },
]

export const integrationsPhase2 = [
  { name: 'Call Tracking', category: 'Capture' },
  { name: 'Clinic Management Systems', category: 'Operations' },
  { name: 'Appointment Systems', category: 'Operations' },
  { name: 'Payment Systems', category: 'Revenue' },
  { name: 'Accounting Software', category: 'Revenue' },
]

export const industries = [
  {
    slug: 'dental',
    name: 'Dental Clinics',
    headline: 'Know Which Campaigns Are Actually Bringing Dental Patients.',
    treatments: ['Implants', 'Root canal', 'Braces & aligners', 'Cosmetic dentistry'],
    funnel: dentalFunnel,
  },
  {
    slug: 'dermatology',
    name: 'Dermatology & Aesthetic Clinics',
    headline: 'Measure Marketing by Treatment Revenue — Not Lead Volume.',
    treatments: ['Hair transplant', 'Laser treatment', 'Acne treatment', 'Cosmetic procedures'],
    funnel: dermFunnel,
  },
]

export const agencyClients = [
  { name: 'Client 1', category: 'Dental', spend: '₹1.1L', leads: 214, patients: 61, revenue: '₹5.4L', roi: '4.9×' },
  { name: 'Client 2', category: 'Dermatology', spend: '₹1.8L', leads: 302, patients: 89, revenue: '₹9.1L', roi: '5.1×' },
  { name: 'Client 3', category: 'Aesthetic', spend: '₹0.9L', leads: 168, patients: 47, revenue: '₹6.2L', roi: '6.9×' },
  { name: 'Client 4', category: 'Physiotherapy', spend: '₹0.6L', leads: 121, patients: 52, revenue: '₹3.8L', roi: '6.3×' },
]

export const pricingPlans = [
  {
    name: 'Starter',
    price: '₹4,999',
    period: '/month',
    description: 'For small, single-location clinics getting started with attribution.',
    features: ['1 location', 'Basic attribution', 'Lead tracking', 'Google integration', 'Meta integration', 'Dashboard'],
    cta: 'Start with Starter',
    highlight: false,
  },
  {
    name: 'Growth',
    price: '₹9,999',
    period: '/month',
    description: 'For growing clinics that need lead recovery and campaign-level ROI.',
    features: [
      'Everything in Starter',
      'Multiple users',
      'Advanced attribution',
      'Lead recovery',
      'Campaign ROI',
      'Automated reports',
      'WhatsApp integration',
    ],
    cta: 'Choose Growth',
    highlight: true,
  },
  {
    name: 'Pro',
    price: '₹19,999',
    period: '/month',
    description: 'For larger clinics and multi-location groups with custom reporting needs.',
    features: [
      'Everything in Growth',
      'Multiple locations',
      'Advanced reporting',
      'API access',
      'Custom integrations',
      'Priority support',
    ],
    cta: 'Choose Pro',
    highlight: false,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For hospital groups, multi-location networks and healthcare marketing agencies.',
    features: ['Everything in Pro', 'Dedicated onboarding', 'Custom SLAs', 'Multi-brand agency view', 'Volume pricing'],
    cta: 'Talk to Sales',
    highlight: false,
  },
]

export const faqs = [
  {
    q: 'What is Attribera?',
    a: 'Attribera is a healthcare revenue intelligence platform that connects marketing activity with leads, appointments, patients and revenue, so you can see which campaigns actually produce paying patients.',
  },
  {
    q: 'Is Attribera a CRM?',
    a: 'No. Attribera is not intended to replace a CRM, EMR, EHR or clinic management system. It acts as the marketing intelligence and revenue attribution layer that sits alongside the tools you already use.',
  },
  {
    q: 'Does Attribera replace our clinic software?',
    a: 'No. Attribera is designed to work with your existing clinic management, appointment and billing systems, not replace them.',
  },
  {
    q: 'Can Attribera track Google Ads?',
    a: 'Yes. Google Ads is part of the Phase 1 integration set, along with Google Analytics and UTM tracking.',
  },
  {
    q: 'Can Attribera track Meta leads?',
    a: 'Yes. Meta Lead Ads is a Phase 1 integration, so form-fill leads from Facebook and Instagram flow directly into Attribera.',
  },
  {
    q: 'Can Attribera track revenue?',
    a: 'Yes. Treatment revenue can be connected back to the acquisition source and campaign that produced each patient, enabling true ROI reporting.',
  },
  {
    q: 'Does Attribera diagnose patients or provide medical advice?',
    a: 'No. Attribera has no clinical function. It does not diagnose, treat, or provide medical guidance of any kind.',
  },
  {
    q: 'Does Attribera replace doctors or clinical staff?',
    a: 'No. Attribera supports marketing and business decisions. Clinical decisions remain entirely with your doctors and staff.',
  },
  {
    q: 'Is patient data secure?',
    a: 'Attribera is built around data minimisation, encryption in transit and at rest, role-based access, authentication and audit logging. We recommend clinics review healthcare data-privacy obligations with qualified legal counsel before connecting any patient-identifying data.',
  },
]

export const whyAttribera = [
  { title: 'Healthcare-specific', description: 'Built around the way patients actually move through a clinic, not a generic sales pipeline.' },
  { title: 'Revenue-focused', description: 'Measures marketing by treatment revenue and patient value, not clicks or vanity conversion rates.' },
  { title: 'Easy to install', description: 'Connects to the marketing and business systems you already run — no new hardware, no rip-and-replace.' },
  { title: 'Works with existing software', description: 'Sits alongside your clinic management system instead of asking you to migrate off it.' },
  { title: 'Action-oriented', description: 'Instead of "conversion rate: 14%", Attribera says "42 valuable leads need follow-up."' },
  { title: 'AI-assisted', description: 'AI explains what the data means. It does not replace your team\'s judgment or decisions.' },
]
