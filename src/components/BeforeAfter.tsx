import { HelpCircle, ArrowDown } from 'lucide-react'
import { Reveal } from './ui'

const beforeRows = [
  { label: '500 Leads' },
  { label: '180 Appointments' },
  { label: '130 Visits' },
  { label: '82 Treatments' },
  { label: '₹8.4L Revenue' },
]

const afterRows = ['Google Ads', 'Campaign', 'Lead', 'Appointment', 'Patient', 'Treatment', '₹ Revenue', 'ROI']

export default function BeforeAfter() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <Reveal className="border border-[var(--color-line)] bg-[var(--color-paper)] p-7">
        <div className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-ink-faint)]">Before Attribera</div>
        <div className="mt-6 flex flex-col gap-4">
          {beforeRows.map((row, i) => (
            <div key={row.label} className="flex items-center gap-3">
              <span className="font-mono text-[0.95rem] text-[var(--color-ink-dim)]">{row.label}</span>
              {i < beforeRows.length - 1 && <HelpCircle size={14} className="text-[var(--color-line-strong)]" />}
            </div>
          ))}
        </div>
        <p className="mt-6 text-[0.86rem] leading-relaxed text-[var(--color-ink-faint)]">Marketing data is disconnected from revenue.</p>
      </Reveal>

      <Reveal delay={100} className="border border-[var(--color-signal)] bg-[var(--color-paper)] p-7">
        <div className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-signal-ink)]">With Attribera</div>
        <div className="mt-6 flex flex-col items-start gap-2">
          {afterRows.map((row, i) => (
            <div key={row} className="flex flex-col items-start gap-2">
              <span className="font-mono text-[0.95rem] font-medium text-[var(--color-ink)]">{row}</span>
              {i < afterRows.length - 1 && <ArrowDown size={14} className="text-[var(--color-signal)]" />}
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  )
}
