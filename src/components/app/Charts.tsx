'use client';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const fmt = (n: number) => (Math.abs(n) >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : Math.abs(n) >= 1e3 ? `${Math.round(n / 1e3)}k` : String(Math.round(n)));

export function RunoffChart({ data }: { data: { label: string; liability: number; rou: number }[] }) {
  return (
    <div role="img" aria-label="Projected lease liability and right-of-use asset balances over the next 24 months" className="h-[280px] w-full">
      <ResponsiveContainer>
        <AreaChart data={data} margin={{ left: 0, right: 8, top: 8 }}>
          <defs>
            <linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0b5e4a" stopOpacity={0.35} /><stop offset="100%" stopColor="#0b5e4a" stopOpacity={0.02} /></linearGradient>
          </defs>
          <CartesianGrid stroke="#e9eee7" vertical={false} />
          <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#72836d' }} tickLine={false} axisLine={false} interval={3} />
          <YAxis tickFormatter={fmt} tick={{ fontSize: 11, fill: '#72836d' }} tickLine={false} axisLine={false} width={48} />
          <Tooltip formatter={(v: number) => v.toLocaleString('en-US', { maximumFractionDigits: 0 })} contentStyle={{ borderRadius: 8, border: '1px solid #dde6da', fontSize: 12 }} />
          <Area type="monotone" dataKey="liability" name="Lease liability" stroke="#0b5e4a" strokeWidth={2} fill="url(#gl)" />
          <Area type="monotone" dataKey="rou" name="ROU asset" stroke="#2ca67b" strokeWidth={2} strokeDasharray="4 3" fill="none" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function PaymentsChart({ data }: { data: { label: string; payments: number }[] }) {
  return (
    <div role="img" aria-label="Lease payments by year" className="h-[220px] w-full">
      <ResponsiveContainer>
        <BarChart data={data} margin={{ left: 0, right: 8, top: 8 }}>
          <CartesianGrid stroke="#e9eee7" vertical={false} />
          <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#72836d' }} tickLine={false} axisLine={false} />
          <YAxis tickFormatter={fmt} tick={{ fontSize: 11, fill: '#72836d' }} tickLine={false} axisLine={false} width={48} />
          <Tooltip formatter={(v: number) => v.toLocaleString('en-US', { maximumFractionDigits: 0 })} contentStyle={{ borderRadius: 8, border: '1px solid #dde6da', fontSize: 12 }} />
          <Bar dataKey="payments" name="Undiscounted payments" fill="#0b5e4a" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
