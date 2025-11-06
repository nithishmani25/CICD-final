import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function PipelineSteps() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardHeader>
          <CardTitle>Build & Push</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          CI builds the image for the app, tags with commit SHA and latest, and pushes to your registry (e.g., Docker
          Hub).
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Declare in Git</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          The repository stores Kubernetes manifests. CI updates the Deployment image tag to the new SHA and commits the
          change.
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Sync with Argo CD</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Argo CD watches the repo and automatically syncs changes to the cluster with self-heal and prune enabled.
        </CardContent>
      </Card>
    </div>
  )
}
