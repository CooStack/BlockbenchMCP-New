import test from 'node:test'
import assert from 'node:assert/strict'
import * as Three from 'three'
import { resolveMapping } from '../desktop/first-person.js'
import { mappingCode } from '../desktop/first-person-code.js'

function mapping(names) {
  globalThis.THREE = Three
  const project = {
    format: { id: 'geckolib_model' }, elements: [],
    groups: [{ name: 'arm', uuid: 'arm-id', origin: [0,0,0] }],
    animations: names.map(name => ({ name }))
  }
  return resolveMapping(project, { left: { bone: 'arm', grip: [0,0,0] } })
}

test('Java 按绘制上下文选名，普通物品与玩家附加层均传递实际视角', () => {
  const java = mappingCode(mapping(['animation.reload.tp', 'animation.reload.fp', 'animation.reload', 'idle']))
  assert.match(java, /state.getData\(DataTickets.ITEM_RENDER_PERSPECTIVE\)/)
  assert.match(java, /boolean first = .*FIRST_PERSON_LEFT_HAND .*FIRST_PERSON_RIGHT_HAND/)
  assert.match(java, /boolean third = .*THIRD_PERSON_LEFT_HAND .*THIRD_PERSON_RIGHT_HAND/)
  assert.match(java, /super.renderByItem\(active.held, ItemDisplayContext.THIRD_PERSON_LEFT_HAND/)
  assert.match(java, /super.renderByItem\(held, context,/)
  assert.ok(java.includes('case "animation.reload" -> first ? "animation.reload.fp" : third ? "animation.reload.tp" : "animation.reload";'))
  assert.doesNotMatch(java, /case "idle"/)
  assert.match(java, /default -> \(fp && !first \|\| tp && !third\) \? null : action;/)
  assert.match(java, /isPerspectiveAware\(\)/)
})

test('Java 和伪代码均规范化直接传入的后缀，另一侧和非持物上下文只回退到共享名', () => {
  const input = mapping(['draw', 'draw.tp', 'aim.fp', 'aim', '单"侧.fp', 'only.tp', 'pair.fp', 'pair.tp'])
  for (const code of [mappingCode(input), mappingCode(input, {loader:'fabric'})]) {
    assert.match(code, /String base = fp \|\| tp \? action\.substring\(0, action\.length\(\) - 3\) : action;\s+return switch \(base\)/)
    assert.ok(code.includes('case "draw" -> third ? "draw.tp" : "draw";'))
    assert.ok(code.includes('case "aim" -> first ? "aim.fp" : "aim";'))
    assert.ok(code.includes('case "单\\"侧" -> first ? "单\\"侧.fp" : null;'))
    assert.ok(code.includes('case "only" -> third ? "only.tp" : null;'))
    assert.ok(code.includes('case "pair" -> first ? "pair.fp" : third ? "pair.tp" : null;'))
  }
})

test('旧工程和空表透传普通动作，外部专用名限本侧，控制器示例在播放前安全停止', () => {
  for (const names of [[], ['idle'], ['idle', 'aim.tp']]) {
    const input = mapping(names)
    const java = mappingCode(input)
    const pseudo = mappingCode(input, {loader:'fabric'})
    for (const code of [java, pseudo]) {
      assert.ok(code.includes('if (action == null || action.isEmpty()) return null;'))
      assert.ok(code.includes('boolean fp = action.endsWith(".fp");'))
      assert.ok(code.includes('boolean tp = action.endsWith(".tp");'))
      assert.ok(code.includes('(fp && !first || tp && !third) ? null : action;'))
      assert.doesNotMatch(code, /thenPlay\(null\)|复用另一侧/)
    }
    assert.match(java, /if \(clip == null\) return PlayState\.STOP;[\s\S]*thenPlay\(clip\)/)
    assert.match(pseudo, /其他显示位两者均为 false/)
    assert.match(pseudo, /返回 null 时停止.*PlayState\.STOP/)
  }
})
