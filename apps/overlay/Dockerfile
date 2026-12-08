FROM node:22-bookworm-slim

RUN npm install --global pnpm@12.26.0

WORKDIR /workspace

COPY . .

RUN pnpm install --filter overlay... --frozen-lockfile

WORKDIR /workspace/apps/overlay

CMD ["sh", "-c", "pnpm --filter @metabyte-game/shared build && pnpm exec vite --host 0.0.0.0"]