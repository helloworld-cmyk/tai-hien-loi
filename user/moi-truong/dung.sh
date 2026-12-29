#!/bin/sh
# Dựng bản sạch: ./dung.sh        Xóa hẳn rồi dựng lại: ./dung.sh moi
set -eu
here=$(cd "$(dirname "$0")" && pwd)
app="$here/../../../fulfillops-n14-user"
cd "$app"
dc() { docker compose -p taihien -f compose.yaml -f "$here/compose.taihien.yaml" "$@"; }
[ "${1:-}" = "moi" ] && dc down -v
dc up -d postgres
dc run --rm backend npm run prisma:migrate:deploy --workspace=@fulfillops/backend
dc run --rm backend npm run prisma:seed --workspace=@fulfillops/backend
dc run --rm backend npm run prisma:seed:catalog --workspace=@fulfillops/backend
dc run --rm -e ADMIN_BOOTSTRAP_USERNAME=admin -e ADMIN_BOOTSTRAP_PASSWORD='FulfillOps-Admin-2026!' backend \
  npm run admin:bootstrap --workspace=@fulfillops/backend
dc up -d
echo "Giao diện: http://localhost:25180"
