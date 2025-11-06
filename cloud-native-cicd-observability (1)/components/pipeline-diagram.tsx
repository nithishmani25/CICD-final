"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function PipelineDiagram() {
  return (
    <section aria-labelledby="pipeline-title" className="w-full">
      <h2 id="pipeline-title" className="text-balance text-2xl md:text-3xl font-semibold mb-4">
        Pipeline Overview
      </h2>

      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-4">
          <Stage title="CI Build" description="Build • Test • Package" />
          <Connector />
          <Stage title="Argo CD" description="GitOps Sync • Self-heal" />
          <Connector />
          <Stage title="Kubernetes" description="Deploy • Scale • Run" />
        </div>

        <p className="text-muted-foreground text-sm">
          The animated dot represents changes flowing from CI to Argo CD and into the Kubernetes cluster.
        </p>
      </div>

      <style jsx>{`
        @keyframes slide {
          0% { transform: translateX(0); opacity: 0.85; }
          50% { opacity: 1; }
          100% { transform: translateX(100%); opacity: 0.85; }
        }
      `}</style>
    </section>
  )
}

function Stage({ title, description }: { title: string; description: string }) {
  return (
    <Card className="min-w-[180px] flex-1 bg-[var(--brand-card)] border border-border">
      <CardHeader className="pb-2">
        <CardTitle className="text-base md:text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">{description}</CardContent>
    </Card>
  )
}

function Connector() {
  return (
    <div className="relative h-2 w-16 md:w-24 rounded bg-gradient-to-r from-[var(--brand-primary)]/40 to-[var(--brand-accent)]/40 overflow-hidden">
      <span
        aria-hidden="true"
        className="absolute left-0 top-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-[var(--brand-primary)]"
        style={{ animation: "slide 2.8s linear infinite" }}
      />
    </div>
  )
}
