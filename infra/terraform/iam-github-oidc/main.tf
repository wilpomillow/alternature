terraform {
  required_providers { aws = { source = "hashicorp/aws", version = "~> 5.0" } }
}

provider "aws" { region = "ap-southeast-2" }

# ---------- Inputs ----------
variable "github_owner" {}                  # e.g. "wizzmaxx"
variable "github_repo"  {}                  # e.g. "alternature"
variable "branch"       { default = "main"} # branch to deploy from
variable "bucket_name"  {}                  # your S3 bucket (from the static infra)
variable "cloudfront_distribution_id" {}    # CF dist ID (from Terraform output)

data "aws_caller_identity" "me" {}

# ---------- GitHub OIDC provider ----------
resource "aws_iam_openid_connect_provider" "github" {
  url             = "https://token.actions.githubusercontent.com"
  client_id_list  = ["sts.amazonaws.com"]
}

# ---------- Trust policy: only this repo/branch may assume ----------
data "aws_iam_policy_document" "gha_trust" {
  statement {
    effect  = "Allow"
    actions = ["sts:AssumeRoleWithWebIdentity"]
    principals { type = "Federated", identifiers = [aws_iam_openid_connect_provider.github.arn] }

    condition {
      test     = "StringEquals"
      variable = "token.actions.githubusercontent.com:aud"
      values   = ["sts.amazonaws.com"]
    }
    condition {
      test     = "StringLike"
      variable = "token.actions.githubusercontent.com:sub"
      values   = ["repo:${var.github_owner}/${var.github_repo}:ref:refs/heads/${var.branch}"]
    }
  }
}

resource "aws_iam_role" "gha_deploy" {
  name               = "gha-s3-cloudfront-deploy"
  assume_role_policy = data.aws_iam_policy_document.gha_trust.json
}

# ---------- Permissions: s3 sync + CF invalidation (scoped) ----------
data "aws_iam_policy_document" "gha_permissions" {
  statement {
    sid       = "S3ListBucketForSync"
    actions   = ["s3:ListBucket"]
    resources = ["arn:aws:s3:::${var.bucket_name}"]
  }
  statement {
    sid = "S3ObjectRWForSync"
    actions = [
      "s3:GetObject", "s3:PutObject", "s3:DeleteObject"
    ]
    resources = ["arn:aws:s3:::${var.bucket_name}/*"]
  }
  statement {
    sid       = "InvalidateThisDistribution"
    actions   = ["cloudfront:CreateInvalidation"]
    resources = ["arn:aws:cloudfront::${data.aws_caller_identity.me.account_id}:distribution/${var.cloudfront_distribution_id}"]
  }
}

resource "aws_iam_policy" "gha_permissions" {
  name   = "gha-s3-cloudfront-deploy"
  policy = data.aws_iam_policy_document.gha_permissions.json
}

resource "aws_iam_role_policy_attachment" "attach" {
  role       = aws_iam_role.gha_deploy.name
  policy_arn = aws_iam_policy.gha_permissions.arn
}

output "role_arn" { value = aws_iam_role.gha_deploy.arn }
