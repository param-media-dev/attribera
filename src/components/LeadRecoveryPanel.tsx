import { Clock, PhoneMissed, CalendarX, TrendingUp } from 'lucide-react'
import { Reveal, LinkButton } from './ui'

const signals = [
  { icon: PhoneMissed, label: 'No first response', detail: '9 leads' },
  { icon: Clock, label: 'No follow-up logged', detail: '14 leads' },
  { icon: CalendarX, label: 'Never booked', detail: '8 leads' },
  { icon: TrendingUp, label: 'Overdue follow-ups', detail: '6 leads' },
]

export default function LeadRecoveryPanel() {
  return (
    <Reveal className="border border-[var(--color-line)] bg-[var(--color-paper)]">
      <div className="flex flex-col gap-6 border-b border-[var(--color-line)] p-7 md:flex-row md:items-center md:justify-between md:p-8">
        <div>
          <div className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-revenue)]">Lead Recovery</div>
          <p className="mt-2 max-w-md text-[0.98rem] leading-relaxed text-[var(--color-ink)]">
            37 high-value leads have not been contacted in the last 48 hours.
          </p>
        </div>
        <div className="flex items-baseline gap-2 border border-[var(--color-line)] px-5 py-3 md:flex-col md:items-start md:gap-1">
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--color-ink-faint)]">Estimated opportunity</span>
          <span className="font-mono text-[1.5rem] font-medium text-[var(--color-revenue)]">₹3.2L</span>
        </div>
      </div>

      <div className="grid grid-cols-1 divide-y divide-[var(--color-line)] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
        {signals.map((s) => (
          <div key={s.label} className="flex items-center gap-3 p-6">
            <s.icon size={17} strokeWidth={1.8} className="shrink-0 text-[var(--color-ink-faint)]" />
            <div>
              <div className="text-[0.86rem] font-medium text-[var(--color-ink)]">{s.label}</div>
              <div className="font-mono text-[0.78rem] text-[var(--color-ink-faint)]">{s.detail}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col items-start gap-4 border-t border-[var(--color-line)] p-7 md:flex-row md:items-center md:justify-between md:p-8">
        <p className="max-w-md text-[0.86rem] leading-relaxed text-[var(--color-ink-dim)]">
          Attribera surfaces leads with no first response, no follow-up, cancelled appointments, no-shows and overdue treatment
          opportunities — ranked by estimated value.
        </p>
        <LinkButton to="/contact" size="md">
          Recover Leads
        </LinkButton>
      </div>
    </Reveal>
  )
}
