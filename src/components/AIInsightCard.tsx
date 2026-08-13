import { Sparkle } from 'lucide-react'
import { Reveal } from './ui'

export default function AIInsightCard({ text, index }: { text: string; index: number }) {
  return (
    <Reveal delay={index * 90} className="flex gap-4 border border-[var(--color-line)] bg-[var(--color-paper)] p-6">
      <Sparkle size={16} strokeWidth={2} className="mt-0.5 shrink-0 text-[var(--color-signal)]" />
      <p className="text-[0.92rem] leading-relaxed text-[var(--color-ink)]">{text}</p>
    </Reveal>
  )
}
