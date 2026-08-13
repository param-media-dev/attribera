import { ArrowRight, Play } from 'lucide-react'
import Layout from '../components/Layout'
import { Container, SectionHeading, LinkButton, Reveal, Eyebrow, Divider } from '../components/ui'
import AttributionStrip from '../components/AttributionStrip'
import ProblemDiagram from '../components/ProblemDiagram'
import FunnelFlow from '../components/FunnelFlow'
import DashboardPreview from '../components/DashboardPreview'
import FeatureCard from '../components/FeatureCard'
import BeforeAfter from '../components/BeforeAfter'
import LeadRecoveryPanel from '../components/LeadRecoveryPanel'
import AIInsightCard from '../components/AIInsightCard'
import IndustryCard from '../components/IndustryCard'
import IntegrationCard from '../components/IntegrationCard'
import PricingCard from '../components/PricingCard'
import FAQ from '../components/FAQ'
import CTASection from '../components/CTASection'
import { useSeo } from '../hooks/useSeo'
import {
  heroFunnel,
  features,
  aiInsights,
  integrationsPhase1,
  integrationsPhase2,
  industries,
  whyAttribera,
  pricingPlans,
  faqs,
} from '../lib/data'

export default function Home() {
  useSeo({
    title: 'Attribera — Healthcare Revenue Intelligence Platform',
    description:
      'Connect healthcare marketing spend to patients and revenue with Attribera. Track leads, appointments, campaigns, patient acquisition and marketing ROI in one platform.',
    path: '/',
  })

  return (
    <Layout>
      {/* HERO */}
      <section className="border-b border-[var(--color-line)]">
        <Container className="pt-16 pb-14 md:pt-24 md:pb-20">
          <Reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow tone="ink">Healthcare Revenue Intelligence</Eyebrow>
            <h1 className="mt-5 text-balance font-display text-[clamp(2.3rem,5.6vw,4rem)] font-medium leading-[1.05] text-[var(--color-ink)]">
              Turn Marketing Spend Into Patient Revenue.
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-balance text-[1.08rem] leading-relaxed text-[var(--color-ink-dim)]">
              Attribera connects your ads, website, leads, appointments and treatment revenue in one intelligent platform — so you can
              see exactly which marketing campaigns are driving real patients.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <LinkButton to="/contact" size="lg">
                Book a Demo <ArrowRight size={16} />
              </LinkButton>
              <LinkButton to="/product" variant="secondary" size="lg">
                <Play size={15} /> See How It Works
              </LinkButton>
            </div>
          </Reveal>

          <Reveal delay={150} className="mt-14 md:mt-16">
            <AttributionStrip stages={heroFunnel} />
          </Reveal>
        </Container>
      </section>

      {/* PROBLEM */}
      <section className="border-b border-[var(--color-line)]">
        <Container className="py-20 md:py-24">
          <SectionHeading
            eyebrow="The Problem"
            title="Your Marketing Generates Leads. But Where Does the Revenue Go?"
            description="Clinics run Google Ads, Meta Ads, a website, WhatsApp and calls — and track appointments and revenue somewhere else entirely. Each system holds a piece of the story. None of them holds all of it."
          />
          <div className="mt-10">
            <ProblemDiagram />
          </div>
          <Reveal className="mt-8 flex items-center gap-3 border-t border-[var(--color-line)] pt-8">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-signal)]" />
            <p className="font-display text-[1.1rem] font-medium text-[var(--color-ink)]">Attribera connects the entire journey.</p>
          </Reveal>
        </Container>
      </section>

      {/* CORE PRODUCT FLOW */}
      <section className="border-b border-[var(--color-line)] bg-[var(--color-paper-dim)]">
        <Container className="py-20 md:py-24">
          <SectionHeading
            eyebrow="How It Works"
            title="From Ad Click to Treatment Revenue, in One System."
            description="Five stages, one continuous record. Every lead, appointment and rupee of revenue stays linked to the campaign that produced it."
          />
          <div className="mt-10">
            <FunnelFlow />
          </div>
        </Container>
      </section>

      {/* DASHBOARD */}
      <section className="border-b border-[var(--color-line)]">
        <Container className="py-20 md:py-24">
          <SectionHeading
            eyebrow="The Dashboard"
            title="See What Every Rupee of Marketing Spend Actually Produced."
            description="One screen for spend, leads, appointments, patients, revenue and the follow-ups that are costing you money."
          />
          <div className="mt-10">
            <DashboardPreview />
          </div>
        </Container>
      </section>

      {/* FEATURES */}
      <section className="border-b border-[var(--color-line)] bg-[var(--color-paper-dim)]">
        <Container className="py-20 md:py-24">
          <SectionHeading
            eyebrow="What You Can See"
            title="See What Your Marketing Is Actually Producing."
            description="Not twenty-seven features. Six ways of answering one question: which campaigns bring paying patients."
          />
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <FeatureCard key={f.title} title={f.title} description={f.description} index={i} />
            ))}
          </div>
        </Container>
      </section>

      {/* BEFORE / AFTER */}
      <section className="border-b border-[var(--color-line)]">
        <Container className="py-20 md:py-24">
          <SectionHeading eyebrow="The Shift" title="From Guesswork to Revenue Intelligence." align="center" />
          <div className="mx-auto mt-10 max-w-4xl">
            <BeforeAfter />
          </div>
        </Container>
      </section>

      {/* LEAD RECOVERY */}
      <section className="border-b border-[var(--color-line)] bg-[var(--color-paper-dim)]">
        <Container className="py-20 md:py-24">
          <SectionHeading
            eyebrow="Lead Recovery"
            title="You May Already Have Revenue Sitting in Your Lead Pipeline."
            description="Every clinic has leads that went quiet — no response, no follow-up, no booking. Attribera finds them and ranks them by estimated value."
          />
          <div className="mt-10">
            <LeadRecoveryPanel />
          </div>
        </Container>
      </section>

      {/* AI */}
      <section className="border-b border-[var(--color-line)]">
        <Container className="py-20 md:py-24">
          <SectionHeading
            eyebrow="AI, In Its Place"
            title="AI That Explains Your Revenue Data."
            description="Attribera uses AI to turn complex marketing and conversion data into useful recommendations — without replacing your team's decisions."
          />
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {aiInsights.map((text, i) => (
              <AIInsightCard key={text} text={text} index={i} />
            ))}
          </div>
        </Container>
      </section>

      {/* INDUSTRY SOLUTIONS */}
      <section className="border-b border-[var(--color-line)] bg-[var(--color-paper-dim)]">
        <Container className="py-20 md:py-24">
          <SectionHeading
            eyebrow="Solutions"
            title="Built Around Dental and Dermatology, First."
            description="Attribera is built for the clinics that spend the most on patient acquisition and feel the disconnect most acutely."
          />
          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {industries.map((ind) => (
              <IndustryCard
                key={ind.slug}
                name={ind.name}
                headline={ind.headline}
                treatments={ind.treatments}
                funnel={ind.funnel}
                to={`/solutions/${ind.slug}`}
                ctaLabel={`Explore ${ind.name.split(' ')[0]}`}
              />
            ))}
          </div>
          <Reveal delay={120} className="mt-5 flex flex-col items-start justify-between gap-5 border border-[var(--color-line)] bg-[var(--color-paper)] p-7 md:flex-row md:items-center">
            <div>
              <div className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-signal-ink)]">Agencies</div>
              <p className="mt-2 max-w-md text-[0.98rem] leading-relaxed text-[var(--color-ink)]">
                Manage healthcare marketing performance across every client, from one platform.
              </p>
            </div>
            <LinkButton to="/solutions/agencies" variant="secondary" size="md">
              Explore Agency Platform
            </LinkButton>
          </Reveal>
        </Container>
      </section>

      {/* INTEGRATIONS */}
      <section className="border-b border-[var(--color-line)]">
        <Container className="py-20 md:py-24">
          <SectionHeading
            eyebrow="Integrations"
            title="Connects to the Tools You Already Use."
            description="Phase 1 integrations are live today. Phase 2 integrations are planned and clearly labeled — Attribera never claims a connection before it exists."
          />
          <div className="mt-10">
            <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--color-ink-faint)]">Available now</div>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {integrationsPhase1.map((i) => (
                <IntegrationCard key={i.name} name={i.name} category={i.category} live />
              ))}
            </div>
          </div>
          <div className="mt-10">
            <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--color-ink-faint)]">Planned — Phase 2</div>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {integrationsPhase2.map((i) => (
                <IntegrationCard key={i.name} name={i.name} category={i.category} live={false} />
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* WHY ATTRIBERA */}
      <section className="border-b border-[var(--color-line)] bg-[var(--color-paper-dim)]">
        <Container className="py-20 md:py-24">
          <SectionHeading eyebrow="Why Attribera" title="Not a CRM. Not an EMR. The Revenue Layer." />
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {whyAttribera.map((w, i) => (
              <FeatureCard key={w.title} title={w.title} description={w.description} index={i} />
            ))}
          </div>
        </Container>
      </section>

      {/* PRICING PREVIEW */}
      <section className="border-b border-[var(--color-line)]">
        <Container className="py-20 md:py-24">
          <SectionHeading eyebrow="Pricing" title="Straightforward Plans, Built for Clinic Budgets." align="center" />
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {pricingPlans.map((plan) => (
              <PricingCard key={plan.name} plan={plan} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <LinkButton to="/pricing" variant="ghost">
              See full plan comparison <ArrowRight size={15} />
            </LinkButton>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="border-b border-[var(--color-line)] bg-[var(--color-paper-dim)]">
        <Container className="py-20 md:py-24">
          <SectionHeading eyebrow="FAQ" title="Common Questions About Attribera." />
          <div className="mt-10 max-w-3xl">
            <FAQ items={faqs} />
          </div>
        </Container>
      </section>

      <Divider />
      <CTASection />
    </Layout>
  )
}
