# 用 bb_render 审查局部和运动轨迹

`visual` 仅用于普通 PNG，可与 `views`、`times`、`columns`、`path` 等组合。GIF 和第一、第三人称预览请省略 `visual`。`bb_help({topic:"render"})` 可查示例。

## 查找并隔离方盒

```json
{"views":{"iso":[1,0.4,-1]},"visual":{"focus":["shoulder","upper_arm"],"isolate":true,"labels":true,"mode":"clay"}}
```

- `focus`：1–64 个元素或组的唯一名称或 UUID，组包含后代。按可见几何取景；默认仍画周围部件并保留遮挡关系。`isolate:true` 仅绘制选中范围，需要 `focus`，与 `rig:true` 互斥。想检查接触关系，把接触双方都列入 `focus`。
- `labels:true`：按工程方盒顺序编号，从 C1 开始，局部显示仍用原序号。最多取范围内前 32 个方盒，标注投影中心，不判断遮挡。拥挤时移位并画引线，画外或放不下时跳过。回执列出实际显示过的编号、名称及 UUID；编辑请使用 UUID，方盒增删、排序后编号可能变化。
- `mode`：默认 `textured` 保留原材质。`silhouette` 用实际渲染透明度生成黑色剪影，建议配浅色背景。`clay` 统一灰模，`wireframe` 显示三角线框；两者替换显示材质，不保留贴图透明图案。

## 跨编辑复用取景

第一次传 `visual:{}` 或指定 `focus`，回执按视角给出 `visual.frame`。修改后沿用同一观察方向、画幅宽高比和对应的三个数值，例如：

```json
{"views":{"iso":[1,0.4,-1]},"visual":{"frame":[-2,7,18]}}
```

`frame` 依次是正交相机坐标中的横向中心、纵向中心、可见宽度（正数），单位与场景一致。手动锁定时只传一个视角；横纵取景不再自动跟随部件和轨迹，超出范围会截断。深度仍按当前场景计算。结构化回执见 `data.visual.frames`、`data.visual.labels`。

## 同机位检查挥击和动作交接

```json
{
  "animation_id":"animation.swing",
  "times":[0.2,0.3,0.4],
  "views":{"front":[0,0,-1],"side":[1,0,0]},
  "visual":{
    "focus":["arm","sword"],
    "trail":{"nodes":["tip","hand"],"range":[0.1,0.5],"samples":25},
    "onion":{"step":0.05,"count":2},
    "compare":"animation.swing_alt"
  }
}
```

- `trail`：1–8 个节点，跟踪方盒几何中心或其他节点原点。剑尖等端点可选对应定位器。默认整片等时采样 25 点，`samples` 可取 2–128，`range` 为含两端的递增秒数。小点间距表示投影位移，白点是当前姿态。线段按每条轨迹自身的三维速度峰值归一化，慢蓝快红；不同片段的颜色不可直接比较绝对速度。轨迹叠画在几何前方。
- `onion`：当前姿态下方叠加前蓝后橙的透明轮廓。`step` 默认 0.05 秒，`count` 为每侧帧数，默认 2，可取 1–4。超出片段的帧跳过，不绕回；包含当前帧和对照帧合计最多 256 次绘制、6400 万像素。
- `compare`：A 为本次动画，B 为指定动画名、UUID 或 `@rest`（受约束的绑定姿态）。每个视角共用同一取景，单时刻默认并排，多时刻分行。`@rest` 不绘制轨迹和洋葱皮。动画须有正时长，覆盖 `times` 及显式 `trail.range`。
- 这三项都需要 `animation_id`，或用 `times` 采样编辑器当前选中的动画。未锁定 `frame` 时，两段姿态、洋葱皮与轨迹共同决定取景。渲染结束恢复时间轴、姿态、可见性和场景材质，不改动工程几何。
