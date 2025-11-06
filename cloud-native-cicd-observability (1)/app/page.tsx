import { Hero } from "@/components/hero"
import { PipelineSteps } from "@/components/pipeline-steps"
import { CodeSnippet } from "@/components/code-snippet"
import { argoAppYaml, deploymentYaml, serviceYaml, githubActionsYaml, ingressYaml } from "@/lib/snippets"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { DesignShowcase } from "@/components/design-showcase"
import { LiveStatus } from "@/components/live-status"
import { DeploymentChecklist } from "@/components/deployment-checklist"

export default function Page() {
  return (
    <main className="min-h-dvh">
      <Hero />
      <section className="mx-auto max-w-5xl px-4 py-10 md:py-14">
        <PipelineSteps />
      </section>

      <section className="mx-auto max-w-5xl px-4 py-10 md:py-14">
        <DesignShowcase />
      </section>

      <LiveStatus />

      <section className="mx-auto max-w-5xl px-4 pb-16">
        <h2 className="text-balance text-2xl font-semibold tracking-tight mb-4">Reference Configuration</h2>
        <p className="text-muted-foreground mb-6">
          Copy these manifests and workflow templates into your repository. Update the Docker image and repo URLs to
          match your setup.
        </p>

        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="argo">
            <AccordionTrigger>Argo CD Application (argocd/application.yaml)</AccordionTrigger>
            <AccordionContent>
              <CodeSnippet language="yaml" code={argoAppYaml} />
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="deploy">
            <AccordionTrigger>Kubernetes Deployment (k8s/deployment.yaml)</AccordionTrigger>
            <AccordionContent>
              <CodeSnippet language="yaml" code={deploymentYaml} />
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="service">
            <AccordionTrigger>Kubernetes Service (k8s/service.yaml)</AccordionTrigger>
            <AccordionContent>
              <CodeSnippet language="yaml" code={serviceYaml} />
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="workflow">
            <AccordionTrigger>GitHub Actions CI/CD (example)</AccordionTrigger>
            <AccordionContent>
              <CodeSnippet language="yaml" code={githubActionsYaml} />
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="ingress">
            <AccordionTrigger>Kubernetes Ingress (k8s/ingress.yaml)</AccordionTrigger>
            <AccordionContent>
              <CodeSnippet language="yaml" code={ingressYaml} />
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <div className="mt-8 text-sm text-muted-foreground">
          Health endpoint is available at{" "}
          <code className="px-1 py-0.5 rounded bg-muted text-foreground">/api/health</code>.
        </div>

        <DeploymentChecklist />
      </section>
    </main>
  )
}
