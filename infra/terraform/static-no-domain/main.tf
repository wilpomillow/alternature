terraform {
  required_providers {
    aws = { source = "hashicorp/aws", version = "~> 5.0" }
  }
}

# Region: Sydney
provider "aws" {
  region = "ap-southeast-2"
}

# =========================
# Inputs (edit as needed)
# =========================
variable "bucket_name" {
  description = "Globally-unique S3 bucket name for the static site"
  type        = string
  default     = "alternature"
}

variable "project_tags" {
  description = "Common tags"
  type        = map(string)
  default = {
    Project = "alternature"
    Env     = "prod"
  }
}

# =========================
# S3 (private, origin store)
# =========================
resource "aws_s3_bucket" "site" {
  bucket = var.bucket_name
  tags   = var.project_tags
}

resource "aws_s3_bucket_public_access_block" "site" {
  bucket                  = aws_s3_bucket.site.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

# =========================
# CloudFront (global CDN)
# =========================
resource "aws_cloudfront_origin_access_control" "oac" {
  name                              = "${var.bucket_name}-oac"
  origin_access_control_origin_type = "s3"
  signing_behavior                  = "always"
  signing_protocol                  = "sigv4"
}

resource "aws_cloudfront_distribution" "cdn" {
  enabled             = true
  is_ipv6_enabled     = true
  comment             = "${var.bucket_name} (no-domain)"
  price_class         = "PriceClass_All"               # best perf for AU/NZ
  default_root_object = "index.html"
  tags                = var.project_tags

  origin {
    domain_name              = aws_s3_bucket.site.bucket_regional_domain_name
    origin_id                = "s3-origin"
    origin_access_control_id = aws_cloudfront_origin_access_control.oac.id
  }

  default_cache_behavior {
    target_origin_id       = "s3-origin"
    viewer_protocol_policy = "redirect-to-https"
    allowed_methods        = ["GET", "HEAD", "OPTIONS"]
    cached_methods         = ["GET", "HEAD"]

    # AWS Managed: CachingOptimized
    cache_policy_id = "658327ea-f89d-4fab-a63d-7e88639e58f6"
    compress        = true
  }

  restrictions {
    geo_restriction { restriction_type = "none" }
  }

  # Use the default CloudFront cert (gives you https://xxxxxxxx.cloudfront.net)
  viewer_certificate {
    cloudfront_default_certificate = true
    minimum_protocol_version       = "TLSv1.2_2021"
  }
}

# Allow CloudFront to read from the bucket via OAC (no public access)
data "aws_iam_policy_document" "s3_policy" {
  statement {
    sid     = "AllowCloudFrontReadViaOAC"
    actions = ["s3:GetObject"]
    resources = ["${aws_s3_bucket.site.arn}/*"]

    principals {
      type        = "Service"
      identifiers = ["cloudfront.amazonaws.com"]
    }

    # Scope to *this* CloudFront distribution only
    condition {
      test     = "StringEquals"
      variable = "AWS:SourceArn"
      values   = [aws_cloudfront_distribution.cdn.arn]
    }
  }
}

resource "aws_s3_bucket_policy" "site" {
  bucket = aws_s3_bucket.site.id
  policy = data.aws_iam_policy_document.s3_policy.json
}

# Helpful outputs
output "bucket_name"     { value = aws_s3_bucket.site.bucket }
output "cloudfront_url"  { value = aws_cloudfront_distribution.cdn.domain_name }
output "distribution_id" { value = aws_cloudfront_distribution.cdn.id }
