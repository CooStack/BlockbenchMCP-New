# 从局部查询到原子提交

以下是绑定工程后传给 `bb_call` 的 JSON。绑定多个工程时，在顶层加 `project`。例子从支持动画的空白 `free` 工程开始。

## 一次提交几何和动作

```json
{
  "name":"transaction",
  "args":{"op":"plan","steps":[
    {"name":"edit","args":{
      "groups":[{"name":"pivot","origin":[0,2,0]}],
      "cubes":[{"name":"bar","group":"pivot","from":[0,1,0],"to":[4,2,1]}]
    }},
    {"name":"motion","args":{"name":"open","tracks":[
      {"bone":"pivot","channel":"rotation","keyframes":[{"time":0,"value":0},{"time":1,"value":[0,0,60]}]}
    ]}}
  ]}
}
```

预演不写工程。检查 `canApply`、`blockers`、`warnings`、变更明细 `items`、未展开数 `unwrapped` 和接触统计 `contacts`。修改方盒的 `changes` 每项为 `[字段,旧值,新值]`。曲线沿用 `fit` 的阻止规则；普通方盒相交只提示，允许有意搭接。步骤参数无效时直接指出出错项。用 `next` 作为下一页 `offset`，过长可减小 `limit` 或用 `raw:true`。

```json
{"name":"transaction","args":{"op":"show","planId":"替换为回执编号","offset":0,"limit":3}}
```

确认后，替换编号和版本。提交不再传 `steps`：

```json
{"name":"transaction","revision":"1","args":{"op":"apply","planId":"替换为回执编号"}}
```

成功后在 Blockbench 中撤销一次即可同时撤销几何和动画。写入异常时回滚本次 Undo。编排约束：

- 每次 1–32 步，按同一工程快照规划。合并 `edit`、`curve`（省略 `op`、`page`）、`spatial`（仅方盒补丁）及 `pattern`（一次性副本，不保存关联）。同一方盒只能修改一次，只能设置一份 `uvSize` 和一张新纹理。父组排在子组之前。需要继续重建时应单独用 `pattern.create`。
- 也可把上面的几何部分替换成一个 `csg`、`uv` 重排或 `paint_face` 步骤，用预演参数，不带 `apply`。不在同一事务内先切割再引用新面。
- 可追加 `motion`、`generate`、`gait`、`contact`、`compose`。同一片段限一步，总计至多 32768 键。普通 `motion` 可按名引用同批新组；其他采样、复制和目标解析使用提交前对象。程序生成的数值轨道在预演时固定。
- 计划仅供原智能体、原工程实例及原版本使用。成功即失效，插件重载、版本变化或缓存淘汰后重新预演。窗口最多保留 16 份、合计 8M 字符，单份最多 4M 字符。排队只查 `bb_status`。需要依次读取上一步结果时分次调用，或用 `batch`，后者出错保留已完成步骤。

## 局部与增量

```json
{"name":"context","args":{"target":"pivot","near":1,"include":["children","bounds","nearby","animations","textures","constraints"]}}
```

`target` 用名称或 UUID。省略 `include` 还会返回祖先；`recursive:false` 只展开直接子节点。`near` 按静态轴对齐包围盒间距筛选，精确测距用 `spatial`。也可以不用 `target`，改按空间范围、纹理或两者交集查询：

```json
{"name":"context","args":{"region":[[-2,0,-2],[8,8,2]],"limit":10}}
```

```json
{"name":"context","args":{"since":"1"}}
```

`since` 独立使用，列出此后各次观察到的增删、字段变化和版本；不返回整张贴图或完整轨道。两次读取之间的手工编辑按净变化合并。仅保留每个工程最近 16 次、最多 8192 行变更，重载或记录过期后重新取局部快照。`offset` 从 0 开始，`limit` 默认 12，最大 100。

## 版本规则

`bb_call` 的 `tool` 操作默认需要当前 `revision`。以下可省略：

- `reference`、`motion_audit`、`context`；`spatial`、`csg` 不带 `apply:true` 时。
- `curve` 的 `sample/fit`，`first_person`、`third_person` 的 `show/code/preview`。
- `generate`、`gait`、`contact`、`compose`、`paint_face`、`pattern` 的 `plan`；`feature` 的 `list/show/plan`；`library` 的 `list/export/plan`；`uv` 的 `audit/plan`；`transaction` 的 `plan/show`。

`transaction` 和 `context.since` 不能嵌入 `batch`。`reference` 的工作区路径只在单独调用时转发。
