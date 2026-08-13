import Layout from '../components/Layout'
import PageHero from '../components/PageHero'
import { Container, SectionHeading, Reveal } from '../components/ui'
import FeatureCard from '../components/FeatureCard'
import CTASection from '../components/CTASection'
import { useSeo } from '../hooks/useSeo'
import { agencyClients } from '../lib/data'

const agencyFeatures = [
  { title: 'Multi-client dashboard', description: 'Spend, leads, patients, revenue and ROI for every client account, in one login.' },
  { title: 'White-label reporting', description: 'Automated reports your clients can read without a call to explain them.' },
  { title: 'Cross-client benchmarking', description: 'See which campaign structures and channels are working across your whole book of business.' },
  { title: 'Client-level access control', description: 'Give each client visibility into their own account only, with role-based permissions.' },
]

export default function Agencies() {
  useSeo({
    title: 'Attribera for Healthcare Marketing Agencies',
    description: 'Manage healthcare marketing performance across every client — spend, leads, patients, revenue and ROI in one platform.',
    path: '/solutions/agencies',
  })

  return (
    <Layout>
      <PageHero
        eyebrow="For Healthcare Marketing Agencies"
        title="Manage Healthcare Marketing Performance Across Every Client."
        description="Prove the value of your work in the currency your clients actually care about — patients and revenue, not click-through rate."
      />

      <section className="border-b border-[var(--color-line)]">
        <Container className="py-16 md:py-20">
          <SectionHeading eyebrow="Client Portfolio" title="Every Account, One View." />
          <Reveal className="mt-10 overflow-x-auto border border-[var(--color-line)]">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--color-line)] bg-[var(--color-paper-dim)]">
                  {['Client', 'Category', 'Spend', 'Leads', 'Patients', 'Revenue', 'ROI'].map((h) => (
                    <th key={h} className="px-4 py-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-[var(--color-ink-faint)]">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {agencyClients.map((c) => (
                  <tr key={c.name} className="border-b border-[var(--color-line)] last:border-b-0">
                    <td className="px-4 py-3 text-[0.88rem] font-medium text-[var(--color-ink)]">{c.name}</td>
                    <td className="px-4 py-3 text-[0.86rem] text-[var(--color-ink-dim)]">{c.category}</td>
                    <td className="px-4 py-3 font-mono text-[0.86rem] text-[var(--color-ink)]">{c.spend}</td>
                    <td className="px-4 py-3 font-mono text-[0.86rem] text-[var(--color-ink)]">{c.leads}</td>
                    <td className="px-4 py-3 font-mono text-[0.86rem] text-[var(--color-ink)]">{c.patients}</td>
                    <td className="px-4 py-3 font-mono text-[0.86rem] text-[var(--color-revenue)]">{c.revenue}</td>
                    <td className="px-4 py-3 font-mono text-[0.86rem] text-[var(--color-signal-ink)]">{c.roi}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </Container>
      </section>

      <section className="border-b border-[var(--color-line)] bg-[var(--color-paper-dim)]">
        <Container className="py-16 md:py-20">
          <SectionHeading eyebrow="Built for Agencies" title="Report on Outcomes, Not Just Activity." />
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {agencyFeatures.map((f, i) => (
              <FeatureCard key={f.title} title={f.title} description={f.description} index={i} />
            ))}
          </div>
        </Container>
      </section>

      <CTASection eyebrow="Book a Demo" title="See the Agency View on a Sample Client Portfolio." />
    </Layout>
  )
}
