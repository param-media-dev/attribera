import Layout from '../components/Layout'
import PageHero from '../components/PageHero'
import { Container, SectionHeading, Reveal } from '../components/ui'
import FunnelFlow from '../components/FunnelFlow'
import DashboardPreview from '../components/DashboardPreview'
import FeatureCard from '../components/FeatureCard'
import AIInsightCard from '../components/AIInsightCard'
import IntegrationCard from '../components/IntegrationCard'
import CTASection from '../components/CTASection'
import { useSeo } from '../hooks/useSeo'
import { features, aiInsights, integrationsPhase1 } from '../lib/data'

const modules = [
  { name: 'Overview', description: 'Spend, leads, appointments, patients, revenue and ROI on one screen.' },
  { name: 'Leads', description: 'Every lead with its source, status, and full contact history.' },
  { name: 'Campaigns', description: 'Performance by campaign, ad set and keyword, tied to real outcomes.' },
  { name: 'Attribution', description: 'The full path from first touch to treatment, for every patient.' },
  { name: 'Revenue', description: 'Treatment revenue broken down by source, campaign and clinician.' },
  { name: 'Follow-ups', description: 'Leads and appointments that need action, ranked by value.' },
  { name: 'Reports', description: 'Scheduled summaries for owners, managers and marketing partners.' },
  { name: 'Integrations', description: 'Connected marketing and business systems, and their sync status.' },
]

export default function Product() {
  useSeo({
    title: 'Product — Attribera',
    description:
      'A closer look at the Attribera platform: marketing attribution, lead intelligence, revenue attribution and campaign ROI for healthcare businesses.',
    path: '/product',
  })

  return (
    <Layout>
      <PageHero
        eyebrow="Product"
        title="One Platform, From Ad Click to Treatment Revenue."
        description="Attribera is the intelligence layer that sits between your marketing and your clinic's revenue — connecting the two records you already have, but have never been able to see together."
      />

      <section className="border-b border-[var(--color-line)]">
        <Container className="py-16 md:py-20">
          <SectionHeading eyebrow="How It Works" title="The Journey Attribera Tracks." />
          <div className="mt-10">
            <FunnelFlow />
          </div>
        </Container>
      </section>

      <section className="border-b border-[var(--color-line)] bg-[var(--color-paper-dim)]">
        <Container className="py-16 md:py-20">
          <SectionHeading eyebrow="Inside the Platform" title="Nine Modules, One Record of the Truth." />
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {modules.map((m, i) => (
              <FeatureCard key={m.name} title={m.name} description={m.description} index={i} />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-[var(--color-line)]">
        <Container className="py-16 md:py-20">
          <SectionHeading eyebrow="The Dashboard" title="A Realistic Look at the Overview Screen." />
          <div className="mt-10">
            <DashboardPreview />
          </div>
        </Container>
      </section>

      <section className="border-b border-[var(--color-line)] bg-[var(--color-paper-dim)]">
        <Container className="py-16 md:py-20">
          <SectionHeading eyebrow="Capabilities" title="What Attribera Does." />
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <FeatureCard key={f.title} title={f.title} description={f.description} index={i} />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-[var(--color-line)]">
        <Container className="py-16 md:py-20">
          <SectionHeading eyebrow="AI, In Its Place" title="AI That Explains, Not Decides." />
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {aiInsights.map((text, i) => (
              <AIInsightCard key={text} text={text} index={i} />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-[var(--color-line)] bg-[var(--color-paper-dim)]">
        <Container className="py-16 md:py-20">
          <SectionHeading eyebrow="Connected Systems" title="Works Alongside What You Already Run." />
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {integrationsPhase1.map((i) => (
              <IntegrationCard key={i.name} name={i.name} category={i.category} live />
            ))}
          </div>
          <Reveal className="mt-4 text-[0.85rem] text-[var(--color-ink-faint)]">
            See the full integration roadmap on the <a href="/integrations" className="underline decoration-[var(--color-line-strong)] underline-offset-4 hover:text-[var(--color-signal-ink)]">Integrations page</a>.
          </Reveal>
        </Container>
      </section>

      <CTASection eyebrow="See It On Your Data" title="Ready to See Your Own Funnel?" ctaLabel="Book Your Attribera Demo" />
    </Layout>
  )
}
