FROM node:22-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM node:22-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY docker/docker-entrypoint.sh docker/docker-entrypoint.sh
RUN chmod +x docker/docker-entrypoint.sh

COPY --from=build /app/dist ./dist

ENV PORT=8081
EXPOSE 8081

ENTRYPOINT ["docker/docker-entrypoint.sh"]
