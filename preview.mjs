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
  if (!existsSync(dir)) return {agent,target:dir,status:'available'}
  const scripts=lstatSync(join(dir,'scripts'),{throwIfNoEntry:false})
  if (scripts && (!scripts.isDirectory() || scripts.isSymbolicLink()))
    throw Error('Review linked or conflicting scripts directory.')
  const files=['SKILL.md','LICENSE','scripts/relay.mjs','scripts/verify.mjs',
    'scripts/catalog.json','scripts/online.mjs','scripts/sources.lock.json','scripts/connect.mjs','scripts/packages.mjs','scripts/plan.mjs','scripts/audit.mjs','scripts/chat.mjs','scripts/discovery.mjs','scripts/manual-references.mjs']
  const missing=files.filter(file=>!lstatSync(join(dir,file),{throwIfNoEntry:false})?.isFile())
  const status=missing.length?'incomplete or linked files, review before repair':'expected files present, contents not verified'
  return {agent,target:dir,status:status+' · do not overwrite',missing}
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url) {
  const [agent,root]=process.argv.slice(2)
  try {
    if (!root) throw Error('Usage: node preview.mjs codex|claude|copilot <project-folder>')
    console.log('Preview only. No files written.',preview(resolve(root),agent))
  } catch(e) { console.error(e.message); process.exitCode=2 }
}
