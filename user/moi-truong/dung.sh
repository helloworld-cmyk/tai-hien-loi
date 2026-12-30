#!/bin/sh
# Dựng FulfillOps riêng cho việc tái hiện lỗi: http://localhost:25180 (project Docker "taihien").
# Gõ ./dung.sh để xem danh sách lệnh.
set -eu
cd "$(dirname "$0")"
HERE="$(pwd)"
REPO="$(cd ../../../fulfillops-n14-user && pwd)"
GOC=f7e18da # commit được review, còn đủ lỗi
URL=http://localhost:25180
API=http://localhost:23080/api

# Bản đang chọn: goc (mã được review) hoặc sua (mã đang có trong thư mục repo).
ban() { cat "$HERE/.ban" 2>/dev/null || echo goc; }
chon() { echo "$1" >"$HERE/.ban"; }

dc() {
  APP_IMAGE="taihien-user-app:$(ban)" docker compose -p taihien \
    -f "$REPO/compose.yaml" -f "$HERE/compose.taihien.yaml" "$@"
}

# Bản gốc build từ đúng commit, không phụ thuộc repo đang checkout hay sửa gì.
build_goc() {
  docker image inspect taihien-user-app:goc >/dev/null 2>&1 && return 0
  src="$HERE/.nguon/$GOC"
  rm -rf "$src"
  mkdir -p "$src"
  git -C "$REPO" archive "$GOC" | tar -x -C "$src"
  docker build -t taihien-user-app:goc "$src"
}

# Bản sửa build từ thư mục repo, kể cả phần chưa commit.
build_sua() {
  echo "Build mã đang có: nhánh $(git -C "$REPO" branch --show-current), commit $(git -C "$REPO" rev-parse --short HEAD)"
  docker build -t taihien-user-app:sua "$REPO"
}

can_image() {
  if [ "$(ban)" = goc ]; then
    build_goc
  else
    docker image inspect taihien-user-app:sua >/dev/null 2>&1 || build_sua
  fi
}

cho_app() {
  i=0
  while [ $i -lt 120 ]; do
    if curl -fs -o /dev/null "$API/health" && curl -fs -o /dev/null "$URL"; then
      echo "App đã lên: $URL (bản $(ban))"
      return 0
    fi
    i=$((i + 1))
    sleep 1
  done
  echo "Quá 120 giây chưa lên. Xem: ./dung.sh nhat-ky"
  return 1
}

migrate() {
  dc up -d --no-build --wait postgres
  dc run --rm backend npm run prisma:migrate:deploy --workspace=@fulfillops/backend
}

tai_khoan_va_danh_muc() {
  dc run --rm backend npm run prisma:seed --workspace=@fulfillops/backend
  dc run --rm backend npm run prisma:seed:catalog --workspace=@fulfillops/backend
  dc run --rm -e ADMIN_BOOTSTRAP_USERNAME=admin -e ADMIN_BOOTSTRAP_PASSWORD='FulfillOps-Admin-2026!' \
    backend npm run admin:bootstrap --workspace=@fulfillops/backend
}

tao_du_lieu() { node "$HERE/tao-du-lieu.mjs" "$@"; }

# Database trắng, rồi nạp đủ dữ liệu cho top5, top5-moi và 29 lỗi.
lam_lai() {
  can_image
  dc down -v
  migrate
  tai_khoan_va_danh_muc
  dc up -d --no-build
  cho_app
  tao_du_lieu nhieu-don # lỗi 37, phải chạy đầu tiên để th-37-cu là đơn cũ nhất
  tao_du_lieu          # dữ liệu chung
  tao_du_lieu ur05     # lỗi 27, 28, 29
  tao_du_lieu doi-tac  # đủ 23 đối tác (lỗi 15)
  tao_du_lieu top5-moi # lỗi 30, 34, 35, 36, 33
}

case "${1:-}" in
  moi) build_goc; chon goc; lam_lai ;;
  sua) build_sua; chon sua; lam_lai ;;
  reset) lam_lai ;;
  build) # build lại mã đang có, giữ nguyên dữ liệu
    build_sua
    chon sua
    migrate
    dc up -d --no-build --force-recreate backend frontend
    cho_app ;;
  bat) can_image; dc up -d --no-build; cho_app ;;
  tat) dc down ;;
  khoi-dong-lai) dc restart backend frontend; cho_app ;;
  nhat-ky) dc logs --no-log-prefix --tail "${2:-40}" backend ;;
  dang-chay)
    echo "Bản đang chọn: $(ban)"
    docker ps -a --filter label=com.docker.compose.project=taihien \
      --format 'table {{.Names}}\t{{.Image}}\t{{.Status}}' ;;
  don)
    docker exec -i taihien-postgres-1 psql -U fulfillops -d fulfillops \
      -c 'SELECT order_code, status, expected_delivery_at FROM orders ORDER BY order_code;' ;;
  qua-han) tao_du_lieu qua-han ;;
  kq) tao_du_lieu top5-kq ;;
  test) sh "$HERE/../top5/chay-test.sh" "$REPO" ;;
  *)
    cat <<'HELP'
./dung.sh moi            database mới + đủ dữ liệu, bản được review f7e18da (còn lỗi)
./dung.sh sua            database mới + đủ dữ liệu, build từ mã đang có trong repo
./dung.sh build          build lại mã đang có, GIỮ dữ liệu
./dung.sh reset          làm lại dữ liệu, giữ nguyên bản đang chạy
./dung.sh bat            bật lại sau khi tắt, giữ dữ liệu
./dung.sh tat            tắt
./dung.sh khoi-dong-lai  khởi động lại backend và frontend
./dung.sh nhat-ky [n]    n dòng log cuối của backend
./dung.sh dang-chay      đang chạy bản nào
./dung.sh don            bảng đơn hàng và trạng thái
./dung.sh qua-han        hai đơn sắp quá hạn giao (lỗi 09), chờ khoảng 4 phút
./dung.sh kq             thêm một đơn chờ ghi kết quả (lỗi 33)
./dung.sh test           typecheck, lint và test trên mã đang có (database riêng)
HELP
    ;;
esac
