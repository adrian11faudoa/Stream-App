variable "project"            { type = string }
variable "environment"        { type = string }
variable "aws_region"         { type = string }
variable "aws_account_id"     { type = string }
variable "vpc_id"             { type = string }
variable "private_subnet_ids" { type = list(string) }
variable "ecs_sg_id"          { type = string }
variable "ecr_repository_url" { type = string }
variable "target_group_arn"   { type = string }
variable "app_image_tag"      { type = string; default = "latest" }
variable "task_cpu"           { type = number; default = 512 }
variable "task_memory"        { type = number; default = 1024 }
variable "desired_count"      { type = number; default = 2 }
variable "min_capacity"       { type = number; default = 1 }
variable "max_capacity"       { type = number; default = 10 }
