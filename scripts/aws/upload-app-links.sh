#!/usr/bin/env bash
# aws s3 sync picks Content-Type from the extension. apple-app-site-association
# has none, so sync stores it as binary/octet-stream and iOS rejects it.
set -euo pipefail

BUCKET="${1:?S3 bucket}"
REGION="${AWS_DEFAULT_REGION:-${AWS_REGION:-ap-south-1}}"
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"

args=(--region "$REGION")
if [[ -n "${AWS_PROFILE:-}" ]]; then
  args+=(--profile "$AWS_PROFILE")
fi

upload() {
  local key="$1"
  local file="${ROOT}/dist/${key}"
  if [[ ! -f "$file" ]]; then
    echo "Missing dist/${key} — app link file was not built" >&2
    exit 1
  fi
  aws s3 cp "$file" "s3://${BUCKET}/${key}" \
    --content-type "application/json" \
    --cache-control "public, max-age=3600" \
    "${args[@]}"
  echo "Uploaded ${key} as application/json"
}

upload ".well-known/assetlinks.json"
upload ".well-known/apple-app-site-association"
upload "apple-app-site-association"
