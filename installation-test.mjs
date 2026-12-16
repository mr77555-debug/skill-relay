import assert from 'node:assert/strict'
import {mkdtempSync,mkdirSync,writeFileSync,readdirSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {preview} from './preview.mjs'
const root=mkdtempSync(join(tmpdir(),'relay-check-'))
let detected=0
try {
 for(const agent of ['codex','claude','copilot']){
  const {target,status}=preview(root,agent)
  assert.equal(status,'available')
  mkdirSync(target,{recursive:true})
  const files=['SKILL.md','LICENSE','scripts/relay.mjs','scripts/verify.mjs','scripts/catalog.json','scripts/online.mjs','scripts/sources.lock.json','scripts/connect.mjs','scripts/packages.mjs','scripts/plan.mjs','scripts/audit.mjs','scripts/chat.mjs','scripts/discovery.mjs','scripts/manual-references.mjs']
  for(const file of files){
   const before=readdirSync(target,{recursive:true})
   const state=preview(root,agent)
   assert.deepEqual(readdirSync(target,{recursive:true}),before)
   if(state.missing?.includes(file))detected++
   mkdirSync(join(target,'scripts'),{recursive:true})
   writeFileSync(join(target,file),'fixture')
  }
  if(!process.argv.includes('--baseline'))assert.deepEqual(preview(root,agent).missing,[])
 }
 console.log('Incomplete copies detected:',detected,'of 42')
 if(!process.argv.includes('--baseline'))assert.equal(detected,42)
} finally {rmSync(root,{recursive:true})}
