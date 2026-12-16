import {readFileSync,writeFileSync,mkdirSync,readdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {join,dirname,relative} from 'node:path'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'

const root=fileURLToPath(new URL('.',import.meta.url))
const bundle=join(root,'plugins','skill-relay')
const skill=join(bundle,'skills','skill-relay')
const files=['LICENSE','SKILL.md','scripts/catalog.json','scripts/sources.lock.json','scripts/verify.mjs','scripts/relay.mjs','scripts/online.mjs','scripts/connect.mjs','scripts/packages.mjs','scripts/plan.mjs','scripts/audit.mjs','scripts/chat.mjs','scripts/discovery.mjs','scripts/manual-references.mjs']
files.push('agents/openai.yaml')
const text=p=>readFileSync(p,'utf8').replaceAll('\r\n','\n')
const manifest=JSON.parse(text(join(bundle,'plugin.json')))
const claude=JSON.parse(text(join(root,'.claude-plugin/plugin.json')))
const ui=manifest.extensions['com.openai'].interface
const metadata=text(join(root,'agents/openai.yaml'))
assert.ok(metadata.includes('display_name: '+JSON.stringify(ui.displayName)))
assert.ok(metadata.includes('short_description: '+JSON.stringify(ui.shortDescription)))
const example=JSON.parse(metadata.match(/default_prompt: (".*")/)[1])
assert.ok(example.includes('$skill-relay'))
assert.equal(claude.version,manifest.version,'CLI hosts must report the same release')
assert.equal(claude.name,manifest.name)
const market=JSON.parse(text(join(root,'.agents/plugins/marketplace.json')))
assert.equal(market.plugins.length,1)
assert.equal(market.plugins[0].name,manifest.name)
assert.equal(market.plugins[0].policy.installation,'AVAILABLE')
assert.equal(market.plugins[0].source.path,'./plugins/skill-relay')
for(const name of files){
 const dest=join(skill,name), raw=text(join(root,name))
 const source=name==='LICENSE'?raw.trimEnd()+'\n':raw
 if(process.argv.includes('--sync')){
  mkdirSync(dirname(dest),{recursive:true})
  writeFileSync(dest,source)
 }
 assert.equal(text(dest),source,name+' differs from the repository root')
}
function inspect(dir){
 return readdirSync(dir,{withFileTypes:true}).flatMap(entry=>{
  assert.ok(entry.isDirectory()||entry.isFile())
  const p=join(dir,entry.name)
  return entry.isDirectory()?inspect(p):[relative(bundle,p).replaceAll('\\','/')]
 })
}
assert.deepEqual(inspect(bundle).sort(),['plugin.json',...files.map(f=>'skills/skill-relay/'+f)].sort())
for(const [query,name] of [['fix GitHub Actions CI','gh-fix-ci'],['파워포인트','pptx']]){
 const out=execFileSync(process.execPath,['scripts/relay.mjs',query],{cwd:skill,encoding:'utf8'})
 assert.ok(out.includes(name)&&out.includes('SHA-256'))
}
const store=['xlsx','frontend-design','webapp-testing']
const expected=[store,['xlsx','docx','pptx'],['gh-fix-ci'],store]
const prompts=[...ui.defaultPrompt,example]
assert.equal(prompts.length,expected.length)
for(const [i,prompt] of prompts.entries()){
 const out=execFileSync(process.execPath,['scripts/plan.mjs',prompt],{cwd:skill,encoding:'utf8'})
 assert.deepEqual(JSON.parse(out).items.map(x=>x.name),expected[i],prompt)
}
console.log('Plugin manifest, file parity, four starter prompts and offline queries passed')
