# infrastructure/terraform/environments/prod/terraform.tfvars
# Copy this file and fill in your values

project        = "streamwave"
environment    = "prod"
aws_region     = "us-east-1"
aws_account_id = "YOUR_AWS_ACCOUNT_ID"   # 12-digit account ID

# ECS sizing — increase for more traffic
task_cpu      = 512    # 0.5 vCPU
task_memory   = 1024   # 1 GB RAM
desired_count = 2      # 2 tasks across 2 AZs
min_capacity  = 1
max_capacity  = 10

# Domain + HTTPS — leave empty to skip (use ALB/CloudFront URLs directly)
domain_name                = "streamwave.yourdomain.com"
certificate_arn            = ""   # ACM ARN in us-east-1 for ALB
cloudfront_certificate_arn = ""   # ACM ARN in us-east-1 for CloudFront
