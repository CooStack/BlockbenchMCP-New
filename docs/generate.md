# 程序动画与步态

用 `bb_catalog(name:"generate")` 或 `bb_catalog(name:"gait")` 查参数。下面是 `bb_call` 的 `name` 与 `args`，按工程要求在顶层携带最新 `revision`。两者默认 `op:"plan"`，只读检查骨名、格式、锁定控制器、时间冲突和采样预算，返回轨道数量、各轴范围及首、中、末样本；每页 6 轨，按 `next` 传 `offset`。确认后去掉 `offset`，设 `args.op:"apply"`，通过原生 `motion` 一次写入可编辑的线性关键帧，可整体撤销。

- `name` 新建（自动补 `animation.`），`animation_id` 修改（完整名或 UUID），二选一。已有轨道默认拒绝同刻冲突；`replace:true` 仅替换同刻单值数值键，写入完整 XYZ，**不会清除夹在采样点间的旧键**。换帧率或时长时，宜先在新片段试做。
- `start` 默认 0 秒，`duration` 默认 1 秒，`fps` 默认 24，可用 1–120。按时长均分至少 4 段，保留额外的事件键；每轨不超过 3000 段，总数不超过 16384 键。关键时刻彼此不足 0.001 秒时调整相位或时长。`loop` 取 `once`、`loop`、`hold`，修改时省略沿用原设置。新建默认单次，零秒起始的新步态默认循环。

## generate：按规律写入轨道

```json
{"name":"generate","args":{"name":"tail","mode":"wave","bones":["tail1","tail2","tail3"],"axis":"y","amplitude":[8,12,20],"phaseDelay":0.08,"duration":1.6,"period":1.6,"loop":"loop"}}
```

`bone`、`bones`（按顺序，最多 64 个）、`controller` 三选一。控制器和 `path` 用 `position`；普通骨组默认 `rotation`（度），可指定 `position` 或 `scale`。`phaseDelay` 是相邻目标的延迟秒数。除 `path` 外，用 `axis`（默认 `y`）指定变化轴，`base` 为 XYZ 基值，默认零向量，缩放默认全 1。`amplitude` 可传单值或每个目标一个数，默认 1，旋转模式 `rotate` 默认 360。

| mode | 参数与含义 |
| --- | --- |
| `wave` | 正弦波，`phase` 初相角（度）；做呼吸、波浪和链式摆动。 |
| `spring` / `recoil` | 弹簧从最大位移静止释放；回弹从零出发。`damping` 是指数衰减率（每秒，默认 5），`amplitude` 对应初始位移或正弦包络。 |
| `noise` | 用整数 `seed`（默认 1）生成可复现平滑噪声。 |
| `rotate` / `stagger` | 匀速旋转 / 五次平滑展开，`amplitude` 为总变化量。相邻目标错开启动，最后一个恰好在末帧结束。 |
| `drag` / `inertia` | 从 `source:{clip,bone,axis?,channel?,start?}` 求值已有片段；`channel` 选 `rotation`（默认）或 `position`，默认与输出同轴。`lag` 为跟随时间常数，默认 0.12 秒。拖尾取跟随量相对初始值的变化，惯性取跟随量减去原驱动，`amplitude` 为倍率。 |
| `path` | `points` 传 2–64 个动画通道 XYZ 位移，`interpolation` 选 `linear`（默认）、`catmull`、`bezier`（3 点二次或 3n+1 点分段三次）。按弧长采样，折线拐点加键；不改变朝向。 |

`wave`、`spring`、`recoil`、`noise` 用 `period` 秒（默认等于时长，噪声为节点间隔），每周期至少 4 个采样段。仅在动作本身可闭合时选择循环。拖尾和惯性采样已求值的局部姿态，驱动片段超时后保持末帧；沿用原生欧拉角表示，遇到 IK 翻转需先修正驱动。生成结果是一次采样，不随源片段后续编辑自动更新。

```json
{"name":"generate","args":{"animation_id":"animation.run","mode":"inertia","source":{"clip":"animation.run","bone":"torso","axis":"y"},"bones":["ear_l","ear_r"],"axis":"z","amplitude":[0.6,-0.6],"lag":0.09,"duration":0.8}}
```

```json
{"name":"generate","args":{"name":"reach","mode":"path","controller":"hand_ik","points":[[0,0,0],[0,2,-1],[0,0,-4]],"interpolation":"bezier"}}
```

## gait：原地步态与支撑区间

```json
{"name":"gait","args":{"name":"walk","legs":[{"foot":"front_l","phase":0},{"foot":"front_r","phase":0.5},{"controller":"back_l_ik","phase":0.75},{"controller":"back_r_ik","phase":0.25}],"body":"torso","duration":1.2,"stride":6,"lift":1.5,"stanceRatio":0.62,"bob":0.3,"sway":0.25,"roll":3}}
```

- `legs` 支持 1–64 足。每足的 `foot` 指末端骨组或定位器，优先按 UUID 找唯一对应的 IK；也可传 `controller` 显式选择。控制器需事先绑定，极点不能代替牵引目标。缺少 IK 时默认拒绝，只有可独立平移的滑动足才设 `allowTranslation:true`，此时可直接写普通骨组的位移。
- `phase` 为起始周期进度 `[0,1)`，默认按足数均分。支撑期从相位 0 至 `stanceRatio`（默认 0.6，范围 0.01–0.99），轨迹匀速抵消角色前移。摆动期平滑补足步幅，抬脚最高点为 `lift`（默认 1，可逐足覆盖）。`ground` 为根级控制器或滑动足的着地 Y，不填沿用各自初始高度。
- `stride` 是每周期外部前进的模型单位数（默认 4），`direction` 是动画位移通道的 `[X,Z]` 方向（默认 `[0,-1]`，自动归一化）。不写根运动。例中游戏侧应按 `speed=6/1.2=5` 模型单位/秒前移；静止播放时脚相对身体会后移。
- `body` 指身体骨组。`bob` 是每周期两次的垂直起伏幅度（默认 `lift×0.15`），`sway` 为横向侧移，`roll` 为局部 Z 轴摆角（度），后二者默认 0。
- 预演的 `stance` 是计划支撑区间（秒），跨接缝时分两段。支撑目标在父级坐标系内运动；父级移动、骨链长度不足、足底与轴心不重合均可能影响实际接触。优先使用独立根级控制器，按需要在 `rig` 中设极点和 `lock_ik_target_rotation`，提交后用 `bb_render(rig:true)` 检查伸展、关节朝向及真实足底位置。
