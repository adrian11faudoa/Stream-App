#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# deploy.sh — Manual deploy: build Docker image, push to ECR, force ECS deploy
# Usage: ./infrastructure/scripts/deploy.sh [image-tag]
# ─────────────────────────────────────────────────────────────────────────────
set -euo pipefail

# ── Config (override with env vars) ───────────────────────────────────────────
AWS_REGION="${AWS_REGION:-us-east-1}"
AWS_ACCOUNT_ID="${AWS_ACCOUNT_ID:?Set AWS_ACCOUNT_ID}"
PROJECT="${PROJECT:-streamwave}"
ENVIRONMENT="${ENVIRONMENT:-prod}"
IMAGE_TAG="${1:-$(git rev-parse --short HEAD 2>/dev/null || echo "latest")}"

ECR_REGISTRY="${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com"
ECR_REPO="${PROJECT}-${ENVIRONMENT}"
IMAGE_URI="${ECR_REGISTRY}/${ECR_REPO}:${IMAGE_TAG}"
LATEST_URI="${ECR_REGISTRY}/${ECR_REPO}:latest"

ECS_CLUSTER="${PROJECT}-${ENVIRONMENT}-cluster"
ECS_SERVICE="${PROJECT}-${ENVIRONMENT}-service"

echo "══════════════════════════════════════════════════"
echo "  StreamWave Deployment"
echo "  Environment : $ENVIRONMENT"
echo "  Region      : $AWS_REGION"
echo "  Image tag   : $IMAGE_TAG"
echo "══════════════════════════════════════════════════"
echo ""

# ── Step 1: Docker login to ECR ───────────────────────────────────────────────
echo "🔐 [1/5] Authenticating with ECR..."
aws ecr get-login-password --region "$AWS_REGION" | \
  docker login --username AWS --password-stdin "$ECR_REGISTRY"

# ── Step 2: Build Docker image ────────────────────────────────────────────────
echo "🐳 [2/5] Building Docker image..."
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"

docker build \
  --platform linux/amd64 \
  --build-arg APP_VERSION="$IMAGE_TAG" \
  -t "$IMAGE_URI" \
  -t "$LATEST_URI" \
  "$PROJECT_ROOT"

echo "   Built: $IMAGE_URI"

# ── Step 3: Push to ECR ───────────────────────────────────────────────────────
echo "📤 [3/5] Pushing to ECR..."
docker push "$IMAGE_URI"
docker push "$LATEST_URI"
echo "   Pushed: $IMAGE_URI"

# ── Step 4: Force new ECS deployment ─────────────────────────────────────────
echo "🚀 [4/5] Triggering ECS deployment..."

# Get current task definition and update image
TASK_DEF=$(aws ecs describe-task-definition \
  --task-definition "${PROJECT}-${ENVIRONMENT}" \
  --query "taskDefinition" \
  --output json)

# Update image in task def
NEW_TASK_DEF=$(echo "$TASK_DEF" | jq \
  --arg IMAGE "$IMAGE_URI" \
  '.containerDefinitions[0].image = $IMAGE |
   del(.taskDefinitionArn, .revision, .status, .requiresAttributes,
       .placementConstraints, .compatibilities, .registeredAt, .registeredBy)')

# Register new task definition
NEW_TASK_DEF_ARN=$(aws ecs register-task-definition \
  --cli-input-json "$NEW_TASK_DEF" \
  --query "taskDefinition.taskDefinitionArn" \
  --output text)

echo "   New task definition: $NEW_TASK_DEF_ARN"

# Update service
aws ecs update-service \
  --cluster "$ECS_CLUSTER" \
  --service "$ECS_SERVICE" \
  --task-definition "$NEW_TASK_DEF_ARN" \
  --force-new-deployment \
  --output table

# ── Step 5: Wait for stability ────────────────────────────────────────────────
echo "⏳ [5/5] Waiting for deployment to stabilize (up to 10 min)..."
aws ecs wait services-stable \
  --cluster "$ECS_CLUSTER" \
  --services "$ECS_SERVICE"

# Invalidate CloudFront if distribution ID is set
if [ -n "${CLOUDFRONT_DISTRIBUTION_ID:-}" ]; then
  echo "🌐 Invalidating CloudFront cache..."
  aws cloudfront create-invalidation \
    --distribution-id "$CLOUDFRONT_DISTRIBUTION_ID" \
    --paths "/*" \
    --query "Invalidation.Id" \
    --output text
fi

echo ""
echo "✅ Deployment complete!"
echo "   Image : $IMAGE_URI"
echo "   ECS   : $ECS_CLUSTER / $ECS_SERVICE"
echo ""
