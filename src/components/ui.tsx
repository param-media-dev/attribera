import type { ReactNode, ElementType, ComponentPropsWithoutRef } from 'react'
import { Link } from 'react-router-dom'
import { useReveal } from '../hooks/useReveal'

export function Container({ className = '', children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-[1180px] px-6 md:px-10 ${className}`}>{children}</div>
}

export function Eyebrow({ children, tone = 'signal' }: { children: ReactNode; tone?: 'signal' | 'revenue' | 'ink' }) {
  const color =
    tone === 'signal' ? 'text-[var(--color-signal-ink)]' : tone === 'revenue' ? 'text-[var(--color-revenue)]' : 'text-[var(--color-ink-dim)]'
  return (
    <span className={`inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] ${color}`}>
      <span className="h-[3px] w-[3px] rounded-full bg-current" />
      {children}
    </span>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'signal',
}: {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  tone?: 'signal' | 'revenue' | 'ink'
}) {
  return (
    <div className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <div className="mb-4">
          <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        </div>
      )}
      <h2 className="text-balance font-display text-[clamp(1.7rem,3.4vw,2.6rem)] font-medium leading-[1.12] text-[var(--color-ink)]">
        {title}
      </h2>
      {description && <p className="mt-4 text-balance text-[1.03rem] leading-relaxed text-[var(--color-ink-dim)]">{description}</p>}
    </div>
  )
}

type ButtonOwnProps<E extends ElementType> = {
  as?: E
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'md' | 'lg'
  className?: string
  children: ReactNode
}

export function Button<E extends ElementType = 'button'>({
  as,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}: ButtonOwnProps<E> & Omit<ComponentPropsWithoutRef<E>, keyof ButtonOwnProps<E>>) {
  const Comp: ElementType = as || 'button'
  const base =
    'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2'
  const sizes = size === 'lg' ? 'h-12 px-6 text-[0.95rem]' : 'h-10 px-4.5 text-[0.88rem]'
  const variants = {
    primary: 'bg-[var(--color-signal)] text-[var(--color-paper)] hover:bg-[var(--color-signal-ink)]',
    secondary: 'bg-transparent text-[var(--color-ink)] border border-[var(--color-line-strong)] hover:border-[var(--color-ink)]',
    ghost: 'bg-transparent text-[var(--color-ink)] hover:text-[var(--color-signal-ink)]',
  }[variant]
  return (
    <Comp className={`${base} ${sizes} ${variants} ${className}`} {...rest}>
      {children}
    </Comp>
  )
}

export function LinkButton({
  to,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
}: {
  to: string
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'md' | 'lg'
  className?: string
  children: ReactNode
}) {
  return (
    <Button as={Link} to={to} variant={variant} size={size} className={className}>
      {children}
    </Button>
  )
}

export function Reveal({
  children,
  delay = 0,
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode
  delay?: number
  className?: string
  as?: ElementType
}) {
  const { ref, visible } = useReveal<HTMLDivElement>()
  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        opacity: visible ? undefined : 0,
        animation: visible ? `fade-up 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms both` : undefined,
      }}
    >
      {children}
    </Tag>
  )
}

export function Divider({ className = '' }: { className?: string }) {
  return <div className={`h-px w-full bg-[var(--color-line)] ${className}`} />
}

export function Rupee({ value }: { value: string }) {
  return <span className="font-mono font-tabular">{value}</span>
}
