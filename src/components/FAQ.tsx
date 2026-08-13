import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Reveal } from './ui'

export default function FAQ({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="border-t border-[var(--color-line)]">
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <Reveal key={item.q} delay={Math.min(i, 6) * 40} className="border-b border-[var(--color-line)]">
            <button
              className="flex w-full items-center justify-between gap-6 py-5 text-left"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span className="font-display text-[1.02rem] font-medium text-[var(--color-ink)]">{item.q}</span>
              <Plus
                size={18}
                strokeWidth={2}
                className={`shrink-0 text-[var(--color-signal)] transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
              />
            </button>
            <div
              className="grid transition-all duration-300 ease-out"
              style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl pb-5 text-[0.92rem] leading-relaxed text-[var(--color-ink-dim)]">{item.a}</p>
              </div>
            </div>
          </Reveal>
        )
      })}
    </div>
  )
}
