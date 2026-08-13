import { Link } from 'react-router-dom'
import { Container, LinkButton, Divider } from './ui'

const columns = [
  {
    heading: 'Product',
    links: [
      { to: '/product', label: 'Product Overview' },
      { to: '/integrations', label: 'Integrations' },
      { to: '/pricing', label: 'Pricing' },
    ],
  },
  {
    heading: 'Solutions',
    links: [
      { to: '/solutions/dental', label: 'Dental Clinics' },
      { to: '/solutions/dermatology', label: 'Dermatology & Aesthetic' },
      { to: '/solutions/agencies', label: 'Marketing Agencies' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { to: '/about', label: 'About' },
      { to: '/resources', label: 'Resources' },
      { to: '/contact', label: 'Contact' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { to: '/legal/privacy', label: 'Privacy Policy' },
      { to: '/legal/terms', label: 'Terms of Service' },
      { to: '/legal/data-processing', label: 'Data Processing' },
      { to: '/legal/security', label: 'Security' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-line)] bg-[var(--color-paper-dim)]">
      <Container className="pt-16 pb-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.3fr_repeat(4,1fr)]">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <span className="grid h-7 w-7 place-items-center rounded-[3px] bg-[var(--color-ink)]">
                <span className="h-2 w-2 rounded-[1px] bg-[var(--color-signal)]" style={{ clipPath: 'polygon(0 100%, 100% 100%, 100% 0)' }} />
              </span>
              <span className="font-display text-[1.2rem] font-medium tracking-tight text-[var(--color-ink)]">Attribera</span>
            </Link>
            <p className="mt-4 max-w-[240px] text-[0.92rem] leading-relaxed text-[var(--color-ink-dim)]">
              Healthcare Revenue Intelligence Platform.
            </p>
            <div className="mt-6">
              <LinkButton to="/contact" size="md">
                Book a Demo
              </LinkButton>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.heading}>
              <div className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-ink-faint)]">{col.heading}</div>
              <ul className="mt-4 flex flex-col gap-3">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-[0.9rem] text-[var(--color-ink-dim)] transition-colors hover:text-[var(--color-signal-ink)]">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Divider className="mt-14 mb-6" />

        <div className="flex flex-col gap-4 text-[0.82rem] text-[var(--color-ink-faint)] md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Attribera. All rights reserved. Built for clinics in India.</p>
          <p className="max-w-xl leading-relaxed">
            Attribera is a marketing and revenue intelligence tool. It does not provide medical advice, diagnosis or treatment, and does not
            replace clinical judgment. Review healthcare data-privacy obligations with qualified legal counsel before handling patient
            information.
          </p>
        </div>
      </Container>
    </footer>
  )
}
