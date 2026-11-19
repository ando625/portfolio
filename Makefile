# よく使うコマンド。中身は Docker のコンテナの中で動かす（パソコンに Node は要らない）
RUN = docker compose run --rm -T app
# 秘密情報の検出（gitleaks）。公式イメージを版と SHA で固定する（D-9）
GITLEAKS = docker run --rm -v "$(CURDIR)":/repo -w /repo ghcr.io/gitleaks/gitleaks:v8.30.1@sha256:c00b6bd0aeb3071cbcb79009cb16a60dd9e0a7c60e2be9ab65d25e6bc8abbb7f

.PHONY: setup dev build-image install check ci format secrets-staged secrets-all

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

## push の前の全部の検査（CI と同じ中身＋ビルド。pre-push で自動で動く）
ci: check
	$(RUN) node scripts/check-deps.ts --remote
	$(RUN) npm audit signatures
	$(RUN) npm audit
	$(RUN) sh -c 'rm -rf out .next && npm run build'
	$(RUN) node scripts/check-export.ts
	$(MAKE) -s secrets-all
	@echo "✓ make ci が緑です"

## 秘密情報の検出: これからコミットする変更だけ（pre-commit で使う）
secrets-staged:
	$(GITLEAKS) git --pre-commit --staged --redact --no-banner /repo

## 秘密情報の検出: 履歴をすべて（make ci で使う）
secrets-all:
	$(GITLEAKS) git --redact --no-banner /repo
