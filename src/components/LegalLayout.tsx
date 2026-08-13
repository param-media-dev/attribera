import type { ReactNode } from 'react'
import Layout from './Layout'
import { Container, Eyebrow, Reveal } from './ui'
import { useSeo } from '../hooks/useSeo'

export default function LegalLayout({
  title,
  path,
  updated,
  children,
}: {
  title: string
  path: string
  updated: string
  children: ReactNode
}) {
  useSeo({ title: `${title} — Attribera`, description: `${title} for Attribera, the healthcare revenue intelligence platform.`, path })

  return (
    <Layout>
      <section className="border-b border-[var(--color-line)]">
        <Container className="py-16 md:py-20">
          <Reveal className="max-w-2xl">
            <Eyebrow>Legal</Eyebrow>
            <h1 className="mt-4 font-display text-[clamp(1.9rem,4vw,2.6rem)] font-medium text-[var(--color-ink)]">{title}</h1>
            <p className="mt-3 font-mono text-[0.8rem] text-[var(--color-ink-faint)]">Last updated {updated}</p>
          </Reveal>
        </Container>
      </section>
      <section>
        <Container className="max-w-3xl py-16 md:py-20">
          <div className="flex flex-col gap-8 text-[0.95rem] leading-relaxed text-[var(--color-ink-dim)] [&_h2]:font-display [&_h2]:text-[1.15rem] [&_h2]:font-medium [&_h2]:text-[var(--color-ink)] [&_h2]:mb-2">
            {children}
          </div>
        </Container>
      </section>
    </Layout>
  )
}
