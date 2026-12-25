"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

/** Grafik 14 hari: pageview (amber) vs kunjungan unik (navy) — mode gelap G-DOS. */
export function GrafikAnalitik({
  data,
}: {
  data: { hari: string; label: string; pageview: number; unik: number }[];
}) {
  return (
    <div className="h-64 w-full" role="img" aria-label="Grafik pageview dan kunjungan unik 14 hari terakhir">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="gradPv" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fbbf24" stopOpacity={0.5} />
              <stop offset="100%" stopColor="#fbbf24" stopOpacity={0.03} />
            </linearGradient>
            <linearGradient id="gradUnik" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5c87b8" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#5c87b8" stopOpacity={0.03} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#1b3455" strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="label"
            tick={{ fill: "#5c87b8", fontSize: 10, fontFamily: "var(--font-jetbrains)" }}
            axisLine={{ stroke: "#1b3455" }}
            tickLine={false}
          />
          <YAxis
            allowDecimals={false}
            tick={{ fill: "#5c87b8", fontSize: 10, fontFamily: "var(--font-jetbrains)" }}
            axisLine={false}
            tickLine={false}
            width={32}
          />
          <Tooltip
            contentStyle={{
              background: "#060d1f",
              border: "1px solid #1b3455",
              borderRadius: 12,
              fontFamily: "var(--font-jetbrains)",
              fontSize: 12,
              color: "#e6eef8",
            }}
            labelStyle={{ color: "#fbbf24" }}
            cursor={{ stroke: "#f59e0b", strokeDasharray: "4 4" }}
          />
          <Area
            type="monotone"
            dataKey="pageview"
            name="Pageview"
            stroke="#fbbf24"
            strokeWidth={2}
            fill="url(#gradPv)"
          />
          <Area
            type="monotone"
            dataKey="unik"
            name="Kunjungan unik"
            stroke="#5c87b8"
            strokeWidth={2}
            fill="url(#gradUnik)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
