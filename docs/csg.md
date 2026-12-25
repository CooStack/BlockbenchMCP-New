# 纯方盒布尔与结构加工（csg）

`bb_catalog(name="csg")` 查看帮助。对已绑定工程用 `bb_call`，例如在一个从 `[0,0,0]` 到 `[8,8,8]` 的机匣上开贯穿孔：

```json
{"name":"csg","args":{"op":"difference","ids":["case"],"tools":[{"from":[2,2,-1],"to":[6,6,9]}]}}
```

默认只试算，返回 `count`、`volume`（局部立方单位）、`removed`（将被移除的源盒 UUID）、`retainedTools`（保留的刀具 UUID）、`canApply` 和 `blockers`。`parts` 每页 12 盒；用 `page:0` 起查，`next:null` 为末页。上例得到 4 块、体积 384。核对结果后传相同参数，加 `apply:true` 和最新 `revision`：

```json
{"name":"csg","revision":"1","args":{"op":"difference","ids":["case"],"tools":[{"from":[2,2,-1],"to":[6,6,9]}],"apply":true}}
```

提交重算并在一次撤销内改动 `ids`。每个仍有体积的源盒首块保留其 UUID，其余块留在原父级，可独立编辑。实际写入的回执不分页，需完整明细时在本次 `bb_call` 顶层加 `raw:true`，不要重放写入。无变化时 `unchanged:true, applied:false`，不写入。具名 `tools` 仅提供几何边界，保留原物及其可见性；直接传局部 `from/to` 可避免刀具遮住加工结果。

| `op` | 作用与参数 |
|---|---|
| `difference` | `ids` 填一个目标。减去 `tools` 中所有刀具覆盖的体积。刀具可混用名称、UUID、`{from,to}`。 |
| `union` | `ids` 填至少两个源盒。按列表顺序分配重叠体积，完全被覆盖的源盒会移除。保留不同源的材质与 UV 边界。 |
| `intersection` | `ids` 和可选 `tools` 取全部公共体积，至少两个操作数。**结果留在首个源盒，其余 `ids` 将移除**。应保留的裁切框放在 `tools`。 |
| `trim` | 一个目标配一个 `tools` 裁切框，只保留框内部分。 |
| `hollow` | 一个目标，`thickness` 向内留壁，保留原外轮廓。可 `open:["up","north"]` 去掉指定壁，至少留一壁。 |
| `shell` | 一个目标，`thickness` 向外扩壁，原体积变为空腔；`open` 同上。会替换原盒，不额外保留实心内芯。 |
| `inset` | 一个目标，在 `face` 面四周留 `margin` 宽边，沿法线向内开 `depth` 深的凹槽。穿透请用 `difference`。 |
| `bevel` | 一个目标，十二边按 `width` 做向内的阶梯倒角。`steps` 取 1–5，默认 2。`stepSize=width/steps` 为每轴阶梯距离；没有生成连续斜面。 |

面名为 `west/east`（−X/+X）、`down/up`（−Y/+Y）、`north/south`（−Z/+Z）。如 `{"op":"hollow","ids":["box"],"open":["up"],"thickness":1}` 生成敞口盒；`{"op":"bevel","ids":["cap"],"width":1,"steps":3}` 试算三阶倒角。两者均是 `args` 内容。

## 精度、贴图与边界

- 布尔沿共同局部轴的实际边界切分，合并同一源盒的连续切片。具名对象需同父级、同旋转，非零旋转时还需同轴心。内联框用与源盒 `from/to` 相同的未旋转坐标系。拒绝锁定源、膨胀、拉伸、旋转补偿及只支持盒式 UV 的格式。
- 原有外面按原 UV、旋转和翻转裁切。交集优先使用构成边界的源面，外壳将原面图案映射到扩大的外面。完全被相邻结果覆盖的面关闭（`hidden`）；部分覆盖的面保留。新切面投影同向面纹理（`projected`），可能共用像素，未改位图。需要独立绘制时请先重排这些 UV。
- `ids` 和 `tools` 各至多 64 项，单源初切至多 2048 格；`maxCubes` 为合并后总盒数预算（默认 256，上限 512）。空结果、超预算、五位小数后零厚度、违反整数尺寸或 Java 坐标范围时阻止提交。提交后可用 `bb_audit` 和 `bb_render` 检查与工程其余部件的接触及外观。
