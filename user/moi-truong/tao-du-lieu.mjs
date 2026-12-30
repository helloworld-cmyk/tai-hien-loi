// Tạo dữ liệu thử cho bản sạch (cổng 23080). Chỉ cần Node 18 trở lên.
// Không cần gọi tay: ./dung.sh moi | sua | reset tự chạy, ./dung.sh qua-han | kq cho hai dữ liệu làm sát giờ demo.
//   nhieu-don        101 đơn đã xác nhận (lỗi 37), chạy đầu tiên để chúng là đơn cũ nhất
//   (không tham số)  dữ liệu chung, chạy ngay sau nhieu-don
//   qua-han          hai đơn sắp quá hạn giao (lỗi 09)
//   doi-tac          thêm cho đủ 23 đối tác vận chuyển (lỗi 15)
//   ur05             ba đơn cho lỗi 27, 28, 29
//   top5-moi         đơn cho bộ top5-moi/
//   top5-kq          thêm một đơn chờ ghi kết quả (lỗi 33, dùng được một lần)
import { randomUUID } from "node:crypto";

const API = process.env.API ?? "http://localhost:23080/api";
const ORIGIN = process.env.ORIGIN ?? "http://localhost:25180";
const PW = "FulfillOps-Demo-2026!";
const ADMIN_PW = "FulfillOps-Admin-2026!";

async function login(username, password = PW) {
  const jar = {};
  const call = async (method, path, body) => {
    const headers = { Origin: ORIGIN, Cookie: Object.entries(jar).map(([k, v]) => `${k}=${v}`).join("; ") };
    if (jar.fulfillops_csrf) headers["X-CSRF-Token"] = jar.fulfillops_csrf;
    if (body) headers["Content-Type"] = "application/json";
    if (method === "POST") headers["Idempotency-Key"] = "th-" + randomUUID();
    const r = await fetch(API + path, { method, headers, body: body && JSON.stringify(body) });
    for (const c of r.headers.getSetCookie()) {
      const kv = c.split(";")[0];
      jar[kv.slice(0, kv.indexOf("="))] = kv.slice(kv.indexOf("=") + 1);
    }
    const json = await r.json().catch(() => null);
    if (!r.ok) throw new Error(`${method} ${path}: HTTP ${r.status} ${JSON.stringify(json)}`);
    return json?.data ?? json;
  };
  await call("POST", "/auth/login", { username, password });
  return { get: (p) => call("GET", p), post: (p, b = {}) => call("POST", p, b), patch: (p, b) => call("PATCH", p, b), put: (p, b) => call("PUT", p, b) };
}

const admin = await login("admin", ADMIN_PW);
const co = await login("coordinator01");

const list = async (client, path) => (await client.get(path)).items;
const after = (minutes) => new Date(Date.now() + minutes * 60_000).toISOString();
const DAY = 24 * 60;

async function warehouse(code, name) {
  const found = (await list(co, "/warehouses")).find((w) => w.warehouse_code === code);
  return found ?? co.post("/warehouses", { warehouse_code: code, name, address: "Địa chỉ thử" });
}
async function product(code, name) {
  const found = (await list(co, "/products?page_size=100")).find((p) => p.product_code === code);
  return found ?? co.post("/products", { product_code: code, name, unit: "cai", current_unit_price_vnd: "100000", unit_weight_kg: "0.5" });
}
async function stock(wh, p, quantity) {
  const rows = await list(co, `/warehouses/${wh.id}/inventory`);
  const row = rows.find((r) => r.product_id === p.id || r.product?.id === p.id);
  if (row && row.quantity !== undefined && row.quantity !== null) return;
  await co.put(`/warehouses/${wh.id}/inventory/${p.id}`, { quantity, expected_version: 0, reason: "Nạp tồn để thử" });
}
async function carrier(code, name) {
  const found = (await list(admin, `/admin/carriers?page_size=100&q=${code}`)).find((c) => c.code === code);
  return found ?? admin.post("/admin/carriers", { code, name });
}
async function staff(username, wh) {
  let user = (await list(co, "/fulfillment/staff")).find((s) => s.email === username || s.full_name === username);
  if (!user) {
    await admin.post("/admin/users", { username, password: PW, role: "WAREHOUSE_STAFF", full_name: username });
    user = (await list(co, "/fulfillment/staff")).find((s) => s.email === username || s.full_name === username);
  }
  if (user.warehouse_id !== wh.id) await co.patch(`/fulfillment/staff/${user.id}`, { warehouse_id: wh.id });
  return { id: user.id, client: await login(username) };
}

const draft = (code, lines, deadline = after(7 * DAY)) =>
  co.post("/orders", {
    order_code: code, recipient_name: "Người nhận " + code, delivery_address: "12 Phố Thử, Hà Nội",
    recipient_phone: "0900000000", expected_delivery_at: deadline,
    items: lines.map(([p, quantity]) => ({ product_id: p.id, quantity, unit_price_vnd: "100000" })),
  });

async function confirmed(code, lines, wh, deadline) {
  const order = await draft(code, lines, deadline);
  await co.post(`/orders/${order.id}/confirm`, { warehouse_id: wh.id });
  return order;
}
const openLot = async (orderId) =>
  (await list(co, `/fulfillment?order_id=${orderId}`)).find((a) => a.status === "HELD");

async function ready(orderId, who) {
  const lot = await openLot(orderId);
  const task = lot.task;
  await co.patch(`/fulfillment/tasks/${task.id}`, { action: "assign", assignee_id: who.id });
  await who.client.patch(`/fulfillment/tasks/${task.id}`, { action: "start" });
  await who.client.patch(`/fulfillment/tasks/${task.id}`, { action: "ready" });
  return lot;
}
const lotLines = (lot) => (lot.items ?? lot.lines).map((i) => ({ id: i.allocation_item_id ?? i.id, quantity: i.quantity }));

async function handedOver(order, who, car, due = after(DAY)) {
  const lot = await ready(order.id, who);
  const ship = await co.post("/carrier-demo/shipments", { allocation_id: lot.id, carrier_id: car.id, handover_due_at: due });
  await co.post(`/carrier-demo/shipments/${ship.id}/handover`, {
    expected_version: ship.version,
    lines: lotLines(lot).map((l) => ({ allocation_item_id: l.id, actual_quantity: l.quantity })),
    evidence: "BB-GIAO " + order.order_code,
  });
  return { lot, ship };
}
const result = (h, delivered) =>
  co.post(`/reconciliation/shipments/${h.ship.id}/results`, {
    lines: lotLines(h.lot).map((l) => ({ allocation_item_id: l.id, delivered_quantity: delivered, ...(delivered < l.quantity ? { reason: "Khách không nhận đủ" } : {}) })),
  });
async function giveBack(h, who, orderId, quantity) {
  const eligible = await who.client.get("/reconciliation/returns/eligible");
  const row = (eligible.items ?? eligible).find((r) => JSON.stringify(r).includes(h.lot.id));
  await who.client.post("/reconciliation/returns", {
    delivery_attempt_id: row.delivery_attempt_id ?? row.attempt_id ?? row.id,
    lines: lotLines(h.lot).map((l) => ({ allocation_item_id: l.id, eligible_quantity: quantity, damaged_quantity: 0 })),
  });
}

const hn = (await list(co, "/warehouses")).find((w) => w.warehouse_code === "kho-hn-01");
const seeded = await list(co, "/products?page_size=100");
const keyboard = seeded.find((p) => p.product_code === "sp-keyboard-k2");
const mouse = seeded.find((p) => p.product_code === "sp-mouse-mx3");
const exists = async (code) => (await list(co, `/orders?q=${code}`)).some((o) => o.order_code === code);
const mode = process.argv[2] ?? "chung";

const ghn = await carrier("TH-GHN", "Giao Hàng Nhanh (thử)");
await carrier("TH-VTP", "Viettel Post (thử)");

if (mode === "doi-tac") {
  const page = await admin.get("/admin/carriers");
  let total = page.total ?? page.pagination?.total_items ?? page.items.length;
  for (let n = 1; total < 23; n++) {
    const code = `TH-DT-${String(n).padStart(2, "0")}`;
    if ((await list(admin, `/admin/carriers?page_size=100&q=${code}`)).length) continue;
    await admin.post("/admin/carriers", { code, name: `Đối tác thử ${String(n).padStart(2, "0")}` });
    total++;
  }
  console.log(`Đã có ${total} đối tác vận chuyển.`);
  process.exit(0);
}

if (mode === "nhieu-don") {
  if (await exists("th-37-cu")) {
    console.log("Đã có dữ liệu lỗi 37. Muốn làm lại: ./dung.sh reset.");
    process.exit(0);
  }
  // Lỗi 37: th-37-cu rồi 100 đơn mới hơn. Kho riêng để không lẫn vào việc của kho-hn-01.
  const wh = await warehouse("kho-th-37", "Kho thử nhiều đơn");
  const item = await product("th-sp-37", "Bút thử nhiều đơn");
  await stock(wh, item, 200);
  const deadline = after(30 * DAY);
  await confirmed("th-37-cu", [[item, 1]], wh, deadline);
  for (let n = 1; n <= 100; n++) await confirmed(`th-37-moi-${String(n).padStart(3, "0")}`, [[item, 1]], wh, deadline);
  console.log("Xong dữ liệu lỗi 37: th-37-cu và 100 đơn mới hơn (kho-th-37).");
  process.exit(0);
}

const hnStaff = await staff("warehouse01", hn);
const general = await product("th-sp-chung", "Ổ cắm thử");
await stock(hn, general, 200);

if (mode === "qua-han") {
  const tag = new Date().toTimeString().slice(0, 5).replace(":", "");
  const deadline = after(4);
  const first = `th-09a-${tag}`, supplement = `th-09b-${tag}`;
  await confirmed(first, [[general, 2]], hn, deadline);
  const order = await confirmed(supplement, [[general, 3]], hn, deadline);
  const h = await handedOver(order, hnStaff, ghn, after(3));
  await result(h, 1);
  await giveBack(h, hnStaff, order.id, 2);
  const at = new Date(deadline).toLocaleTimeString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
  console.log(`Đơn chưa lập vận đơn:       ${first}`);
  console.log(`Đơn chờ giao bù 2 sản phẩm: ${supplement}`);
  console.log(`Chờ qua ${at} (giờ Việt Nam) rồi làm theo file lỗi 09.`);
  process.exit(0);
}

if (mode === "ur05") {
  if (await exists("th-27-mat")) {
    console.log("Đã có dữ liệu UR05. Muốn làm lại: ./dung.sh reset.");
    process.exit(0);
  }
  // Lỗi 27: đặt 5, khách nhận 3, kho mới nhận lại 1, còn 1 ngoài kho.
  const o27 = await confirmed("th-27-mat", [[general, 5]], hn);
  const h27 = await handedOver(o27, hnStaff, ghn);
  await result(h27, 3);
  await giveBack(h27, hnStaff, o27.id, 1);

  // Lỗi 28: giao hỏng vì sai địa chỉ, kho đã nhận lại đủ 2.
  const o28 = await co.post("/orders", {
    order_code: "th-28-dc", recipient_name: "Người nhận th-28-dc",
    delivery_address: "12 Ngõ Nhầm, Quận Sai, Hà Nội", recipient_phone: "0900000000",
    expected_delivery_at: after(7 * DAY),
    items: [{ product_id: general.id, quantity: 2, unit_price_vnd: "100000" }],
  });
  await co.post(`/orders/${o28.id}/confirm`, { warehouse_id: hn.id });
  const h28 = await handedOver(o28, hnStaff, ghn);
  await co.post(`/reconciliation/shipments/${h28.ship.id}/results`, {
    lines: lotLines(h28.lot).map((l) => ({ allocation_item_id: l.id, delivered_quantity: 0, reason: "Sai địa chỉ người nhận" })),
  });
  await giveBack(h28, hnStaff, o28.id, 2);

  // Lỗi 29: kho riêng có một nhân viên, đơn đã bàn giao, chưa ghi kết quả.
  const wh = await warehouse("kho-th-05", "Kho thử sẽ đóng");
  const who = await staff("thukho05", wh);
  const item = await product("th-sp-29", "Đèn thử kho đóng");
  await stock(wh, item, 10);
  await handedOver(await confirmed("th-29-kho", [[item, 2]], wh), who, ghn);

  console.log("Xong dữ liệu UR05: th-27-mat, th-28-dc, th-29-kho (kho-th-05, thukho05).");
  process.exit(0);
}

if (mode === "top5-kq") {
  const code = `th-33-kq-${new Date().toTimeString().slice(0, 8).replaceAll(":", "")}`;
  await handedOver(await confirmed(code, [[general, 5]], hn), hnStaff, ghn);
  console.log("Đơn mới chờ ghi kết quả: " + code);
  process.exit(0);
}

if (mode === "top5-moi") {
  if (await exists("th-30-10")) {
    console.log("Đã có dữ liệu top5-moi. Muốn làm lại: ./dung.sh reset.");
    process.exit(0);
  }
  // Lỗi 30: th-30-1 còn nháp, th-30-10 đã giao thiếu và kho đã nhận lại hàng.
  await draft("th-30-1", [[general, 1]]);
  const o30 = await confirmed("th-30-10", [[general, 3]], hn);
  const h30 = await handedOver(o30, hnStaff, ghn);
  await result(h30, 1);
  await giveBack(h30, hnStaff, o30.id, 2);

  // Lỗi 34: khách nhận 3/5, kho đã nhận lại 2, lô giao bù 2 cái đang soạn.
  const item34 = await product("th-sp-34", "Đèn bàn thử");
  await stock(hn, item34, 50);
  const o34 = await confirmed("th-34-bu", [[item34, 5]], hn);
  const h34 = await handedOver(o34, hnStaff, ghn);
  await result(h34, 3);
  await giveBack(h34, hnStaff, o34.id, 2);
  const r34 = await co.get(`/reconciliation/orders/${o34.id}`);
  await co.post(`/reconciliation/orders/${o34.id}/supplements`, {
    warehouse_id: hn.id, reason: "Giao bù phần khách chưa nhận",
    lines: r34.items.map((i) => ({ order_item_id: i.order_item_id, quantity: 2 })),
  });
  const lot34 = await openLot(o34.id);
  await co.patch(`/fulfillment/tasks/${lot34.task.id}`, { action: "assign", assignee_id: hnStaff.id });
  await hnStaff.client.patch(`/fulfillment/tasks/${lot34.task.id}`, { action: "start" });

  // Lỗi 35: đơn nháp đặt 24 chai, kho còn 30 chai.
  const item35 = (await list(co, "/products?page_size=100")).find((p) => p.product_code === "th-sp-35")
    ?? await co.post("/products", { product_code: "th-sp-35", name: "Nước suối thử", unit: "chai", current_unit_price_vnd: "100000", unit_weight_kg: "0.5" });
  await stock(hn, item35, 30);
  await draft("th-35-nhap", [[item35, 24]]);

  // Lỗi 36: thukho36 đang soạn một đơn, lúc demo mới khóa tài khoản.
  const staff36 = await staff("thukho36", hn);
  const o36 = await confirmed("th-36-khoa", [[general, 2]], hn);
  const lot36 = await openLot(o36.id);
  await co.patch(`/fulfillment/tasks/${lot36.task.id}`, { action: "assign", assignee_id: staff36.id });
  await staff36.client.patch(`/fulfillment/tasks/${lot36.task.id}`, { action: "start" });

  // Lỗi 33: đã bàn giao, chờ ghi kết quả.
  await handedOver(await confirmed("th-33-kq", [[general, 5]], hn), hnStaff, ghn);

  console.log("Xong dữ liệu top5-moi: th-30-1, th-30-10, th-34-bu, th-35-nhap, th-36-khoa, th-33-kq.");
  process.exit(0);
}

if (await exists("th-22-mo")) {
  console.log("Dữ liệu chung đã có. Muốn làm lại từ đầu: ./dung.sh reset.");
  process.exit(0);
}

// Đơn nhiệm vụ còn mở phải tạo trước tiên (lỗi 22).
const open = await confirmed("th-22-mo", [[keyboard, 5]], hn);
await ready(open.id, hnStaff);

for (let n = 1; n <= 10; n++) await draft(`th-loc-${String(n).padStart(2, "0")}`, [[general, 1]]);

const full = await handedOver(await confirmed("th-18-du", [[general, 4]], hn), hnStaff, ghn);
await result(full, 4);

const whTest = await warehouse("kho-th-01", "Kho thử giao bù");
const testStaff = await staff("thukho01", whTest);
const item01 = await product("th-sp-01", "Loa thử giao bù");
await stock(whTest, item01, 20);
const order01 = await confirmed("th-01-bu", [[item01, 5]], whTest);
const h01 = await handedOver(order01, testStaff, ghn);
await result(h01, 3);
await giveBack(h01, testStaff, order01.id, 2);

const order06 = await confirmed("th-06-bu", [[general, 5]], hn);
const h06 = await handedOver(order06, hnStaff, ghn);
await result(h06, 3);
await giveBack(h06, hnStaff, order06.id, 2);
const recon = await co.get(`/reconciliation/orders/${order06.id}`);
await co.post(`/reconciliation/orders/${order06.id}/supplements`, {
  warehouse_id: hn.id, reason: "Giao bù phần khách chưa nhận",
  lines: recon.items.map((i) => ({ order_item_id: i.order_item_id ?? i.id, quantity: 2 })),
});

const item13 = await product("th-sp-13", "Webcam thử đang giao");
await stock(hn, item13, 5);
await handedOver(await confirmed("th-13-dang-giao", [[item13, 5]], hn), hnStaff, ghn);

for (const code of ["th-23a-nhap", "th-23b-nhap", "th-23c-nhap"]) {
  const order = await confirmed(code, [[mouse, 2]], hn);
  const lot = await ready(order.id, hnStaff);
  await co.post("/carrier-demo/shipments", { allocation_id: lot.id, carrier_id: ghn.id, handover_due_at: after(2 * DAY) });
}

await confirmed("th-19-tre", [[general, 1]], hn, after(-26 * 60));

const stopped = await product("th-sp-ngung", "Cáp thử sẽ ngừng bán");
await stock(hn, stopped, 10);
await draft("th-16-ngung", [[stopped, 1]]);
await co.patch(`/products/${stopped.id}`, { active: false, acknowledge_warnings: true });

await draft("th-25-nhap", [[keyboard, 2]]);

console.log("Xong. Giao diện: " + ORIGIN);
