# Cloud-Native CI/CD with Kubernetes + Argo CD

This repository provides a minimal, production-friendly CI/CD pipeline for deploying a web application to Kubernetes using Docker, GitHub Actions, and Argo CD (GitOps).

## Repository Structure
- `k8s/` — Kubernetes manifests (Deployment, Service)
- `argocd/` — Argo CD Application manifest to watch this repo
- `.github/workflows/ci-cd.yaml` — CI/CD pipeline

## How It Works
1. On push to `main`, GitHub Actions:
   - Builds and pushes a Docker image tagged with the commit SHA and `latest`.
   - Updates `k8s/deployment.yaml` to use the immutable SHA tag.
   - Commits and pushes that change back to the repo.
2. Argo CD (auto-sync) detects the manifest change and deploys to the cluster.

## Prerequisites
- A Kubernetes cluster with Argo CD installed.
- Docker Hub account (or adjust to GHCR).
- GitHub repository secrets:
  - `DOCKER_USERNAME` — Docker Hub username
  - `DOCKER_PASSWORD` — Docker Hub password/token
  - `KUBE_CONFIG_DATA` — base64-encoded kubeconfig for the target cluster (optional; used by the optional bootstrap job)

## Local build and run (optional)
You can verify the app container locally before pushing:
\`\`\`bash
docker build -f app/Dockerfile -t cloud-native-app:local app
docker run --rm -p 3000:3000 cloud-native-app:local
# Open http://localhost:3000 (health: http://localhost:3000/healthz)
\`\`\`

## Required GitHub Secrets
- `DOCKER_USERNAME` — Docker Hub username
- `DOCKER_PASSWORD` — Docker Hub password or access token
- `KUBE_CONFIG_DATA` — base64-encoded kubeconfig for the target cluster (optional; used by the bootstrap job)

Create `KUBE_CONFIG_DATA` from a kubeconfig file:
\`\`\`bash
base64 -w0 ~/.kube/config
\`\`\`

## Setup
1. Update `k8s/deployment.yaml` image placeholder once (the CI overwrites it on first run):
   - `docker.io/REPLACE_WITH_DOCKER_USERNAME/cloud-native-app:latest`
2. Commit and push your app and manifests to `main`.
3. Create the Argo CD Application (either via the optional bootstrap job or:
   \`\`\`
   kubectl apply -f argocd/application.yaml
   \`\`\`
4. Push changes to `main`. The pipeline will build, push, update manifests, and Argo CD will deploy.

## First-time bootstrap
1. Edit `k8s/deployment.yaml` image placeholder once:
   \`\`\`
   docker.io/REPLACE_WITH_DOCKER_USERNAME/cloud-native-app:latest
   \`\`\`
2. Apply the Argo CD Application (or let the workflow do it if `KUBE_CONFIG_DATA` is set):
   \`\`\`bash
   kubectl apply -f argocd/application.yaml
   \`\`\`
3. Push to `main`. The workflow will:
   - Build and push image tags (`latest` and the commit SHA).
   - Update `k8s/deployment.yaml` to the SHA tag and push.
   - Argo CD auto-syncs and deploys to the cluster.

## Access
- A `LoadBalancer` Service exposes the app on port 80 targeting container port 3000.
