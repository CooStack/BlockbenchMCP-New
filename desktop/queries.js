// 只有显式匹配的只读分支可以省略 revision；未知操作按写处理。
const plans = ['generate','gait','contact','compose','paint_face','pattern','strand','pendulum','surface']
export function nativeQuery(name,args) {
  const op=args?.op
  if (name==='curve') return ['fit','sample'].includes(op??'fit')
  if (name==='first_person'||name==='third_person') return ['show','code','preview'].includes(op)
  if (['reference','motion_audit','context'].includes(name)) return true
  if (name==='spatial'||name==='csg') return args?.apply===undefined||args.apply===false
  if (name==='library') return ['list','export','plan'].includes(op??'list')
  if (name==='feature') return ['list','show','plan'].includes(op??'list')
  if (name==='uv') return ['audit','plan'].includes(op??'audit')
  if (name==='transaction') return ['plan','show'].includes(op??'plan')
  return plans.includes(name) && (op===undefined||op==='plan')
}
