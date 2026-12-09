FROM node:22-bookworm-slim

RUN npm install --global pnpm@12.26.0

WORKDIR /workspace

COPY . .

RUN pnpm install --filter backend... --frozen-lockfile

RUN pnpm --filter @metabyte-game/shared build

WORKDIR /workspace/apps/backend

CMD ["sh", "-c", "pnpm --filter @metabyte-game/shared dev & pnpm exec tsx watch src/index.ts"]