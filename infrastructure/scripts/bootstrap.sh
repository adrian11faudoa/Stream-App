#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# bootstrap.sh — Run ONCE before `terraform init`
# Creates the S3 bucket and DynamoDB table for remote Terraform state.
# ─────────────────────────────────────────────────────────────────────────────
set -euo pipefail

# ── Config ────────────────────────────────────────────────────────────────────
PROJECT="${PROJECT:-streamwave}"
ENVIRONMENT="${ENVIRONMENT:-prod}"
AWS_REGION="${AWS_REGION:-us-east-1}"
BUCKET_NAME="${PROJECT}-terraform-state"
TABLE_NAME="${PROJECT}-terraform-locks"

echo "🚀 StreamWave — Terraform Bootstrap"
echo "   Project:     $PROJECT"
echo "   Environment: $ENVIRONMENT"
echo "   Region:      $AWS_REGION"
echo "   State bucket: $BUCKET_NAME"
echo ""

# ── S3 State Bucket ───────────────────────────────────────────────────────────
if aws s3api head-bucket --bucket "$BUCKET_NAME" 2>/dev/null; then
  echo "✅ S3 bucket '$BUCKET_NAME' already exists"
else
  echo "📦 Creating S3 state bucket..."
  if [ "$AWS_REGION" = "us-east-1" ]; then
    aws s3api create-bucket --bucket "$BUCKET_NAME" --region "$AWS_REGION"
  else
    aws s3api create-bucket --bucket "$BUCKET_NAME" --region "$AWS_REGION" \
      --create-bucket-configuration LocationConstraint="$AWS_REGION"
  fi

  # Versioning (restore previous states on accident)
  aws s3api put-bucket-versioning \
    --bucket "$BUCKET_NAME" \
    --versioning-configuration Status=Enabled

  # Encryption
  aws s3api put-bucket-encryption \
    --bucket "$BUCKET_NAME" \
    --server-side-encryption-configuration '{
      "Rules": [{
        "ApplyServerSideEncryptionByDefault": {
          "SSEAlgorithm": "AES256"
        }
      }]
    }'

  # Block all public access
  aws s3api put-public-access-block \
    --bucket "$BUCKET_NAME" \
    --public-access-block-configuration \
      "BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true"

  echo "✅ S3 bucket created and configured"
fi

# ── DynamoDB Lock Table ───────────────────────────────────────────────────────
if aws dynamodb describe-table --table-name "$TABLE_NAME" --region "$AWS_REGION" 2>/dev/null; then
  echo "✅ DynamoDB table '$TABLE_NAME' already exists"
else
  echo "🔒 Creating DynamoDB lock table..."
  aws dynamodb create-table \
    --table-name "$TABLE_NAME" \
    --attribute-definitions AttributeName=LockID,AttributeType=S \
    --key-schema AttributeName=LockID,KeyType=HASH \
    --billing-mode PAY_PER_REQUEST \
    --region "$AWS_REGION"

  aws dynamodb wait table-exists --table-name "$TABLE_NAME" --region "$AWS_REGION"
  echo "✅ DynamoDB table created"
fi

echo ""
echo "🎉 Bootstrap complete! Now run:"
echo ""
echo "   cd infrastructure/terraform"
echo "   terraform init"
echo "   terraform plan -var-file=environments/prod/terraform.tfvars"
echo "   terraform apply -var-file=environments/prod/terraform.tfvars"
echo ""
