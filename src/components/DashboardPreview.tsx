import {
  LayoutGrid,
  Users,
  Megaphone,
  GitBranch,
  IndianRupee,
  PhoneCall,
  FileBarChart,
  Plug,
  Settings,
} from 'lucide-react'
import { dashboardKpis, revenueBySource, attentionItems } from '../lib/data'
import RevenueChart from './RevenueChart'
import { LinkButton, Reveal } from './ui'

const navItems = [
  { label: 'Overview', icon: LayoutGrid, active: true },
  { label: 'Leads', icon: Users },
  { label: 'Campaigns', icon: Megaphone },
  { label: 'Attribution', icon: GitBranch },
  { label: 'Revenue', icon: IndianRupee },
  { label: 'Follow-ups', icon: PhoneCall },
  { label: 'Reports', icon: FileBarChart },
  { label: 'Integrations', icon: Plug },
  { label: 'Settings', icon: Settings },
]

const levelColor: Record<string, string> = {
  high: 'bg-[var(--color-alert)]',
  mid: 'bg-[var(--color-amber)]',
  low: 'bg-[var(--color-ink-faint)]',
}

export default function DashboardPreview() {
  return (
    <Reveal className="border border-[var(--color-line)] bg-[var(--color-paper)] shadow-[0_1px_0_var(--color-line)]">
      <div className="flex items-center justify-between border-b border-[var(--color-line)] px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[var(--color-signal)]" />
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--color-ink-dim)]">
            Attribera — Overview
          </span>
        </div>
        <span className="border border-[var(--color-line)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--color-ink-faint)]">
          Demo data
        </span>
      </div>

      <div className="flex flex-col lg:flex-row">
        <nav className="flex shrink-0 gap-1 overflow-x-auto border-b border-[var(--color-line)] p-3 lg:w-[186px] lg:flex-col lg:gap-0.5 lg:overflow-visible lg:border-b-0 lg:border-r lg:p-4">
          {navItems.map((item) => (
            <div
              key={item.label}
              className={`flex shrink-0 items-center gap-2.5 whitespace-nowrap px-3 py-2 text-[0.82rem] font-medium ${
                item.active ? 'bg-[var(--color-signal-dim)] text-[var(--color-signal-ink)]' : 'text-[var(--color-ink-dim)]'
              }`}
            >
              <item.icon size={15} strokeWidth={1.8} />
              {item.label}
            </div>
          ))}
        </nav>

        <div className="flex-1 p-5 md:p-6">
          <div className="grid grid-cols-2 gap-px border border-[var(--color-line)] bg-[var(--color-line)] sm:grid-cols-4">
            {dashboardKpis.map((kpi) => (
              <div key={kpi.label} className="bg-[var(--color-paper)] p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--color-ink-faint)]">{kpi.label}</div>
                <div className="mt-2 font-mono text-[1.15rem] font-medium text-[var(--color-ink)]">{kpi.value}</div>
                <div className="mt-1 text-[0.72rem] text-[var(--color-ink-faint)]">{kpi.sub}</div>
              </div>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[1.3fr_1fr]">
            <div className="border border-[var(--color-line)] p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--color-ink-faint)]">Revenue by Source</span>
                <span className="font-mono text-[10px] text-[var(--color-ink-faint)]">This month</span>
              </div>
              <RevenueChart data={revenueBySource} />
            </div>

            <div className="border border-[var(--color-line)] p-5">
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--color-ink-faint)]">Attention Required</span>
              <ul className="mt-4 flex flex-col gap-3.5">
                {attentionItems.map((item) => (
                  <li key={item.text} className="flex items-start gap-2.5">
                    <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${levelColor[item.level]}`} />
                    <div>
                      <div className="text-[0.82rem] leading-snug text-[var(--color-ink)]">{item.text}</div>
                      <div className="mt-0.5 font-mono text-[10.5px] text-[var(--color-ink-faint)]">{item.meta}</div>
                    </div>
                  </li>
                ))}
              </ul>
              <LinkButton to="/contact" size="md" className="mt-5 w-full">
                Recover Leads
              </LinkButton>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  )
}
