# infrastructure/terraform/environments/staging/backend.hcl
# Use with: terraform init -backend-config=environments/staging/backend.hcl

bucket         = "streamwave-terraform-state"
key            = "staging/terraform.tfstate"
region         = "us-east-1"
encrypt        = true
dynamodb_table = "streamwave-terraform-locks"
