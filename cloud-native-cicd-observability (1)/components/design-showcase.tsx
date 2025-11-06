import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function DesignShowcase() {
  // 3-5 colors total: primary + neutrals + a single accent from the theme tokens
  const swatches = [
    { name: "Primary", var: "var(--color-primary)" },
    { name: "Accent", var: "var(--color-accent)" },
    { name: "Card", var: "var(--color-card)" },
    { name: "Foreground", var: "var(--color-foreground)" },
  ]

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 md:py-14">
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Color Palette</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            {swatches.map((s) => (
              <div key={s.name} className="rounded-md border border-border p-3">
                <div aria-label={`${s.name} swatch`} className="h-14 w-full rounded" style={{ background: s.var }} />
                <div className="mt-2 text-sm">
                  <div className="font-medium">{s.name}</div>
                  <div className="text-muted-foreground">{s.var}</div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Typography</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-balance text-2xl font-semibold leading-7">Heading Font: Geist Sans</p>
            <p className="leading-6 text-muted-foreground">
              Body font also uses Geist Sans for consistency. Line-height targets 1.4–1.6 for readability. We keep a
              maximum of two font families per the guidelines.
            </p>
            <div className="rounded-md border border-border p-3">
              <div className="text-sm text-muted-foreground">Example body paragraph</div>
              <p className="mt-2 leading-6">
                GitOps with Argo CD: declare desired state in Git, build immutable images in CI, and continuously sync
                your cluster with safe automated rollouts.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
