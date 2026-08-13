import type { ReactNode } from 'react'
import { Container, Eyebrow, Reveal } from './ui'

export default function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  children?: ReactNode
}) {
  return (
    <section className="border-b border-[var(--color-line)]">
      <Container className="py-16 md:py-20">
        <Reveal className="max-w-2xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-4 text-balance font-display text-[clamp(2rem,4.6vw,3.1rem)] font-medium leading-[1.08] text-[var(--color-ink)]">
            {title}
          </h1>
          {description && <p className="mt-5 text-balance text-[1.05rem] leading-relaxed text-[var(--color-ink-dim)]">{description}</p>}
        </Reveal>
        {children}
      </Container>
    </section>
  )
}
