# spatial：绑定姿态查询、装配和变换

在已绑定工程调用 `bb_call`，`name` 为 `spatial`，以下示例是 `args`。用最新 `revision`。`inspect`、`measure`、`convert` 是查询；其他操作默认只做几何预演与校验，返回 `applied:false`、变化对象数 `count`、各源部件的世界轴心变化 `changes`（前 8 项）、`omitted` 和注意事项。确认结果后在同一组参数中增加 `apply:true`，整个操作共用一次撤销。没有变化时不建立撤销记录。

```json
{"op":"inspect","source":"head","anchor":"up"}
```

`world` 是静态模型空间，不随时间轴、显示位或相机变化。`source`、`target` 及 `ids` 按唯一名称或 UUID 选取。组包含其完整子树，含隐藏方盒。尺寸计入自身旋转、父组旋转和 `inflate`；`min/max/size` 是世界轴对齐包围盒；`pivot` 是世界轴心。定位器可做挂点，不参与计算方盒外沿。无方盒时用轴心作为零尺寸包围盒。

## 挂点与距离

`anchor`、`sourceAnchor`、`targetAnchor` 共用以下语法，默认 `center`：

| 参数 | 含义 |
| --- | --- |
| `pivot` 或 `center` | 轴心或包围盒中心 |
| `west/east`、`down/up`、`north/south` | 包围盒沿 ±X、±Y、±Z 的面心，依次负、正，附外法线 |
| `[x,y,z]` | 自身轴心出发的局部偏移 |
| `{"uv":[1,1,0.5],"normal":[0,1,0]}` | 局部包围盒各轴 0–1 比例，可选局部朝向；与贴图无关。例为右上棱中点 |
| `{"node":"socket","anchor":"up"}` | 在源或目标的子树中指定实际挂点，省略内部 `anchor` 时用该节点的轴心 |

默认在对象局部包围盒取挂点再转换为世界坐标。组包围盒面心可能落在空隙中，精确贴合请选子方盒或定位器。`align` 的顶层面名和中心使用世界包围盒，以便直接对齐边缘。

```json
{"op":"measure","source":"hand","target":"handle","sourceAnchor":{"node":"palm"},"targetAnchor":"up"}
```

`start/end/delta/anchorDistance` 指挂点。两个部件都有方盒时，另给出盒对总数 `pairs` 以及最近一对方盒 UUID、间隙 `distance` 和最近点 `nearestSource/nearestTarget`。穿插时报告穿得最深的一对、穿深 `penetration` 和让该对脱离穿插的世界位移 `moveSource`。这个位移只针对该对，移动后需复查其他盒。最多测量 65536 对。体积按实心有向方盒计算，未扣除透明纹理或隐藏面。

```json
{"op":"convert","point":[0,2,0],"from":"hand","to":"world"}
```

`from/to` 可以分别为 `world` 或对象名/UUID。对象局部坐标原点在其轴心。`direction:true` 只转方向不平移，保留向量长度。

## 组装与排列

```json
{"op":"attach","source":"horn","sourceAnchor":"down","target":"head","targetAnchor":"up","alignNormal":true,"gap":0.1}
```

`attach` 将源挂点放到目标挂点。`alignNormal:true` 先把源法线转向目标法线的反方向，要求两侧法线均已定义。`gap` 沿目标外法线留缝，负值表示嵌入；`offset` 是额外世界偏移。仅变更静态姿态，不建立持续跟随关系。

```json
{"op":"align","ids":["plate1","plate2"],"target":"base","axes":"y","sourceAnchor":"down","targetAnchor":"up","offset":[0,0.2,0]}
```

`align` 只沿指定世界轴平移（`axes` 默认 `xyz`），可用 `source` 代替 `ids`。

```json
{"op":"distribute","ids":["fin1","fin2","fin3","fin4"],"axis":"x","mode":"gap"}
```

`distribute` 依世界包围盒中心排序，固定首尾。`gap` 等净距，空间不足会警告；`center` 等中心距。`ids` 最多 256 项，分布至少 3 项。各源不可重复、互为祖孙或与目标重合嵌套。

## 变换、换轴与换父

```json
{"op":"transform","source":"arm","rotate":[0,0,30],"translate":[0,1,0],"scale":1.2,"space":"parent"}
```

`transform` 也可传 `ids`。顺序为正数等比缩放（含 `inflate`）、增量旋转（度，依次绕 X、Y、Z）、最后平移。`space` 为 `world`（默认）、`parent` 或 `local`，决定旋转和平移所用的变换前坐标基；`pivot` 始终为共用世界点，省略时分别绕各自轴心。保留逐面 UV；盒式 UV 缩放后需检查贴图占位。

```json
{"op":"pivot","source":"arm","anchor":{"node":"shoulder_socket"}}
```

`pivot` 指定挂点或 `point:[x,y,z]` 世界坐标，补偿方盒和子节点，使它们的静态世界姿态保持不变。

```json
{"op":"reparent","source":"arm","parent":"torso","apply":true}
```

`reparent` 保留世界轴心和姿态，`parent` 用新父组或 `root`。换父前检查层级、IK 和约束环。保姿针对绑定姿态，未重写动画和控制器；改完复核相关动作。

操作对象为普通组、方盒及其定位器；不处理 `rescale`、非单位 `stretch/scale`、网格、控制器等特殊节点。拒绝修改锁定对象或锁定组下的内容。当前格式禁止的旋转、经典 Java 的单轴角度与坐标边界、整数尺寸约束在提交前检查。
