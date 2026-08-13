import Layout from '../components/Layout'
import PageHero from '../components/PageHero'
import { Container, SectionHeading, Reveal } from '../components/ui'
import AttributionStrip from '../components/AttributionStrip'
import FeatureCard from '../components/FeatureCard'
import CTASection from '../components/CTASection'
import { useSeo } from '../hooks/useSeo'
import { dentalFunnel } from '../lib/data'

const dentalFeatures = [
  { title: 'Treatment-level attribution', description: 'See which campaigns bring implant, ortho and cosmetic cases specifically, not just "leads".' },
  { title: 'Consult-to-treatment tracking', description: 'Track the gap between a booked consult and an accepted treatment plan.' },
  { title: 'High-value case recovery', description: 'Flag high-ticket leads — implants, aligners — that stalled after the first consult.' },
  { title: 'Multi-chair scheduling signal', description: 'Understand which sources fill chair time versus which sources produce no-shows.' },
]

export default function Dental() {
  useSeo({
    title: 'Attribera for Dental Clinics — Dental Marketing ROI',
    description:
      'Know which campaigns bring dental patients, not just leads. Attribera connects Google Ads, Meta Ads and your website to appointments, patients and treatment revenue.',
    path: '/solutions/dental',
  })

  return (
    <Layout>
      <PageHero
        eyebrow="For Dental Clinics"
        title="Know Which Campaigns Are Actually Bringing Dental Patients."
        description="Implants, root canals, aligners and cosmetic dentistry all have different acquisition costs and different lifetime value. Attribera shows you which campaigns produce which cases."
      >
        <Reveal delay={150} className="mt-10">
          <AttributionStrip stages={dentalFunnel} />
        </Reveal>
      </PageHero>

      <section className="border-b border-[var(--color-line)]">
        <Container className="py-16 md:py-20">
          <SectionHeading
            eyebrow="Built for Dental"
            title="Every Case Type Behaves Differently. Your Data Should Reflect That."
            description="A ₹500 whitening lead and a ₹80,000 implant lead should never be measured the same way. Attribera tracks them separately, from click to treatment."
          />
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {dentalFeatures.map((f, i) => (
              <FeatureCard key={f.title} title={f.title} description={f.description} index={i} />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-[var(--color-line)] bg-[var(--color-paper-dim)]">
        <Container className="py-16 md:py-20">
          <SectionHeading
            eyebrow="Example"
            title="₹40,000 in Spend, Traced to ₹3.6L in Treatment Revenue."
            description="A single-location dental clinic running Google Ads and Meta Ads for implants and aligners."
          />
          <Reveal className="mt-10">
            <AttributionStrip stages={dentalFunnel} />
          </Reveal>
        </Container>
      </section>

      <CTASection
        eyebrow="Book a Demo"
        title="See Your Dental Clinic's Funnel, Not a Generic One."
        description="Bring your Google Ads and Meta Ads accounts — we'll show you what Attribera surfaces on your own data."
      />
    </Layout>
  )
}
