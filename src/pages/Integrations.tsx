import Layout from '../components/Layout'
import PageHero from '../components/PageHero'
import { Container, SectionHeading } from '../components/ui'
import IntegrationCard from '../components/IntegrationCard'
import CTASection from '../components/CTASection'
import { useSeo } from '../hooks/useSeo'
import { integrationsPhase1, integrationsPhase2 } from '../lib/data'

export default function Integrations() {
  useSeo({
    title: 'Integrations — Attribera',
    description: 'See which marketing, capture and clinic systems connect to Attribera today, and what is planned next.',
    path: '/integrations',
  })

  return (
    <Layout>
      <PageHero
        eyebrow="Integrations"
        title="Connects to the Systems You Already Run."
        description="Attribera is built to sit alongside your existing marketing and clinic tools. Phase 1 integrations are live. Phase 2 integrations are planned and clearly labeled as such."
      />

      <section className="border-b border-[var(--color-line)]">
        <Container className="py-16 md:py-20">
          <SectionHeading eyebrow="Phase 1 — Available Now" title="Marketing & Capture Integrations." />
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {integrationsPhase1.map((i) => (
              <IntegrationCard key={i.name} name={i.name} category={i.category} live />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-[var(--color-line)] bg-[var(--color-paper-dim)]">
        <Container className="py-16 md:py-20">
          <SectionHeading
            eyebrow="Phase 2 — Planned"
            title="Operations & Revenue Integrations."
            description="These integrations are on our roadmap and not yet live. We label planned integrations clearly so you always know what Attribera can do today."
          />
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {integrationsPhase2.map((i) => (
              <IntegrationCard key={i.name} name={i.name} category={i.category} live={false} />
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        eyebrow="Don't See Your System?"
        title="Tell Us What You're Using — We're Prioritizing the Roadmap Now."
        ctaLabel="Talk to Us"
      />
    </Layout>
  )
}
