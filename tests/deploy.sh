#!/usr/bin/env bash
set -euo pipefail

image=$(awk '/^FROM nginxinc\// {print $2}' examples/deploy/Dockerfile)
id=$(docker run -d --rm -p 127.0.0.1::8080 \
  -v "$PWD/examples/deploy/nginx.conf:/etc/nginx/conf.d/default.conf:ro" \
  -v "$PWD/dist:/usr/share/nginx/html:ro" "$image")
trap 'docker stop "$id" >/dev/null' EXIT
base="http://$(docker port "$id" 8080/tcp)"
curl -fsS --retry 10 --retry-all-errors --retry-delay 1 "$base/" -o /dev/null
TEST_BASE_URL="$base" node tests/deploy.cjs "$@"
