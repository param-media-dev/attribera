import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { Container, LinkButton } from './ui'

const links = [
  { to: '/product', label: 'Product' },
  { to: '/solutions', label: 'Solutions' },
  { to: '/integrations', label: 'Integrations' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/resources', label: 'Resources' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-[var(--color-paper)]/90 backdrop-blur-md border-b border-[var(--color-line)]' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <Container className="flex h-[68px] items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="grid h-7 w-7 place-items-center rounded-[3px] bg-[var(--color-ink)]">
            <span className="h-2 w-2 rounded-[1px] bg-[var(--color-signal)]" style={{ clipPath: 'polygon(0 100%, 100% 100%, 100% 0)' }} />
          </span>
          <span className="font-display text-[1.28rem] font-medium tracking-tight text-[var(--color-ink)]">Attribera</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-[0.9rem] font-medium transition-colors ${
                  isActive ? 'text-[var(--color-signal-ink)]' : 'text-[var(--color-ink-dim)] hover:text-[var(--color-ink)]'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <LinkButton to="/contact" size="md">
            Book a Demo
          </LinkButton>
        </div>

        <button
          className="grid h-10 w-10 place-items-center text-[var(--color-ink)] lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </Container>

      {open && (
        <div className="border-t border-[var(--color-line)] bg-[var(--color-paper)] lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="rounded-sm px-2 py-3 text-[1rem] font-medium text-[var(--color-ink)] active:bg-[var(--color-paper-dim)]"
              >
                {l.label}
              </NavLink>
            ))}
            <LinkButton to="/contact" size="lg" className="mt-3 w-full" >
              Book a Demo
            </LinkButton>
          </Container>
        </div>
      )}
    </header>
  )
}
