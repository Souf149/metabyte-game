FROM node:22-bookworm-slim

RUN npm install --global pnpm@12.26.0

WORKDIR /workspace

COPY . .

RUN pnpm install --filter website... --frozen-lockfile

WORKDIR /workspace/apps/website

CMD ["sh", "-c", "pnpm --filter @metabyte-game/shared build && pnpm exec ng serve --host 0.0.0.0"]