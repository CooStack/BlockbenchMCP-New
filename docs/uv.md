# UV 图集审查与重排

在已绑定工程上用 `bb_call` 调用 `uv`。每次处理一个图集；多张纹理时必须指定 `texture` 名称或 UUID。无贴图的灰模按逻辑 UV 尺寸规划，不生成位图。以下示例替换为工程实际版本及对象名。

```json
{"name":"uv","revision":"7","args":{"op":"audit","texture":"skin","density":16,"tolerance":0.1}}
```

`audit`（默认）只读，检查目标图集中所有有 UV 的方盒面，包含被锁定和隐藏的面，跳过 `texture:null`。`size` 是实际像素尺寸，`logical` 是逻辑 UV 尺寸；动画贴图只统计首帧。

- `usedPixels` 为所有合法面触及的像素并集；`usage` 为占比（0–1）。`transparentPixels` 为并集中 alpha=0 的像素数；不可读取时为 `null`。透明纹样也会计入，需结合设计判断。共享图集的其他类型元素用 `mappedOther` 标记，不参与统计。
- `invalid`、`zero`、`outside`、`fractional` 分别标识非法 UV/旋转、零面积、越界、未落在整像素边界。前三类不计入占用和重叠。`sharedPairs` 为完全共享的面数对，`partialPairs` 为部分重叠数对（含包含关系）；只接边不算。问题列表合并同一区域的重复项。
- `densityTop` 为最常见的五种 U×V 密度及面数，`densityLevels` 为总种数。按像素跨度除以对应模型边长再乘 16，计入面旋转和 UV 翻转。`stretched` 统计两轴密度比超过 `1+tolerance` 的面；传入期望 `density` 时，任一轴相对误差超过 `tolerance` 计入 `offDensity`。
- `items` 逐项定位问题；用 `next` 作为下一页 `offset`，`limit` 默认 8（1–100）。较长回执可缩小 `limit` 或仅在只读时传顶层 `raw:true`。

## 先试算，再提交

```json
{"name":"uv","revision":"7","args":{"op":"plan","texture":"skin","ids":["body"],"lock":["badge"],"padding":1,"shared":"split","rotate":true}}
```

`plan` 不写入。检查 `canApply`、`blockers`、`fixed`（固定岛数）、`moved`（移动面数）、`rotated`（旋转面数）及 `footprint`（本布局从左上原点算起所需的像素范围，非全局最小画布）。`items` 列出移动面的原/目标像素矩形 `[左,上,右,下]`，右下不含，`turn` 指示顺时针转动 90°。分页只影响展示，不改变规划范围。

- `ids` 指定要重排的方盒或组，可用唯一名称或 UUID；省略则处理整个图集。未选中、`lock` 指定的对象及编辑器锁定对象（含组内子项）固定。逐面 UV 每面一个岛；盒式 UV 按整盒包围矩形平移，保留折叠关系及整数逻辑位移。`rotate` 只允许逐面岛旋转并补偿面方向，默认关闭。
- `shared:"keep"`（默认）保留完全重合的同类岛；其中一个固定则同岛固定。`shared:"split"` 为每个可移动岛单独分配位置。部分重叠的可移动岛独立分配。已固定岛之间的原有重叠和间距保持原样。`padding` 只约束新放置岛和其他岛之间的间距（0–64 像素），不绘制扩边。
- 由大到小尝试放入现有画布的空矩形；空间不足时不修改工程，可减少间距或改选范围。当前只移动整像素边界的面。图集已被 Mesh 等其他元素使用、盒式 UV 跨多张纹理、存在非法或越界 UV 时，先处理阻止项。

将 `op` 改为 `apply`（别名 `pack`），携带最新 `revision` 和同一组规划参数。它会在当前工程重算并一次提交；没有变化时 `applied:false`，不生成撤销记录。

```json
{"name":"uv","revision":"7","args":{"op":"apply","texture":"skin","ids":["body"],"lock":["badge"],"padding":1,"shared":"split","rotate":true}}
```

`migrate:true` 为默认值。使用原图快照同步复制 RGBA，交换及共享拆分都从原位置取像素；**覆盖新区域现有内容**，不主动清空旧位置。仅支持可读、内嵌、未启用图层的静态纹理。`migrate:false` 只移动 UV，适用于准备重新绘制的图集，已有图案不会跟随。提交后用 `audit` 和模型预览核对密度、重叠与画面。
