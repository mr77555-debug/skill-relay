import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {planLink,recommendPlan} from './scripts/plan.mjs'

const root='https://skill-relay-online-v03.kisikisi89.chatgpt.site/'
const cases=[
 ['쇼핑몰 시작 디자인 제외','start an online store without design','store:xlsx,webapp-testing'],
 ['재고 관리 PDF 없이','inventory without PDF','inventory:xlsx,docx~'],
 ['웹 서비스 출시 브라우저 자동화 없이','website launch without browser automation','site:frontend-design,webapp-testing'],
 ['투자 유치 발표 자료 제외','pitch deck without slides','pitch:xlsx,docx'],
 ['매출 보고서 문서 작성 제외','sales report without write a brief','report:xlsx,pptx'],
 ['회의 운영 녹음 전사 없이','meeting workflow without transcription','meeting:notion-meeting-intelligence,docx'],
 ['에이전트 도구 제작 도구 연동 제외','agent tooling without mcp integration','agent:skill-creator']
]
for(const [ko,en,hash] of cases){
 assert.equal(planLink(recommendPlan(ko)),root+'?lang=ko#plan1='+hash)
 assert.equal(planLink(recommendPlan(en,true),true),root+'en#plan1='+hash)
}
const plan=recommendPlan('매출 보고서 결제 연동 엑셀')
assert.equal(planLink(plan),root+'?lang=ko#plan1=report!:xlsx')
for(const dirty of [null,{...plan,id:'x?url=private'}, {...plan,items:[{name:'private'}]},{...plan,items:[]},{...plan,items:[...plan.items,...plan.items]}])assert.equal(planLink(dirty),null)
const cli=(args,input='')=>JSON.parse(execFileSync(process.execPath,['scripts/plan.mjs',...args],{input,encoding:'utf8'}))
assert.ok(!('reviewUrl' in cli(['쇼핑몰 시작'])))
assert.equal(cli(['--link','회사 로고 만들기']).reviewUrl,null)
for(const args of [['--en','--link','-'],['--link','--en','-']]){
 const r=cli(args,'sales report in plain English confidential-example-89')
 assert.ok(r.manualReferences.length)
 assert.equal(r.reviewUrl,root+'en#plan1=report:xlsx,docx,pptx')
 assert.ok(!JSON.stringify(r).includes('confidential-example-89'))
}
console.log('14 workflow links, local defaults, private input, unsupported tasks and catalog boundaries passed')
