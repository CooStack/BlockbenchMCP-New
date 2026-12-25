# 姿势与片段库 `library`

`bb_catalog(name:"library")` 查参数。以下均为 `bb_call` 的 `args`，顶层使用 `name:"library"`，工程和 revision 遵循普通原生操作。库保存在当前 Blockbench 窗口内，按 owner 隔离；同一 owner 可换工程复用，插件重载或窗口关闭后清空。库本身的写入不属于工程撤销栈。

## 提取

```json
{"op":"pose","name":"ready","clip":"animation.swing","time":0.2,"bones":["upper_l","forearm_l"],"channels":["rotation"]}
```

`pose` 保存普通组骨骼的局部姿态，不传 `clip`、`time` 时直接取当前显示姿态。指定源片段时取当前时间或指定秒，先求值 IK 与约束，再转为 FK。只指定时间时使用编辑器已选动画。没有指定筛选条件时记录全部组的位移、旋转、缩放，应用时可再筛选。

```json
{"op":"clip","name":"swing","clip":"animation.swing","range":[0.2,0.7],"fps":30,"bones":["upper_l","grip_l"]}
```

`clip` 提取**源驱动轨道**，支持普通组和 IK 控制器（含极点，只有 position）。`clip` 省略时用已选动画；`range` 省略时取整段，单位秒，最短 0.001 秒。按原生插值器采样区间两端、内部源键和采样网格（默认 30 fps，可选 1–120），相对起点归零。网格点与源时刻太近时优先保留源时刻。只记录有键的通道，指定节点没有匹配通道时报错。

两种提取均可用 `bones` 限定名称或 UUID，用 `channels` 限定 `position`、`rotation`、`scale`。已有库名需 `overwrite:true` 才能覆盖。写操作支持 `preview:true` 仅预演，不改库也不打键。

## 重定向与应用

```json
{"op":"plan","name":"swing","map":{"upper_l":"upper_r","grip_l":"grip_r"},"mirror":"x","retarget":"bind","scale":1.15,"at":0.15,"speed":1.25,"newClip":"swing_right","details":true}
```

先用 `plan` 查看源目标配对、时间范围、拟写轨数与键数、同刻替换数 `replacements`、区间内保留的其他原键数 `retained`。`details:true` 附拟写轨道，较大时顶层加 `raw:true`。检查后将 `op` 改为 `apply`，重新校验并通过原生动画编辑器一次提交，支持一次撤销。

- `newClip` 新建片段，`target` 修改已有片段（名称或 UUID），二选一。`loop` 可选 `once`、`hold`、`loop`。`at` 是插入起秒（默认 0）；每个新键时间为 `at + 源相对时间 / speed`，`speed` 默认为 1。
- `bones`、`channels` 在映射前按源节点筛选。`map` 的键和值分别为源、目标名称或 UUID；值为 `null` 跳过该源。未指定映射时优先同 UUID，再匹配同名。普通组映射到普通组，控制器映射到控制器。不允许重名歧义、已锁定目标或多个源映射到同一目标。
- `mirror` 为 `x`、`y`、`z` 之一。反射位移的对应分量，旋转按镜面反射，缩放保持不变。左右换骨用 `map` 显式指定。
- `retarget:"local"`（默认）复制本地通道，适合轴向一致的骨架。`"bind"` 使用静止父坐标和骨骼静止旋转，把位移与相对旋转转换到模型坐标，按需镜像，再转换到目标静止坐标。兼容坐标系保留原始转数；其他情况按相邻样本选择连续的欧拉角分支。快速多圈转动需保证足够采样率。
- `scale` 仅影响位移。正数代表统一倍率，默认 1。`"bone"` 按目标与源节点至各自父轴心的距离比换算；有位移但缺有效轴距时需改用数值倍率。
- 默认保留已有键；同刻替换需 `replace:true`，仅支持单值数值键。不会删除区间内的其他键。间隔不足 0.001 秒、全局旋转轨道等不兼容条件在预演时报错。

## 复用与边界

`{"op":"list"}` 查看清单。单独调用 `{"op":"export","name":"swing"}`，顶层 `raw:true` 取得完整版本化 JSON。将该对象传给 `{"op":"import","name":"swing_copy","data":...}` 的 `data` 字段。`{"op":"remove","name":"swing"}` 只移除该 owner 的一项记录。单项最多 512 个节点、16384 键；每个 owner 最多 64 项、65536 键。

片段写回为可编辑的线性数值键，曲线、阶跃及表达式按采样近似；不复制事件、骨架、IK 配置或工程约束。全局旋转轨须先转为局部，单时刻可使用 `pose`。姿势若另有目标约束，应用后仍受目标约束影响。重定向不自动保证脚掌或握点接触，跨体型动作需在目标骨架上复核 IK、接触和运动轨迹。
