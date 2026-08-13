import Layout from '../components/Layout'
import PageHero from '../components/PageHero'
import { Container, SectionHeading, Reveal } from '../components/ui'
import CTASection from '../components/CTASection'
import { useSeo } from '../hooks/useSeo'

const principles = [
  {
    title: 'Revenue, not vanity metrics',
    description: 'We measure success the way a clinic owner does — in patients and treatment revenue, not clicks or form fills.',
  },
  {
    title: 'Healthcare-specific, by default',
    description: 'We build for the realities of clinic operations: consults, treatment plans, multi-session courses and no-shows.',
  },
  {
    title: 'Sits alongside, never replaces',
    description: "We don't ask clinics to abandon the clinic management or CRM systems they already trust with patient records.",
  },
  {
    title: 'Careful with patient data',
    description: 'We design around data minimisation and access control as defaults, not afterthoughts.',
  },
]

export default function About() {
  useSeo({
    title: 'About — Attribera',
    description: 'Attribera is building the revenue intelligence layer for healthcare marketing in India, starting with dental and dermatology clinics.',
    path: '/about',
  })

  return (
    <Layout>
      <PageHero
        eyebrow="About Attribera"
        title="The Revenue Layer Healthcare Marketing Has Been Missing."
        description="Attribera exists because clinics were told to measure marketing by leads — a number that says almost nothing about whether the marketing worked. We built the layer that connects spend to the outcome that actually matters: patients and revenue."
      />

      <section className="border-b border-[var(--color-line)]">
        <Container className="py-16 md:py-20">
          <SectionHeading
            eyebrow="Why We Started"
            title="Every Clinic We Spoke With Had the Same Problem."
            description="Marketing dashboards showed leads and cost-per-click. Clinic software showed appointments and revenue. No one could answer a simple question: which campaign paid for itself? We built Attribera to answer it directly."
          />
        </Container>
      </section>

      <section className="border-b border-[var(--color-line)] bg-[var(--color-paper-dim)]">
        <Container className="py-16 md:py-20">
          <SectionHeading eyebrow="How We Work" title="What Guides the Product." />
          <div className="mt-10 grid grid-cols-1 gap-px border border-[var(--color-line)] bg-[var(--color-line)] sm:grid-cols-2">
            {principles.map((p) => (
              <Reveal key={p.title} className="bg-[var(--color-paper)] p-7">
                <h3 className="font-display text-[1.08rem] font-medium text-[var(--color-ink)]">{p.title}</h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-[var(--color-ink-dim)]">{p.description}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-[var(--color-line)]">
        <Container className="py-16 md:py-20">
          <SectionHeading
            eyebrow="Where We're Focused"
            title="India, Starting With Dental and Dermatology."
            description="We're building deliberately narrow before we build wide — starting with the clinic types that spend the most on patient acquisition and feel the disconnect between marketing and revenue most acutely. Physiotherapy and other private healthcare businesses are next."
          />
        </Container>
      </section>

      <CTASection eyebrow="Talk to Us" title="We'd Like to Understand Your Funnel." description="Book a 30-minute call — no deck, just your data and a walkthrough of what Attribera would show you." />
    </Layout>
  )
}
