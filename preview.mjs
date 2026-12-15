import { existsSync, lstatSync, realpathSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { pathToFileURL } from 'node:url'

const paths = {codex:'.agents',claude:'.claude',copilot:'.github'}
export function preview(root, agent) {
  if (!Object.hasOwn(paths,agent)) throw Error('Choose codex, claude or copilot.')
  let dir = realpathSync(root)
  if (!lstatSync(dir).isDirectory()) throw Error('Expected a project folder.')
  for (const part of [paths[agent],'skills','skill-relay']) {
    dir=join(dir,part)
    const stat=lstatSync(dir,{throwIfNoEntry:false})
    if (stat && (!stat.isDirectory() || stat.isSymbolicLink())) throw Error('Review linked or conflicting destination.')
  }
  return {agent, target:dir, status:existsSync(dir)?'already present, do not overwrite':'available'}
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url) {
  const [agent,root]=process.argv.slice(2)
  try {
    if (!root) throw Error('Usage: node preview.mjs codex|claude|copilot <project-folder>')
    console.log('Preview only. No files written.',preview(resolve(root),agent))
  } catch(e) { console.error(e.message); process.exitCode=2 }
}
