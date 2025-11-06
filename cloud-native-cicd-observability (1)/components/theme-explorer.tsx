"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

type Palette = {
  name: string
  tokens: {
    primary: string
    accent: string
    card: string
    foreground: string
  }
  note?: string
}

const PALETTES: Palette[] = [
  {
    name: "Ocean",
    tokens: {
      primary: "#0070f3",
      accent: "#00c6ff",
      card: "#f5f7fa",
      foreground: "#111827",
    },
    note: "Cool, modern defaults for dashboards",
  },
  {
    name: "Emerald",
    tokens: {
      primary: "#0f766e",
      accent: "#14b8a6",
      card: "#f6fbf9",
      foreground: "#0b1220",
    },
    note: "Calm green tones with high readability",
  },
  {
    name: "Slate",
    tokens: {
      primary: "#0f172a",
      accent: "#38bdf8",
      card: "#f8fafc",
      foreground: "#0a0a0a",
    },
    note: "Minimal, neutral UI with cyan accents",
  },
  {
    name: "Sunset",
    tokens: { primary: "#f97316", accent: "#fb7185", card: "#fff7ed", foreground: "#111827" },
    note: "Warm, energetic palette with strong contrast",
  },
  {
    name: "Indigo",
    tokens: { primary: "#1e3a8a", accent: "#38bdf8", card: "#f1f5f9", foreground: "#0f172a" },
    note: "Deep indigo with a bright cyan accent",
  },
]

function applyTokens(tokens: Palette["tokens"]) {
  const root = document.documentElement

  // tokens used by DesignShowcase and other components that reference --color-*
  root.style.setProperty("--color-primary", tokens.primary)
  root.style.setProperty("--color-accent", tokens.accent)
  root.style.setProperty("--color-card", tokens.card)
  root.style.setProperty("--color-foreground", tokens.foreground)

  // brand tokens that feed the theme primitives in globals.css
  root.style.setProperty("--brand-primary", tokens.primary)
  root.style.setProperty("--brand-accent", tokens.accent)
  root.style.setProperty("--brand-card", tokens.card)
  root.style.setProperty("--brand-foreground", tokens.foreground)

  // theme primitives for immediate UI updates (mapped by @theme inline)
  root.style.setProperty("--primary", tokens.primary)
  root.style.setProperty("--accent", tokens.accent)
  root.style.setProperty("--card", tokens.card)
  root.style.setProperty("--foreground", tokens.foreground)
}

function readCurrentTokens(): Palette["tokens"] {
  const s = getComputedStyle(document.documentElement)
  return {
    primary: s.getPropertyValue("--color-primary").trim(),
    accent: s.getPropertyValue("--color-accent").trim(),
    card: s.getPropertyValue("--color-card").trim(),
    foreground: s.getPropertyValue("--color-foreground").trim(),
  }
}

export function ThemeExplorer() {
  const initialRef = useRef<Palette["tokens"] | null>(null)
  const [active, setActive] = useState<string | null>(null)
  const [current, setCurrent] = useState<Palette["tokens"] | null>(null)

  // load initial
  useEffect(() => {
    const init = readCurrentTokens()
    initialRef.current = init
    setCurrent(init)
    const saved = localStorage.getItem("v0-theme-palette")
    if (saved) {
      try {
        const parsed: Palette["tokens"] = JSON.parse(saved)
        applyTokens(parsed)
        setCurrent(parsed)
        // try find name
        const match = PALETTES.find((p) =>
          ["primary", "accent", "card", "foreground"].every((k) => (parsed as any)[k] === (p.tokens as any)[k]),
        )
        setActive(match?.name ?? "Custom")
      } catch {
        // ignore
      }
    }
  }, [])

  const exportCss = useMemo(() => {
    const t = current
    if (!t) return ""
    return `:root {
  --color-primary: ${t.primary};
  --color-accent: ${t.accent};
  --color-card: ${t.card};
  --color-foreground: ${t.foreground};
  --brand-primary: ${t.primary};
  --brand-accent: ${t.accent};
  --brand-card: ${t.card};
  --brand-foreground: ${t.foreground};
}`
  }, [current])

  async function copyExport() {
    try {
      await navigator.clipboard.writeText(exportCss)
    } catch {
      // noop
    }
  }

  function handleApply(p: Palette) {
    applyTokens(p.tokens)
    localStorage.setItem("v0-theme-palette", JSON.stringify(p.tokens))
    setActive(p.name)
    setCurrent(p.tokens)
  }

  function handleReset() {
    const init = initialRef.current
    if (!init) return
    applyTokens(init)
    localStorage.removeItem("v0-theme-palette")
    setActive(null)
    setCurrent(init)
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 md:py-14" aria-label="Theme Explorer">
      <Card>
        <CardHeader className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <CardTitle className="text-pretty">Explore more designs</CardTitle>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={copyExport} aria-label="Copy current theme tokens">
              Copy tokens
            </Button>
            <Button variant="outline" onClick={handleReset} aria-label="Reset to initial tokens">
              Reset
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            {PALETTES.map((p) => (
              <div key={p.name} className="rounded-md border border-border p-3">
                <div className="mb-2 flex items-center justify-between">
                  <div className="font-medium">{p.name}</div>
                  {active === p.name ? <span className="text-xs text-muted-foreground">Active</span> : null}
                </div>
                <div className="grid grid-cols-4 gap-2">
                  <div className="h-10 rounded" style={{ background: p.tokens.primary }} aria-label="Primary swatch" />
                  <div className="h-10 rounded" style={{ background: p.tokens.accent }} aria-label="Accent swatch" />
                  <div className="h-10 rounded border" style={{ background: p.tokens.card }} aria-label="Card swatch" />
                  <div
                    className="h-10 rounded"
                    style={{ background: p.tokens.foreground }}
                    aria-label="Foreground swatch"
                  />
                </div>
                {p.note ? <p className="mt-2 text-xs text-muted-foreground">{p.note}</p> : null}
                <Button className="mt-3 w-full" onClick={() => handleApply(p)} aria-label={`Apply ${p.name} palette`}>
                  Apply palette
                </Button>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-md border border-dashed border-border p-3">
            <div className="text-xs text-muted-foreground">Export CSS tokens</div>
            <pre className="mt-2 overflow-x-auto text-sm leading-6">
              <code>{exportCss}</code>
            </pre>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
