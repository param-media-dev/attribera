import Layout from '../components/Layout'
import { Container, LinkButton, Eyebrow } from '../components/ui'
import { useSeo } from '../hooks/useSeo'

export default function NotFound() {
  useSeo({ title: 'Page Not Found — Attribera', description: 'The page you are looking for could not be found.', path: '/404' })

  return (
    <Layout>
      <Container className="flex flex-col items-start gap-5 py-28 md:py-36">
        <Eyebrow>404</Eyebrow>
        <h1 className="font-display text-[2.4rem] font-medium text-[var(--color-ink)]">This page doesn't exist.</h1>
        <p className="max-w-md text-[1rem] leading-relaxed text-[var(--color-ink-dim)]">
          The page you're looking for may have moved. Head back to the homepage or book a demo directly.
        </p>
        <div className="mt-2 flex gap-3">
          <LinkButton to="/">Back to Home</LinkButton>
          <LinkButton to="/contact" variant="secondary">
            Book a Demo
          </LinkButton>
        </div>
      </Container>
    </Layout>
  )
}
