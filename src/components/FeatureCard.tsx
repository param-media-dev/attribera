import { Reveal } from './ui'

export default function FeatureCard({ title, description, index }: { title: string; description: string; index: number }) {
  return (
    <Reveal delay={(index % 3) * 90} className="border border-[var(--color-line)] bg-[var(--color-paper)] p-6 transition-colors hover:border-[var(--color-line-strong)]">
      <div className="font-mono text-[11px] text-[var(--color-ink-faint)]">{String(index + 1).padStart(2, '0')}</div>
      <h3 className="mt-3 font-display text-[1.12rem] font-medium text-[var(--color-ink)]">{title}</h3>
      <p className="mt-2.5 text-[0.92rem] leading-relaxed text-[var(--color-ink-dim)]">{description}</p>
    </Reveal>
  )
}
