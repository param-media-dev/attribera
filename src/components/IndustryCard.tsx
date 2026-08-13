import { ArrowUpRight } from 'lucide-react'
import { LinkButton, Reveal } from './ui'
import AttributionStrip from './AttributionStrip'
import type { StripStage } from './AttributionStrip'

export default function IndustryCard({
  name,
  headline,
  treatments,
  funnel,
  to,
  ctaLabel,
}: {
  name: string
  headline: string
  treatments: string[]
  funnel: StripStage[]
  to: string
  ctaLabel: string
}) {
  return (
    <Reveal className="border border-[var(--color-line)] bg-[var(--color-paper)] p-7 md:p-8">
      <div className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-signal-ink)]">{name}</div>
      <h3 className="mt-3 max-w-md text-balance font-display text-[1.4rem] font-medium leading-[1.2] text-[var(--color-ink)]">{headline}</h3>
      <div className="mt-5 flex flex-wrap gap-2">
        {treatments.map((t) => (
          <span key={t} className="border border-[var(--color-line)] px-2.5 py-1 text-[0.78rem] text-[var(--color-ink-dim)]">
            {t}
          </span>
        ))}
      </div>
      <div className="mt-6">
        <AttributionStrip stages={funnel} dense />
      </div>
      <LinkButton to={to} variant="ghost" size="md" className="mt-6 !px-0">
        {ctaLabel} <ArrowUpRight size={16} />
      </LinkButton>
    </Reveal>
  )
}
