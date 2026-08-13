import { Check } from 'lucide-react'
import { LinkButton } from './ui'

export interface Plan {
  name: string
  price: string
  period: string
  description: string
  features: string[]
  cta: string
  highlight: boolean
}

export default function PricingCard({ plan }: { plan: Plan }) {
  return (
    <div
      className={`flex flex-col border p-7 ${
        plan.highlight ? 'border-[var(--color-signal)] bg-[var(--color-paper)] ring-1 ring-[var(--color-signal)]' : 'border-[var(--color-line)] bg-[var(--color-paper)]'
      }`}
    >
      {plan.highlight && (
        <div className="mb-4 inline-flex w-fit items-center gap-1.5 bg-[var(--color-signal)] px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-[var(--color-paper)]">
          Most Popular
        </div>
      )}
      <h3 className="font-display text-[1.3rem] font-medium text-[var(--color-ink)]">{plan.name}</h3>
      <div className="mt-3 flex items-baseline gap-1">
        <span className="font-mono text-[2rem] font-medium text-[var(--color-ink)]">{plan.price}</span>
        {plan.period && <span className="font-mono text-[0.85rem] text-[var(--color-ink-faint)]">{plan.period}</span>}
      </div>
      <p className="mt-3 text-[0.88rem] leading-relaxed text-[var(--color-ink-dim)]">{plan.description}</p>

      <ul className="mt-6 flex flex-1 flex-col gap-3">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-[0.86rem] text-[var(--color-ink)]">
            <Check size={16} strokeWidth={2.25} className="mt-0.5 shrink-0 text-[var(--color-signal)]" />
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <LinkButton to="/contact" size="lg" variant={plan.highlight ? 'primary' : 'secondary'} className="mt-8 w-full">
        {plan.cta}
      </LinkButton>
    </div>
  )
}
