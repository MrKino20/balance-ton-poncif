"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { ChartSpec } from "@/lib/types";

export function FactChart({ chart }: { chart: ChartSpec }) {
  return (
    <figure className="rounded-3xl border border-line bg-panel p-4 sm:p-6">
      <figcaption>
        <h2 className="font-display text-xl font-extrabold tracking-tight">{chart.title}</h2>
        <p className="mt-1 text-sm text-mute">Unité : {chart.unit}</p>
      </figcaption>
      <div className="mt-4 h-[320px] w-full sm:h-[360px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chart.data} layout="vertical" margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="#2a2a31" horizontal={false} />
            <XAxis
              type="number"
              tick={{ fill: "#9c978e", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              type="category"
              dataKey="label"
              width={132}
              tick={{ fill: "#f4f0e6", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              cursor={{ fill: "rgba(255,255,255,0.04)" }}
              contentStyle={{
                background: "#101013",
                border: "1px solid #2a2a31",
                borderRadius: 12,
                color: "#f4f0e6",
              }}
              formatter={(value) => [`${value} ${chart.unit}`, "Valeur"]}
            />
            <Bar
              dataKey="value"
              fill="#a8b4d4"
              radius={[0, 8, 8, 0]}
              barSize={18}
              isAnimationActive
              animationBegin={80}
              animationDuration={900}
              animationEasing="ease-out"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-mute">{chart.note}</p>
    </figure>
  );
}
