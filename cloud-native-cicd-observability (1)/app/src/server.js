const http = require("http")

const port = process.env.PORT ? Number(process.env.PORT) : 3000

const server = http.createServer((req, res) => {
  if (req.url === "/healthz") {
    res.writeHead(200, { "Content-Type": "text/plain" })
    return res.end("ok")
  }
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" })
  res.end(`
    <!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <title>Cloud Native CI/CD Showcase</title>
        <style>
          body { font-family: system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif; margin: 0; padding: 0; color: #0f172a; background: #f8fafc; }
          header { background: #0ea5e9; color: white; padding: 2rem; }
          main { padding: 2rem; max-width: 960px; margin: 0 auto; }
          h1, h2 { margin: 0 0 0.5rem 0; }
          section { background: white; border: 1px solid #e2e8f0; border-radius: 0.5rem; padding: 1rem; margin-top: 1rem; }
          code, pre { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace; }
          pre { background: #0b1020; color: #e2e8f0; padding: 1rem; border-radius: 0.5rem; overflow-x: auto; }
          .muted { color: #475569; }
          .pill { display: inline-block; background: #e0f2fe; color: #075985; border-radius: 999px; padding: 0.25rem 0.5rem; font-size: 0.75rem; font-weight: 600; }
          a { color: #0369a1; }
          footer { text-align: center; padding: 2rem; color: #64748b; }
        </style>
      </head>
      <body>
        <header>
          <h1>Cloud Native CI/CD + Observability</h1>
          <p class="muted">Kubernetes • Argo CD • Immutable Images • GitOps</p>
        </header>
        <main>
          <section>
            <h2>App Status</h2>
            <p>Server time: <strong>${new Date().toISOString()}</strong></p>
            <p>Health endpoint: <a href="/healthz">/healthz</a> (returns "ok")</p>
            <span class="pill">PORT=${port}</span>
          </section>

          <section>
            <h2>How this deploys</h2>
            <ol>
              <li>Push code to the repo. GitHub Actions builds and pushes the Docker image.</li>
              <li>The workflow updates the Kubernetes Deployment image tag to the commit SHA and commits it back.</li>
              <li>Argo CD watches the repo path and auto-syncs to the cluster.</li>
            </ol>
            <p class="muted">Result: immutable, auditable deployments driven by Git.</p>
          </section>

          <section>
            <h2>Quickstart: Local Docker</h2>
            <pre><code># Step 1
cd app
# Step 2
npm install
# Step 3
docker build -t showcase-app .
# Step 4
docker run -p 3000:3000 showcase-app</code></pre>
            <p>Open http://localhost:3000 to view this page.</p>
          </section>

          <section>
            <h2>Argo CD Application (example)</h2>
            <pre><code>apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: cloud-native-cicd-observability
  namespace: argocd
spec:
  project: default
  source:
    repoURL: https://github.com/Maryamcoco/cloud-native-cicd-observability
    targetRevision: HEAD
    path: k8s
  destination:
    server: https://kubernetes.default.svc
    namespace: default
  syncPolicy:
    automated:
      prune: true
      selfHeal: true</code></pre>
          </section>

          <section>
            <h2>Kubernetes (example)</h2>
            <pre><code># deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: cloud-native-app
spec:
  replicas: 2
  selector:
    matchLabels:
      app: cloud-native-app
  template:
    metadata:
      labels:
        app: cloud-native-app
    spec:
      containers:
        - name: webapp
          image: &lt;your-dockerhub-username&gt;/cloud-native-app:latest
          ports:
            - containerPort: 3000

---
# service.yaml
apiVersion: v1
kind: Service
metadata:
  name: cloud-native-service
spec:
  selector:
    app: cloud-native-app
  ports:
    - port: 80
      targetPort: 3000
  type: LoadBalancer</code></pre>
          </section>
        </main>
        <footer>Built for GitOps with Argo CD • Kubernetes</footer>
      </body>
    </html>
  `)
})

server.listen(port, () => {
  console.log(`[server] listening on http://0.0.0.0:${port}`)
})
