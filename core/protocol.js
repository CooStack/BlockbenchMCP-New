export const MAX_BYTES = 48 * 1024 * 1024
export const host = '127.0.0.1'
export function stateDir(env) {
  const home = env.USERPROFILE || env.HOME
  if (!home) throw Error('用户主目录未设置：需要 USERPROFILE 或 HOME')
  return `${home}/.blockbench-new`
}
export const endpointFile = 'desktop-v1.json'
