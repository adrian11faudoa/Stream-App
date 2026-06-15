# infrastructure/terraform/environments/prod/backend.hcl
# Use with: terraform init -backend-config=environments/prod/backend.hcl

bucket         = "streamwave-terraform-state"
key            = "prod/terraform.tfstate"
region         = "us-east-1"
encrypt        = true
dynamodb_table = "streamwave-terraform-locks"
