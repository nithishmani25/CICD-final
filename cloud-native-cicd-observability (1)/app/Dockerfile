FROM node:20-alpine

# Create non-root user
RUN addgroup -S app && adduser -S app -G app
WORKDIR /usr/src/app

# Install deps (no dev)
COPY package.json package-lock.json* ./
RUN npm ci --omit=dev || npm install --omit=dev

# Copy source
COPY src ./src

USER app
EXPOSE 3000
CMD ["node", "src/server.js"]
