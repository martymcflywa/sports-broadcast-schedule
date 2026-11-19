# Multi-stage build for sports-broadcast-schedule application

# Stage 1: Build the common library
FROM node:22-alpine AS common-builder
WORKDIR /app/common
COPY sports-broadcast-schedule-common/ ./
RUN npm i
RUN npm run build

# Stage 2: Build the service
FROM node:22-alpine AS service-builder
WORKDIR /app
# Copy common library
COPY --from=common-builder /app/common ./sports-broadcast-schedule-common
# Build service
WORKDIR /app/service
COPY sports-broadcast-schedule-service/ ./
RUN npm ci
RUN npm run build

# Stage 3: Build the UI
FROM node:22-alpine AS ui-builder
WORKDIR /app
# Copy common library
COPY --from=common-builder /app/common ./sports-broadcast-schedule-common
# Build UI
WORKDIR /app/ui
COPY sports-broadcast-schedule-ui/ ./
RUN npm ci
RUN npm run build

# Stage 4: Production runtime
FROM node:22-alpine
WORKDIR /app

# Copy common library (needed for runtime)
COPY --from=common-builder /app/common ./sports-broadcast-schedule-common

# Copy built service
COPY --from=service-builder /app/service/dist ./service/dist
COPY --from=service-builder /app/service/package*.json ./service/
COPY --from=service-builder /app/service/node_modules ./service/node_modules

# Copy built UI
COPY --from=ui-builder /app/ui/dist ./ui/dist

# Install production dependencies for service only
WORKDIR /app/service

# Expose port
EXPOSE 80

# Start the service (which will also serve the UI static files)
CMD ["node", "dist/app.js"]
