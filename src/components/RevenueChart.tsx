import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { fmtRupee } from '../lib/format'

export default function RevenueChart({ data }: { data: { name: string; value: number; color: string }[] }) {
  return (
    <div className="h-[220px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: 8, bottom: 8 }} barCategoryGap="20%">
          <XAxis
            dataKey="name"
            axisLine={{ stroke: 'var(--color-line)' }}
            tickLine={false}
            interval={0}
            tickMargin={10}
            tick={{ fill: 'var(--color-ink-faint)', fontSize: 10, fontFamily: 'IBM Plex Mono' }}
          />
          <Tooltip
            cursor={{ fill: 'var(--color-paper-dim)' }}
            contentStyle={{
              background: 'var(--color-ink)',
              border: 'none',
              borderRadius: 0,
              fontSize: 12,
              fontFamily: 'IBM Plex Mono',
              color: 'var(--color-paper)',
            }}
            labelStyle={{ color: 'var(--color-paper)' }}
            formatter={(value) => [fmtRupee(Number(value)), 'Revenue']}
          />
          <Bar dataKey="value" radius={[2, 2, 0, 0]} maxBarSize={56}>
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
