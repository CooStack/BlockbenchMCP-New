# 纯方盒阵列与局部重建

在已绑定工程中调用 `bb_call`，`name` 选 `pattern` 或 `feature`，顶层传最新 `revision`。以下示例均为 `args`。`pattern` 默认 `op:"plan"`，预演不写入；同一组参数改为 `op:"create"` 后，一次撤销可同时还原结构和关联记录。

## 创建

```json
{"mode":"linear","source":"fin","name":"fins","step":[2,0,0],"count":8,"endScale":0.5,"spacingPower":1.2,"rotationStep":[0,0,3]}
```

```json
{"mode":"radial","source":"blade","axis":"z","center":[0,8,0],"count":24,"angle":360,"follow":true}
```

```json
{"mode":"path","source":"plate","points":[[0,0,0],[4,1,0],[6,4,0]],"count":6,"uvStep":[8,0]}
```

```json
{"mode":"mirror","source":"wing","axis":"x","center":[0,0,0]}
```

- `source` 用名称或 UUID，可选一个方盒或只含方盒和子组的组。副本位于同一父级，保留内部层级和静止姿态；不复制动画、约束和 IK。`name` 默认 `源名称_模式`，同一工程内必须唯一。预演返回增改删节点数、阻止原因和前四个节点示例。创建另返回关联 `id`。
- 坐标使用父组旋转前的编辑坐标，与 `bb_edit` 相同。单盒的分布基准为旋转后盒心，组为根组轴心。`count` **包含原件**，取 2–256，单次生成的副本总计不超过 1024 节点（含组）。
- 线性：默认相邻距离为 `step`。环形：`center` 默认原点，`axis` 默认 `x`，可选 `x/y/z` 或非零向量；有符号 `angle` 默认 360°，整圈不重复首件，部分圆弧包含终点。折线：`points` 传 2–256 个点，首点平移对齐原件，按弧长取样；原件朝向视为第一段朝向，转角取出段方向。环形与路径可用 `follow:false` 保持原朝向。
- 上述三种均可设置 `endScale`（末件相对于原件的等比倍率，默认 1）、`rotationStep`（相对第一件每次增加的 XYZ 角度）、`spacingPower`（默认 1，沿分布区间按归一化进度的幂取样，>1 时前密后疏）。
- 镜像：`axis` 取 `xyz` 的无重复子集，以 `center` 对应轴分量为镜像平面；如 `xy` 产生 X、Y、XY 三份。反转对应面、UV 和剔除方向。镜像不接受 `count` 或渐变参数。
- 默认共享源 UV；`uvStep:[u,v]` 指每份递增的逻辑 UV 位移，不复制像素。会检查偏移是否越界，不自动避让其他 UV 岛。支持逐面 UV 的格式遇到缩放或 Y/Z 镜像会将对应盒式副本转为逐面；强制盒式格式拒绝这两类变换。拒绝特殊拉伸、退化尺寸和格式不允许的旋转。阵列允许有意相交，提交后用 `bb_audit` 和 `bb_inspect(section:"uv")` 核对接缝与贴图。

## 重建与解除

`feature` 空参数列出关联；`id` 可填名称或关联 UUID。`show` 返回保留参数及副本映射（键为份序号或镜像轴组合与源节点 UUID）。修改源后显式更新，不做后台联动。

```json
{"op":"show","id":"fins"}
```

```json
{"op":"plan","id":"fins","set":{"count":12,"step":[3,0,0]}}
```

```json
{"op":"update","id":"fins","set":{"count":12,"step":[3,0,0]}}
```

`set` 只覆盖本模式可调参数；省略时按原参数重读源结构。已匹配的副本保留 UUID，新增或移除的源子件和份数变化只调整对应部分。按源 UUID 绑定，不会自动采用同名替代品。副本几何、层级、名称、面或 UV 发生手改，副本缺失或锁定，或需删减的节点仍被动画、IK、骨骼约束、持物映射或其他阵列引用时，更新会停止。`plan` 的 `blockers` 最多列出六个例子。提交后请另查已有动画与接触关系是否仍合理。

```json
{"op":"detach","id":"fins"}
```

`detach` 仅移除关联记录，所有现存几何和手改都保留。关联保存在可编辑的 `.bbmodel` 工程属性中；游戏格式只使用生成的实际骨组和方盒。经通用编辑事务转换为普通 `bb_edit` 参数的阵列是一次性副本，需要后续重建时应使用原生 `pattern.create`。
