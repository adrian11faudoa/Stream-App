.PHONY: dev build start lint type-check docker-build docker-run \
        tf-init tf-plan tf-apply tf-destroy deploy rollback bootstrap

# ─── App ──────────────────────────────────────────────────────────────────────

dev:
	npm run dev

build:
	npm run build

start:
	npm start

lint:
	npm run lint

type-check:
	npm run type-check

install:
	npm ci --frozen-lockfile

# ─── Docker ───────────────────────────────────────────────────────────────────

docker-build:
	docker build --platform linux/amd64 -t streamwave:local .

docker-run:
	docker compose up app

docker-dev:
	docker compose --profile dev up dev

docker-stop:
	docker compose down

# ─── Terraform ────────────────────────────────────────────────────────────────

ENV ?= prod

bootstrap:
	chmod +x infrastructure/scripts/bootstrap.sh
	./infrastructure/scripts/bootstrap.sh

tf-init:
	cd infrastructure/terraform && \
	terraform init -backend-config=environments/$(ENV)/backend.hcl -reconfigure

tf-plan:
	cd infrastructure/terraform && \
	terraform plan -var-file=environments/$(ENV)/terraform.tfvars -out=tfplan

tf-apply:
	cd infrastructure/terraform && \
	terraform apply tfplan

tf-destroy:
	cd infrastructure/terraform && \
	terraform destroy -var-file=environments/$(ENV)/terraform.tfvars

tf-output:
	cd infrastructure/terraform && terraform output

tf-fmt:
	cd infrastructure/terraform && terraform fmt -recursive

# ─── Deploy ───────────────────────────────────────────────────────────────────

deploy:
	chmod +x infrastructure/scripts/deploy.sh
	./infrastructure/scripts/deploy.sh

rollback:
	chmod +x infrastructure/scripts/rollback.sh
	./infrastructure/scripts/rollback.sh

logs:
	aws logs tail /ecs/streamwave-$(ENV) --follow

# ─── Full deploy pipeline (manual) ───────────────────────────────────────────

deploy-all: bootstrap tf-init tf-plan tf-apply deploy
	@echo "✅ Full deployment complete"
