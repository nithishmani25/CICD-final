import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { CodeSnippet } from "@/components/code-snippet"

const dockerCommands = `# Build and push (replace <username>)
docker build -t <username>/cloud-native-app:latest ./app
docker push <username>/cloud-native-app:latest
`

const k8sCommands = `# Apply Kubernetes manifests
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
# Optional if using ingress
kubectl apply -f k8s/ingress.yaml
`

const argocdCommands = `# Apply Argo CD Application and sync
kubectl apply -f argocd/application.yaml
# Then sync in Argo CD UI or CLI:
# argocd app sync cloud-native-cicd-observability
`

const verifyCommands = `# Verify workloads and access
kubectl get pods
kubectl get svc cloud-native-service
# Open LoadBalancer/ingress URL in your browser
`

export function DeploymentChecklist() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10 md:py-14">
      <Card>
        <CardHeader>
          <CardTitle>Deploy and Run — Checklist</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-sm text-muted-foreground">
            Follow these steps to build, push, deploy, and verify the application on your Kubernetes cluster with Argo
            CD.
          </p>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="docker">
              <AccordionTrigger>1) Build and Push Image</AccordionTrigger>
              <AccordionContent>
                <CodeSnippet language="bash" code={dockerCommands} />
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="k8s">
              <AccordionTrigger>2) Apply Kubernetes Manifests</AccordionTrigger>
              <AccordionContent>
                <CodeSnippet language="bash" code={k8sCommands} />
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="argocd">
              <AccordionTrigger>3) Deploy via Argo CD</AccordionTrigger>
              <AccordionContent>
                <CodeSnippet language="bash" code={argocdCommands} />
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="verify">
              <AccordionTrigger>4) Verify Deployment</AccordionTrigger>
              <AccordionContent>
                <CodeSnippet language="bash" code={verifyCommands} />
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
    </section>
  )
}
