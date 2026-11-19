# よく使うコマンド。中身は Docker のコンテナの中で動かす（パソコンに Node は要らない）
RUN = docker compose run --rm -T app

.PHONY: setup dev build-image install check ci format

## 最初に1回: git の検査（.githooks）を有効にして、コンテナを作る
setup:
	git config core.hooksPath .githooks
	docker compose build

## 開発用のサーバー（http://localhost:3000）
dev:
	docker compose up

## コンテナを作り直す（Dockerfile・.nvmrc・部品を変えたとき）
build-image:
	docker compose build

## ロックファイルのとおりに部品を入れる（D-7）
install:
	$(RUN) npm ci --no-audit --no-fund

## 書式を直す
format:
	$(RUN) npm run format

## ふだんの検査
check: install
	$(RUN) node scripts/check-versions.ts
	$(RUN) node scripts/check-deps.ts --local
	$(RUN) node scripts/check-imports.ts
	$(RUN) npm run format:check
	$(RUN) npm run lint
	$(RUN) npm run typecheck
	$(RUN) npm test
	$(RUN) node scripts/check-media.ts
	@echo "✓ make check が緑です"
