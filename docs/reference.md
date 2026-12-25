# 参考图校准与轮廓分析

单独调用 `bb_call`，`name:"reference"`，`args.path` 指向工作区内的 PNG（不超过 8 MiB，宽高各 1–4096）。返回数据与一张标注 PNG，不改模型、选区、时间轴或工程文件。适合正交视图；透视原画应先校正视角。每次只分析一张图，多视图分别调用并使用同一组模型坐标。

## 1. 提取轮廓

```json
{"name":"reference","revision":"1","args":{"op":"inspect","path":"front.png","background":"#ffffff","tolerance":16,"rows":[40,80,120]}}
```

`revision` 用当前回执值。透明底按 `alpha` 阈值提取（1–255，默认 128）；实色底另传 `background`，与底色各 RGB 通道差都不超过 `tolerance`（0–255，默认 16）的像素也算背景。青线显示提取结果。带复杂背景的照片需要先准备独立遮罩或清理底色。请检查整幅前景警告，避免误用不透明背景。

`imageSize` 为原图大小。像素坐标从左上角起算，向右、向下为正。`bounds` 为 `[左,上,右,下]`，右下不含。`rows` 可指定最多 32 条原图整数行，返回 `[行,左界,右界]`，空行两界为 `null`。同一行多个岛只取最外侧边界。

## 2. 校准、定位特征

```json
{"name":"reference","revision":"1","args":{"op":"calibrate","path":"front.png","view":"front","anchors":[{"point":[0,0,0],"pixel":[128,240]},{"point":[0,16,0],"pixel":[128,80]}],"points":[{"name":"眼","pixel":[108,50],"point":[2,18,0]}]}}
```

`anchors` 为 2–32 对对应点，拟合统一缩放、平移及画面内旋转。模型点必须在所选投影下分开，优先用间距大的点。校准图的黄点是标注，红点是回投，`maxResidualPx` 给出最大残差。两点能确定变换，检查校准质量请再给独立特征点或使用三点以上。示例返回 `scale:10`、`origin:[128,240]`、`rotation:0`，可直接把 `calibration` 的字段展开传入下一次请求，不要同时传 `anchors`。这些参数不会写入工程。

`scale` 是像素/模型单位，`origin` 是模型原点的原图像素坐标（默认图心），`rotation` 为顺时针度数（默认 0）。视图与 `bb_render` 对应：`front` 默认从 −Z 看，`back` 从 +Z 看，`side`/`right` 从 +X 看，`left` 从 −X 看，`top` 和 `bottom` 从 ±Y 看。正视图上 +X 向左，+Y 向上。

`points` 接受最多 32 个 `{name?,pixel,point?}`。标注序号自 1 开始。校准后 `plane` 为像素反投影的 XYZ，深度轴 `null`，可用另一视图补足。给出 `point` 时，`deltaPx` 等于其投影减去参考像素，`errorUnits` 为平面偏移长度。

## 3. 叠加或查看偏差

```json
{"name":"reference","revision":"1","args":{"op":"compare","path":"front.png","scale":10,"origin":[128,240],"view":"front","mode":"heatmap","opacity":0.7,"ids":["head"],"region":[64,0,128,100]}}
```

`compare` 是默认操作。按当前姿态投影可见 Cube 的实体凸包，重叠只计一次。忽略贴图镂空、隐藏面和 Mesh。`ids` 指定方盒或组的唯一名称/UUID，含后代；不传时分析全部可见方盒。`region:[左,上,宽,高]` 只分析裁剪区，不改变原图原点；只选模型局部时应配合裁剪或局部遮罩，避免把其他参考部件算成缺失。

- `mode:"heatmap"` 蓝色表示模型缺少，红色表示多出，绿色表示重合；红蓝颜色随距离加深。`overlay` 保留模型外的原始图像。`opacity` 控制叠加不透明度（0–1，默认 0.68）。
- `iou` 是前景交并比（1 为区域内完全重合）。`model.clipped` 统计投影部分或全部超出分析区的方盒数，区外不计入比较。`missing`、`extra` 分别给出两个方向的偏差。`maxPx` 是到另一侧最近前景的最大八邻域近似距离，`maxUnits` 按校准比例换算；有偏差时给出最远点原图 `pixel` 与模型 `plane`。若一侧全空，则最近距离为 `null`。
- 分析长边至多 1024 像素。`sampleSize` 是采样大小，`count`、`overlap` 是采样像素数，坐标和距离仍按原图返回。检查细小缺口时缩小 `region`，并保留两侧轮廓的邻近区域。
