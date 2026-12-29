# Cách sửa 5 lỗi

Diff tính trên `fulfillops-n14-user`, nhánh `main`, commit `f7e18da`.

Đã áp thử lên bản clone: typecheck, lint và build sạch; 81 unit, 69 test giao diện (1 test bỏ qua sẵn) và 62 integration Sprint 3 pass. Năm test mới đều fail trên mã cũ. Bộ `test:acceptance` của repo có 30 test fail sẵn, trước và sau khi sửa là đúng 30 test đó.

## Lệnh cần chạy

Cần Docker Desktop đang chạy. Không cần cài Node trên máy.

### 1. Tạo nhánh và kiểm tra patch

```sh
cd /Users/phong/hust-bai-tap-or-code/rv-cnpm/fulfillops-n14-user
git switch -c fix/top5
P=../TAI_HIEN_LOI/user/top5/patch
git apply --check $P/*.patch    # không in gì là áp được
```

### 2. Áp và commit từng lỗi

```sh
git apply $P/1-loi-09.patch
git add backend frontend
git commit -m "fix(transport): đơn quá hạn giao vẫn lập được vận đơn"

git apply $P/2-loi-29.patch
git add backend frontend
git commit -m "fix(warehouses): kho còn hàng ngoài đường luôn có người nhận hoàn"

git apply $P/3-loi-08.patch
git add backend frontend
git commit -m "fix(orders): từ chối hạn giao đã qua khi tạo, sửa, xác nhận đơn"

git apply $P/4-loi-10.patch
git add backend frontend
git commit -m "fix(catalog): thêm nút kích hoạt lại sản phẩm và kho"

git apply $P/5-loi-14.patch
git add backend frontend
git commit -m "fix(orders): không mời xác nhận đơn có sản phẩm đã ngừng"

git apply $P/6-test-hoi-quy.patch
git add backend frontend
git commit -m "test: hồi quy cho lỗi 08, 09, 10, 14, 29"
```

### 3. Chạy test

```sh
sh ../TAI_HIEN_LOI/user/top5/chay-test.sh
```

Script build mã đang checkout thành image `top5-test`, dựng một Postgres dùng rồi bỏ, chạy hết các bộ test. Dòng cuối là `TAT CA PASS`. Trên máy này mất khoảng 1,5 phút.

<a name="xem"></a>

### 4. Xem trên trình duyệt

```sh
docker compose -f compose.yaml -f compose.override.local.yaml up --build -d    # http://localhost:5173
```

> **Bản demo 25180 dùng chung image với bản này.** Sau lệnh trên, lần dựng demo kế tiếp sẽ chạy mã đã sửa và không tái hiện được lỗi. Trước hôm demo, build lại từ `main`:
>
> ```sh
> git switch main
> docker compose build
> cd ../TAI_HIEN_LOI/user/moi-truong
> ./dung.sh moi && node tao-du-lieu.mjs && node tao-du-lieu.mjs ur05 && node tao-du-lieu.mjs doi-tac
> ```

### Bỏ bản sửa

```sh
git switch main          # nhánh fix/top5 vẫn còn
git branch -D fix/top5   # chỉ chạy khi muốn xóa hẳn
```

## Diff từng lỗi

<a name="loi-09"></a>

### 1. Lỗi 09: đơn quá hạn không lập được vận đơn

**Nguyên nhân:** hạn bàn giao phải ở tương lai và phải trước hạn giao của đơn. Đơn đã trễ thì không mốc nào thỏa được cả hai.

**Sửa:** chỉ ràng buộc theo hạn giao khi hạn đó còn ở tương lai.

```diff
diff --git a/backend/src/modules/transport/carrier-shipment.service.ts b/backend/src/modules/transport/carrier-shipment.service.ts
index 8883674..9610a7b 100644
--- a/backend/src/modules/transport/carrier-shipment.service.ts
+++ b/backend/src/modules/transport/carrier-shipment.service.ts
@@ -201,7 +201,9 @@ export class CarrierShipmentService {
     due: Date,
     orderDeadline: Date | null,
   ): void {
-    if (orderDeadline && due >= orderDeadline) {
+    // Đơn đã trễ thì mốc này không chặn nữa, nếu không lô hàng kẹt vĩnh viễn.
+    // Việc trễ đã có cảnh báo ORDER_DELIVERY_OVERDUE.
+    if (orderDeadline && orderDeadline > new Date() && due >= orderDeadline) {
       throw apiError(
         409,
         "INVALID_HANDOVER_DEADLINE",
```

**Kiểm tra tay:** tạo dữ liệu theo mục Chuẩn bị rồi làm bước 1–3 của [file lỗi 09](1-loi-09-don-qua-han-khong-lap-duoc-van-don.md). Hạn bàn giao ngày mai thì tạo được vận đơn, hôm qua vẫn bị từ chối.

<a name="loi-29"></a>

### 2. Lỗi 29: ngừng kho rồi không ai nhận được hàng hoàn

**Nguyên nhân:** hai luật đúng riêng từng cái nhưng ghép lại thành ngõ cụt. Được rút nhân viên cuối cùng khỏi kho khi họ hết nhiệm vụ, và kho đã ngừng thì không gán người vào được.

**Sửa:** khi kho còn hàng đã bàn giao mà chưa về, chặn hai việc:

- ngừng kho đang không có nhân viên nào;
- rút nhân viên cuối cùng khỏi kho đã ngừng, kể cả qua đường quản trị đổi vai trò.

Kho đang hoạt động vẫn chuyển người như cũ (`AC-17.2`), vì sau đó gán người khác vào được. Lô mới giữ hàng, chưa bàn giao thì không bị chặn: còn hủy đơn hoặc đổi kho được.

```diff
diff --git a/backend/src/modules/admin/admin-users.service.ts b/backend/src/modules/admin/admin-users.service.ts
index b348eb8..3e17202 100644
--- a/backend/src/modules/admin/admin-users.service.ts
+++ b/backend/src/modules/admin/admin-users.service.ts
@@ -14,6 +14,7 @@ import {
   type CreateAdminUserInput,
   type UpdateAdminUserInput,
 } from "./admin-users.validation";
+import { assertInactiveWarehouseKeepsReceiver } from "../warehouses/goods-outside";
 
 @Injectable()
 export class AdminUsersService {
@@ -178,6 +179,9 @@ export class AdminUsersService {
 
       const roleChanged = nextRole !== current.role;
       const activeChanged = nextActive !== current.active;
+      if (roleChanged && current.warehouseId) {
+        await assertInactiveWarehouseKeepsReceiver(tx, current.warehouseId, id);
+      }
       const updatedCount = await tx.user.updateMany({
         where: { id, version: input.expected_version },
         data: {
diff --git a/backend/src/modules/fulfillment/fulfillment.service.ts b/backend/src/modules/fulfillment/fulfillment.service.ts
index 0b8e0eb..69b4952 100644
--- a/backend/src/modules/fulfillment/fulfillment.service.ts
+++ b/backend/src/modules/fulfillment/fulfillment.service.ts
@@ -4,6 +4,7 @@ import { DatabaseService } from "../../database/database.service";
 import { apiError } from "../auth/api-error";
 import type { UserRole } from "../auth/auth.types";
 import { writeAuditLog } from "../orders/order-write";
+import { assertInactiveWarehouseKeepsReceiver } from "../warehouses/goods-outside";
 import {
   FULFILLMENT_INCLUDE,
   projectFulfillment,
@@ -91,6 +92,9 @@ export class FulfillmentService {
           "Không thể đổi kho khi nhân viên còn công việc chưa kết thúc.",
         );
       }
+      if (staff.warehouseId) {
+        await assertInactiveWarehouseKeepsReceiver(tx, staff.warehouseId, id);
+      }
       if (input.warehouse_id) {
         await tx.$queryRaw`SELECT id FROM "warehouses" WHERE id = ${input.warehouse_id}::uuid FOR SHARE`;
         const warehouse = await tx.warehouse.findUnique({
diff --git a/backend/src/modules/warehouses/goods-outside.ts b/backend/src/modules/warehouses/goods-outside.ts
new file mode 100644
index 0000000..97bcf1e
--- /dev/null
+++ b/backend/src/modules/warehouses/goods-outside.ts
@@ -0,0 +1,59 @@
+import type { Prisma } from "../../generated/prisma/client";
+import { apiError } from "../auth/api-error";
+
+/** Kho còn hàng đã bàn giao mà chưa giao xong cũng chưa nhập lại, tức là còn chờ nhận hoàn. */
+export async function hasGoodsOutside(
+  tx: Prisma.TransactionClient,
+  warehouseId: string,
+): Promise<boolean> {
+  const items = await tx.allocationItem.findMany({
+    where: {
+      allocation: {
+        warehouseId,
+        status: { not: "CANCELLED" },
+        order: { closedShortAt: null },
+        shipments: { some: { handedOverAt: { not: null } } },
+      },
+    },
+    select: {
+      quantity: true,
+      deliveryResultLines: { select: { deliveredQuantity: true } },
+      returnReceiptLines: { select: { quantity: true, notEligibleQuantity: true } },
+    },
+  });
+  return items.some((item) => {
+    const delivered = item.deliveryResultLines.reduce(
+      (sum, line) => sum + line.deliveredQuantity,
+      0,
+    );
+    const returned = item.returnReceiptLines.reduce(
+      (sum, line) => sum + line.quantity + line.notEligibleQuantity,
+      0,
+    );
+    return item.quantity > delivered + returned;
+  });
+}
+
+/** Chặn rút nhân viên cuối cùng khỏi kho đã ngừng còn chờ hàng: kho ngừng không gán người lại được. */
+export async function assertInactiveWarehouseKeepsReceiver(
+  tx: Prisma.TransactionClient,
+  warehouseId: string,
+  leavingStaffId: string,
+): Promise<void> {
+  await tx.$queryRaw`SELECT id FROM "warehouses" WHERE id = ${warehouseId}::uuid FOR UPDATE`;
+  const warehouse = await tx.warehouse.findUnique({
+    where: { id: warehouseId },
+    select: { active: true },
+  });
+  if (!warehouse || warehouse.active) return;
+  const others = await tx.user.count({
+    where: { warehouseId, role: "WAREHOUSE_STAFF", active: true, id: { not: leavingStaffId } },
+  });
+  if (others === 0 && (await hasGoodsOutside(tx, warehouseId))) {
+    throw apiError(
+      409,
+      "WAREHOUSE_NEEDS_STAFF",
+      "Kho đã ngừng còn hàng chưa về, không thể rút nhân viên kho cuối cùng.",
+    );
+  }
+}
diff --git a/backend/src/modules/warehouses/warehouses.service.ts b/backend/src/modules/warehouses/warehouses.service.ts
index 0710391..4593ed7 100644
--- a/backend/src/modules/warehouses/warehouses.service.ts
+++ b/backend/src/modules/warehouses/warehouses.service.ts
@@ -2,6 +2,7 @@ import { Injectable } from "@nestjs/common";
 import { DatabaseService } from "../../database/database.service";
 import { Prisma } from "../../generated/prisma/client";
 import { apiError } from "../auth/api-error";
+import { hasGoodsOutside } from "./goods-outside";
 import { projectWarehouse } from "./warehouses.projection";
 import { WarehouseListQuery, WarehouseWriteInput } from "./warehouses.validation";
 
@@ -74,6 +75,11 @@ export class WarehousesService {
           ]);
           const hasOpenWork = (inventory._sum.quantity ?? 0) > 0 || (inventory._sum.reservedQuantity ?? 0) > 0 || openAllocations > 0;
           if (hasOpenWork && dto.acknowledge_warnings !== true) throw apiError(409, "CATALOG_CONFIRMATION_REQUIRED", "Kho còn tồn hoặc nghiệp vụ đang xử lý. Cần xác nhận cảnh báo trước khi ngừng hoạt động.", [{ field: "acknowledge_warnings", reason: "deactivate_with_stock_or_open_work" }]);
+          if (openAllocations > 0
+            && (await tx.user.count({ where: { warehouseId: id, role: "WAREHOUSE_STAFF", active: true } })) === 0
+            && (await hasGoodsOutside(tx, id))) {
+            throw apiError(409, "WAREHOUSE_NEEDS_STAFF", "Kho còn hàng chưa về nhưng không có nhân viên kho. Gán nhân viên cho kho trước khi ngừng hoạt động.");
+          }
         }
         const warehouse = await tx.warehouse.update({ where: { id }, data });
         if (actorId) await tx.auditLog.create({ data: { actorId, action: "WAREHOUSE_UPDATED", entityType: "WAREHOUSE", entityId: id, beforeState: { warehouse_code: existing.warehouseCode, name: existing.name, address: existing.address, active: existing.active }, afterState: { warehouse_code: warehouse.warehouseCode, name: warehouse.name, address: warehouse.address, active: warehouse.active }, reason: deactivates ? "Xác nhận ngừng hoạt động danh mục" : null } });
```

**Kiểm tra tay:** làm bước 1 và 2 của [file lỗi 29](2-loi-29-ngung-kho-khong-nhan-hoan-duoc.md). Bấm **OK** ở hộp cảnh báo xong thì hiện "Kho còn hàng chưa về nhưng không có nhân viên kho...", kho vẫn hoạt động.

**Dữ liệu đã kẹt từ trước** (kho đã ngừng, không còn người): bản sửa này không tự gỡ. Áp thêm lỗi 10, bấm **Kích hoạt lại** kho, gán nhân viên, nhận hàng hoàn, rồi ngừng kho lại.

<a name="loi-08"></a>

### 3. Lỗi 08: nhận hạn giao đã qua

**Nguyên nhân:** máy chủ chỉ kiểm định dạng ngày.

**Sửa:** từ chối hạn giao đã qua khi tạo đơn, khi đổi hạn giao và khi xác nhận. Đơn nháp cũ đã quá ngày thì phải sửa hạn rồi mới giữ hàng được.

```diff
diff --git a/backend/src/modules/orders/orders.service.ts b/backend/src/modules/orders/orders.service.ts
index 12f9b2b..d18a0a3 100644
--- a/backend/src/modules/orders/orders.service.ts
+++ b/backend/src/modules/orders/orders.service.ts
@@ -95,6 +95,14 @@ const ORDER_INCLUDE_SORTED_ITEMS = {
   },
 };
 
+function assertFutureDelivery(value: Date | null | undefined, status: 409 | 422): void {
+  if (value && value <= new Date()) {
+    throw apiError(status, "EXPECTED_DELIVERY_IN_PAST", "Hạn giao đã qua. Chọn hạn giao trong tương lai.", [
+      { field: "expected_delivery_at", reason: "in_past" },
+    ]);
+  }
+}
+
 // QD-01: a draft or a refusal does not count as a successful handover.
 const ORDER_CONTACT_DETAIL = {
   ...ORDER_INCLUDE_SORTED_ITEMS,
@@ -170,6 +178,7 @@ export class OrdersService {
     const input = validateCreateOrderBody(rawBody);
     const productIds = input.items.map((item) => item.product_id);
 
+    assertFutureDelivery(input.expected_delivery_at, 422);
     try {
       const created = await this.database.$transaction(async (tx) => {
         await tx.$queryRaw`SELECT id FROM "products" WHERE id = ANY(${productIds}::uuid[]) ORDER BY id FOR SHARE`;
@@ -738,6 +747,11 @@ export class OrdersService {
           updatedTotalVnd = computeTotalVndString(resultingItemsForTotal);
         }
 
+        // Chỉ kiểm khi người dùng đổi hạn giao; hạn cũ đã qua sẽ bị chặn lúc xác nhận.
+        if (input.expected_delivery_at?.getTime() !== existing.expectedDeliveryAt?.getTime()) {
+          assertFutureDelivery(input.expected_delivery_at, 422);
+        }
+
         const updatedOrder = await tx.order.update({
           where: { id: existing.id },
           data: {
@@ -852,6 +866,8 @@ export class OrdersService {
         );
       }
 
+      assertFutureDelivery(existing.expectedDeliveryAt, 409);
+
       const allocationId = await reserveOrderAllocation(tx, {
         orderId: id, warehouseId, actorId, items: existing.items,
       });
```

**Kiểm tra tay:** tạo đơn hẹn giao hôm qua thì hiện "Hạn giao đã qua. Chọn hạn giao trong tương lai."

<a name="loi-10"></a>

### 4. Lỗi 10: không kích hoạt lại được sản phẩm, kho

**Nguyên nhân:** giao diện chỉ vẽ nút khi đối tượng đang hoạt động. Máy chủ đã nhận `active: true` từ trước.

**Sửa:** thêm nút **Kích hoạt lại** ở dòng sản phẩm và kho đã ngừng. Chỉ sửa giao diện.

```diff
diff --git a/frontend/src/features/catalog/CatalogInventoryPage.tsx b/frontend/src/features/catalog/CatalogInventoryPage.tsx
index a1c43fc..cb7df6b 100644
--- a/frontend/src/features/catalog/CatalogInventoryPage.tsx
+++ b/frontend/src/features/catalog/CatalogInventoryPage.tsx
@@ -317,6 +317,34 @@ export function CatalogInventoryPage({
     }
   }
 
+  async function reactivateProduct(product: Product) {
+    setBusy(true);
+    setError("");
+    try {
+      await catalogApi.updateProduct(product.id, { active: true });
+      setNotice("Đã kinh doanh lại sản phẩm.");
+      await loadProducts(mode === "inventory");
+    } catch (err) {
+      setError(errorText(err, "Không thể kích hoạt lại sản phẩm."));
+    } finally {
+      setBusy(false);
+    }
+  }
+
+  async function reactivateWarehouse(warehouse: Warehouse) {
+    setBusy(true);
+    setError("");
+    try {
+      await catalogApi.updateWarehouse(warehouse.id, { active: true });
+      setNotice("Đã kích hoạt lại kho.");
+      await loadWarehouses();
+    } catch (err) {
+      setError(errorText(err, "Không thể kích hoạt lại kho."));
+    } finally {
+      setBusy(false);
+    }
+  }
+
   async function saveWarehouse(event: FormEvent) {
     event.preventDefault();
     if (!warehouseForm) return;
@@ -750,7 +778,7 @@ export function CatalogInventoryPage({
                             >
                               Sửa
                             </button>
-                            {p.active && (
+                            {p.active ? (
                               <button
                                 aria-label={`Vô hiệu hóa ${p.product_code}`}
                                 className="text-button danger"
@@ -759,6 +787,16 @@ export function CatalogInventoryPage({
                               >
                                 Vô hiệu hóa
                               </button>
+                            ) : (
+                              <button
+                                aria-label={`Kích hoạt lại ${p.product_code}`}
+                                className="text-button"
+                                type="button"
+                                disabled={busy}
+                                onClick={() => void reactivateProduct(p)}
+                              >
+                                Kích hoạt lại
+                              </button>
                             )}
                           </td>
                         )}
@@ -929,7 +967,7 @@ export function CatalogInventoryPage({
                       >
                         Sửa
                       </button>
-                      {warehouse.active && (
+                      {warehouse.active ? (
                         <button
                           type="button"
                           className="text-button danger"
@@ -937,6 +975,16 @@ export function CatalogInventoryPage({
                         >
                           Vô hiệu hóa
                         </button>
+                      ) : (
+                        <button
+                          type="button"
+                          className="text-button"
+                          disabled={busy}
+                          aria-label={`Kích hoạt lại ${warehouse.warehouse_code}`}
+                          onClick={() => void reactivateWarehouse(warehouse)}
+                        >
+                          Kích hoạt lại
+                        </button>
                       )}
                     </>
                   )}
```

**Kiểm tra tay:** `sp-headset-legacy` và `kho-cu-01` có nút **Kích hoạt lại**, bấm vào thì hoạt động trở lại.

<a name="loi-14"></a>

### 5. Lỗi 14: sản phẩm đã ngừng vẫn báo "Đủ hàng"

**Nguyên nhân:** bảng đáp ứng chỉ xét số tồn, không xét sản phẩm còn bán hay không.

**Sửa:** API trả thêm `product_active` cho từng dòng và đặt `can_confirm = false` khi đơn có sản phẩm đã ngừng. Giao diện ghi rõ mã sản phẩm và không hiện nút xác nhận.

```diff
diff --git a/backend/src/modules/orders/orders.service.ts b/backend/src/modules/orders/orders.service.ts
index d18a0a3..73b41b0 100644
--- a/backend/src/modules/orders/orders.service.ts
+++ b/backend/src/modules/orders/orders.service.ts
@@ -1029,7 +1029,12 @@ export class OrdersService {
     const id = assertUuid(rawId);
     const order = await this.database.order.findUnique({
       where: { id },
-      include: ORDER_INCLUDE_SORTED_ITEMS,
+      include: {
+        items: {
+          ...ORDER_INCLUDE_SORTED_ITEMS.items,
+          include: { product: { select: { active: true } } },
+        },
+      },
     });
 
     if (!order) {
@@ -1037,6 +1042,9 @@ export class OrdersService {
     }
 
     const productIds = order.items.map((item) => item.productId);
+    const inactiveIds = new Set(
+      order.items.filter((item) => item.product?.active === false).map((item) => item.productId),
+    );
     const activeWarehouses = await this.database.warehouse.findMany({
       where: { active: true },
       orderBy: [{ warehouseCode: "asc" }, { id: "asc" }],
@@ -1065,6 +1073,7 @@ export class OrdersService {
                 product_code: orderItem.productCodeSnapshot,
                 product_name: orderItem.productNameSnapshot,
                 unit: orderItem.unitSnapshot as ProductUnit,
+                product_active: !inactiveIds.has(orderItem.productId),
                 required_quantity: orderItem.quantity,
                 available_quantity: null,
                 shortage_quantity: null,
@@ -1078,6 +1087,7 @@ export class OrdersService {
                 product_code: orderItem.productCodeSnapshot,
                 product_name: orderItem.productNameSnapshot,
                 unit: orderItem.unitSnapshot as ProductUnit,
+                product_active: !inactiveIds.has(orderItem.productId),
                 required_quantity: orderItem.quantity,
                 available_quantity: availableQuantity,
                 shortage_quantity: 0,
@@ -1090,6 +1100,7 @@ export class OrdersService {
               product_code: orderItem.productCodeSnapshot,
               product_name: orderItem.productNameSnapshot,
               unit: orderItem.unitSnapshot as ProductUnit,
+              product_active: !inactiveIds.has(orderItem.productId),
               required_quantity: orderItem.quantity,
               available_quantity: availableQuantity,
               shortage_quantity: orderItem.quantity - availableQuantity,
@@ -1118,7 +1129,7 @@ export class OrdersService {
       order_code: order.orderCode,
       calculated_at: new Date().toISOString(),
       reservation_created: false,
-      can_confirm: order.status === "DRAFT" && order.items.length > 0 && warehouseResults.some((warehouse) => warehouse.status === "ENOUGH"),
+      can_confirm: order.status === "DRAFT" && order.items.length > 0 && inactiveIds.size === 0 && warehouseResults.some((warehouse) => warehouse.status === "ENOUGH"),
       distance_ranking: "UNAVAILABLE",
       warehouses: warehouseResults,
     };
diff --git a/backend/src/modules/orders/orders.types.ts b/backend/src/modules/orders/orders.types.ts
index 03c96cb..310ab16 100644
--- a/backend/src/modules/orders/orders.types.ts
+++ b/backend/src/modules/orders/orders.types.ts
@@ -133,6 +133,7 @@ export interface OrderAvailabilityItemResponse {
   product_code: string;
   product_name: string;
   unit: ProductUnit;
+  product_active: boolean;
   required_quantity: number;
   available_quantity: number | null;
   shortage_quantity: number | null;
diff --git a/frontend/src/features/orders/OrdersPage.tsx b/frontend/src/features/orders/OrdersPage.tsx
index 8c7161d..197d4b1 100644
--- a/frontend/src/features/orders/OrdersPage.tsx
+++ b/frontend/src/features/orders/OrdersPage.tsx
@@ -78,6 +78,9 @@ export function OrdersPage({
   const [availability, setAvailability] = useState<OrderAvailability | null>(
     null,
   );
+  const inactiveCodes = (availability?.warehouses[0]?.items ?? [])
+    .filter((item) => item.product_active === false)
+    .map((item) => item.product_code);
   const [loadingAvailability, setLoadingAvailability] = useState(false);
 
   const [formMode, setFormMode] = useState<"closed" | "create" | "edit">(
@@ -1347,7 +1350,9 @@ export function OrdersPage({
                         Xác nhận và giữ hàng
                       </button>
                     </>
-                  ) : <p role="status">Chưa có một kho đáp ứng toàn bộ đơn hàng.</p>}
+                  ) : <p role="status">{inactiveCodes.length > 0
+                        ? `Không xác nhận được: sản phẩm ${inactiveCodes.join(", ")} đã ngừng kinh doanh. Sửa đơn để bỏ sản phẩm này.`
+                        : "Chưa có một kho đáp ứng toàn bộ đơn hàng."}</p>}
                 </div>
               )}
               <p className="field-hint">Điều phối viên tự chọn một kho đủ toàn bộ đơn hàng.</p>
@@ -1379,7 +1384,7 @@ export function OrdersPage({
                         {wh.warehouse_code} — {wh.warehouse_name}
                       </strong>
                       <span className="role-pill">
-                        {AVAILABILITY_LABELS[wh.status]}
+                        {inactiveCodes.length > 0 ? "Không phân bổ được" : AVAILABILITY_LABELS[wh.status]}
                       </span>
                     </div>
 
@@ -1441,7 +1446,9 @@ export function OrdersPage({
                                 : item.shortage_quantity}
                             </td>
                             <td style={{ padding: "6px", fontWeight: 700 }}>
-                              {AVAILABILITY_LABELS[item.status]}
+                              {item.product_active === false
+                                ? "Sản phẩm đã ngừng kinh doanh"
+                                : AVAILABILITY_LABELS[item.status]}
                             </td>
                           </tr>
                         ))}
diff --git a/frontend/src/features/orders/orders-api.ts b/frontend/src/features/orders/orders-api.ts
index 6fcf8e1..9075f3f 100644
--- a/frontend/src/features/orders/orders-api.ts
+++ b/frontend/src/features/orders/orders-api.ts
@@ -124,6 +124,7 @@ export interface OrderAvailabilityItem {
   product_code: string;
   product_name: string;
   unit: ProductUnit;
+  product_active: boolean;
   required_quantity: number;
   available_quantity: number | null;
   shortage_quantity: number | null;
```

**Kiểm tra tay:** mở `th-16-ngung`, bấm **Kiểm tra khả năng đáp ứng** thì thấy "Không xác nhận được: sản phẩm th-sp-ngung đã ngừng kinh doanh...", không có nút **Xác nhận và giữ hàng**.

## Test hồi quy

[patch/6-test-hoi-quy.patch](patch/6-test-hoi-quy.patch) thêm 4 test integration (`backend/test/sprint3-top5.integration.test.cjs`, tự vào `npm run test:sprint3`) và 1 test giao diện cho lỗi 10.

## Tài liệu của nhóm cần cập nhật theo

Các file này chưa sửa. Không cập nhật thì tài liệu và mã lại lệch nhau.

| Lỗi | Cần ghi thêm | Ở đâu |
|---|---|---|
| 09 | `TV8-AC-039-01` đang ghi từ chối mọi `handover_due_at >= T_order`. Thêm ngoại lệ: `T_order` đã qua | `docs/specs/tv8-uc033-034-carrier-handover.md` |
| 29 | Hai trường hợp bị chặn và mã lỗi `WAREHOUSE_NEEDS_STAFF` | `DOC-02`, `AC-07.4` và `AC-17.2` |
| 08 | Không nhận hạn giao đã qua, mã lỗi `EXPECTED_DELIVERY_IN_PAST` | `DOC-02`, `UC-11`, `UC-14`, `UC-15` |
| 14 | Trường `product_active` trong phản hồi kiểm tra đáp ứng | `docs/thiet-ke-du-lieu-api.md` |
