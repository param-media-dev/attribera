import Layout from '../components/Layout'
import PageHero from '../components/PageHero'
import { Container, SectionHeading, Reveal } from '../components/ui'
import CTASection from '../components/CTASection'
import { useSeo } from '../hooks/useSeo'

const guides = [
  {
    term: 'Healthcare Revenue Attribution',
    definition:
      'The practice of connecting marketing activity — campaigns, keywords, ad sets — to the treatment revenue it eventually produces, rather than stopping the measurement at the lead or the appointment.',
  },
  {
    term: 'Patient Acquisition Cost (PAC)',
    definition:
      'Total marketing spend divided by the number of new patients acquired in a given period. Unlike cost-per-lead, PAC accounts for how many leads actually convert into paying patients.',
  },
  {
    term: 'Marketing ROI (Healthcare)',
    definition:
      'Treatment revenue attributable to marketing, divided by marketing spend, over the same period. A useful ROI figure requires revenue to be linked back to its acquisition source.',
  },
  {
    term: 'Lead Recovery',
    definition:
      'Identifying leads that entered the pipeline but were never contacted, never followed up, or never booked — and estimating the revenue at stake if they remain unresolved.',
  },
  {
    term: 'Clinic Marketing ROI',
    definition:
      'A specialty-specific view of marketing ROI that accounts for the wide range of procedure values within a single clinic — a whitening lead and an implant lead are not equivalent.',
  },
  {
    term: 'Attribution Window',
    definition:
      'The period of time after a marketing touchpoint during which a resulting appointment or treatment is still credited to that touchpoint.',
  },
]

const faqLike = [
  {
    q: 'Why do healthcare marketing dashboards usually stop at leads?',
    a: 'Most ad platforms and analytics tools can only see what happens on their own side — a click, a form fill, a call. They have no access to what happens after the lead reaches the clinic, so lead count becomes the default metric, even though it says little about revenue.',
  },
  {
    q: 'What data does clinic marketing ROI actually require?',
    a: 'At minimum: marketing spend by campaign, lead source data (typically via UTM parameters or lead-ads integration), appointment records, and treatment revenue records — connected by a shared lead or patient identifier.',
  },
  {
    q: 'How is patient acquisition cost different from cost per lead?',
    a: 'Cost per lead only accounts for how much you paid to generate a lead. Patient acquisition cost accounts for the full funnel — how many of those leads actually became paying patients — which is usually a small fraction of total leads.',
  },
]

export default function Resources() {
  useSeo({
    title: 'Resources — Attribera',
    description: 'Definitions and guides on healthcare revenue attribution, patient acquisition cost, and clinic marketing ROI.',
    path: '/resources',
  })

  return (
    <Layout>
      <PageHero
        eyebrow="Resources"
        title="Understanding Healthcare Revenue Attribution."
        description="Clear definitions of the terms and metrics behind healthcare marketing intelligence — written for clinic owners and marketing managers, not data analysts."
      />

      <section className="border-b border-[var(--color-line)]">
        <Container className="py-16 md:py-20">
          <SectionHeading eyebrow="Glossary" title="Key Terms." />
          <div className="mt-10 grid grid-cols-1 gap-px border border-[var(--color-line)] bg-[var(--color-line)] md:grid-cols-2">
            {guides.map((g) => (
              <Reveal key={g.term} className="bg-[var(--color-paper)] p-6">
                <dt className="font-display text-[1.05rem] font-medium text-[var(--color-ink)]">{g.term}</dt>
                <dd className="mt-2 text-[0.9rem] leading-relaxed text-[var(--color-ink-dim)]">{g.definition}</dd>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-[var(--color-line)] bg-[var(--color-paper-dim)]">
        <Container className="py-16 md:py-20">
          <SectionHeading eyebrow="Guides" title="Common Questions About Attribution." />
          <div className="mt-10 flex max-w-3xl flex-col gap-8">
            {faqLike.map((f) => (
              <Reveal key={f.q}>
                <h3 className="font-display text-[1.1rem] font-medium text-[var(--color-ink)]">{f.q}</h3>
                <p className="mt-2 text-[0.94rem] leading-relaxed text-[var(--color-ink-dim)]">{f.a}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection eyebrow="See It In Practice" title="See These Concepts Applied to Your Own Clinic." />
    </Layout>
  )
}
