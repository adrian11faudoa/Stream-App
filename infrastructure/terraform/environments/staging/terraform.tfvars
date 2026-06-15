# infrastructure/terraform/environments/staging/terraform.tfvars

project        = "streamwave"
environment    = "staging"
aws_region     = "us-east-1"
aws_account_id = "YOUR_AWS_ACCOUNT_ID"

# Smaller/cheaper sizing for staging
task_cpu      = 256    # 0.25 vCPU
task_memory   = 512    # 512 MB
desired_count = 1      # Single task — no HA needed
min_capacity  = 1
max_capacity  = 3

# No custom domain for staging — use CloudFront URL directly
domain_name                = ""
certificate_arn            = ""
cloudfront_certificate_arn = ""
