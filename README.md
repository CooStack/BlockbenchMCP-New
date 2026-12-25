# Blockbench MCP New

**让智能体在本机 Blockbench 里做出可继续编辑的模型、贴图和动画。** 智能体描述轮廓、重复规律、运动目标和材质，桌面插件计算方盒、UV、骨骼和关键帧。你可以在同一工程中接手微调，再导出 `.bbmodel`、游戏资源、PNG 或 GIF。

[下载发行版](https://github.com/CooStack/BlockbenchMCP-New/releases/latest) · [安装与连接](#安装与连接) · [跑通第一个动画](#跑通第一个动画) · [智能体如何选工具](#智能体如何选工具) · [工具速查](#制作工具速查) · [连接与恢复](#连接与恢复)

| 流星锤 · 3.5 秒，24 fps | 变截面尾巴 · 1.4 秒，20 fps |
| :---: | :---: |
| ![锤头加速砸地，链条松弛再拉紧](docs/media/Sundown-Meteor.gif) | ![尾巴从根到尖渐细，末端延迟跟随](docs/media/plume-sway.gif) |
| 63 个武器方盒，演示版另有地台和碎屑 | 6 个控制截面生成 10 个方盒、10 节骨链 |

两个演示都只用 Cube。可在 [v1.4.0 发行页](https://github.com/CooStack/BlockbenchMCP-New/releases/tag/v1.4.0) 下载带贴图和动画的三个工程。`Sundown-Meteor` 是独立武器，`Sundown-Showcase` 的 `showcase` 组带地台和特效，`Plume` 是尾巴。两份武器工程共用元素 UUID，使用 `bb_load` 切换版本时先保存并关闭另一份。

## 适合用它做什么

- **只能使用方盒的模型**：用轮廓、路径、圆弧、放样、扫掠等 16 种 `curve` 模式近似曲面，预演时读取误差和盒数。目标格式限制旋转角度时，在该格式里试算，避免到导出时才发现不兼容。
- **已有工程的迭代**：只查询要改的子树，将铆钉、鳞片、风扇叶片做成可调整的阵列，按面修贴图。多步修改可先看差异，再一次提交和撤销。
- **骨骼动画**：自由甩动由质量、重力和链长决定；脚掌、抓握或指定命中点用 IK；机械传动用约束。可复用已有动作，按骨骼分层混合，检查打滑和穿插。
- **制作与复核**：从多个视角看同一时刻，叠加骨架、轨迹和洋葱皮，录制原速 GIF；GeckoLib 项目还可校准第一、第三人称持握和生成接入代码。

**运行结构**：DSH 原生插件或 stdio 客户端 → 本机连接与工程队列 → Blockbench 桌面插件 → 当前工程与离屏渲染。两种接入共享 15 个顶层工具；长尾操作通过 `bb_catalog` 查找、`bb_call` 调用。普通模型处理在本机完成，CEM 社区参考查询需要联网。使用远程模型服务时，工具返回的文本和预览图仍由所选客户端传给模型。

## 智能体如何选工具

同一份选用规则通过 DSH 工具指引和 stdio 的 `instructions` 下发。`bb_edit` 与 `bb_motion` 的描述也给出各自的专用入口。**先判断已有资源和驱动关系，再选择操作**。不要为每个副本重复填写坐标，也不要让模型计算每一帧的关节角。

| 需求或判断条件 | 首选操作 | 何时换方法 |
| --- | --- | --- |
| 根据正视图校准比例、量出两个挂点间距 | `reference` → `spatial` | 透视原画需先校正；测距用实际工程坐标 |
| 圆环、管道、刀刃、变形截面外壳 | `curve` 先 `fit` | 单个直盒直接 `bb_edit`；方盒圆环用 `mode:"ring"`，网格环切才用 `name:"ring"` |
| 新做渐细尾巴、角、触手或飘带 | `strand` | 已有骨链只加波动、拖尾时用 `generate`，无需重建 |
| 镜像、沿路径或绕轴复制 | `pattern` | 改已有阵列用 `feature`，挖槽、开孔、制壳用 `csg` |
| 没贴图的逐面灰模统一分材质 | `surface` | 原图局部补色用 `paint_face`，查重叠、密度和迁移用 `uv` |
| 手柄带动重物自由下坠、回拉 | `pendulum` | 只解 XY 平面与水平地面；要命中指定移动目标用 `rig` + `contact` |
| 多足行走、脚底支撑 | `rig` → `gait` → `motion_audit` | 已有片段仅需某时段抓住或踩住目标，选 `contact` |
| 齿轮反向传动、滑轨限位 | `constraint` | 刚性附着用父子层级，只给驱动端打复制轴的键 |
| 复用动作、上半身叠加、变速 | `library` / `compose` | 独特姿势、补收势、修改少量键用 `bb_motion` |
| 只看局部改动，或多步统一提交 | `context` / `transaction` | `batch` 是顺序执行，中途失败保留前面的修改 |
| 看接地、抖动、断链和循环 | `motion_audit` → `bb_render` | 静态重面用 `bb_audit`，按提示时刻放大或加骨架复查 |

不知道操作名时，先调用 `bb_catalog`，例如 `{"search":"链条甩动后回拉"}`。短语检索按规则给出候选和适用条件；`{"search":"已有 IK，分段跟随目标"}` 会优先提示 `contact`。再用 `{"name":"pendulum"}` 之类的精确查询读取参数。检索不写工程，也不代替实际骨架与格式校验。若客户端不传递服务器指引，可把下列要求放在任务开头：

> 只用 bb_* 制作。先按任务查 bb_catalog，优先复用结构和专用生成器。先预演复杂步骤，检查限制，再按最新 revision 提交。只手调例外部分。用骨架、多视角和完整动图复核后导出工程。

### 这个选择能省多少输入

以本页两个工程为例。按 `o200k_base` 计数，将[生成参数](docs/procedural.md)加 `op:"apply"`，与导出后按骨名、通道、时间和值展开的 `{"tracks":[...]}` 比较，两边均用紧凑 JSON。

| 样例 | 生成器参数 | 展开轨道输入 | 生成内容 |
| --- | ---: | ---: | --- |
| `strand` 尾巴 | 124 tokens | 6,307 tokens | 330 键，另生成造型和纹理 |
| `pendulum` 流星锤 0–2.7 秒 | 146 tokens | 33,805 tokens | 10 个驱动点 → 11 轨、1,793 键 |

统计范围仅为上述输入。流星锤本体、后 0.8 秒收势、碎石、审查和重试另计。重锤质心在约 1.017 秒首次碰地，支点到质心的直线距离从 29.51 缩至 25.97，再恢复至 29.85，链路总长仍是 30。这个变化可以用来区分松链与几何拉伸。

## 制作工具速查

在 `bb_catalog({name:"操作名"})` 查参数和示例，用 `bb_call({name:"操作名",args:{...}})` 执行。`curve` 也能直接用于 `bb_edit.curves`，`visual` 是 `bb_render` 参数。更新后刷新 DSH 插件或重启 stdio 进程，加载新版工具定义和参考图路径转发。

| 工作 | 入口与示例 |
| --- | --- |
| 从轮廓到动作 | [变截面骨链 `strand`、重物甩动 `pendulum`、灰模材质 `surface`](docs/procedural.md) |
| 空间与装配 | [坐标转换、吸附、测距和保姿换父 `spatial`](docs/spatial.md) · [镜像与阵列 `pattern`、参数化局部重建 `feature`](docs/pattern.md) |
| 形体与参考 | [放样、扫掠等 11 种纯方盒拟合 `curve`](docs/shapes.md) · [布尔、槽、壳、阶梯倒角 `csg`](docs/csg.md) · [PNG 校准、轮廓与偏差图 `reference`](docs/reference.md) |
| 动作制作 | [程序运动 `generate`、多足步态 `gait`](docs/generate.md) · [动态 IK 接触 `contact`](docs/contact.md) · [姿势、片段及重定向 `library`](docs/library.md) · [分层混合与变速 `compose`](docs/compose.md) |
| 检查和对照 | [滑移、穿透、速度和接缝 `motion_audit`](docs/motion-audit.md) · [轨迹、洋葱皮、聚焦、编号和同机位对照 `visual`](docs/visual.md) |
| 纹理与 UV | [按面绘制 `paint_face`](docs/paint-face.md) · [密度、重叠、重排和像素迁移 `uv`](docs/uv.md) |
| 协作与回退 | [差异预演、原子提交 `transaction`、局部或增量查询 `context`](docs/workflow.md) |

## 如何读取回执

- 输入仍用 JSON。智能体默认读取 `content` 中的文本和图片：工程属性用键值，元素和约束用制表符分列，重复值提到表头，`—` 表示缺项。`bb_call(kind="resource",name="tree")` 按父子关系缩进；`bb_inspect(section="animations")` 按轨道合并相邻关键帧，时间用秒。方盒修改最多展示 4 处字段变化及其前后值。
- `bb_inspect` 默认给摘要；明细支持 `section`、`filter`、`offset`、`limit`，按提示传下一页 `offset`。曲线试算按 `args.page` 翻页，优先检查 `canCreate` 与阻止创建的原因。工程 UUID 和版本字符串仍在文本末行。排队后只查 `bb_status`，不要重复写入。
- stdio 程序读取 `structuredContent`，工程、版本和队列字段分别为 `project`、`revision`、`queued`、`id`。有结构化结果时读 `data`，例如 `bb_inspect` 明细的 `data.items`、`data.total`、`data.next`（末页为 `null`）。原生查询的 `data` 保留对象、数组或标量，可能是 `false` 或 `0`。DSH 只把 `content` 送给模型。
- 原生回执超过外层限制时标记 `truncated:true`，不把残缺文本当成结构化数据。只读查询可缩小范围或在 `bb_call` 顶层传 `raw:true` 取原始文本；此时不重复附上 `data`。依赖旧 JSON 文本的程序可用该选项，或直接改读 `structuredContent.data`。代码、导出文件和帮助中的 JSON 示例保持原样。

## GIF 动画审查

`bb_render({animation_id:"animation.walk",path:"walk.gif"})` 按时间轴离屏录制，默认 20 fps（每 50 ms 采样一次），可设整数 `fps:3–24`。默认录完整片段，`times:[0.5,2]` 表示从 0.5 秒到 2 秒，不重复结束点。每次一个视角，可单独开启 `rig`、`firstPerson` 或 `thirdPerson`。超过 240 帧或 6400 万总像素时分段或缩小画幅。使用新文件名，回执返回工作区路径。

按当前会话的实际视频理解能力选择审查方式。支持时读取完整 GIF，看节奏、急停、滑移及循环接缝，定位到具体秒数再查骨架和多视角拼图。不支持、仅能读取静帧或解码失败时，仍把 GIF 交给用户观看，智能体沿用 PNG 拼图与骨架审查。

审查时按动作细节自选 360p–480p（如 640×360、854×480 或方形 384×384）。GIF 默认硬上限 1280×720，竖屏可转置，方形最高 720×720。超限在录制前拒绝。在 DSH 左侧打开 **Blockbench MCP → GIF 录制分辨率上限**，可选 360p、480p、720p（默认）、1080p 或 2K（2560×1440）。选择后自动保存，同一用户的所有工程从下一次录制起生效，无需重启。未选择过时兼容 `BB_GIF_MAX_P` 环境变量。只提高允许上限，不自动放大画面。高清交付另录低分辨率版本供模型审查。

## 安装与连接

### 1. 取得程序

需要 **Blockbench 桌面版 5.2+**、**Node.js 22+** 和 npm。使用支持 JSON import attributes 的 Node 22 新版或 Node 24。浏览器版 Blockbench 不提供所需的本机文件和连接接口。GeckoLib 等扩展格式还需在 Blockbench 中安装对应插件。

从 [Releases](https://github.com/CooStack/BlockbenchMCP-New/releases/latest) 下载源码 ZIP 并解压到固定目录，在包含 `package.json`、`package-lock.json` 的目录运行 `npm ci`。也可用 Git：

```bash
git clone https://github.com/CooStack/BlockbenchMCP-New.git
cd BlockbenchMCP-New
npm ci
```

若下载的是 `.tgz` 安装包，在解压后的 `package` 目录运行 `npm install --ignore-scripts`。仓库和安装包都带桌面预构建文件。仅更新已安装的桌面端可下载单独的 `blockbench_new.js`；首次安装需要同时配置下方两端。

### 2. 加载桌面插件

打开 Blockbench 插件管理器，选择 **从文件加载** → `dist/blockbench_new.js`，确认 `Blockbench-new` 已启用。只加载可信来源，插件需要本地文件、进程环境和网络权限。它监听所加载的文件；源码开发时运行 `npm run build` 后，待当前编辑结束会自动重载。若加载的是单独下载的副本，更新仓库目录不会改变该副本。

### 3. 连接一个客户端

**DeepSeek Harness（DSH）**：在插件管理器添加本地插件，选择项目根目录（不是 `dist`），启用 `@local/blockbench-new`。使用本地工作区，修改 DSH 入口后刷新插件。已用原生插件时，无须在同一个客户端重复登记 stdio。

**其他支持 stdio MCP 的客户端**：将下面的 `blockbench-new` 条目合并进客户端配置。将 `mcp.js` 改为安装位置，`--root` 改为实际存在的模型工作区，两者可以分开。若客户端找不到 `node`，将 `command` 换成 Node 可执行文件的绝对路径。

```json
{
  "mcpServers": {
    "blockbench-new": {
      "command": "node",
      "args": ["D:/Tools/BlockbenchMCP-New/mcp.js", "--root", "D:/Models", "--owner", "artist-1"]
    }
  }
}
```

`--root` 指定工作区，默认是启动目录。每个并发智能体使用独立进程和不同的 `--owner`。省略时先取 `BLOCKBENCH_MCP_NEW_OWNER`，再回退到随机 ID。恢复队列需使用原工作区和原 `owner`。

DSH 左侧的 **Blockbench MCP** 显示当前工程、元素数和三视图。点击工程切换标签。已绑定手臂的工程可切换第一、第三人称，查看同一姿态的主副手对照。面板可见时每 2.5 秒检查版本和工程列表；切回页面或手动刷新会重新取图。Blockbench 最小化时可继续编辑、预览和导出。

### 4. 验证连通

让智能体调用 `bb_list({})`。能看到可用格式和已打开的工程，即已连接桌面端；初次使用没有工程也正常。再调用 `bb_catalog({"search":"多足走路"})`，检查是否首选 `gait`。若仍然只有旧操作，检查桌面端加载的文件和客户端配置是否来自同一版本。连接排队时看[恢复方法](#连接与恢复)。

## 跑通第一个动画

可以直接对智能体说：**新建一个 free 工程，只用方盒做一条从蓝绿渐变到浅金的尾巴，根部固定，尾尖延迟摆动，周期 1.4 秒。交付可编辑工程和原速 GIF。**

手动调试 MCP 客户端时，按顺序把下面的 JSON 作为对应工具参数。仅绑定一个工程时可省略 `project`，写操作用上一步实际返回的版本字符串。

**① `bb_create`**：新建空工程。

```json
{"name":"Plume_Demo","format":"free","preview":false}
```

**② `bb_call`**：生成方盒、关节、贴图和摆动。把 `revision` 换成当前值。需要先看可行性时把 `op` 改为 `plan`，确认 `canApply`、`warnings` 和 `unwrapped` 再提交。

```json
{
  "name":"strand","revision":"1",
  "args":{
    "op":"apply","name":"plume",
    "points":[[0,8,0,4,3],[2,9,0,3.8,2.8],[5,10,0,3.2,2.4],[8,9,0,2.5,1.9],[11,6,0,1.7,1.3],[14,2,0,0.4,0.5]],
    "sway":18,"period":1.4,"colors":["#29465B","#4D8B87","#D6C987"]
  }
}
```

**③ `bb_call` → `bb_render`**：先看轨道诊断，再看完整动图。相邻尾节有意搭接，先看异常发生的部件与时刻，再判断是否需要修改。

```json
{"name":"motion_audit","args":{"clip":"animation.plume_sway","fps":60,"limit":4}}
```

```json
{"animation_id":"animation.plume_sway","path":"Plume_Demo.gif","fps":20,"width":560,"height":386,"views":{"side":[0.15,0.12,1]}}
```

**④ `bb_export`**：写入工作区新文件，保留可编辑的分组、贴图和轨道。再次运行请换文件名。

```json
{"codec":"project","path":"Plume_Demo.bbmodel"}
```

### 顶层接口一览

| 阶段 | 工具 | 返回或作用 |
| --- | --- | --- |
| 查找与理解 | `bb_catalog`、`bb_help`、`bb_cem` | 原生操作与参数、专题帮助、社区模型参考 |
| 建立上下文 | `bb_list`、`bb_create`、`bb_attach`、`bb_load` | 格式与工程清单、新建、绑定已打开标签、首次打开文件 |
| 查询和编辑 | `bb_inspect`、`bb_edit`、`bb_motion`、`bb_call` | 查看结构、批量建模、局部动画、调用专用操作 |
| 验证和保存 | `bb_audit`、`bb_render`、`bb_export`、`bb_status` | 静态诊断、离屏图片或 GIF、保存新文件、查询排队回执 |

**提交开关按操作区分**：`curve` 用 `fit → create`，`pattern` 用 `plan → create`，`strand`、`surface`、`pendulum`、`generate` 等用 `plan → apply`。`spatial` 和 `csg` 的 `op` 表示算法，另加 `apply:true` 才执行变更。`transaction` 用预演返回的 `planId` 提交。具体参数以 `bb_catalog({"name":"操作名"})` 为准。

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

也可以直接调用 `bb_edit`：把 `plan` 中的字段移到顶层，工程名填 `newProject`。已有工程用 `bb_list` 查 UUID，再用 `bb_attach` 绑定。首次打开可信、自包含的工程用 `bb_load`，传工作区内的 `.bbmodel` 路径，文件上限 32 MiB。打开时保留原文件作为保存位置；未修改即可直接关闭，有修改时选择“保存”会写回原位置。遇到同名、同源或复用元素及分组 UUID 的工程，工具会列出匹配项；只有一项时自动选中。

`bb_create` 和 `bb_edit(newProject)` 在用户目录的 `.blockbench-new/drafts/<工程 UUID>/` 下建立独立草稿，创建回执和 `bb_inspect` 摘要会显示保存位置。无路径的内嵌贴图和 GeckoLib / 基岩动画也有默认文件，按 Ctrl+S 可直接保存。`bb_export` 成功写入工作区的 `.bbmodel` 后，智能体创建的标签跟随导出位置；手动另存、手动创建和 `bb_load` 打开的工程保留自己的路径。需要自行选位置时使用“另存为”。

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

绑定前后使用同一份工具定义，不必重新获取列表。`bb_edit`、`bb_motion` 和 `bb_render.visual` 的嵌套字段直接写在参数说明里，`?` 表示可选；调用时仍按完整结构校验。需要填满所有属性的客户端可用 `null` 占位可选字段；必填项、数组元素和原生 `bb_call.args` 中的 `null` 按原值传递。`bb_help` 支持 `edit`、`motion`、`audit`、`render`、`first_person`、`third_person`。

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

## CEM 模型参考

无需绑定工程。`bb_cem({query:"wolf"})` 在 CEM Template Loader 社区目录里找模板，再将返回的完整 ID 传入 `bb_cem({id:"wolf"})`。查看部件比例、轴心、静态姿态、UV 概况和正侧示意图；用 `offset`、`limit` 翻页。只读，不会导入模型、覆盖当前工程或安装其他插件。模板是社区参考，制作特定版本变体时仍需核对目标版本。

目录来自 [CEM Template Loader](https://github.com/JannisX11/blockbench-plugins/tree/master/plugins/cem_template_loader) 使用的 [Wynem 模型索引](https://wynem.com/assets/json/cem_template_models.json)。首次查询需联网，回执显示数据版本和来源。黄点为轴心，彩框为部件包围框，不含贴图、膨胀与运行时动画。

## GeckoLib 第一、第三人称映射臂

**第三人称只使用根轨混合。** 先查 `third_person` 的 `show`。若返回 `thirdPerson.unavailable`，按实际玩家层配置 `driver`。未配置或驱动骨失效时，主动请求第三人称会提示原因，自动回图仅显示第一人称。

**一对手臂，按视角选动作。** 在同一骨架上用 `bb_motion` 创建 `reload` 供两侧共用，或分别创建 `reload.fp`（仅第一人称）、`reload.tp`（仅第三人称）。Blockbench 动画模式选中任一段，点视口右下角「双视角」，左侧第一人称、右侧第三人称跟随同一时间轴，窄视口上下排列。两侧各自标出实际片段名；编辑关键帧时仍在动画列表选中要改的片段。智能体用 `bb_render` 同秒对照：

```json
{"animation_id":"animation.reload.fp","firstPerson":true,"thirdPerson":true,"times":[0,0.3,0.8]}
```

各视角优先使用本侧专用的完整动画，缺失时使用同名无后缀共用动画。两者都没有时显示静态绑定姿态，不播放另一侧专用动画。比如只有 `reload.fp` 时第三人称静止；再加 `reload` 后第三人称使用它，第一人称仍用 `reload.fp`。对照时短片段保持末帧，建议统一时长、循环方式和接触时刻。普通模型与骨架视图只采样指定片段。仅有 `animation.idle` 等公共动作的旧工程无需改名。

**游戏接入**：在客户端物品控制器谓词中用 `MappedItemRenderer.animationName(state, "animation.reload")` 选择片段，结果为 `null` 时返回 `PlayState.STOP`。`GeoItem.isPerspectiveAware()` 返回 `true`。增删或重命名视角动画后重新生成 Java。控制器负责共享动作时钟、切换进度和事件去重；非手持显示位只用共用动作。

用 `geckolib_model` 工程。`bb_help(topic:"first_person")` 和 `bb_help(topic:"third_person")` 可离线查询，对应 `bb_catalog` 的同名操作。两者共用绑定和渲染器。已有绑定直接查 `show` 和 `code`，无需为另一个视角重绑。首次绑定时，只做右手就只传 `right`；双手如下，`revision` 用工程最新版本：

```json
{"name":"first_person","revision":"2","args":{"op":"bind","right":"arm_r","left":"arm_l","primary":"right","eye":[0,8,16],"fov":70,"aspect":1.7777777777777777}}
```

- **自动定位**：臂骨直属一个 `4×12×4` 或 `3×12×4` 的无膨胀方盒，局部 −Y 朝手掌。取末端 4 单位的中心作为握点，支持旋转方盒和多级父骨。其他摆法用 `"right":{"bone":"arm_r","grip":[0,-8,0],"rotation":[0,0,0]}`，握点相对骨轴，旋转为手臂局部到骨局部的 ZYX 欧拉角（度）。右、左对应**物理侧**。双臂由 `primary` 指定的持物侧统一触发。**同骨直属盒都会被替换**，物品、附件放在子骨或独立骨上。
- **预览**：绑定、校准和 `bb_motion` 自动回传主副手对照，先第一人称，再第三人称。单刻左右并排，多刻按手分行，动作改动取首、中、末最多三个时间点。Blockbench 视口右下角切「第一人称」「第三人称」跟随当前时间轴，点「换手」切换持物侧，第三人称可拖动旋转、滚轮缩放；点「返回模型」退出。DSH 面板切换当前姿态快照，拖动后点「刷新」重新取图。
- **主副手**：`bb_render` 传 `{"firstPerson":true,"thirdPerson":true,"hand":"both"}` 同刻比较；`hand:"main"` 或 `hand:"off"` 单看主手或副手，GIF 只选一手、一个视角。`mainArm` 为玩家惯用手，默认 `right`；`mainArm:"left",hand:"off"` 表示右臂持物。省略 `hand` 保持绑定物理侧。两个映射入口的 `preview` 支持相同参数，`show` 可指定单手查看当前映射。
- **换手范围**：第一人称镜像物品和握姿。第三人称按物理侧反转偏角，单臂保留物品细节方向，双手同握时连同第二握点一起镜像物品。矩阵的 `side` 指显示侧，`bone` 和 `sampledArm` 仍对应源骨。换手不改工程或导出。
- **准星**：第一人称镜头固定、居中等比放入帧内，默认 640×360。每帧在画背景和准星前检查实际像素（alpha ≥ 128），「压准星」表示正中心有遮挡，百分比为准星周围边长约为画幅短边 8% 的方区覆盖率。`bb_motion` 在改动区间前后延伸各 0.05 秒，最多再抽查 17 帧并列出命中时间。瞄准、击发和回弹段应加密复核，例如 `bb_render` 传 `{"firstPerson":true,"thirdPerson":true,"animation_id":"animation.release","times":[0,0.05,0.1,0.15],"columns":4}`。采样只提供诊断，不会移动物品或写入准星几何。
- **第三人称**：`bb_render` 单独传 `thirdPerson:true` 可选 `views:{front:[0,0,-1],side:[1,0,0],back:[0,0,1]}`；带 `firstPerson:true` 时不传 `views`。视口、`third_person` 的 `show`、`preview` 和 `bb_render` 从第 0 帧起共用同一算法，`arms[].raiseDeg` 是臂长轴相对下垂的角度。
- **根轨混合**：仅用于实际玩家层按下述公式采样的工程。以主握点为轴的物品组与各臂骨必须同属驱动骨，正式几何均在物品组下。传最新 revision，调用 `bb_call(name="third_person",args:{op:"driver",driver:{root:"root",grip:"spruce",liftY:1.6,liftForward:1.75,pitch:-62,yaw:11.4591559,lateralReach:5.2,lateralOffset:1,sweep:0.82,cancelYaw:4,cancelRoll:4,backPitch:0.35,gripBackPitch:0.62}})`。这是法杖的示例参数，其他项目按实际客户端填写。仅保存本机预览偏好（按工程路径和绑定臂识别，无路径时仅本次打开），`driver:null` 清除配置并停用第三人称预览。不修改 bbmodel 或 Java 导出。
  - 读取当前根轨本地位移（模型单位），`lift=clamp(max(y/liftY,-z/liftForward),0,1)`。目标俯仰从 `pitch` 减去 `atan2(y,8-z)`，外展基于 `atan2(x+lateralOffset*lift,lateralReach-z)` 和 `yaw`，混合使用四元数。物品原点锁在实际掌心，`sweep` 控制外展跟随，`cancelYaw/cancelRoll` 扣除持稳偏角，`backPitch/gripBackPitch` 分别衰减根与握轴的正俯仰。输入角度为度。`thirdAdjust.rotation/scale` 决定初始物品方向与比例，忽略镜头及 `offset`。
  - 在起手、外展、出手、持稳和回落段抽帧，用 `preview` 加 `matrices:true` 查看 `lift`、掌心物品矩阵 `gripWorld` 和手臂矩阵。预览基于站立平视，单独的回落片段从其首键开始。提前松手、额外控制器叠播、步态、呼吸和视线变化需要同步游戏状态才能还原。
- **双手同握**：先锁定 `primary` 掌心，再绕主掌转动物品，选择最接近原动画、又能让辅助掌握住的方向。以静态绑定姿态的掌距 `bindSpanModelUnits` 为基准，扣除第三人称校准倍率后，动画掌距发生变化时平滑减弱约束，差满 2 模型单位时解除拟合，允许独立松手。返回的 `supportGapModelUnits` 是辅助掌心相对最终握点的实测偏差。超出臂展或触发防反折限制时仍可能有偏差；在应接触的区间从上方和侧面检查，不要通过拉伸手臂修正。
- **对照**：镜头位置 `eye` 用模型单位（16 单位/格），+X 向右、+Y 向上、−Z 向前。`rotation` 为镜头 ZYX 欧拉角，默认零。`fov` 是垂直视角，`aspect` 是目标窗口宽/高。`slim:true` 预览细臂，`sleeves:false` 禁用袖层。预览和代码共用镜头及掌心矩阵。相同画幅、臂型、已求值骨姿下对照手臂与物品的屏幕落点。预览画灰模，游戏用玩家皮肤；控制器混合、额外程序动画、特殊投影和着色器会影响结果。实机验证交给 Minecraft MCP，插件全程只使用 Blockbench。
- **保存**：映射按骨 UUID 随 `.bbmodel` 保存，支持撤销。`bb_call` 的 `args:{op:"show"}` 读取当前骨名和解算矩阵，传 `revision` 和 `args:{op:"clear"}` 解除。再次 `bind` 会整体替换。骨名、灰模握点或镜头更改后重新生成代码；只调关键帧可沿用原渲染器。

### 单独调整一个视角

两个视角共用原骨架，可分别选择动画，分别保存 `firstAdjust` 和 `thirdAdjust`。如第三人称物品过大，先让 `bb_call` 只读试摆；用工程已有的动画名和范围内的时刻，观察接触、发力、松手和复位：

```json
{"name":"third_person","args":{"op":"preview","adjust":{"scale":0.75,"rotation":[0,-10,0]},"firstPerson":true,"animation_id":"animation.draw","times":[0,0.35,0.7]}}
```

效果合适后，传最新版本写入。第一人称偏小可再单独放大，沿用上次回执的新版本：

```json
{"name":"third_person","revision":"3","args":{"op":"calibrate","adjust":{"scale":0.75,"rotation":[0,-10,0]}}}
```
```json
{"name":"first_person","revision":"4","args":{"op":"calibrate","adjust":{"scale":1.15}}}
```

- 两个入口都支持 `preview` 和 `calibrate`。`adjust` 只覆盖传入的字段，倍率为绝对值，`adjust:{}` 重置本视角。试摆省略 `adjust` 沿用已存配置；`calibrate` 支持撤销，之后重新生成接入代码。不要为微调单侧重绑、改共用镜头或改动画。
- 第一人称可额外校准偏移（模型单位，+X 右、+Y 上、−Z 前）。第三人称伸手方向只受根轨驱动，真手保留尺寸。
- 第三人称 `preview` 可传 `matrices:true` 取得指定时间的玩家层矩阵（最多 3 帧）。核对根轨混合权重、主掌和握轴，再核对外层变换。试摆只影响本次图片，不改变导出。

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
3. 生成的通用模板不含本机根轨混合参数。保留项目实际玩家层，接入相同驱动后再以同一时间、臂型和站姿对比 `thirdPerson.itemRoot`、`thirdPerson.arms[].matrix`（脚底局部坐标，列主序，平移为格）。`show` 取当前编辑器姿态，离屏 `bb_render` 采样后恢复原姿态。

## 原生操作

`bb_catalog` 可在绑定前调用。`kind` 默认为 `tool`，另有 `resource` 和 `prompt`。传 `search` 筛选名称或说明，传 `name` 查看指定操作。使用 `bb_call` 时把参数放进 `args`；写操作在顶层传最新 `revision`，只读例外见[版本规则](docs/workflow.md#版本规则)。工具和资源默认在 3200 字符内优先保留整行，`raw:true` 返回原始文本并取消这层截断。`curve` 按页返回，两个手臂映射入口完整返回。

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

`batch` 按 `args.steps` 顺序操作同一工程，失败时保留已完成步骤并报告中止位置。每步最多保留 180 个字符并标记省略，`raw:true` 不解除逐步限制。要获取图片或完整结果，请在规划时把相应步骤单列；已提交的写入用只读查询复核。下面打开新建贴图表单、填写后取消：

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
