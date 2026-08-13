import { Container, LinkButton, Reveal } from './ui'

export default function CTASection({
  eyebrow = 'BOOK A DEMO',
  title = 'Know Which Marketing Campaigns Actually Bring Patients.',
  description = 'Connect your marketing spend to appointments, patients and revenue — see it on your own data in a 30-minute walkthrough.',
  ctaLabel = 'Book Your Attribera Demo',
}: {
  eyebrow?: string
  title?: string
  description?: string
  ctaLabel?: string
}) {
  return (
    <section className="border-y border-[var(--color-line)] bg-[var(--color-ink)]">
      <Container className="py-20 md:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--color-signal)]">{eyebrow}</span>
          <h2 className="mt-4 text-balance font-display text-[clamp(1.8rem,3.6vw,2.7rem)] font-medium leading-[1.14] text-[var(--color-paper)]">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-balance text-[1.02rem] leading-relaxed text-[#B9C0BA]">{description}</p>
          <div className="mt-8 flex justify-center">
            <LinkButton to="/contact" size="lg">
              {ctaLabel}
            </LinkButton>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
