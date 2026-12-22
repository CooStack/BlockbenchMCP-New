# Blockbench-new

在 Blockbench 桌面版中建模、绘制贴图、编辑动画和导出工程。DSH 插件与 stdio MCP 提供相同的工具，每个智能体有独立的工程绑定和断线队列。

## GIF 动画审查

`bb_render({animation_id:"animation.walk",path:"walk.gif"})` 按时间轴离屏录制，默认 20 fps（每 50 ms 采样一次），可设整数 `fps:3–24`。默认录完整片段，`times:[0.5,2]` 表示从 0.5 秒到 2 秒，不重复结束点。每次一个视角，可单独开启 `rig`、`firstPerson` 或 `thirdPerson`。超过 240 帧或 6400 万总像素时分段或缩小画幅。使用新文件名，回执返回工作区路径。

按当前会话的实际视频理解能力选择审查方式。支持时读取完整 GIF，看节奏、急停、滑移及循环接缝，定位到具体秒数再查骨架和多视角拼图。不支持、仅能读取静帧或解码失败时，仍把 GIF 交给用户观看，智能体沿用 PNG 拼图与骨架审查。

## 安装与连接

1. 准备 Blockbench 桌面版 5.2+、Node.js 22+。在源码目录运行 `npm ci`；使用 npm 压缩包时，在解压出的 `package` 目录运行 `npm install --ignore-scripts`。
2. 在 Blockbench 插件管理器选“从文件加载”，选择预构建的 `dist/blockbench_new.js`。从可信目录加载，允许本地文件、进程环境和网络访问。插件监听该路径，`npm run build` 后等编辑结束再重载。构建不完整或语法错误时继续使用旧版。
3. **DSH**：在插件管理器安装项目根目录，条目为 `@local/blockbench-new`。使用本地工作区；修改 DSH 入口后刷新插件。**其他客户端**：按下例配置 stdio，替换路径和 `owner`。

```json
{"mcpServers":{"blockbench-new":{"command":"node","args":["D:/CodeSources/BlockbenchMCP-New/mcp.js","--root","D:/CodeSources/BlockbenchMCP-New","--owner","artist-1"]}}}
```

`--root` 指定工作区，默认是启动目录。每个并发智能体使用独立进程和不同的 `--owner`。省略时先取 `BLOCKBENCH_MCP_NEW_OWNER`，再回退到随机 ID。恢复队列需使用原工作区和原 `owner`。

DSH 左侧的 **Blockbench MCP** 显示当前工程、元素数和三视图。点击工程切换标签。已绑定手臂的工程还可以切换到第一人称。面板可见时每 2.5 秒检查版本和工程列表；切回页面或手动刷新会重新取图。Blockbench 最小化时可继续编辑、预览和导出。

## 建模示例

新建并选中工程，调用 `bb_create`：

```json
{
  "name":"column","format":"free",
  "plan":{
    "uvSize":[64,64],"groups":[{"name":"body"}],
    "cubes":[
      {"name":"foot","group":"body","from":[-3,0,-3],"to":[3,1,3]},
      {"name":"stem","group":"body","from":[-1,1,-1],"to":[1,6,1]},
      {"name":"cap","group":"body","from":[-2,6,-2],"to":[2,7,2]}
    ]
  }
}
```

也可以直接调用 `bb_edit`：把 `plan` 中的字段移到顶层，工程名填 `newProject`。已有工程用 `bb_list` 查 UUID，再用 `bb_attach` 绑定。首次导入可信、自包含的工程用 `bb_load`，传工作区内的 `.bbmodel` 路径，文件上限 32 MiB。遇到同名、同源或复用元素及分组 UUID 的工程，工具会列出匹配项；只有一项时自动选中。

每个阶段用一次 `bb_edit` 批量修改，整批可一次撤销。下面把柱身加高并上移柱帽。`revision` 换成上次回执中的版本字符串；绑定多个工程时另传 `project`。

```json
{"revision":"1","modify":[{"name":"stem","to":[1,8,1]},{"name":"cap","from":[-2,8,-2],"to":[2,9,2]}]}
```

默认返回正面、斜侧和背面拼图。每阶段查看并展示预览；`preview:false` 可跳过自动取图，改用 `bb_render` 指定视角。

### 常用字段

| 字段 | 取值与作用 |
| --- | --- |
| `format` | 新建时默认 `free`，可用 ID 见 `bb_list`。GeckoLib 需要安装对应格式插件。 |
| `groups` | 每项填 `name`，可选 `parent`、`origin`、`rotation`。父组排在子组前。 |
| `cubes` | 每项填 `name`、`from`、`to`。坐标为 `[x,y,z]`，`to` 逐轴大于 `from`。`group` 指定父组，`origin` 是旋转中心，`rotation` 用度，`inflate` 为各面外扩量，负值内收。 |
| `modify` | 按唯一 `name` 或 `uuid` 定位方盒，省略的字段保留原值。同一方盒的改动合并到一项。 |
| `uvSize` | 工程逻辑 UV `[宽,高]`，每边 1–4096，仅在放置首个元素前设置。使用独立 UV 尺寸的格式按纹理计算。 |
| `texture` | 顶层 `{name,width,height,fill?,rectangles?}` 新建位图，宽高为 1–4096 像素。方盒和面上的 `texture` 引用纹理名或 UUID。 |
| `curves` | 每项指定 `mode`、`name` 和形状参数，支持和 `cubes` 混用。详见下文。 |

绑定后展开 `bb_edit`、`bb_motion` 的完整参数。需要填满所有属性的客户端可用 `null` 占位可选字段；必填项、数组元素和原生 `bb_call.args` 中的 `null` 按原值传递。`bb_help` 支持 `edit`、`motion`、`audit`、`render`、`first_person`、`third_person`。

### UV 与贴图

- 新盒默认找空位展开。`uv:[u,v]` 指定起点，占用宽 `2×(X+Z)`、高 `Y+Z`。允许逐面 UV 的格式可用 `uv:[u1,v1,u2,v2]` 让六面共享图案。
- 每面单独设置时用 `faces` 替代 `uv`，新盒填齐六面，如 `north:{uv:[0,0,4,4],rotation:90}`。已有逐面布局可只改 `faces:{north:{texture:"skin"}}`。旋转支持 0、90、180、270 度。
- `bb_inspect` 传 `section:"uv"` 查看各面坐标、贴图、方向和重叠示例。按岛绘制时逐轴换算：`像素坐标 = UV 坐标 × 位图尺寸 ÷ 逻辑尺寸`。
- `texture.rectangles` 使用整数像素坐标，左上含、右下不含。每项传 `color`（`#RRGGBB` 或 `#RRGGBBAA`）和一组坐标：`uv:[左,上,右,下]`、`x/y/w/h`、`x/y/width/height` 或 `x1/y1/x2/y2`。
- 整图替换用 `bb_call` 单独调用 `name:"replace_texture"`，传 `args:{id:"atlas",path:"atlas.png"}`。目标需为未锁定的内嵌单层纹理。PNG 与原位图同尺寸，最大 4096×4096、8 MiB，保留原 UV 和纹理绑定。

## 方盒拟合

`bb_catalog(name="curve")` 查看参数。下面五组 `bb_call` 请求分别拟合双边轮廓、渐缩路径、螺旋、圆盘和实心球。先绑定工程；第一组可用 Java 方块格式，其余示例适合支持自由旋转的格式。

```json
{"name":"curve","args":{"op":"fit","mode":"profile","name":"blade","upper":[[0,11],[12,11],[20,11],[26,14]],"lower":[[0,8],[15,8],[23,9],[26,14]],"interpolation":"bezier","depth":1,"tolerance":0.35,"maxCubes":20}}
```
```json
{"name":"curve","args":{"op":"fit","mode":"path","name":"shoot","points":[[0,0,0],[0,4,0],[3,6,1],[4,7,3]],"interpolation":"bezier","width":1,"endWidth":0.15}}
```
```json
{"name":"curve","args":{"op":"fit","mode":"helix","name":"vine","start":[0,1,0],"end":[0,15,0],"radius":1.35,"turns":2,"width":0.47,"tolerance":0.13,"maxCubes":24}}
```
```json
{"name":"curve","args":{"op":"fit","mode":"disc","name":"dial","center":[0,8],"radius":8,"sides":26,"depth":2}}
```
```json
{"name":"curve","args":{"op":"fit","mode":"sphere","name":"globe","origin":[0,16,0],"radius":16,"tolerance":0.15,"maxCubes":128}}
```

### 试算与提交

| `args.op` | 输入与返回 |
| --- | --- |
| `sample` | 只读参考点，`page` 从 0 开始，每页 32 点。 |
| `fit`（默认） | 只读试算，每页 8 盒。`count` 为用盒数，`error` 为偏差，`contacts` 为接触统计，`unwrapped` 为 UV 空间不足的白模数。`canCreate:false` 时查看 `blockers`。 |
| `create` | 传 `name`，去掉 `page`，在 `bb_call` 顶层传最新 `revision`。生成可逐个编辑的方盒。 |

和其他部件一起提交时，把去掉 `op`、`page` 的规格放进 `bb_edit.curves` 或 `bb_create.plan.curves`。每批最多 8 条、共 256 个拟合盒。`maxCubes` 是每条曲线的盒数上限，默认 16，范围 1–128，球体见下表。`tolerance` 默认 0.25 模型单位。超差、轮廓断开、有孔或存在未完全遮挡的同向重面时，按 `blockers` 调整控制点、盒数或尺寸。

### 形状与偏差

| `mode` | 形状参数 | `error` 的含义 |
| --- | --- | --- |
| `profile` | `outline` 自动闭合，或传同向的 `upper`、`lower`。轮廓需无自交。`plane` 取 `xy`（默认）、`xz`、`yz`，`offset` 是法向中心，`depth` 默认 1。 | 缺口、内陷、外凸和端面内收的估计偏差。`metrics.extraArea`、`missingArea` 分别列出越界和缺失面积。 |
| `path` | `points` 为三维中心线，`width` 为起宽，`endWidth` 默认等于起宽，设 0 可收尖。省略 `depth` 时厚度随宽度变化。 | 按中心线采样和截面变化估计。接头形状可用侧面和掠视角查看。 |
| `helix` | `start`、`end` 定义有向轴，`radius` 为半径。`turns` 用正负控制旋向，非零且绝对值至多 32，每圈至少 3 盒。`phase` 为起始角度，截面同 `path`。 | 同 `path`。 |
| `disc` | 实心正多边形，`sides` 为 4–256 的偶数。`center` 默认 `[0,0]`，`radius` 为外接半径，`phase` 是首边外法线角度，默认 0°。平面和厚度同 `profile`。 | 单面最大内收量。相对真圆的最大径向内缩另见 `metrics.radialError`。 |
| `sphere` | 需多轴自由旋转，球心 `origin` 默认 `[0,0,0]`，`radius` 为目标半径。`maxCubes` 为 11–128，默认 128。 | 半径绝对偏差上界。`metrics.innerRadius`、`outerRadius` 给出内外半径。 |

- `profile` 与 `path` 每组输入 2–64 点，`interpolation` 可用 `linear`（默认）、`catmull`、`bezier`（3 点二次或 `3n+1` 点分段三次）。轮廓的 `metrics.method` 标明分带拼合 `bands` 或沿边拟合 `rails`，`metrics.corners` 是忽略细小接缝后的外露折点估计数。
- `axisOnly:true` 限定轴对齐方盒。经典 Java 使用单轴 0、±22.5°、±45°，`from/to` 在 `[-16,32]` 内。角度受限的平面路径可回退到双边轮廓；圆盘默认角度可选 4、8、16 边。
- 圆盘用盒数 `N` 为 `sides/2`，正方形只需一盒。每层单面内收 0.011，`error = (N−1) × 0.011`，`depth` 需大于两倍 `error`。例如 52 边至少需要 `maxCubes:26`、`tolerance:0.275` 和大于 0.55 的厚度。径向内缩为 `radius × (1 − cos(π / sides))`。
- 球体用贯心盒覆盖相对两面，单盒封住两极。`metrics.sectors` 从赤道排到极点前一圈。半径 16 可用 512×512 画布，沿各圈 `up`、`down` 面分别连续绘制上下半球。
- 小数尺寸的拟合盒优先用逐面 UV，展开占位向上取整，几何尺寸保留小数。强制盒式 UV 的格式要求拟合盒各轴尺寸至少为 1。

## 动画、检查与导出

- 可动实体从灰模开始用 `bb_edit.groups` 建父子骨链，`origin` 放在关节处，方盒用 `group` 分挂。用 `bb_inspect(section:"groups")` 核对轴心与层级。编辑器可在“工具 → 骨骼与约束 → 显示骨骼连线”查看。
- `bb_catalog(name:"rig")` 查参数，`bb_call(name:"rig")` 查改原生控制器等节点，空查不含普通骨骼组。落脚、抓握、击打等由末端落点决定的动作，用 `source` 指定起始祖先、`target` 指定链末端，按需用 `pole` 控制弯曲方向。再用 `bb_motion` 写控制器 `position` 轨道，偏移相对初始位置。每个需要牵引的片段都要给目标打位置键，固定目标也要一个零偏移键。自由摆动可用 FK。
- 含 IK、约束或连续两段逐骨旋转的工程，`bb_motion` 自动回看本次打键的最多三个时间点，列出当前片段已驱动的目标、未打键目标与待复核的逐骨旋转链。已映射手臂保留双视角回看。`bb_render(rig:true)` 指定动画时只画该片段已打键目标的牵引箭头。
- 灰模阶段先找驱动骨、从动骨和活动边界。能跨片段复用的关系，优先用 `bb_call(name:"constraint")` 建立模型空间位置跟随、局部旋转复制或逐轴位移和旋转限位。复制轴只给驱动端打键，限位仍需动作输入。刚性附着用父子层级，临时接触用片段 IK。`bb_catalog(name:"constraint")` 有反向传动加限位的示例。
- 约束按通道和轴判断依赖，允许独立轴互取。模型空间位移还要考虑父级；非根骨叠加局部行程限位时，各模型轴可能耦合。导出动画时先展开 IK 的连续旋转，再计算复制倍率和限位。移动或删除骨架节点时会按整批最终层级复核受影响的 IK；若引用将失效，请先改绑或解除。
- 骨架回执列出受控骨、轴和驱动源。复制通道也有键时提示复核，位置跟随按模型空间检查；多骨打键但未设约束时提示检查持续关系，不自动改写轨道。回执最多展示每类四条，完整规则用 `bb_call(name:"constraint",args:{},raw:true)` 查询。
- `bb_motion`：新建用 `name`，例如 `idle`；修改用 `animation_id`，填 UUID 或完整名称 `animation.idle`。`tracks` 每项指定 `bone`、`channel` 和 `keyframes`。时间用秒，旋转用度。`replace:true` 替换同骨骼、同通道、同时间的数值键。动画代理应先识别接触与驱动关系，末端牵引优先设置并打 IK 控制器位置键，避免为链中每根骨骼手算角度。
- 原生 Bezier：相邻两键都设 `interpolation:"bezier"`，在起点键填 `handles:{outgoing:[0.42,0],incoming:[0.58,1]}`，每对数值分别是时间比例和值比例。GeckoLib 用 `linear`，在终点键填 `easing`。
- `bb_render`：传 `animation_id`、`times` 和 `views`，同一视角的各帧共用取景范围。方向从模型中心指向相机，例如 `views:{front:[0,0,-1],side:[1,0,0]}`。传 `path` 可另存 PNG。
- `bb_render` 传 `rig:true` 可在多帧视图显示骨骼连线、目标牵引箭头、实际链伸展率及超距末端偏差。松弛、接近完全拉伸和无法达到目标使用不同颜色，约束同时显示驱动方向及到限状态。挑选中间帧与接触帧复核，特别检查偏离关节平面的目标。骨架叠层只用于原模型视角；对照映射臂时，用相同的 `animation_id`、`times` 分两次取图。
- `bb_audit`：按 `near`（默认 0.01）检查静态方盒的重面、近面和反向接触，另列相交盒对。原始计数包含内藏面；同一父组内完整、可见、不透明的方盒完全覆盖重叠区域时标为内藏。灰模按不透明计算。换贴图后可重新检查，并用 `bb_render` 查看搭接处和动画关键帧。
- `bb_inspect`：`section` 取 `summary`、`groups`、`elements`、`uv`、`animations` 或 `codecs`。明细按 `filter` 忽略大小写匹配，`offset` 从 0 起，`limit` 默认 20，最多 100。
- `bb_export`：`path` 指向工作区已有目录下的新文件。默认 `codec:"project"` 保存 `.bbmodel`；`animations`、`gecko_geometry` 和其他文本格式用 `.json`。原生 IK 控制器与约束随工程保存并保持可编辑，仅基岩 / GeckoLib 动画编译时对受驱动骨骼采样烘焙，不改写工程控制器、源轨道或预览选择。

## GeckoLib 第一、第三人称映射臂

用 `geckolib_model` 工程。`bb_help(topic:"first_person")` 和 `bb_help(topic:"third_person")` 可离线查询，对应 `bb_catalog` 的同名操作。两者共用绑定和渲染器。已有绑定直接查 `show` 和 `code`，无需为另一个视角重绑。首次绑定时，只做右手就只传 `right`；双手如下，`revision` 用工程最新版本：

```json
{"name":"first_person","revision":"2","args":{"op":"bind","right":"arm_r","left":"arm_l","primary":"right","eye":[0,8,16],"fov":70,"aspect":1.7777777777777777}}
```

- **自动定位**：臂骨直属一个 `4×12×4` 或 `3×12×4` 的无膨胀方盒，局部 −Y 朝手掌。取末端 4 单位的中心作为握点，支持旋转方盒和多级父骨。其他摆法用 `"right":{"bone":"arm_r","grip":[0,-8,0],"rotation":[0,0,0]}`，握点相对骨轴，旋转为手臂局部到骨局部的 ZYX 欧拉角（度）。右、左对应**物理侧**。双臂由 `primary` 指定的持物侧统一触发。**同骨直属盒都会被替换**，物品、附件放在子骨或独立骨上。
- **预览**：绑定和 `bb_motion` 回传同刻双视角，上排第一人称，下排第三人称。改动取首、中、末最多三个时间点。Blockbench 视口右下角切「第一人称」「第三人称」跟随当前时间轴，第三人称可拖动旋转、滚轮缩放；点「返回模型」退出。DSH 面板切换当前姿态快照，拖动后点「刷新」重新取图。
- **准星**：第一人称镜头固定、居中等比放入帧内，默认 640×360。每帧在画背景和准星前检查实际像素（alpha ≥ 128），「压准星」表示正中心有遮挡，百分比为准星周围边长约为画幅短边 8% 的方区覆盖率。`bb_motion` 在改动区间前后延伸各 0.05 秒，最多再抽查 17 帧并列出命中时间。瞄准、击发和回弹段应加密复核，例如 `bb_render` 传 `{"firstPerson":true,"thirdPerson":true,"animation_id":"animation.release","times":[0,0.05,0.1,0.15],"columns":4}`。采样只提供诊断，不会移动物品或写入准星几何。
- **第三人称**：`bb_render` 单独传 `thirdPerson:true` 可选 `views:{front:[0,0,-1],side:[1,0,0],back:[0,0,1]}`；带 `firstPerson:true` 时不传 `views`。共用原动画轨道，以镜头姿态对应站姿玩家的头部，保留手臂轴向扭转，肩轴固定，直臂不拉伸。单手只驱动绑定侧，另一手自然垂放作参照。
- **双手同握**：先锁定 `primary` 掌心，再绕主掌转动物品，选择最接近原动画、又能让辅助掌握住的方向。以静态绑定姿态的掌距 `bindSpanModelUnits` 为基准，扣除第三人称校准倍率后，动画掌距发生变化时平滑减弱约束，差满 2 模型单位时解除拟合，允许独立松手。返回的 `supportGapModelUnits` 是辅助掌心相对最终握点的实测偏差。超出臂展或触发防反折限制时仍可能有偏差；在应接触的区间从上方和侧面检查，不要通过拉伸手臂修正。
- **对照**：镜头位置 `eye` 用模型单位（16 单位/格），+X 向右、+Y 向上、−Z 向前。`rotation` 为镜头 ZYX 欧拉角，默认零。`fov` 是垂直视角，`aspect` 是目标窗口宽/高。`slim:true` 预览细臂，`sleeves:false` 禁用袖层。预览和代码共用镜头及掌心矩阵。相同画幅、臂型、已求值骨姿下对照手臂与物品的屏幕落点。预览画灰模，游戏用玩家皮肤；控制器混合、额外程序动画、特殊投影和着色器会影响结果。实机验证交给 Minecraft MCP，插件全程只使用 Blockbench。
- **保存**：映射按骨 UUID 随 `.bbmodel` 保存，支持撤销。`bb_call` 的 `args:{op:"show"}` 读取当前骨名和解算矩阵，传 `revision` 和 `args:{op:"clear"}` 解除。再次 `bind` 会整体替换。骨名、灰模握点或镜头更改后重新生成代码；只调关键帧可沿用原渲染器。

### 单独调整一个视角

两个视角共用原骨架和动画，分别保存 `firstAdjust` 和 `thirdAdjust`。如第三人称物品过大，先让 `bb_call` 只读试摆；用工程已有的动画名和范围内的时刻，观察接触、发力、松手和复位：

```json
{"name":"third_person","args":{"op":"preview","adjust":{"scale":0.75,"offset":[0,1,0],"rotation":[0,-10,0]},"firstPerson":true,"animation_id":"animation.draw","times":[0,0.35,0.7]}}
```

效果合适后，传最新版本写入。第一人称偏小可再单独放大，沿用上次回执的新版本：

```json
{"name":"third_person","revision":"3","args":{"op":"calibrate","adjust":{"scale":0.75,"offset":[0,1,0],"rotation":[0,-10,0]}}}
```
```json
{"name":"first_person","revision":"4","args":{"op":"calibrate","adjust":{"scale":1.15}}}
```

- 两个入口都支持 `preview` 和 `calibrate`。`adjust` 只覆盖传入的字段，倍率为绝对值，`adjust:{}` 重置本视角。试摆省略 `adjust` 沿用已存配置；`calibrate` 支持撤销，之后重新生成接入代码。不要为微调单侧重绑、改共用镜头或改动画。
- 每帧先求原骨姿，再以当帧 `primary` 握点为中心等比缩放物品、旋转（ZYX 度）、偏移（模型单位，+X 右、+Y 上、−Z 前）。真手保留尺寸。第三人称在此之后锁肩、锁主握点，因此偏移控制伸手方向，不能沿手臂无限伸长。辅助臂限制向背后反折和穿过躯干的内收方向，距离仍按原目标报告。接触帧偏差大时从侧面和上方复核大小、朝向和握点位置。
- 第三人称 `preview` 可传 `matrices:true` 取得指定时间的玩家层矩阵（最多 3 帧）。先把 `arms[].sampledArm` 和游戏同帧 `sampledArm` 的返回值对上，再查肩轴解算结果，最后核对外层变换。试摆只影响本次图片，不改变导出。

### 生成接入代码

对已绑定工程调用 `bb_call`，传入目标版本。以下组合为默认值，输出 Java 21 的完整 `GeoItemRenderer` 子类，其他组合明确返回含当前骨名、宽细臂矩阵、两视角校准矩阵和调用顺序的伪代码。

```json
{"name":"first_person","args":{"op":"code","minecraft":"1.21.1","loader":"neoforge","mappings":"mojmap","geckolib":"4.8.4"}}
```

也可以直接调用 `bb_export`，传 `{"codec":"first_person_java","path":"MappedItemRenderer.java"}`，仅写入上述默认版本的新文件。补上客户端包名，按类注释将实际 `GeoModel` 传给 `MappedItemRenderer.provider(...)`，或在现有提供器里返回 `new MappedItemRenderer<>(model)`。保留原有控制器；双手动作期间若另一槽也绘制物品，由调用方协调该槽。生成类已替换第一人称外层持物变换，不要再叠加同一组偏移。

物品模型及生效的覆盖分支要使用自定义渲染路径（通常为 `"parent":"builtin/entity"`）。普通 `item/generated` 或 `item/handheld` 模型不会触发这条第一人称渲染路径，第三人称可能重复绘制物品。

**第三人称接入与校准**：先查 `bb_catalog(name="third_person")`。对当前工程分别调用 `bb_call`（都只读，不放进 `batch`）：

```json
{"name":"third_person","args":{"op":"show"}}
```
```json
{"name":"third_person","args":{"op":"code","minecraft":"1.21.1","loader":"neoforge","mappings":"mojmap","geckolib":"4.8.4"}}
```

1. 默认组合也可用 `bb_export` 的 `third_person_java`，与 `first_person_java` 生成同一份类，只接入一次。除上述物品提供器外，须在**客户端模组构造阶段**用模组事件总线调用一次 `MappedItemRenderer.installThirdPerson(modBus)`。保留原动画控制器，勿额外叠加 `translateToHand`、物品展示位、第一人称投影或第二次持物绘制。
2. 玩家层取本帧实际肩位和持有者皮肤。旁观、隐身、胸甲槽非空，或双臂绑定时另一手有物品，第三人称保留常规绘制。控制器触发和多人同步由目标模组负责。游戏继续使用原 HUD。
3. 以相同臂型、站姿、已求值骨姿比对。`show` 取**当前编辑器姿态**，离屏 `bb_render` 会在采样后恢复原姿态。对照 `solvePlayer()` 末尾：`thirdPerson.itemRoot` 对应 `thirdRoot`，`thirdPerson.arms[].matrix` 按 `primaryArm`、可选 `supportArm` 排列，均为脚底局部矩阵（列主序，平移为格，不含玩家父栈）。`pivotToGrip` 和 `supportGapModelUnits` 仍用模型单位。矩阵用于逐帧核对，不作固定偏移。其他版本按 `code` 给出的真实骨名、宽细臂矩阵、玩家层顺序和肩轴算法适配。

## 原生操作

`bb_catalog` 可在绑定前调用。`kind` 默认为 `tool`，另有 `resource` 和 `prompt`。传 `search` 筛选名称或说明，传 `name` 查看指定操作。使用 `bb_call` 时把参数放进 `args`；除 `curve` 的 `fit`、`sample` 和 `first_person`、`third_person` 的 `show`、`code`、`preview` 外，`tool` 类操作均需最新 `revision`。默认截取工具文本的前 3200 个字符，`raw:true` 取消这层截断。`curve` 按页返回，两个手臂映射入口完整返回。

| 工作 | `bb_call.name` |
| --- | --- |
| 网格、环切、挤出、合并、细分 | `mesh`、`mesh_data`、`mesh_select`、`solids`、`ring`、`topology` |
| 方盒切片、尺寸检查、Bedrock 骨骼和方盒导入 | `slice`、`bounds`、`geometry` |
| 材质实例、PBR、纹理集 | `instances`、`material`、`texture_set` |
| 绘制、矩形选区与取色、图层、笔刷 | `paint`、`pixels`、`layers`、`brush` |
| 骨架、权重、关键帧、Molang | `rig`、`weights`、`keys`、`copy_keys`、`timeline`、`molang` |
| 粒子资源包、动画粒子帧 | `particle`、`effect` |
| Java 展示、GeckoLib、Hytale | `display`、`gecko`、`hytale` |
| 相机预设、活动视口、截图 | `camera`、`viewport`、`window` |

`texture_set` 单独调用，传 `name` 和工作区内的 `path`。`particle` 单独调用时可传 `identifier` 和 `pack` 创建资源包目录，`texture` 可指定工作区 PNG。`camera` 和 `brush` 预设按工程和智能体保存；`pixels` 选区和 `checkpoint` 撤销位置保存在内存中。

### 共享编辑器

仅在获授权独占编辑器时传 `shared:true`。这类请求直接发送，断线后先检查桌面状态。`script` 可访问整个编辑器和工作区外的文件，每次执行前需在 Blockbench 本机确认脚本正文。

- `actions` 传 `details:true` 分页查询动作，`all:true` 包含禁用项，`run` 指定动作 ID。`widget` 按 `id` 读取滑块、下拉项和开关，传 `value` 修改。`panels` 按 `id` 和 `folded` 展开或折叠。
- `dialog` 传 `details:true` 获取表单结构，传 `id` 和 `values` 填表，`confirm:true` 提交，`cancel:true` 取消。
- `scan` 用 `root`、`selector`、`search` 筛选可见控件。`ui` 用 `token` 和 `index`、唯一 CSS 选择器或窗口内 CSS 像素坐标定位。切换工程、智能体或对话框后重新扫描。`op` 可选 `read`、`set`、`click`、`double`、`right`、`hover`、`drag`、`key`、`scroll`、`wheel`、`focus`、`blur`。系统文件选择框和要求可信输入的控件需本机操作。

`batch` 按 `args.steps` 顺序操作同一工程，失败时保留已完成步骤并报告中止位置。每步仅返回前 180 个字符。需要某步的图片或完整文本时单独调用。下面打开新建贴图表单、填写后取消：

```json
{"name":"batch","revision":"1","shared":true,"args":{"preview":false,"steps":[{"name":"actions","args":{"run":"create_texture","details":true}},{"name":"dialog","args":{"id":"add_bitmap","values":{"name":"sample"}}},{"name":"dialog","args":{"id":"add_bitmap","cancel":true}}]}}
```

## 连接与恢复

多个 Blockbench 窗口共用一个 MCP 连接。`bb_list` 列出持有连接的窗口中的工程，`[当前]` 标记选中标签。该窗口退出后其他窗口接管。创建、导入、绑定和写入会选中目标标签，只读查询和渲染结束后恢复原标签。

| 状态 | 处理方式 |
| --- | --- |
| 初始建模失败，`partial:true` | 工程已绑定，沿用回执的 `project` 和 `revision` 调用 `bb_edit`。UV 空间不足且工程仍为空时可一并传 `uvSize`。 |
| 编辑已提交，预览或附件失败 | 保留回执的 `project` 和 `revision`，用 `bb_render` 另取画面，不要重复提交编辑。相同请求重投只复用可核验的自动预览，重启、缓存淘汰或版本变化后不重绘。 |
| 版本冲突 | 用 `bb_inspect` 读取相关字段，合并改动后传最新 `revision`。 |
| 已排队 | 只用返回的 `id` 调用 `bb_status`。stdio 的 `structuredContent.queued:true` 表示尚未完成。重连后返回原始文本、状态和图片；最近 128 条以内的摘要共用 512 KiB，后台完成的长文本和图片另用约 64 MiB 滚动缓存。完整结果过期时会明确提示。需要长期保留图片请指定 `path`。 |
| 标签关闭 | 用 `bb_list` 查看当前工程。已绑定工程的普通写入在版本匹配时可恢复最近快照。手动编辑后及时保存，需独立备份时用 `bb_export`。 |

桌面插件监听 `127.0.0.1`。用户目录下的 `.blockbench-new` 保存连接凭据、快照、队列和回执缓存，仅授予可信程序访问权限。DSH 会检查直接写入 `.bbmodel` 的文件操作、命令和工作区内不超过 1 MiB 的直接调用脚本。脚本静态检查识别常见写入目标和简单变量赋值，允许读取模型后写入其他格式的报告。其他 stdio 客户端自行管理文件工具权限。

首次连接缺少登记文件或端口拒绝连接时，若未发现运行中的 Blockbench，工具会尝试启动应用。可设置以下环境变量：

| 变量 | 用途 |
| --- | --- |
| `BLOCKBENCH_EXECUTABLE` | 指定 Blockbench 可执行文件的绝对路径。 |
| `BLOCKBENCH_MCP_NO_AUTOSTART=1` | 关闭自动启动。 |
| `BLOCKBENCH_MCP_DEBUG=1` | 启动 Blockbench 时启用版本日志。桌面开发者控制台显示工程 UUID、请求 ID、来源和操作名。`external` 表示请求开始时快照已变化，`field` 为首个变化的顶层字段。 |

## 测试

- `npm test`：构建桌面插件并运行本地回归。DSH 原生集成测试需要宿主环境。
- `node scripts/check-stdio-live.js`：连接桌面插件测试 stdio。加 `--single` 验证单工程修正、换图和导出。请求、回执及导出文件保存在 `.review` 的独立子目录。
- `node scripts/check-live.js --gecko`：创建临时草稿测试原生操作，在工作区保留测试导出文件。省略 `--gecko` 跳过 GeckoLib。两组实测脚本结束时只关闭本次创建的草稿。

Hytale 测试使用 [Hytale Models 插件](https://github.com/JannisX11/hytale-blockbench-plugin) 的公开字段和模拟对象。界面点击、窗口截图、脚本确认和环切使用隔离测试；粒子包测试检查文件结构。
