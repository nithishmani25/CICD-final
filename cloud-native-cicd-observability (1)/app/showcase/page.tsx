import { Hero } from "@/components/hero"
import { PipelineSteps } from "@/components/pipeline-steps"
import { DesignShowcase } from "@/components/design-showcase"
import { LiveStatus } from "@/components/live-status"
import { DeploymentChecklist } from "@/components/deployment-checklist"
import { CodeSnippet } from "@/components/code-snippet"
import { PipelineDiagram } from "@/components/pipeline-diagram"
import { ObservabilityChart } from "@/components/observability-chart"
import { ThemeExplorer } from "@/components/theme-explorer"
import { argoAppYaml, deploymentYaml, serviceYaml, ingressYaml, githubActionsYaml } from "@/lib/snippets"

export default function ShowcasePage() {
  return (
    <main className="min-h-dvh px-4 py-10 md:py-16">
      <section className="mx-auto w-full max-w-5xl space-y-10 md:space-y-16">
        <Hero
          title="Cloud Native CI/CD with Argo CD"
          subtitle="GitOps-driven deployments: build immutable images in CI, declare state in Git, and continuously sync to Kubernetes with Argo CD."
          cta={{ href: "#reference", label: "View Reference Config" }}
        />
        <LiveStatus />
        <PipelineDiagram />
        <ObservabilityChart />
        <PipelineSteps />
        <DesignShowcase />
        <ThemeExplorer />
        <DeploymentChecklist />
        <section id="reference" className="pt-4" aria-label="Reference Configuration">
          <h2 className="text-pretty text-balance text-2xl font-semibold tracking-tight md:text-3xl">
            Reference configuration
          </h2>
          <p className="mt-2 text-muted-foreground">
            Copy these manifests and workflow templates into your repository. Update the Docker image and repo URLs to
            match your setup.
          </p>
          <div className="mt-6 space-y-8">
            <div>
              <h3 className="mb-2 text-lg font-medium">Argo CD Application (argocd/application.yaml)</h3>
              <CodeSnippet language="yaml" code={argoAppYaml} />
            </div>
            <div>
              <h3 className="mb-2 text-lg font-medium">Kubernetes Deployment (k8s/deployment.yaml)</h3>
              <CodeSnippet language="yaml" code={deploymentYaml} />
            </div>
            <div>
              <h3 className="mb-2 text-lg font-medium">Kubernetes Service (k8s/service.yaml)</h3>
              <CodeSnippet language="yaml" code={serviceYaml} />
            </div>
            <div>
              <h3 className="mb-2 text-lg font-medium">Kubernetes Ingress (k8s/ingress.yaml)</h3>
              <CodeSnippet language="yaml" code={ingressYaml} />
            </div>
            <div>
              <h3 className="mb-2 text-lg font-medium">GitHub Actions CI/CD (example workflow)</h3>
              <CodeSnippet language="yaml" code={githubActionsYaml} />
            </div>
          </div>
        </section>
      </section>
    </main>
  )
}
