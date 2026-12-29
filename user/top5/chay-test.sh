#!/bin/sh
# Build mã đang checkout của fulfillops-n14-user rồi chạy typecheck, lint, unit,
# test giao diện và integration Sprint 3. Dùng image riêng (top5-test) và database
# dùng rồi bỏ, không đụng bản ở cổng 5173 hay bản demo 25180.
#   sh chay-test.sh [đường-dẫn-repo]
set -eu
here=$(cd "$(dirname "$0")" && pwd)
app=$(cd "${1:-$here/../../../fulfillops-n14-user}" && pwd)

docker build -q -t top5-test "$app"
docker rm -f top5-pg >/dev/null 2>&1 || true
trap 'docker rm -f top5-pg >/dev/null 2>&1' EXIT
docker run -d --name top5-pg -e POSTGRES_USER=test -e POSTGRES_PASSWORD=test \
  -e POSTGRES_DB=fulfillops_test postgres:17-alpine >/dev/null
until docker exec top5-pg pg_isready -U test -d fulfillops_test -h 127.0.0.1 >/dev/null 2>&1; do sleep 1; done

docker run --rm --network container:top5-pg \
  -e DATABASE_URL=postgresql://test:test@127.0.0.1:5432/fulfillops_test \
  -e AUTH_CSRF_SECRET=dGVzdC1vbmx5LWNzcmYtc2VjcmV0LTMyLWJ5dGVzLTAwMDA \
  -e AUTH_ALLOWED_ORIGINS=http://localhost:5173 -e AUTH_COOKIE_SECURE=false \
  -e FULFILLOPS_DEMO_PASSWORD='FulfillOps-Demo-2026!' \
  top5-test sh -c '
  set -e
  npm run check
  npm run lint
  npm run build --workspace=@fulfillops/backend
  npm run test:unit --workspace=@fulfillops/backend
  npm run test --workspace=@fulfillops/frontend
  npm run prisma:migrate:deploy --workspace=@fulfillops/backend
  npm run prisma:seed --workspace=@fulfillops/backend
  npm run prisma:seed:catalog --workspace=@fulfillops/backend
  HOST=127.0.0.1 PORT=3000 node backend/dist/src/main.js >/tmp/api.log 2>&1 &
  i=0
  until node -e "fetch(\"http://127.0.0.1:3000/api/health\").then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"; do
    sleep 1; i=$((i+1)); [ $i -lt 40 ] || { cat /tmp/api.log; exit 1; }
  done
  AUTH_TEST_BASE_URL=http://127.0.0.1:3000 AUTH_TEST_DATABASE_URL=$DATABASE_URL \
    FULFILLOPS_TEST_ALLOW_WRITES=yes npm run test:sprint3
'
echo "TAT CA PASS"
