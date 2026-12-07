"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { KeyFigureCard } from "@/components/key-figure-card";
import type { KeyFigure } from "@/lib/types";
import { parseFigureValue } from "@/lib/parse-figure";

export function FiguresBoard({ figures }: { figures: KeyFigure[] }) {
  const shares = figures
    .map((figure) => {
      const parsed = parseFigureValue(figure.value);
      if (parsed.kind !== "share") return null;
      return {
        label: figure.label.length > 28 ? `${figure.label.slice(0, 26)}…` : figure.label,
        fullLabel: figure.label,
        value: Number(parsed.value.toFixed(1)),
      };
    })
    .filter((item): item is NonNullable<typeof item> => item != null);

  return (
    <div className="space-y-4">
      {shares.length >= 2 ? (
        <figure className="rounded-3xl border border-line bg-panel p-4 sm:p-5">
          <figcaption className="font-display text-lg font-extrabold tracking-tight">
            Les parts, côte à côte
          </figcaption>
          <p className="mt-1 text-sm text-mute">
            Même unité visuelle pour comparer les pourcentages de la fiche — sans les mélanger à d&apos;autres objets.
          </p>
          <div className="mt-4 w-full" style={{ height: Math.max(160, shares.length * 44) }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={shares} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
                <CartesianGrid stroke="#2a2e38" horizontal={false} />
                <XAxis
                  type="number"
                  domain={[0, 100]}
                  tick={{ fill: "#9aa1ad", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  unit=" %"
                />
                <YAxis
                  type="category"
                  dataKey="label"
                  width={118}
                  tick={{ fill: "#f3f5f8", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: "rgba(255,255,255,0.04)" }}
                  contentStyle={{
                    background: "#12141a",
                    border: "1px solid #2a2e38",
                    borderRadius: 12,
                    color: "#f3f5f8",
                  }}
                  formatter={(value) => [`${value} %`, "Part"]}
                  labelFormatter={(_, payload) => payload?.[0]?.payload?.fullLabel ?? ""}
                />
                <Bar
                  dataKey="value"
                  fill="#a8b4d4"
                  radius={[0, 8, 8, 0]}
                  barSize={16}
                  isAnimationActive
                  animationBegin={60}
                  animationDuration={900}
                  animationEasing="ease-out"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </figure>
      ) : null}

      <div className="grid gap-3 sm:grid-cols-2">
        {figures.map((figure) => (
          <KeyFigureCard key={`${figure.label}-${figure.value}`} figure={figure} peers={figures} />
        ))}
      </div>
    </div>
  );
}
