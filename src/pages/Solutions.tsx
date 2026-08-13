import Layout from '../components/Layout'
import PageHero from '../components/PageHero'
import { Container, SectionHeading, LinkButton, Reveal } from '../components/ui'
import IndustryCard from '../components/IndustryCard'
import CTASection from '../components/CTASection'
import { useSeo } from '../hooks/useSeo'
import { industries, agencyClients } from '../lib/data'

export default function Solutions() {
  useSeo({
    title: 'Solutions — Attribera',
    description: 'Attribera for dental clinics, dermatology and aesthetic clinics, and healthcare marketing agencies.',
    path: '/solutions',
  })

  return (
    <Layout>
      <PageHero
        eyebrow="Solutions"
        title="Built for How Your Clinic Actually Acquires Patients."
        description="Attribera adapts to the treatments, patient journey and campaign mix of your specialty. Explore the solution closest to your business."
      />

      <section className="border-b border-[var(--color-line)]">
        <Container className="py-16 md:py-20">
          <SectionHeading eyebrow="By Specialty" title="Focused on Dental and Dermatology, First." />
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
        </Container>
      </section>

      <section className="border-b border-[var(--color-line)] bg-[var(--color-paper-dim)]">
        <Container className="py-16 md:py-20">
          <SectionHeading
            eyebrow="For Agencies"
            title="Manage Healthcare Marketing Performance Across Every Client."
            description="One login, every client's spend, leads, patients and revenue — without pulling reports from four different ad accounts."
          />
          <Reveal className="mt-10 overflow-x-auto border border-[var(--color-line)]">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--color-line)] bg-[var(--color-paper)]">
                  {['Client', 'Category', 'Spend', 'Leads', 'Patients', 'Revenue', 'ROI'].map((h) => (
                    <th key={h} className="px-4 py-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-[var(--color-ink-faint)]">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {agencyClients.map((c) => (
                  <tr key={c.name} className="border-b border-[var(--color-line)] bg-[var(--color-paper)] last:border-b-0">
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
          <div className="mt-8">
            <LinkButton to="/solutions/agencies" size="lg">
              Explore Agency Platform
            </LinkButton>
          </div>
        </Container>
      </section>

      <CTASection />
    </Layout>
  )
}
