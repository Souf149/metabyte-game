.PHONY: check up down logs

check:
	docker compose run --rm --workdir /workspace backend pnpm check

up:
	docker compose up --build -d

down:
	docker compose down

logs:
	docker compose logs -f