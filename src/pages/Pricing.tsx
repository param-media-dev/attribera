import { useState } from 'react'
import Layout from '../components/Layout'
import PageHero from '../components/PageHero'
import { Container, SectionHeading, Reveal } from '../components/ui'
import PricingCard from '../components/PricingCard'
import FAQ from '../components/FAQ'
import CTASection from '../components/CTASection'
import { useSeo } from '../hooks/useSeo'
import { pricingPlans, faqs } from '../lib/data'

const pricingFaqs = faqs.filter((f) => ['What is Attribera?', 'Is Attribera a CRM?', 'Is patient data secure?'].includes(f.q))

export default function Pricing() {
  const [yearly, setYearly] = useState(false)

  useSeo({
    title: 'Pricing — Attribera',
    description: 'Attribera pricing for clinics of every size — Starter, Growth, Pro and Enterprise plans for healthcare revenue intelligence.',
    path: '/pricing',
  })

  return (
    <Layout>
      <PageHero
        eyebrow="Pricing"
        title="Straightforward Plans, Built for Clinic Budgets."
        description="Every plan includes marketing attribution and a live dashboard. Higher tiers add lead recovery, multi-location support and custom reporting."
      >
        <Reveal delay={120} className="mt-8 inline-flex items-center gap-3 border border-[var(--color-line)] p-1">
          <button
            onClick={() => setYearly(false)}
            className={`px-4 py-2 text-[0.85rem] font-medium transition-colors ${!yearly ? 'bg-[var(--color-ink)] text-[var(--color-paper)]' : 'text-[var(--color-ink-dim)]'}`}
          >
            Monthly
          </button>
          <button
            onClick={() => setYearly(true)}
            className={`px-4 py-2 text-[0.85rem] font-medium transition-colors ${yearly ? 'bg-[var(--color-ink)] text-[var(--color-paper)]' : 'text-[var(--color-ink-dim)]'}`}
          >
            Yearly
          </button>
        </Reveal>
        {yearly && (
          <p className="mt-3 text-[0.82rem] text-[var(--color-ink-faint)]">
            Annual billing available — contact sales for your organization's annual rate.
          </p>
        )}
      </PageHero>

      <section className="border-b border-[var(--color-line)]">
        <Container className="py-16 md:py-20">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {pricingPlans.map((plan) => (
              <PricingCard key={plan.name} plan={plan} />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-[var(--color-line)] bg-[var(--color-paper-dim)]">
        <Container className="py-16 md:py-20">
          <SectionHeading eyebrow="Pricing FAQ" title="Questions About Plans and Data." />
          <div className="mt-10 max-w-3xl">
            <FAQ items={pricingFaqs} />
          </div>
        </Container>
      </section>

      <CTASection eyebrow="Not Sure Which Plan?" title="Talk to Us — We'll Recommend a Plan Based on Your Volume." ctaLabel="Talk to Sales" />
    </Layout>
  )
}
