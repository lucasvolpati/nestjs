up:
	@docker-compose up -d

down:
	@docker-compose down

install:
	#Usage: make install PACKAGES=@nestjs/cli
	@docker compose exec app pnpm install $(PACKAGES)
	@pnpm install

sh:
	@docker compose exec app sh

orm:
	@docker compose exec app npx typeorm-ts-node-commonjs $(ARGS)