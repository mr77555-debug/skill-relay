import {lstatSync, mkdirSync, readFileSync, realpathSync, writeFileSync} from 'node:fs'
import {join, resolve} from 'node:path'
import {fileURLToPath, pathToFileURL} from 'node:url'
import {inspectInstallation, checkFolder} from './check-install.mjs'

const paths={codex:'.agents',claude:'.claude',copilot:'.github'}
export async function install(source,agent,project,apply=false){
 if(!Object.hasOwn(paths,agent)||!project||!source||typeof apply!=='boolean')throw Error('Invalid installation options.')
 const root=resolve(source)
 if(!lstatSync(root).isDirectory()||!lstatSync(join(root,'scripts')).isDirectory())throw Error('Choose a regular release folder with a scripts directory.')
 // Keep exactly the bytes checked, even if the source changes later.
 const snapshot=new Map()
 const report=await inspectInstallation(path=>{
  const file=join(root,path)
  const stat=lstatSync(file)
  if(!stat.isFile()||stat.size>1024*1024)throw Error()
  const data=readFileSync(file)
  snapshot.set(path,data)
  return data
 })
 if(!report.version)throw Error('Release verification failed. Run check-install.mjs on the source for details.')
 if(!lstatSync(project).isDirectory())throw Error('Choose an existing project directory.')
 const base=realpathSync(project)
 const target=join(base,paths[agent],'skills','skill-relay')
 const result={agent,target,version:report.version,files:snapshot.size}
 let dir=base
 for(const part of [paths[agent],'skills']){
  dir=join(dir,part)
  if(apply&&!lstatSync(dir,{throwIfNoEntry:false}))mkdirSync(dir)
  const stat=lstatSync(dir,{throwIfNoEntry:false})
  if(stat&&(!stat.isDirectory()||stat.isSymbolicLink()||realpathSync(dir)!==dir))throw Error('Linked or conflicting project path.')
 }
 if(lstatSync(target,{throwIfNoEntry:false}))throw Error('Destination already exists. No overwrite.')
 if(!apply)return {...result,status:'preview'}
 mkdirSync(target)
 mkdirSync(join(target,'scripts'))
 // Write the entry point last so an interrupted copy cannot advertise a partial skill.
 const order=[...snapshot.keys()].filter(p=>p!=='SKILL.md').concat('SKILL.md')
 for(const path of order)writeFileSync(join(target,path),snapshot.get(path),{flag:'wx'})
 if((await checkFolder(target)).version!==report.version)throw Error('Destination verification failed. Inspect the new directory before use.')
 return {...result,status:'installed and verified'}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 try{
  const [agent,project,...options]=process.argv.slice(2)
  const apply=options[0]==='--apply'
  if(apply)options.shift()
  if(!agent||!project||(options.length&&(options.length!==2||options[0]!=='--source'||!options[1]||options[1].startsWith('--')))||project.startsWith('--'))
   throw Error('Usage: node install-project.mjs codex|claude|copilot "<project>" [--apply] [--source "<extracted ZIP>"]')
  console.log(JSON.stringify(await install(options[1]??fileURLToPath(new URL('.',import.meta.url)),agent,project,apply),null,2))
 }catch(error){console.error(error.message);process.exitCode=1}
}
