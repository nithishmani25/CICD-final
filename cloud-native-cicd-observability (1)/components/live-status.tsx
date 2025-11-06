"use client"

import useSWR from "swr"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const fetcher = async (url: string) => {
  const res = await fetch(url, { cache: "no-store" })
  if (!res.ok) throw new Error("Health check failed")
  return (await res.json()) as { ok: boolean; service?: string }
}

export function LiveStatus() {
  const { data, error, isLoading } = useSWR("/api/health", fetcher, { refreshInterval: 4000 })

  const healthy = !!data?.ok && !error
  const label = isLoading ? "Checking..." : healthy ? "Healthy" : "Unhealthy"
  const tone = isLoading ? "outline" : healthy ? "default" : "destructive"

  return (
    <section id="runtime" className="mx-auto max-w-5xl px-4 py-10 md:py-14">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Runtime Status</CardTitle>
          <Badge variant={tone} aria-live="polite" aria-atomic="true">
            {label}
          </Badge>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>
            Health endpoint: <code className="rounded bg-muted px-1 py-0.5 text-foreground">/api/health</code>
          </p>
          {data?.service ? (
            <p>
              Service: <span className="text-foreground">{data.service}</span>
            </p>
          ) : null}
          {error ? <p className="text-destructive">Failed to fetch health status.</p> : null}
        </CardContent>
      </Card>
    </section>
  )
}
