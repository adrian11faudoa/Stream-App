# 🚀 StreamWave — AWS Deployment Guide

Deploy StreamWave to AWS using ECS Fargate + CloudFront with full CI/CD.

---

## 🏗️ Architecture Overview

```
                        ┌─────────────────────────────────────┐
   Users                │           AWS Cloud (us-east-1)     │
     │                  │                                     │
     ▼                  │   ┌──────────────────────────────┐  │
  CloudFront  ──────────┼──▶│  Application Load Balancer   │  │
  (CDN + HTTPS)         │   │  (public, 2 AZs)             │  │
     │                  │   └──────────────┬───────────────┘  │
     │                  │                  │                   │
     │                  │   ┌─────────────▼───────────────┐   │
     │                  │   │    ECS Fargate Cluster       │   │
     │                  │   │  ┌──────────┐ ┌──────────┐  │   │
     │                  │   │  │ Task 1   │ │ Task 2   │  │   │
     │                  │   │  │ Next.js  │ │ Next.js  │  │   │
     │                  │   │  │ :3000    │ │ :3000    │  │   │
     │                  │   │  └──────────┘ └──────────┘  │   │
     │                  │   │  (private subnets, 2 AZs)   │   │
     │                  │   └─────────────────────────────┘   │
     │                  │                                     │
     │                  │   ┌──────────┐  ┌───────────────┐  │
     │                  │   │   ECR    │  │  CloudWatch   │  │
     │                  │   │ (images) │  │   (logs)      │  │
     │                  │   └──────────┘  └───────────────┘  │
     │                  └─────────────────────────────────────┘
     │
     ▼
  ✅ https://your-domain.com  (or CloudFront URL)
```

**Traffic flow:** User → CloudFront (edge cache, HTTPS) → ALB → ECS Fargate (Next.js)

---

## 📋 Prerequisites

| Tool | Version | Install |
|------|---------|---------|
| AWS CLI | v2+ | `brew install awscli` |
| Terraform | 1.6+ | `brew install terraform` |
| Docker | 24+ | [docker.com](https://docker.com) |
| Node.js | 20 LTS | `brew install node` |
| jq | any | `brew install jq` |

---

## 🔑 AWS Setup (one-time)

### 1. Create IAM user for deployments
```bash
# Create deploy user
aws iam create-user --user-name streamwave-deploy

# Attach policies (narrow these down in production)
aws iam attach-user-policy \
  --user-name streamwave-deploy \
  --policy-arn arn:aws:iam::aws:policy/AmazonECS_FullAccess

aws iam attach-user-policy \
  --user-name streamwave-deploy \
  --policy-arn arn:aws:iam::aws:policy/AmazonEC2ContainerRegistryFullAccess

aws iam attach-user-policy \
  --user-name streamwave-deploy \
  --policy-arn arn:aws:iam::aws:policy/CloudFrontFullAccess

# Create access key
aws iam create-access-key --user-name streamwave-deploy
# → Save the AccessKeyId and SecretAccessKey
```

### 2. Configure AWS CLI
```bash
aws configure
# AWS Access Key ID: <from above>
# AWS Secret Access Key: <from above>
# Default region name: us-east-1
# Default output format: json
```

### 3. Verify access
```bash
aws sts get-caller-identity
# Should print your account ID and user ARN
```

---

## 🚀 Deploy in 5 Steps

### Step 1 — Fill in your config

Edit `infrastructure/terraform/environments/prod/terraform.tfvars`:

```hcl
aws_account_id = "123456789012"   # Your 12-digit AWS account ID
aws_region     = "us-east-1"
```

### Step 2 — Bootstrap Terraform state storage

```bash
export AWS_REGION=us-east-1
export PROJECT=streamwave

chmod +x infrastructure/scripts/bootstrap.sh
./infrastructure/scripts/bootstrap.sh
```

This creates:
- S3 bucket `streamwave-terraform-state` (versioned, encrypted)
- DynamoDB table `streamwave-terraform-locks`

### Step 3 — Provision infrastructure with Terraform

```bash
cd infrastructure/terraform

terraform init

terraform plan \
  -var-file=environments/prod/terraform.tfvars \
  -out=tfplan

terraform apply tfplan
```

**After apply, note the outputs:**
```
Outputs:
  ecr_repository_url         = "123456789012.dkr.ecr.us-east-1.amazonaws.com/streamwave-prod"
  alb_dns_name               = "streamwave-prod-alb-1234567890.us-east-1.elb.amazonaws.com"
  cloudfront_domain          = "d1234567890abc.cloudfront.net"
  cloudfront_distribution_id = "ABCDEFGHIJKLMN"
```

### Step 4 — Build and deploy the app

```bash
# From project root
export AWS_ACCOUNT_ID=123456789012
export AWS_REGION=us-east-1

chmod +x infrastructure/scripts/deploy.sh
./infrastructure/scripts/deploy.sh
```

This will:
1. Authenticate Docker with ECR
2. Build the Docker image (`linux/amd64`)
3. Push to ECR with a `sha-` tag
4. Register a new ECS task definition with the new image
5. Deploy to ECS and wait for stability
6. Invalidate CloudFront cache

### Step 5 — Access your app

```bash
# Get your CloudFront URL (available ~5 min after terraform apply)
terraform -chdir=infrastructure/terraform output cloudfront_domain
# → d1234567890abc.cloudfront.net

# Or hit the ALB directly
terraform -chdir=infrastructure/terraform output alb_dns_name
```

Open `https://d1234567890abc.cloudfront.net` 🎉

---

## 🔄 CI/CD with GitHub Actions

### Setup secrets in GitHub

Go to your repo → **Settings → Secrets and variables → Actions → New repository secret**:

| Secret | Value |
|--------|-------|
| `AWS_ACCESS_KEY_ID` | From IAM user creation |
| `AWS_SECRET_ACCESS_KEY` | From IAM user creation |
| `CLOUDFRONT_DISTRIBUTION_ID` | From Terraform output |
| `APP_DOMAIN` | Your CloudFront domain or custom domain |

### How the pipeline works

Every push to `main`:

```
Lint/TypeCheck → Build → Docker Push to ECR → Deploy ECS → Smoke Test
```

Pull requests only run **Lint + Build** (no deploy).

---

## 🌐 Custom Domain (Optional)

### 1. Request ACM certificate
```bash
aws acm request-certificate \
  --domain-name streamwave.yourdomain.com \
  --validation-method DNS \
  --region us-east-1
```

### 2. Add CNAME to your DNS
Follow the validation records shown in ACM console.

### 3. Update terraform.tfvars
```hcl
domain_name                = "streamwave.yourdomain.com"
certificate_arn            = "arn:aws:acm:us-east-1:123456789012:certificate/xxx"
cloudfront_certificate_arn = "arn:aws:acm:us-east-1:123456789012:certificate/xxx"
```

### 4. Re-apply Terraform
```bash
terraform apply -var-file=environments/prod/terraform.tfvars
```

### 5. Point DNS to CloudFront
Add a CNAME record:
```
streamwave.yourdomain.com → d1234567890abc.cloudfront.net
```

---

## 📊 Monitoring

```bash
# View ECS service status
aws ecs describe-services \
  --cluster streamwave-prod-cluster \
  --services streamwave-prod-service

# Tail application logs
aws logs tail /ecs/streamwave-prod --follow

# Check running tasks
aws ecs list-tasks --cluster streamwave-prod-cluster

# Describe a task (IP, health status, etc)
aws ecs describe-tasks \
  --cluster streamwave-prod-cluster \
  --tasks $(aws ecs list-tasks --cluster streamwave-prod-cluster --query taskArns[0] --output text)
```

---

## 🔁 Rollback

```bash
# Roll back to previous deployment
./infrastructure/scripts/rollback.sh

# Roll back to a specific revision number
./infrastructure/scripts/rollback.sh 42
```

---

## 💰 Cost Estimate (us-east-1)

| Service | Config | Monthly Cost |
|---------|--------|-------------|
| ECS Fargate | 2 tasks × 0.5 vCPU × 1 GB | ~$15 |
| ALB | 1 ALB, ~1M req/mo | ~$20 |
| NAT Gateway | 2 NATs (HA) | ~$65 |
| CloudFront | 100 GB transfer | ~$9 |
| ECR | 1 GB storage | ~$0.10 |
| CloudWatch | Logs + metrics | ~$5 |
| **Total** | | **~$115/mo** |

> 💡 **Cost tip:** Single NAT gateway saves ~$32/mo (lower availability).
> Remove FARGATE_SPOT from capacity providers if you need guaranteed capacity.

---

## 🗑️ Teardown

```bash
cd infrastructure/terraform
terraform destroy -var-file=environments/prod/terraform.tfvars
```

Then manually delete:
- S3 state bucket: `aws s3 rb s3://streamwave-terraform-state --force`
- DynamoDB table: `aws dynamodb delete-table --table-name streamwave-terraform-locks`

---

## 📁 Infrastructure File Map

```
infrastructure/
├── terraform/
│   ├── main.tf                    ← Root: wires all modules together
│   ├── variables.tf               ← All input variables
│   ├── environments/prod/
│   │   └── terraform.tfvars       ← Your values go here ← EDIT THIS
│   └── modules/
│       ├── vpc/main.tf            ← VPC, subnets, NAT, route tables
│       ├── ecr/main.tf            ← Container registry + lifecycle policy
│       ├── security/main.tf       ← Security groups (ALB + ECS)
│       ├── alb/main.tf            ← Load balancer, target group, listeners
│       ├── ecs/main.tf            ← Cluster, service, task def, auto-scaling
│       └── cloudfront/main.tf     ← CDN distribution + cache behaviors
└── scripts/
    ├── bootstrap.sh               ← Run once: creates Terraform state storage
    ├── deploy.sh                  ← Manual deploy (build → push → ECS update)
    └── rollback.sh                ← Revert to previous task definition
```
