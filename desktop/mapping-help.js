// 桌面目录和离线帮助共用同一份接入契约。两个入口对应一份工程绑定和一个渲染器。
export const mappingTarget = { minecraft: '1.21.1', loader: 'neoforge', mappings: 'mojmap', geckolib: '4.8.4' }

function guide(name, details) {
  return `GeckoLib ${name === 'third_person' ? '第三人称' : '第一人称'}手臂映射 · geckolib_model。first_person 与 third_person 共用绑定和代码，不重复绑定或安装。
已有绑定：bb_call(name="${name}",args:{op:"show"}) 查骨名、轴到握点矩阵、镜头与 firstAdjust/thirdAdjust。接入时单独调用 bb_call(name="${name}",args:${JSON.stringify({op:'code', ...mappingTarget})})，换成目标版本。show/code/preview 只读，不传 revision。
只调本视角：先 bb_call(name="${name}",args:{op:"preview",adjust:{scale:${name==='third_person'?'0.75':'1.2'}},${name==='third_person'?'firstPerson':'thirdPerson'}:true,animation_id:"动画名",times:[0]}) 试摆对照，不落盘。核对接触和复位后，同名调用传最新 revision、args:{op:"calibrate",adjust:{scale:${name==='third_person'?'0.75':'1.2'}}}。adjust 可填 scale（0.01–100 绝对倍率）、offset:[x,y,z]、rotation:[x,y,z]。只改所传字段，adjust:{} 重置本视角。别用重绑或改共用轨道补偿单个视角。
每帧以当前 primary 握点为中心等比缩放物品、旋转（ZYX 度）再偏移（模型单位）。真手不随物品倍率缩放。初始绑定也可给 firstAdjust 和 thirdAdjust。校准后重新导出代码。
映射视角与 rig:true 互斥。查骨架请用相同 animation_id、times 单独调用 bb_render(rig:true)，不传 firstPerson、thirdPerson。
默认版本接入：持物时最终选中的物品模型（含 overrides 分支）须启用自定义渲染，如 {"parent":"builtin/entity"}。普通 item/generated 或 item/handheld 会绕过第一人称渲染器，第三人称可能重复绘制。
${details}
默认组合输出含两个视角的完整 Java 21 类，也可 bb_export(codec:"${name}_java",path:"MappedItemRenderer.java")。其他组合按 code 回传的工程矩阵和伪代码适配，别用默认版本导出替代。骨名、握点、镜头或绑定设置变动后重新生成。
未绑定才用 bb_call(name="${name}",revision:最新版本,args:{op:"bind",right:"arm_r",left:"arm_l",primary:"right",eye:[0,8,16],rotation:[0,0,0],fov:70,aspect:1.7777777777777777,slim:false,sleeves:true})。单手只填参与侧，primary 默认取已绑定侧（双手默认 right），指物理侧而非主副手槽。重绑整组替换；{op:"clear"} 需 revision，解除两视角。
right/left 填唯一骨名或 UUID；专用骨直属一个 4（细臂 3）×12×4 无膨胀灰模盒，盒局部 -Y 指向手掌，自动取末 4 单位中心。非标准摆法用 {bone,grip:[x,y,z],rotation?:[x,y,z]}，握点相对骨轴，旋转从臂局部到骨局部。保留代理骨、盒和轨道，只跳过其直属盒的绘制，物品放子骨或独立骨。
eye 是模型坐标（16 单位/格，+X 右、+Y 上、-Z 前），rotation 为 ZYX 欧拉角（度）。垂直 fov 1–175°，aspect 宽/高 0.25–4。bb_motion 自动附两视角参考图。`
}

export const mappingHelp = {
  first_person: guide('first_person', `物品 createGeoRenderer 中接入 MappedItemRenderer.provider(实际 GeoModel)。生成类已抵消外层持物变换，不再叠加展示偏移。bb_render(firstPerson:true) 固定镜头，瞄准、击发前后加密 times 查准星。以相同画幅、臂型和已求值骨姿对照。第三人称玩家层注册与肩轴校准查 bb_catalog(name="third_person")。`),
  third_person: guide('third_person', `默认组合接入：物品 createGeoRenderer 中调用 consumer.accept(MappedItemRenderer.provider(实际 GeoModel))，再在客户端模组构造阶段调用一次 MappedItemRenderer.installThirdPerson(modBus)，传模组事件总线。只注册物品渲染器不会启用玩家层。沿用原控制器，勿重复画手或物品，勿再套 translateToHand、物品展示位或第一人称投影。
对照：bb_render(thirdPerson:true,animation_id:"动画名",times:[0],views:{front:[0,0,-1],side:[1,0,0]})。同帧同臂型检查。双手同握时锁定 primary 掌心，再绕主掌微调物品朝向，使另一握点也落在原长直臂的可达范围。原骨姿的掌距偏离绑定掌距 bindSpanModelUnits 时平滑解除拟合，偏差达 2 模型单位后由操作手单独跟随；只在应接触时检查握点偏差。单臂不接管另一手。默认代码在旁观、隐身、胸甲槽非空或双臂时另一手有物品的情况下不接管。
校正在肩轴解算前生效，offset 控制伸手方向，不能突破臂长。辅助臂限制向后或穿过身体内收；目标不可达仍报原始残差。握点偏后时先检查第三人称比例、方向和位置。
show.thirdPerson 取编辑器当前姿态；指定帧用 preview 加 matrices:true（最多 3 帧，省略 adjust 用已保存配置）。按同一动画时刻先核对 arms[].sampledArm 与游戏 sampledArm 的输入骨姿，再核对 itemRoot 与 solvePlayer 后的 thirdRoot、arms[].matrix 与 primaryArm / supportArm。矩阵列主序，平移为格。前者不符查动画求值与骨名，后者不符查校准、肩位和臂型；都相符再查父栈和重复变换。勿把观察用的 views 或某帧矩阵写进动画。`),
}

export const mappingCodecs = Object.keys(mappingHelp).map(name => `${name}_java`)
