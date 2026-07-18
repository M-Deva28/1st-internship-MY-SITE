# Stage 1 — Build
FROM node:20-alpine AS builder
WORKDIR /app
COPY site/package*.json ./
RUN npm ci --only=production=false
COPY site/ .
RUN npm run build

# Stage 2 — Production runner
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup -S nodejs && adduser -S nextjs -G nodejs
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]