import assert from 'node:assert/strict'
import {mkdtempSync,rmSync,mkdirSync,writeFileSync,readdirSync,symlinkSync,existsSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {execFileSync,spawnSync} from 'node:child_process'
import {install} from './install-project.mjs'
import {checkFolder} from './check-install.mjs'
const root=mkdtempSync(join(tmpdir(),'relay project '))
const source=process.argv[2]||'.'
const cli=(...args)=>JSON.parse(execFileSync(process.execPath,['install-project.mjs',...args,'--source',source]))
try{
 const project=join(root,'작업 공간')
 mkdirSync(project)
 assert.equal(cli('codex',project).status,'preview')
 assert.deepEqual(readdirSync(project),[])
 assert.equal(spawnSync(process.execPath,['install-project.mjs','codex',project,'--aply']).status,1)
 await assert.rejects(install(source,'other',project,true))
 const outside=join(root,'outside')
 mkdirSync(outside)
 symlinkSync(outside,join(root,'.agents'),process.platform==='win32'?'junction':'dir')
 await assert.rejects(install(source,'codex',root,true),/Linked/)
 assert.deepEqual(readdirSync(outside),[])
 for(const [agent,dir] of Object.entries({codex:'.agents',claude:'.claude',copilot:'.github'})){
  const {target,version}=cli(agent,project,'--apply')
  assert.equal(target,join(project,dir,'skills','skill-relay'))
  assert.equal((await checkFolder(target)).version,version)
  await assert.rejects(install(source,agent,project,true),/already exists/)
  writeFileSync(join(target,'unrelated.txt'),'private')
  const copy=await install(target,agent,outside,true)
  assert.ok(!existsSync(join(copy.target,'unrelated.txt')))
  writeFileSync(join(target,'scripts/chat.mjs'),'throw Error("changed")')
  const untouched=join(root,agent)
  mkdirSync(untouched)
  await assert.rejects(install(target,agent,untouched,true),/verification failed/)
  assert.deepEqual(readdirSync(untouched),[])
 }
}finally{rmSync(root,{recursive:true,force:true})}
console.log('Three agents, preview, verification, link, extra file, tamper and overwrite checks passed')
