# paint_face · 按方盒面画像素

通过 `bb_call` 调用 `paint_face`，传当前工程 `revision`。先省略 `op` 或传 `op:"plan"` 只读试算，核对 `canApply`、`targets` 和 `shared`；按相同参数改为 `op:"apply"` 后重新校验，再一次提交全部位图。支持未锁定、内嵌、静态、单层的贴图。不会改动几何、分配 UV 或合并图层。

```json
{"name":"paint_face","revision":"3","args":{"op":"plan","cube":"head","face":"north","strokes":[{"rect":[1,3,2,2],"color":"#382D27"},{"rect":[5,3,2,2],"color":"#382D27"}]}}
```

`cube` 填名称或 UUID，`face` 选 `north/south/east/west/up/down`。`space` 默认为 `face_pixel`：从盒外正对该面，左上角为像素 `[0,0]`，向右、向下递增，不受当前相机和父组旋转影响。上面向下为 +Z，下面向下为 −Z。试算返回每面 `size:[宽,高]`，已计算位图密度、UV 反转和旋转。分数边界按像素中心落入半开区间取整；面越出贴图或不含像素中心时请先改 UV。

- `strokes` 按顺序绘制：`rect:[x,y,宽,高]`、`points:[[x,y],…]` 或 `fill:true` 三选一。坐标和尺寸均为整数，用 `color:"#RRGGBB"`、`color:"#RRGGBBAA"` **替换**像素，或 `erase:true` 擦除。点按顺序连线，方笔 `size` 为 1–4096，偶数向右下多一格。
- `faces` 数组代替 `face`。`layout:"repeat"`（默认）在每面重复图案；`layout:"strip"` 按给定顺序将各面顶部对齐、从左向右拼接，横坐标连续。按需自行指定相邻面顺序。多盒或不同笔触用 `items` 批量提交。不同贴图也共用一条撤销记录。
- 超出所选面的笔触自动裁剪，整批没有落笔时禁止提交。`clipped` 统计被裁剪的笔触矩形数（线段按点计），`writes` 统计落到各面上的矩形数，`bounds` 为实际贴图像素外框 `[左,上,右,下]`，右下不含。每批最多 128 项、每项 4096 笔，每笔最多 8192 个控制点。连线展开并按面计费，合计最多 65536 个矩形、6400 万像素（重复绘制重复计数）。
- 其他面与实际落笔像素有交集时，`sharedCount` 和 `shared` 给出受影响面数及前 16 个示例，默认阻止提交。网格使用 UV 外框保守判断。确认允许影响共享面后在 `args` 顶层加 `allowShared:true`；若多个目标写到同一像素，以后写入的项或面为准。该操作按面的边界裁剪，不沿用 `pixels` 的贴图矩形选区。

下例在前面与左侧面画连续线，再擦除帽子的一个像素：

```json
{"name":"paint_face","revision":"3","args":{"op":"plan","items":[{"cube":"head","faces":["north","west"],"layout":"strip","strokes":[{"points":[[5,2],[10,2],[11,3]],"color":"#FFCC55"}]},{"cube":"hat","face":"up","strokes":[{"points":[[1,1]],"erase":true}]}]}}
```
