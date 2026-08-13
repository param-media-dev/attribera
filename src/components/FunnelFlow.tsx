import { Reveal } from './ui'

const stages = [
  { label: 'Marketing', items: ['Google Ads', 'Meta Ads', 'SEO', 'Social', 'Referral'] },
  { label: 'Capture', items: ['Website', 'Landing Pages', 'Forms', 'WhatsApp', 'Calls'] },
  { label: 'Intelligence', items: ['Lead Tracking', 'Campaign Attribution', 'Conversion Analysis'] },
  { label: 'Conversion', items: ['Appointment', 'Follow-up', 'Lead Recovery', 'No-show Recovery'] },
  { label: 'Revenue', items: ['Patients', 'Treatments', 'Revenue', 'ROI'] },
]

export default function FunnelFlow() {
  return (
    <div className="grid grid-cols-1 gap-0 md:grid-cols-5 md:divide-x md:divide-[var(--color-line)] border border-[var(--color-line)] bg-[var(--color-paper)]">
      {stages.map((stage, i) => (
        <Reveal key={stage.label} delay={i * 90} className="relative border-b border-[var(--color-line)] p-6 last:border-b-0 md:border-b-0 md:p-7">
          <div className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-ink-faint)]">
            {String(i + 1).padStart(2, '0')}
          </div>
          <div className={`mt-3 font-display text-[1.15rem] font-medium ${i === 4 ? 'text-[var(--color-revenue)]' : 'text-[var(--color-ink)]'}`}>
            {stage.label}
          </div>
          <ul className="mt-4 flex flex-col gap-2">
            {stage.items.map((item) => (
              <li key={item} className="text-[0.86rem] leading-snug text-[var(--color-ink-dim)]">
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  )
}
