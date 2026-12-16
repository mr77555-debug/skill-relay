import {readFileSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {catalog} from './scripts/verify.mjs'
const read=name=>readFileSync(new URL(name,import.meta.url),'utf8').replaceAll('\r\n','\n')
function part(name,expose){
 const source=read('scripts/'+name+'.mjs').split(/^if\s*\(process\.argv/m)[0].replace(/^import .+$/gm,'').replace(/^export /gm,'')
 if(/process\.|import\.meta|<\/script|fetch\(|localStorage|\brequire\(/i.test(source))throw Error(name)
 return 'const {'+expose+'}=(()=>{\n'+source+'\nreturn {'+expose+'}})()\n'
}
const script=["'use strict'\n",'const catalog='+JSON.stringify(catalog)+'\n',
 part('packages','context,constraints,planGoal,resolveWorkflow'),
 part('relay','match'),part('manual-references','searchReferences,catalogQuery'),
 part('plan','recommendPlan'),read('offline-ui.js')].join(';\n')
if(/<\/script/i.test(script))throw Error('Invalid script boundary')
const hash=createHash('sha256').update(script).digest('base64')
const html=read('offline-template.html').replace('SCRIPT_HASH',hash).replace('SCRIPT_DATA',()=>script)
writeFileSync(new URL('skill-relay.html',import.meta.url),html)
console.log(Buffer.byteLength(html),createHash('sha256').update(html).digest('hex'))
