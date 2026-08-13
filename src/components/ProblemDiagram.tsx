import { Reveal } from './ui'

const sources = ['Google Ads', 'Meta Ads', 'Website', 'WhatsApp', 'Calls', 'CRM / Clinic Software', 'Appointments', 'Revenue']

export default function ProblemDiagram() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {sources.map((s, i) => (
        <Reveal
          key={s}
          delay={i * 60}
          className="flex h-[86px] flex-col items-center justify-center gap-1.5 border border-dashed border-[var(--color-line-strong)] px-3 text-center"
        >
          <span className="text-[0.82rem] font-medium leading-tight text-[var(--color-ink-dim)]">{s}</span>
          <span className="font-mono text-[10px] text-[var(--color-ink-faint)]">isolated</span>
        </Reveal>
      ))}
    </div>
  )
}
