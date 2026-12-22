// 只检查写入目标。内容、输入文件、参数里的示例和注释不参与路径匹配。
// 静态提示只跟踪简单赋值和常见路径构造，不执行工作区脚本。
export function writesPath(code, matches) {
  // 管道把 here-string 交给解释器时，按脚本正文检查，普通的多行文本仍按数据处理。
  for (const [, , body] of code.matchAll(/@(['"])\s*\r?\n([\s\S]*?)^\1@\s*\|\s*(?:python[\d.]*|py|node|pwsh|bash)\b/gim)) {
    if (writesPath(body, matches)) return true
  }
  const vars = new Set()
  const literal = token => /^["'`]/.test(token) ? token.slice(1, -1) : token
  const tokens = code.match(/#[^\r\n]*|\/\/[^\r\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|[\w$-]+|[^\s]/g) ?? []
  const isPath = token => vars.has(token) || matches(literal(token))
  // 返回目标表达式的结束位置，open 的写入模式必须属于同一次调用。
  const target = start => {
    let i = start
    if (['r','f','rf','fr'].includes(tokens[i]) && /^["']/.test(tokens[i+1])) i++
    while (['pathlib','path','os'].includes(tokens[i]) && tokens[i+1] === '.') i += 2
    if (['Path','join','resolve','Combine'].includes(tokens[i]) && tokens[i+1] === '(') {
      const close = tokens.indexOf(')', i+2)
      return close >= 0 && isPath(tokens[close-1]) ? close + 1 : 0
    }
    while (['+', '/'].includes(tokens[i+1])) i += 2
    return isPath(tokens[i]) ? i + 1 : 0
  }
  for (let i=0; i<tokens.length; i++) {
    const token = tokens[i]
    if (token === '=' && /^[\w$]+$/.test(tokens[i-1]) && tokens[i+1] !== '=') {
      const name = tokens[i-1]
      if (target(i+1)) vars.add(name)
      else vars.delete(name)
    }
    if (/^(python[\d.]*|py|node|pwsh|bash)$/i.test(token) && /^(?:-c|-e|-command|--eval)$/i.test(tokens[i+1]) && /^["']/.test(tokens[i+2])) {
      if (writesPath(literal(tokens[i+2]),matches)) return true
    }
    if (tokens[i+1] === '(') {
      if (/^(writeFile(Sync)?|createWriteStream|WriteAll(Text|Bytes))$/i.test(token) && target(i+2)) return true
      const method = tokens[i-1] === '.' && (vars.has(tokens[i-2]) || (tokens[i-2] === ')' && isPath(tokens[i-3])))
      if (method && /^write_(text|bytes)$/.test(token)) return true
      if (token === 'open') {
        let mode = i+2
        if (!method) {
          const end = target(mode)
          if (!end || tokens[end] !== ',') continue
          mode = end + 1
        }
        if (tokens[mode] === 'mode' && tokens[mode+1] === '=') mode += 2
        if (/^[rwax][bt+]*$/.test(literal(tokens[mode])) && /[wax+]/.test(tokens[mode])) return true
      }
    }
  }
  for (const command of code.match(/(?:"[^"\r\n]*"|'[^'\r\n]*'|[^"'\r\n;|&])+/g) ?? []) {
    const words = command.match(/"[^"\r\n]*"|'[^'\r\n]*'|>>?|[^\s>"']+/g) ?? []
    for (const [i,word] of words.entries()) {
      if (word.startsWith('#') || word.startsWith('//')) break
      if ((word === '>' || word === '>>') && isPath(words[i+1])) return true
      if (!/^(Set-Content|Add-Content|Out-File)$/i.test(word)) continue
      const path = words.findIndex((w,j) => j>i && /^-(LiteralPath|Path|FilePath)$/i.test(w))
      if (path >= 0) {
        if (isPath(words[path+1])) return true
        continue
      }
      let j = i+1
      while (words[j]?.startsWith('-')) j += /^-(Encoding|Value|InputObject|Width|Stream)$/i.test(words[j]) ? 2 : 1
      if (isPath(words[j])) return true
    }
  }
  return false
}
