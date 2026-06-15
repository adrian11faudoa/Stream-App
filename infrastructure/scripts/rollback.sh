#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# rollback.sh — Roll back ECS service to the previous task definition revision
# Usage: ./infrastructure/scripts/rollback.sh [revision-number]
# ─────────────────────────────────────────────────────────────────────────────
set -euo pipefail

AWS_REGION="${AWS_REGION:-us-east-1}"
PROJECT="${PROJECT:-streamwave}"
ENVIRONMENT="${ENVIRONMENT:-prod}"
ECS_CLUSTER="${PROJECT}-${ENVIRONMENT}-cluster"
ECS_SERVICE="${PROJECT}-${ENVIRONMENT}-service"
TASK_FAMILY="${PROJECT}-${ENVIRONMENT}"

echo "🔄 StreamWave Rollback"
echo "   Cluster: $ECS_CLUSTER"
echo "   Service: $ECS_SERVICE"
echo ""

if [ -n "${1:-}" ]; then
  TARGET_ARN="arn:aws:ecs:${AWS_REGION}:$(aws sts get-caller-identity --query Account --output text):task-definition/${TASK_FAMILY}:${1}"
  echo "Rolling back to specified revision: $1"
else
  # Find the second-latest revision (previous deploy)
  TARGET_ARN=$(aws ecs list-task-definitions \
    --family-prefix "$TASK_FAMILY" \
    --sort DESC \
    --query "taskDefinitionArns[1]" \
    --output text)
  echo "Rolling back to previous revision: $TARGET_ARN"
fi

echo ""
read -p "⚠️  Confirm rollback? (yes/no): " CONFIRM
if [ "$CONFIRM" != "yes" ]; then
  echo "Rollback cancelled."
  exit 0
fi

aws ecs update-service \
  --cluster "$ECS_CLUSTER" \
  --service "$ECS_SERVICE" \
  --task-definition "$TARGET_ARN" \
  --force-new-deployment

echo "⏳ Waiting for rollback to stabilize..."
aws ecs wait services-stable --cluster "$ECS_CLUSTER" --services "$ECS_SERVICE"

echo ""
echo "✅ Rollback complete to: $TARGET_ARN"
