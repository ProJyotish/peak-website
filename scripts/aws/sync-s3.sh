#!/usr/bin/env bash
# Sync dist/ to S3 with proper Cache-Control headers per asset tier:
#   - Hashed Vite bundles (assets/*) & self-hosted fonts (fonts/*): 1 year, immutable
#   - Static media & icons (images, svgs, favicons): 30 days + stale-while-revalidate
#   - HTML & metadata (*.html, sitemap.xml, robots.txt, etc.): must-revalidate
set -euo pipefail

BUCKET="${1:?S3 bucket}"
REGION="${AWS_DEFAULT_REGION:-${AWS_REGION:-ap-south-1}}"
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
DIST="${ROOT}/dist"

args=(--region "$REGION")
if [[ -n "${AWS_PROFILE:-}" ]]; then
  args+=(--profile "$AWS_PROFILE")
fi

# 1. Static media & icons (30 days)
aws s3 sync "$DIST" "s3://${BUCKET}/" \
  --delete \
  --exclude "assets/*" \
  --exclude "fonts/*" \
  --exclude "*.html" \
  --exclude "*.xml" \
  --exclude "*.txt" \
  --exclude "*.json" \
  --exclude "CNAME" \
  --exclude ".well-known/*" \
  --exclude "apple-app-site-association" \
  --cache-control "public, max-age=2592000, stale-while-revalidate=86400" \
  "${args[@]}"

# 2. Hashed Vite JS/CSS bundles (1 year immutable)
if [[ -d "${DIST}/assets" ]]; then
  aws s3 sync "${DIST}/assets" "s3://${BUCKET}/assets/" \
    --delete \
    --cache-control "public, max-age=31536000, immutable" \
    "${args[@]}"
fi

# 3. Self-hosted fonts (1 year immutable)
if [[ -d "${DIST}/fonts" ]]; then
  aws s3 sync "${DIST}/fonts" "s3://${BUCKET}/fonts/" \
    --delete \
    --cache-control "public, max-age=31536000, immutable" \
    "${args[@]}"
fi

# 4. HTML pages & metadata (always revalidate)
aws s3 sync "$DIST" "s3://${BUCKET}/" \
  --delete \
  --exclude "*" \
  --include "*.html" \
  --include "*.xml" \
  --include "*.txt" \
  --include "*.json" \
  --include "CNAME" \
  --exclude ".well-known/*" \
  --cache-control "public, max-age=0, must-revalidate" \
  "${args[@]}"

# 5. App links (.well-known/assetlinks.json + apple-app-site-association)
bash "${ROOT}/scripts/aws/upload-app-links.sh" "$BUCKET"
