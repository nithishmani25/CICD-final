export function Hero() {
  return (
    <header className="bg-card border-b border-border">
      <div className="mx-auto max-w-5xl px-4 py-12 md:py-16">
        <h1 className="text-balance text-3xl md:text-5xl font-semibold tracking-tight">
          Cloud Native CI/CD with Kubernetes and Argo&nbsp;CD
        </h1>
        <p className="mt-3 md:mt-4 text-pretty text-muted-foreground max-w-2xl">
          GitOps-driven deployments: Build in CI, push immutable images, declare state in Git, and let Argo&nbsp;CD
          continuously sync to your cluster.
        </p>
      </div>
    </header>
  )
}
