"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Line, LineChart, XAxis, YAxis, ResponsiveContainer, CartesianGrid, Legend } from "recharts"

type Point = { t: string; cpu: number; mem: number }

export function ObservabilityChart() {
  const [series, setSeries] = useState<Point[]>([])
  const last = useRef<{ cpu: number; mem: number }>({ cpu: 32, mem: 48 })

  useEffect(() => {
    const push = () => {
      last.current = {
        cpu: clamp(jitter(last.current.cpu, 6), 2, 95),
        mem: clamp(jitter(last.current.mem, 5), 8, 98),
      }
      const now = new Date()
      setSeries((prev) => {
        const next = [
          ...prev,
          {
            t: now.toLocaleTimeString([], { minute: "2-digit", second: "2-digit" }),
            cpu: last.current.cpu,
            mem: last.current.mem,
          },
        ]
        return next.length > 30 ? next.slice(next.length - 30) : next
      })
    }
    push()
    const id = setInterval(push, 2000)
    return () => clearInterval(id)
  }, [])

  const latest = series[series.length - 1]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">Observability: CPU & Memory</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4 grid grid-cols-2 gap-4 text-sm">
          <Stat label="CPU" value={latest ? `${latest.cpu.toFixed(0)}%` : "—"} color="var(--brand-primary)" />
          <Stat label="Memory" value={latest ? `${latest.mem.toFixed(0)}%` : "—"} color="var(--brand-accent)" />
        </div>

        <ChartContainer
          className="h-[280px]"
          config={{
            cpu: { label: "CPU %", color: "hsl(var(--chart-1))" },
            mem: { label: "Memory %", color: "hsl(var(--chart-2))" },
          }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={series} margin={{ top: 10, bottom: 10, left: 0, right: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="t" />
              <YAxis domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
              <Legend />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line type="monotone" dataKey="cpu" stroke="var(--color-cpu)" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="mem" stroke="var(--color-mem)" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>

      <style jsx>{`
        :global(:root) {
          --color-cpu: var(--brand-primary);
          --color-mem: var(--brand-accent);
        }
      `}</style>
    </Card>
  )
}

function Stat({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="rounded-md border p-3" style={{ borderColor: `${color}33` }}>
      <div className="text-muted-foreground">{label}</div>
      <div className="text-foreground text-lg font-semibold" style={{ color }}>
        {value}
      </div>
    </div>
  )
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n))
}
function jitter(n: number, amount: number) {
  return n + (Math.random() * 2 - 1) * amount
}
