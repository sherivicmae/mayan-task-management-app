# Build React frontend
FROM node:22-alpine AS frontend-build
WORKDIR /app
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

# Production Node/Express server
FROM node:22-alpine AS production
WORKDIR /app
ENV NODE_ENV=production

# Copy dependencies definitions and Prisma schema
COPY backend/package*.json ./
COPY backend/prisma ./prisma/

# Install dependencies and generate the Prisma Client
RUN npm ci
RUN npx prisma generate
# Optional: remove dev dependencies to keep image lean
RUN npm prune --omit=dev

# Copy backend source and compiled frontend
COPY backend/ ./
COPY --from=frontend-build /app/dist ./dist

EXPOSE 3000

# Run pending production migrations, then start the server
CMD ["sh", "-c", "npx prisma migrate deploy && npm start"]