#!/bin/sh
# Dựng GearLoop riêng cho việc tái hiện lỗi: http://localhost:4320 (project Docker "taihien-dr").
set -eu
cd "$(dirname "$0")"
HERE="$(pwd)"
REPO="$(cd ../../../gearloop && pwd)"
URL=http://localhost:4320

dc() {
  APP_IMAGE="${APP_IMAGE:-taihien-dr-app:v2.0.0}" docker compose -p taihien-dr \
    -f "$REPO/docker-compose.yml" -f "$HERE/compose.taihien.yaml" "$@"
}

# Image thiếu thì build từ đúng tag/nhánh, không phụ thuộc thư mục gearloop đang checkout gì.
can_image() { # $1 = tên image, $2 = tag hoặc nhánh git
  docker image inspect "$1" >/dev/null 2>&1 && return 0
  src="$HERE/.nguon/$(echo "$2" | tr / -)"
  mkdir -p "$src"
  git -C "$REPO" archive "$2" | tar -x -C "$src"
  docker build -t "$1" "$src"
}

cho_app() {
  i=0
  while [ $i -lt 120 ]; do
    if curl -fs -o /dev/null "$URL/login"; then echo "App đã lên: $URL"; return 0; fi
    state=$(docker inspect -f '{{.State.Status}}' taihien-dr-app-1 2>/dev/null || echo "?")
    if [ "$state" = "exited" ]; then
      echo "App KHÔNG lên: container thoát mã $(docker inspect -f '{{.State.ExitCode}}' taihien-dr-app-1)"
      return 1
    fi
    i=$((i + 1)); sleep 1
  done
  echo "Quá 120 giây chưa lên. Xem: ./dung.sh nhat-ky"; return 1
}

psql_db() {
  docker exec -i taihien-dr-db-1 psql -U gearloop -d gearloop -v ON_ERROR_STOP=1 "$@"
}

# Rút checklist nhóm máy ảnh còn 1 mục để mỗi biên bản chỉ có 1 ô tải ảnh khi demo.
# Chỉ sửa dữ liệu mẫu trong database thử, không đụng mã ứng dụng nên lỗi vẫn giữ nguyên.
gon_checklist() {
  psql_db -q <<'SQL'
DELETE FROM "ChecklistTemplateItem" t USING "Category" c
WHERE t."categoryId" = c.id AND c.name = 'Máy ảnh & Quay phim'
  AND t.label <> 'Cảm biến không bụi bẩn';
SQL
}

khoi_tao() { # $1 = image
  dc down -v >/dev/null 2>&1 || true
  APP_IMAGE="$1" dc up -d --no-build
  cho_app
  gon_checklist
}

# Chạy test của bản sửa trên mã trước hoặc sau khi sửa, với database test riêng (gearloop_test).
chay_test() { # $1 = B01|B02|B03, $2 = truoc|sau
  case "$1" in
    B01|b01) file=tests/seed.test.ts ;;
    B02|b02) file=tests/handover-lifecycle.test.ts ;;
    B03|b03) file=tests/deposit-auto-release.test.ts ;;
    *) echo "Cách dùng: ./dung.sh test B01|B02|B03 truoc|sau"; exit 1 ;;
  esac
  case "$2" in truoc) ref=v2.0.0 ;; sau) ref=dr11/fix-auto-release ;; *) echo "Chọn truoc hoặc sau"; exit 1 ;; esac
  can_image taihien-dr-app:sua dr11/fix-auto-release
  src="$HERE/.nguon/test-$2"
  rm -rf "$src"; mkdir -p "$src"
  git -C "$REPO" archive "$ref" | tar -x -C "$src"
  # Mã cũ chưa có test cho lỗi này: chép bộ test của bản sửa sang.
  git -C "$REPO" archive dr11/fix-auto-release tests | tar -x -C "$src"
  dc up -d --no-build --wait db >/dev/null 2>&1
  [ "$(psql_db -tAc "SELECT 1 FROM pg_database WHERE datname='gearloop_test'")" = 1 ] ||
    psql_db -c 'CREATE DATABASE gearloop_test;' >/dev/null
  echo "Mã: $ref ($(git -C "$REPO" rev-parse --short "$ref")) · test: $file"
  docker run --rm --network container:taihien-dr-db-1 \
    -e DATABASE_URL=postgres://gearloop:gearloop@127.0.0.1:5432/gearloop_test \
    -v "$src/src:/app/src:ro" -v "$src/tests:/app/tests:ro" -v "$src/prisma:/app/prisma:ro" \
    -v "$src/vitest.config.ts:/app/vitest.config.ts:ro" -v "$src/tsconfig.json:/app/tsconfig.json:ro" \
    --entrypoint sh taihien-dr-app:sua -c "npx prisma migrate deploy >/dev/null && npx vitest run $file"
}

case "${1:-}" in
  moi)  can_image taihien-dr-app:v2.0.0 v2.0.0; khoi_tao taihien-dr-app:v2.0.0 ;;
  sua)  can_image taihien-dr-app:sua dr11/fix-auto-release; khoi_tao taihien-dr-app:sua ;;
  khoi-dong-lai)
    docker restart taihien-dr-app-1 >/dev/null; sleep 3; cho_app || true ;;
  nhat-ky) docker logs --tail "${2:-40}" taihien-dr-app-1 2>&1 ;;
  dang-chay)
    docker inspect -f 'image={{.Config.Image}}  trạng thái={{.State.Status}}  mã thoát={{.State.ExitCode}}' taihien-dr-app-1 ;;
  don) # trạng thái đơn và sổ cọc
    psql_db -c 'SELECT b.id AS don, b."itemId" AS thiet_bi, u.email AS nguoi_thue, b.status, b."startDate", b."endDate",
      b."returnedAt", (SELECT string_agg(type || '"' '"' || "amountVnd", '"', '"' ORDER BY id) FROM "DepositLedger" l WHERE l."bookingId" = b.id) AS so_coc
      FROM "Booking" b JOIN "User" u ON u.id = b."renterId" ORDER BY b.id;' ;;
  lui-gio) # giả lập 49 giờ đã trôi sau khi trả đồ (chỉ dùng trên database thử này)
    id="${2:?Cách dùng: ./dung.sh lui-gio <số đơn>}"
    case "$id" in *[!0-9]*) echo "Số đơn phải là số"; exit 1 ;; esac
    psql_db <<SQL
BEGIN;
ALTER TABLE "Booking" DISABLE TRIGGER "Booking_check_links";
UPDATE "Booking" SET "returnedAt" = "returnedAt" - interval '49 hours' WHERE id = $id AND status = 'RETURNED';
ALTER TABLE "Booking" ENABLE TRIGGER "Booking_check_links";
COMMIT;
SQL
    ;;
  test) chay_test "${2:-}" "${3:-}" ;;
  tat) dc down ;;
  *)
    cat <<'HELP'
./dung.sh moi            database mới, bản giao nộp v2.0.0 (có lỗi)
./dung.sh sua            database mới, bản đã sửa B01–B03 (nhánh dr11/fix-auto-release)
./dung.sh khoi-dong-lai  khởi động lại container app (B01)
./dung.sh nhat-ky [n]    n dòng log cuối của app
./dung.sh dang-chay      đang chạy image nào, sống hay đã thoát
./dung.sh don            bảng đơn thuê và sổ cọc
./dung.sh lui-gio <đơn>  giả lập 49 giờ sau khi trả đồ (B03)
./dung.sh test B02 truoc chạy test của bản sửa trên mã cũ (hoặc "sau" trên mã đã sửa)
./dung.sh tat            tắt
HELP
    ;;
esac
