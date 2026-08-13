import Layout from '../components/Layout'
import PageHero from '../components/PageHero'
import { Container, SectionHeading, Reveal } from '../components/ui'
import AttributionStrip from '../components/AttributionStrip'
import FeatureCard from '../components/FeatureCard'
import CTASection from '../components/CTASection'
import { useSeo } from '../hooks/useSeo'
import { dermFunnel } from '../lib/data'

const treatments = ['Hair transplant', 'Hair treatment', 'Skin treatment', 'Laser treatment', 'Acne treatment', 'Cosmetic procedures']

const dermFeatures = [
  { title: 'Procedure-level revenue', description: 'Attribute revenue to the specific procedure, not just the clinic visit.' },
  { title: 'Course-of-treatment tracking', description: 'Follow multi-session treatments like laser and hair therapy across the full course, not one visit.' },
  { title: 'Consult conversion signal', description: 'See which campaigns bring patients who convert from consult to paid procedure.' },
  { title: 'Repeat-visit attribution', description: 'Understand which sources bring patients who return for maintenance sessions.' },
]

export default function Dermatology() {
  useSeo({
    title: 'Attribera for Dermatology & Aesthetic Clinics — Treatment Revenue ROI',
    description:
      'Measure dermatology and aesthetic marketing by treatment revenue, not lead volume. Attribera connects campaigns to hair, skin and laser treatment revenue.',
    path: '/solutions/dermatology',
  })

  return (
    <Layout>
      <PageHero
        eyebrow="For Dermatology & Aesthetic Clinics"
        title="Measure Marketing by Treatment Revenue — Not Lead Volume."
        description="Hair, skin and laser treatments often involve multiple sessions and a wide range of price points. Attribera tracks the full course of treatment back to its source."
      >
        <div className="mt-8 flex flex-wrap gap-2">
          {treatments.map((t) => (
            <span key={t} className="border border-[var(--color-line)] px-2.5 py-1 text-[0.8rem] text-[var(--color-ink-dim)]">
              {t}
            </span>
          ))}
        </div>
        <Reveal delay={150} className="mt-8">
          <AttributionStrip stages={dermFunnel} />
        </Reveal>
      </PageHero>

      <section className="border-b border-[var(--color-line)]">
        <Container className="py-16 md:py-20">
          <SectionHeading
            eyebrow="Built for Aesthetic & Dermatology"
            title="Lead Volume Doesn't Tell You Which Campaign Paid Off."
            description="A campaign that brings fewer, higher-intent leads for hair transplant consults can outperform one that brings twice the leads for low-value inquiries."
          />
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {dermFeatures.map((f, i) => (
              <FeatureCard key={f.title} title={f.title} description={f.description} index={i} />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-[var(--color-line)] bg-[var(--color-paper-dim)]">
        <Container className="py-16 md:py-20">
          <SectionHeading
            eyebrow="Example"
            title="₹65,000 in Spend, Traced to ₹9.1L in Treatment Revenue."
            description="A dermatology and aesthetic clinic running campaigns for hair transplant and laser treatment consults."
          />
          <Reveal className="mt-10">
            <AttributionStrip stages={dermFunnel} />
          </Reveal>
        </Container>
      </section>

      <CTASection
        eyebrow="Book a Demo"
        title="See Which Procedures Your Campaigns Actually Produce."
        description="Bring your ad accounts and treatment pricing — we'll map your funnel in the demo."
      />
    </Layout>
  )
}
