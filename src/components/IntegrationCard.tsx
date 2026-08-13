export default function IntegrationCard({ name, category, live }: { name: string; category: string; live: boolean }) {
  const initials = name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')

  return (
    <div className="flex items-center gap-3.5 border border-[var(--color-line)] bg-[var(--color-paper)] p-5">
      <div className="grid h-10 w-10 shrink-0 place-items-center border border-[var(--color-line)] font-mono text-[0.72rem] font-medium text-[var(--color-ink-dim)]">
        {initials}
      </div>
      <div className="min-w-0">
        <div className="truncate text-[0.9rem] font-medium text-[var(--color-ink)]">{name}</div>
        <div className="mt-0.5 flex items-center gap-1.5">
          <span className={`h-1.5 w-1.5 rounded-full ${live ? 'bg-[var(--color-signal)]' : 'bg-[var(--color-amber)]'}`} />
          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--color-ink-faint)]">
            {live ? category : 'Planned'}
          </span>
        </div>
      </div>
    </div>
  )
}
