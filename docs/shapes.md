# 高级纯 Cube 形状

所有模式使用 `bb_call(name="curve",args={...})`。先用 `op:"fit"`（默认）查 `canCreate`、`blockers`、`error`、`shape`、`contacts`、`unwrapped`，再用同一规格加 `name` 和 `op:"create"` 提交，最新 `revision` 放在 `bb_call` 顶层。`op:"sample"` 返回参考点。也可去掉 `op/page` 后将一组规格放入 `bb_edit.curves` 或 `bb_create.plan.curves`。**空心环用 `curve` 的 `mode:"ring"`，不是原生网格环切 `name:"ring"`。**

- 下列新增模式每条默认 `maxCubes:128`，可指定 1–128；同批最多 8 条、合计 256 个拟合方盒。默认 `tolerance:0.25`（模型单位）。`group` 和 `texture` 沿用工程内引用。`sample` 每页 32 点，`fit` 每页 8 盒，`page` 从 0 起。
- `shape.metric` 标明偏差定义。超差、检测到断开、格式不允许或未证实为内藏的同向重面会阻止提交；无效参数和无法满足的最小结构预算会直接报错。贯心盒、环壁及弯折处有意搭接；相交数量不是重面数。正式贴图前检查未展开 UV，改材质后复查近面、重面与透视露缝。

## 放样与扫掠

```json
{"mode":"loft","name":"body","axis":"z","sections":[{"center":[0,0,0],"size":[2,3]},{"center":[0,1,6],"size":[5,4]},{"center":[0,1,10],"size":[2,1]}]}
```

`loft` 在 2–64 个平行矩形截面间线性放样。`axis` 为 x、y 或 z；省略时选中心跨度最大且严格单调的轴，可反向。`size` 为另两轴按 XYZ 顺序的正全长，例如 y 轴对应 `[宽X,深Z]`。沿轴分层，每层以中间截面尺寸建轴对齐盒。`error` 为截面角点最大偏差，`shape.layers` 为每对截面之间的层数。`sample` 返回各截面的四个角点。

```json
{"mode":"sweep","name":"rail","points":[[0,0,0],[6,0,0],[9,3,0]],"outline":[[-1,-1],[1,-1],[1,0],[0,0],[0,1],[-1,1]]}
```

`sweep` 将二维 `outline`（3–64 个顶点，无自交，可凹）分带成矩形，沿三维 `points`（2–64 点）扫掠。截面包围盒中心对准路径，第一维沿路径宽度，第二维沿厚度。`interpolation` 为 `linear`、`catmull` 或 `bezier`，只应用于中心线。需自由旋转格式。总盒数为 `shape.sectionCount × shape.segments`，分别代表截面分带数和路径段数。`sample` 返回中心线；`error` 为中心线与截面拟合误差的合计估计，检查相邻段实际盒间接触，闭环还检查首尾。锐角外沿、回折自交、局部缺口不由该数值保证，提交前后需从掠视角检查。

## 环、弧、管、实心圆截面

```json
[
  {"mode":"ring","name":"rim","radius":6,"innerRadius":5,"depth":2,"plane":"xz","offset":4},
  {"mode":"arc","name":"handle","radius":4,"innerRadius":3,"phase":180,"angle":-150},
  {"mode":"tube","name":"pipe","start":[0,0,0],"end":[2,6,2],"radius":2,"innerRadius":1.6},
  {"mode":"cylinder","name":"axle","start":[0,0,0],"end":[0,6,0],"radius":2},
  {"mode":"cone","name":"tip","start":[0,6,0],"end":[0,10,0],"radius":2},
  {"mode":"frustum","name":"base","start":[0,0,0],"end":[0,6,0],"radius":3,"endRadius":1}
]
```

以上是独立规格示例，放到同一工程时先分配位置。

- `ring`、`arc` 使用 `plane:xy/xz/yz`（默认 xy）、二维 `center`（默认 `[0,0]`）、法向中心 `offset`（默认 0）、全厚 `depth`（默认 1）。`phase` 为起始径向角，0° 指向平面第一轴，正角向第二轴旋转。`arc.angle` 为有符号角度，绝对值大于 0 且不超过 360，首尾用半段沿径向截断。
- `tube`、`cylinder`、`cone`、`frustum` 用不同的三维 `start`、`end` 定义直轴。默认以 +X 在截面上的投影为零位，轴接近平行 X 时改用 +Y；`phase` 绕有向轴旋转，默认 0°。倾斜轴需自由旋转格式。
- `ring`、`arc`、`tube` 需 `0 < innerRadius < radius`。`ring` 和 `tube` 可用 `sides:4–128` 固定壁段数，否则自动选段。Java 整环可用 4/8/16 段，轴对齐仅 4 段，均须相位合法且偏差达标。`error` 计入多边形径向偏差、轴向端面错层及开弧端部外伸。`shape.inner` 和 `shape.outer` 为拟合壁面到轴的垂距，按容差可能小于目标半径；需留实际装配间隙。
- `cylinder`、`cone`、`frustum` 为实心体，`radius` 是起始半径，末端依次为相同半径、尖端 0、正数 `endRadius`。自动在盒预算内分配截面边数和轴向层数。尖端由非零截面的末层近似。`error` 合成分层半径变化、多边形径向偏差及端面错层。采样返回目标表面点。

## 椭球、胶囊、圆角盒

```json
[
  {"mode":"ellipsoid","name":"shell","origin":[0,5,0],"radii":[3,2,5]},
  {"mode":"capsule","name":"tank","axis":"x","radius":2,"height":10},
  {"mode":"rounded_box","name":"case","size":[8,4,6],"radius":1}
]
```

三者均使用贯心轴对齐盒，中心 `origin` 默认 `[0,0,0]`。`radii` 为 XYZ 正半径；`height` 是沿 `axis`（默认 y）的总长，包含两端圆头；`size` 是 XYZ 外尺寸。`height` 或圆角盒任一边不得小于直径。`shape.order` 为分割阶数 n，共 n(n+1)/2 盒。`error` 给出包含平行面错层的表面距离上界；半径过大、容差过紧时可放宽容差或减小尺寸。`sample` 返回目标圆面采样点。
