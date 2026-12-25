// 仅为目录排序，不推断工程状态、写权限或提交参数。优先区分目标约束、已有结构和新建结构。
const routes = [
  ['motion_audit', /滑步|滑移|穿模|穿透|断链|超距|跳帧|接缝|循环检查|foot slid|penetration|loop seam/, '查滑移、穿透和循环；按 reviewTimes 回看'],
  ['constraint', /反向传动|齿轮联动|同步旋转|限位|行程限制|传动比|永久跟随|gear ratio|joint limit/, '持续复制或限位，只给驱动轴打键'],
  ['rig', /抓握|握住|踩地|锁脚|落点|命中目标|逆运动学|\bik\b|foot lock|grasp/, '指定末端落点先建或复用 IK'],
  ['contact', /抓握|握住|踩地|锁脚|命中目标|接触段|跟随目标|挂点跟随|foot lock|grasp|moving target/, '已有 IK 与片段，指定时段跟随目标'],
  ['gait', /步态|走路|行走|多足|迈步|跑步|四足|\b(?:walk|walking|gait|quadruped)\b/, '按腿相位生成步态，先核对脚部 IK'],
  ['library', /姿势库|动作库|复用动作|动作复用|重定向|跨工程复用|retarget|pose library/, '提取、复用或重定向姿势和片段'],
  ['compose', /混合动作|动作混合|叠加|分层动画|变速|时间重映射|blend clips|retim(?:e|ing)/, '已有片段分层、混合、变速'],
  ['pendulum', /流星锤|钟摆|吊坠|链锤|重力链|(?:锁链|链条|重锤|定长链|吊灯|铁链|重物).{0,12}(?:重力|甩|摆|回拉|反弹|拉扯)|(?:甩动|摆动|重力).{0,10}(?:锁链|链条|重物|铁链)|\b(?:flail|pendulum|swinging chain)\b/, '自由重力摆动：静姿垂直定长链、XY 平面，不锁目标'],
  ['generate', /(?:已有|既有|现有|原有|现成).{0,8}(?:骨链|尾巴|触手|飘带|骨骼)|波动|波浪摆动|摆尾|拖尾|惯性|回弹|后坐力|阻尼|震动|匀速旋转|沿路径运动|recoil|inertia|spring motion|tail wag|existing (?:chain|tail)/, '现有骨骼做周期、弹簧、拖尾或路径运动'],
  ['strand', /尾巴|触手|飘带|兽角|弯角|枝条|变截面|渐细骨链|\b(?:tail|ribbon|tentacles?|horns?)\b/, '新建变截面方盒；可附带骨链、摆动和配色'],
  ['reference', /参考图|对图|描轮廓|轮廓偏差|reference image|trace silhouette/, '用 PNG 校准比例、提轮廓或比偏差'],
  ['feature', /局部重建|重建阵列|修改阵列|改阵列|调整阵列|rebuild pattern/, '修改已记录的参数化阵列'],
  ['pattern', /阵列|等距|成排|批量复制|环形分布|左右对称|镜像复制|沿.{0,8}(?:排|分布|复制)|排一圈|radial array|mirror cop/, '从原件镜像、沿线或环形复制'],
  ['spatial', /测距|吸附|对齐|换父|坐标转换|世界坐标|装配|reparent|snap to/, '测量、吸附、坐标换算或保姿换父'],
  ['csg', /挖槽|打孔|开孔|镂空|空心壳|切槽|倒角|布尔|boolean|cutout|drill hole/, '方盒布尔切削、薄壳或阶梯倒角'],
  ['uv', /图集|纹素密度|像素迁移|重排.{0,5}uv|uv.{0,8}(?:重叠|展开|排版|密度)|atlas|texel density/, '检查图集，按需重排并迁移像素'],
  ['paint_face', /局部上色|补色|逐面|画花纹|按面|只画|已有贴图|涂装细节|face paint/, '按面局部坐标绘制，保留其他区域'],
  ['surface', /灰模.{0,8}(?:上色|材质|贴图)|金属质感|整模上色|未贴图|untextured|shade graybox/, '仅未贴图的逐面灰模，重排 UV 再上色'],
  ['first_person', /第一人称|准星遮挡|first.person/, '映射臂、持握与准星校准'],
  ['third_person', /第三人称|玩家层|肩轴|third.person/, '玩家层、肩轴与根轨驱动'],
  ['context', /增量|局部查询|子树|改了什么|subtree|changed since/, '按子树或版本增量查询'],
  ['transaction', /原子提交|一起撤销|整批撤销|一起提交|全部回滚|atomic commit/, '支持的步骤先预演，按 planId 原子提交'],
]

export function taskHints(query) {
  const hints=routes.filter(([,pattern])=>pattern.test(query)).map(([name,,hint])=>({name,hint}))
  if(hints[0]?.name==='rig' && hints[1]?.name==='contact' && /(?:已有|现有|已绑|已建)\s*ik\b|existing ik/.test(query)) {
    return [hints[1],hints[0],...hints.slice(2)]
  }
  return hints
}
