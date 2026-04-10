FROM node:bookworm-slim AS builder
ENV NODE_ENV=production

WORKDIR /app

RUN npm install -g pnpm

COPY ["package.json", "pnpm-lock.yaml*", "./"]

RUN pnpm install

COPY . .

RUN pnpm build

# ---- runtime stage ----
FROM node:bookworm-slim
ENV NODE_ENV=production

WORKDIR /app

RUN npm install -g pnpm

COPY --from=builder /app /app

EXPOSE 8080

CMD ["pnpm", "start"]
