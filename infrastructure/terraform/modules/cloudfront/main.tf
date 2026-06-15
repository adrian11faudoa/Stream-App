# modules/cloudfront/main.tf
# Note: This module receives the AWS provider via the root module's `providers` block
# (aliased as aws.us_east_1 in root, received as aws here).
# CloudFront resources must be created in us-east-1.

terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
    random = {
      source  = "hashicorp/random"
      version = "~> 3.6"
    }
  }
}

locals {
  origin_id = "${var.project}-${var.environment}-alb-origin"
}

resource "aws_cloudfront_distribution" "main" {
  enabled             = true
  is_ipv6_enabled     = true
  comment             = "${var.project} ${var.environment} distribution"
  default_root_object = ""
  price_class         = "PriceClass_100"  # US + Europe edge locations
  aliases             = var.domain_name != "" ? [var.domain_name] : []

  # ─── Origin: Application Load Balancer ─────────────────────────────────────
  origin {
    domain_name = var.alb_dns_name
    origin_id   = local.origin_id

    custom_origin_config {
      http_port              = 80
      https_port             = 443
      origin_protocol_policy = "http-only"   # ALB → CF over HTTP internally
      origin_ssl_protocols   = ["TLSv1.2"]
      origin_read_timeout    = 30
      origin_keepalive_timeout = 5
    }

    custom_header {
      name  = "X-CloudFront-Secret"
      value = random_password.cf_secret.result
    }
  }

  # ─── Default Cache Behavior (Next.js SSR pages) ───────────────────────────
  default_cache_behavior {
    allowed_methods        = ["DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT"]
    cached_methods         = ["GET", "HEAD", "OPTIONS"]
    target_origin_id       = local.origin_id
    viewer_protocol_policy = "redirect-to-https"
    compress               = true

    forwarded_values {
      query_string = true
      headers      = ["Host", "Accept-Encoding", "Accept-Language"]
      cookies      = { forward = "all" }
    }

    min_ttl     = 0
    default_ttl = 0      # SSR: don't cache by default, respect Cache-Control headers
    max_ttl     = 86400
  }

  # ─── Static Assets: _next/static — cache forever (content-hashed) ─────────
  ordered_cache_behavior {
    path_pattern           = "/_next/static/*"
    allowed_methods        = ["GET", "HEAD", "OPTIONS"]
    cached_methods         = ["GET", "HEAD", "OPTIONS"]
    target_origin_id       = local.origin_id
    viewer_protocol_policy = "redirect-to-https"
    compress               = true

    forwarded_values {
      query_string = false
      cookies      = { forward = "none" }
    }

    min_ttl     = 86400
    default_ttl = 2592000   # 30 days
    max_ttl     = 31536000  # 1 year
  }

  # ─── Public dir assets ─────────────────────────────────────────────────────
  ordered_cache_behavior {
    path_pattern           = "/favicon.ico"
    allowed_methods        = ["GET", "HEAD"]
    cached_methods         = ["GET", "HEAD"]
    target_origin_id       = local.origin_id
    viewer_protocol_policy = "redirect-to-https"
    compress               = true

    forwarded_values {
      query_string = false
      cookies      = { forward = "none" }
    }

    min_ttl     = 3600
    default_ttl = 86400
    max_ttl     = 604800
  }

  # ─── Health check — never cache ────────────────────────────────────────────
  ordered_cache_behavior {
    path_pattern           = "/api/health"
    allowed_methods        = ["GET", "HEAD"]
    cached_methods         = ["GET", "HEAD"]
    target_origin_id       = local.origin_id
    viewer_protocol_policy = "redirect-to-https"
    compress               = false

    forwarded_values {
      query_string = false
      cookies      = { forward = "none" }
    }

    min_ttl     = 0
    default_ttl = 0
    max_ttl     = 0
  }

  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }

  viewer_certificate {
    cloudfront_default_certificate = var.certificate_arn == "" ? true : false
    acm_certificate_arn            = var.certificate_arn != "" ? var.certificate_arn : null
    ssl_support_method             = var.certificate_arn != "" ? "sni-only" : null
    minimum_protocol_version       = var.certificate_arn != "" ? "TLSv1.2_2021" : null
  }

  custom_error_response {
    error_code            = 404
    response_code         = 404
    response_page_path    = "/404"
    error_caching_min_ttl = 10
  }

  custom_error_response {
    error_code            = 503
    response_code         = 503
    response_page_path    = "/500"
    error_caching_min_ttl = 10
  }
}

# Random secret to verify traffic comes from CloudFront (not direct ALB hits)
resource "random_password" "cf_secret" {
  length  = 32
  special = false
}

# Store secret in SSM so ALB can validate (optional enhancement)
resource "aws_ssm_parameter" "cf_secret" {
  name  = "/${var.project}/${var.environment}/cloudfront-secret"
  type  = "SecureString"
  value = random_password.cf_secret.result
}

output "distribution_id"     { value = aws_cloudfront_distribution.main.id }
output "distribution_domain" { value = aws_cloudfront_distribution.main.domain_name }
output "distribution_arn"    { value = aws_cloudfront_distribution.main.arn }
