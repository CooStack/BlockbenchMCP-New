# Blockbench-new

在 Blockbench 桌面版中建模、绘制贴图、编辑动画和导出工程。DSH 插件与 stdio MCP 提供相同的工具，每个智能体有独立的工程绑定和断线队列。

## 安装与连接

1. 准备 Blockbench 桌面版 5.2+、Node.js 22+。在源码目录运行 `npm ci`；使用 npm 压缩包时，在解压出的 `package` 目录运行 `npm install --ignore-scripts`。
2. 在 Blockbench 插件管理器选“从文件加载”，选择预构建的 `dist/blockbench_new.js`。从可信目录加载，允许本地文件、进程环境和网络访问。插件监听该路径，`npm run build` 后等编辑结束再重载。构建不完整或语法错误时继续使用旧版。
3. **DSH**：在插件管理器安装项目根目录，条目为 `@local/blockbench-new`。使用本地工作区；修改 DSH 入口后刷新插件。**其他客户端**：按下例配置 stdio，替换路径和 `owner`。

```json
{"mcpServers":{"blockbench-new":{"command":"node","args":["D:/CodeSources/BlockbenchMCP-New/mcp.js","--root","D:/CodeSources/BlockbenchMCP-New","--owner","artist-1"]}}}
```

`--root` 指定工作区，默认是启动目录。每个并发智能体使用独立进程和不同的 `--owner`。省略时先取 `BLOCKBENCH_MCP_NEW_OWNER`，再回退到随机 ID。恢复队列需使用原工作区和原 `owner`。

DSH 左侧的 **Blockbench MCP** 显示当前工程、元素数和三视图。点击工程切换标签。面板可见时每 2.5 秒检查版本和工程列表；切回页面或手动刷新会重新取图。Blockbench 最小化时可继续编辑、预览和导出。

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

绑定后展开 `bb_edit`、`bb_motion` 的完整参数。需要填满所有属性的客户端可用 `null` 占位可选字段；必填项、数组元素和原生 `bb_call.args` 中的 `null` 按原值传递。`bb_help` 支持 `edit`、`motion`、`audit`、`render` 四个主题。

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

- `bb_motion`：新建用 `name`，例如 `idle`；修改用 `animation_id`，填 UUID 或完整名称 `animation.idle`。`tracks` 每项指定 `bone`、`channel` 和 `keyframes`。时间用秒，旋转用度。`replace:true` 替换同骨骼、同通道、同时间的数值键。
- 原生 Bezier：相邻两键都设 `interpolation:"bezier"`，在起点键填 `handles:{outgoing:[0.42,0],incoming:[0.58,1]}`，每对数值分别是时间比例和值比例。GeckoLib 用 `linear`，在终点键填 `easing`。
- `bb_render`：传 `animation_id`、`times` 和 `views`，同一视角的各帧共用取景范围。方向从模型中心指向相机，例如 `views:{front:[0,0,-1],side:[1,0,0]}`。传 `path` 可另存 PNG。
- `bb_audit`：按 `near`（默认 0.01）检查静态方盒的重面、近面和反向接触，另列相交盒对。原始计数包含内藏面；同一父组内完整、可见、不透明的方盒完全覆盖重叠区域时标为内藏。灰模按不透明计算。换贴图后可重新检查，并用 `bb_render` 查看搭接处和动画关键帧。
- `bb_inspect`：`section` 取 `summary`、`groups`、`elements`、`uv`、`animations` 或 `codecs`。明细按 `filter` 忽略大小写匹配，`offset` 从 0 起，`limit` 默认 20，最多 100。
- `bb_export`：`path` 指向工作区已有目录下的新文件。默认 `codec:"project"` 保存 `.bbmodel`；`animations`、`gecko_geometry` 和其他文本格式用 `.json`。

## 原生操作

`bb_catalog` 可在绑定前调用。`kind` 默认为 `tool`，另有 `resource` 和 `prompt`。传 `search` 筛选名称或说明，传 `name` 查看指定操作。使用 `bb_call` 时把参数放进 `args`；除 `curve` 的 `fit`、`sample` 外，`tool` 类操作均需最新 `revision`。默认截取工具文本的前 3200 个字符，`raw:true` 取消这层截断。`curve` 按页返回。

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
| 编辑已提交，预览失败 | 用 `bb_render` 重新取图。 |
| 版本冲突 | 用 `bb_inspect` 读取相关字段，合并改动后传最新 `revision`。 |
| 已排队 | 用返回的 `id` 调用 `bb_status`。队列自动重连，完成后保留最近 128 条以内的摘要，总计最多 512 KiB。离线渲染需预先指定 `path` 保存图片。 |
| 标签关闭 | 用 `bb_list` 查看当前工程。已绑定工程的普通写入在版本匹配时可恢复最近快照。手动编辑后及时保存，需独立备份时用 `bb_export`。 |

桌面插件监听 `127.0.0.1`。用户目录下的 `.blockbench-new` 保存连接凭据、快照和队列，仅授予可信程序访问权限。DSH 会检查直接写入 `.bbmodel` 的文件操作、命令和工作区内不超过 1 MiB 的直接调用脚本。其他 stdio 客户端自行管理文件工具权限。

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
