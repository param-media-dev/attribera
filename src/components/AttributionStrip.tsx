import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

export interface StripStage {
  /** target value in the base unit used by format() — integers recommended; use *10 for one decimal place */
  value: number
  format: (n: number) => string
  label: string
  tone?: 'ink' | 'signal' | 'revenue'
}

function useCountUp(target: number, visible: boolean, duration = 1100) {
  const [value, setValue] = useState(0)
  const start = useRef<number | null>(null)

  useEffect(() => {
    if (!visible) return
    let frame: number
    const step = (t: number) => {
      if (start.current === null) start.current = t
      const progress = Math.min(1, (t - start.current) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(target * eased))
      if (progress < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [target, visible, duration])

  return value
}

function StageValue({ stage, visible }: { stage: StripStage; visible: boolean }) {
  const count = useCountUp(stage.value, visible)
  const color =
    stage.tone === 'signal' ? 'text-[var(--color-signal-ink)]' : stage.tone === 'revenue' ? 'text-[var(--color-revenue)]' : 'text-[var(--color-ink)]'
  return <span className={`font-mono font-tabular ${color}`}>{stage.format(visible ? count : 0)}</span>
}

export default function AttributionStrip({ stages, dense = false }: { stages: StripStage[]; dense?: boolean }) {
  const { ref, visible } = useReveal<HTMLDivElement>(0.35)

  return (
    <div ref={ref} className="w-full overflow-x-auto">
      <div className="flex min-w-max items-stretch divide-x divide-[var(--color-line)] border border-[var(--color-line)] bg-[var(--color-paper)]">
        {stages.map((stage, i) => (
          <div key={stage.label} className="relative flex flex-col justify-between px-5 py-4 md:px-7 md:py-5" style={{ minWidth: dense ? 128 : 152 }}>
            <div className={`font-mono font-tabular ${dense ? 'text-[1.35rem]' : 'text-[1.7rem] md:text-[1.95rem]'} font-medium leading-none`}>
              <StageValue stage={stage} visible={visible} />
            </div>
            <div className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[var(--color-ink-faint)]">{stage.label}</div>
            {i < stages.length - 1 && (
              <ArrowRight
                size={14}
                strokeWidth={2}
                className="absolute -right-[9px] top-1/2 z-10 -translate-y-1/2 text-[var(--color-ink-faint)]"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
