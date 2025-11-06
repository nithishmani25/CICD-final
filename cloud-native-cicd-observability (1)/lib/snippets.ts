export const argoAppYaml = `apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: cloud-native-cicd-observability
  namespace: argocd
spec:
  project: default
  source:
    repoURL: 'https://github.com/Maryamcoco/cloud-native-cicd-observability'
    targetRevision: HEAD
    path: k8s
  destination:
    server: 'https://kubernetes.default.svc'
    namespace: default
  syncPolicy:
    automated:
      prune: true
      selfHeal: true
    syncOptions:
      - CreateNamespace=true
`

export const deploymentYaml = `apiVersion: apps/v1
kind: Deployment
metadata:
  name: cloud-native-app
  labels:
    app: cloud-native-app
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
          image: docker.io/your-dockerhub-username/cloud-native-app:latest
          ports:
            - containerPort: 3000
          readinessProbe:
            httpGet:
              path: /
              port: 3000
            initialDelaySeconds: 5
            periodSeconds: 10
          livenessProbe:
            httpGet:
              path: /api/health
              port: 3000
            initialDelaySeconds: 10
            periodSeconds: 15
          resources:
            requests:
              cpu: "100m"
              memory: "128Mi"
            limits:
              cpu: "500m"
              memory: "512Mi"
`

export const serviceYaml = `apiVersion: v1
kind: Service
metadata:
  name: cloud-native-service
  labels:
    app: cloud-native-app
spec:
  selector:
    app: cloud-native-app
  ports:
    - name: http
      port: 80
      targetPort: 3000
  type: LoadBalancer
`

export const ingressYaml = `apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: cloud-native-ingress
  annotations:
    kubernetes.io/ingress.class: nginx
spec:
  rules:
    - host: your-domain.example.com
      http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service:
                name: cloud-native-service
                port:
                  number: 80
`

export const githubActionsYaml = `name: ci-cd
on:
  push:
    branches: [ "main" ]

jobs:
  build-and-push:
    runs-on: ubuntu-latest
    permissions:
      contents: write
    steps:
      - uses: actions/checkout@v4

      - name: Set up Docker Buildx
        uses: docker/setup-buildx-action@v3

      - name: Login to DockerHub
        uses: docker/login-action@v3
        with:
          username: \${{ secrets.DOCKERHUB_USERNAME }}
          password: \${{ secrets.DOCKERHUB_TOKEN }}

      - name: Extract metadata (tags, labels)
        id: meta
        uses: docker/metadata-action@v5
        with:
          images: docker.io/\${{ secrets.DOCKERHUB_USERNAME }}/cloud-native-app

      - name: Build and push
        uses: docker/build-push-action@v6
        with:
          context: .
          file: ./Dockerfile
          push: true
          tags: |
            docker.io/\${{ secrets.DOCKERHUB_USERNAME }}/cloud-native-app:latest
            docker.io/\${{ secrets.DOCKERHUB_USERNAME }}/cloud-native-app:\${{ github.sha }}
          labels: \${{ steps.meta.outputs.labels }}

      - name: Update Kubernetes manifest image tag
        run: |
          git config user.name "github-actions[bot]"
          git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
          sed -i "s#image: .*cloud-native-app:.*#image: docker.io/\${{ secrets.DOCKERHUB_USERNAME }}/cloud-native-app:\${{ github.sha }}#g" k8s/deployment.yaml
          git add k8s/deployment.yaml
          git commit -m "chore(ci): deploy \${{ github.sha }}"
          git push
`
