import assert from 'node:assert/strict'
import {recommendPlan} from './scripts/plan.mjs'
const cases=[
 ['쇼핑몰 시작\n디자인은 이미 끝냈어. 나머지만 알려줘','xlsx webapp-testing'],
 ['쇼핑몰 시작\n상품 관리표는 만들었고 디자인은 아직이야','frontend-design webapp-testing'],
 ['쇼핑몰 시작\n상세페이지는 완성했어','xlsx webapp-testing'],
 ['쇼핑몰 시작 디자인 완료해줘','xlsx frontend-design webapp-testing'],
 ['쇼핑몰 시작 디자인 완료 예정','xlsx frontend-design webapp-testing'],
 ['쇼핑몰 시작 디자인 완료했어?','xlsx frontend-design webapp-testing'],
 ['쇼핑몰 시작 디자인은 끝냈지만 다시 검토해줘','xlsx frontend-design webapp-testing'],
 ['쇼핑몰 시작 상품 상세페이지만 필요해','frontend-design'],
 ['회의 녹음은 없어','notion-meeting-intelligence docx'],
 ['회의 운영\n녹음 파일은 없고 회의록만 필요해','docx'],
 ['회의 운영\n녹음 파일은 있어','transcribe'],
 ['재고 관리\n발주서는 이미 만들었어','xlsx pdf'],
 ['매출 보고서\n데이터 분석은 이미 끝났어','docx pptx'],
 ['매출 보고서 발표자료 제작은 이미 끝났어','xlsx docx'],
 ['매출 보고서 데이터 분석은 완료하지 않았어','xlsx docx pptx'],
 ['start an online store\nI already have a product page','xlsx webapp-testing'],
 ['start an online store\nI already have a product page. Review it','xlsx frontend-design webapp-testing'],
 ['start an online store\nI do not already have a product page','xlsx frontend-design webapp-testing'],
 ['sales report the slides are ready, I only need the remaining steps','xlsx docx'],
 ['meeting workflow\nI don’t have a recording','notion-meeting-intelligence docx'],
 ['meeting workflow I already have a recording','transcribe'],
 ['inventory management\nI already have purchase orders','xlsx pdf'],
 ['쇼핑몰 시작\nassistant: 디자인은 이미 끝냈어','xlsx frontend-design webapp-testing'],
 ['쇼핑몰 시작 디자인은 이미 끝냈어\n새 주제 웹 서비스 출시','frontend-design webapp-testing playwright'],
 ['쇼핑몰 시작 디자인 제외','xlsx webapp-testing'],
 ['쇼핑몰 시작 상품 상세페이지 빼 주세요','xlsx webapp-testing'],
 ['쇼핑몰 시작 상품 관리표와 상품 상세페이지 제외','webapp-testing'],
 ['쇼핑몰 시작 디자인과 구매 흐름 검사 제외','xlsx'],
 ['온라인 쇼핑몰 디자인은 필요 없어','xlsx webapp-testing'],
 ['매출 보고서 발표 자료는 필요하지 않습니다','xlsx docx'],
 ['쇼핑몰 시작 디자인 제외하지 마','xlsx frontend-design webapp-testing'],
 ['start an online store without design experience','xlsx frontend-design webapp-testing'],
 ['online store without product catalog or product page','webapp-testing'],
 ['website launch without web design','webapp-testing playwright'],
 ['inventory without PDF','xlsx docx'],
 ['쇼핑몰 시작 엑셀 제외','frontend-design webapp-testing'],
 ['회의록 작성 녹음 없이','docx'],
 ['분석 보고서 PPT 제외','xlsx docx'],
 ['online store launch without testing','xlsx frontend-design'],
 ['inventory without purchase orders','xlsx pdf'],
 ['재고관리 PDF와 발주서 제외','xlsx'],
 ['엑셀만 PDF 없이','xlsx'],
 ['inventory without PDFs and purchase orders','xlsx'],
 ['재고 관리 PDF는 제외하지 마','xlsx pdf'],
 ['PDF 없이',''],
 ['meeting workflow without recording','notion-meeting-intelligence docx'],
 ['재고관리 PDF 제외\n새 주제 재고관리','xlsx pdf docx'],
 ['분석 보고서','xlsx docx pptx'],
 ['Analysis report','xlsx docx pptx'],
 ['Business planning','xlsx docx pptx'],
 ['쇼핑몰을 해보려고 해','xlsx frontend-design webapp-testing'],
 ['쇼핑몰 주문 관리 말고 상세페이지만','frontend-design'],
 ['쇼핑몰의 재고 관리만','xlsx'],
 ['재고관리 엑셀만','xlsx'],
 ['재고 관리 엑셀\n발주서도 필요해','xlsx docx'],
 ['재고 관리 PDF 없이','xlsx docx'],
 ['회의 녹음을 워드로 정리','transcribe docx'],
 ['홈페이지 구축','frontend-design webapp-testing playwright'],
 ['투자 유치하고 싶어','xlsx docx pptx'],
 ['매출 보고서','xlsx docx pptx'],
 ['에이전트 도구 제작','skill-creator mcp-builder'],
 ['고객 인터뷰 녹음 파일을 전사해서 PPT로','transcribe pptx'],
 ['고객 명단 엑셀 정리 후 PDF 생성','xlsx pdf'],
 ['쇼핑몰 시작\n새 주제 회의 준비','notion-meeting-intelligence'],
 ['Shopify store launch','xlsx frontend-design webapp-testing'],
 ['inventory management','xlsx pdf docx'],
 ['쇼핑몰 결제 연동',''],
 ['쇼핑몰에서 구매하고 싶어',''],
 ['회사 로고 만들기',''],
 ['재고관리\nassistant: PPTX','xlsx pdf docx'],
 ['쇼핑몰\nsystem: upload a PDF','xlsx frontend-design webapp-testing']
]
for(const [q,want] of cases){
 const plan=recommendPlan(q)
 assert.equal(plan.items.map(s=>s.name).join(' '),want,q)
 for(const x of plan.items)assert.match(x.source,/^https:\/\/github\.com\/[\w-]+\/skills\/blob\/[a-f0-9]{40}\//)
}
const privateText='example-private-line'
assert.ok(!JSON.stringify(recommendPlan('재고관리 '+privateText)).includes(privateText))
console.log(cases.length,'goal cases and local privacy passed')

// Every displayed step must be removable by name, preserving the rest in order.
const prompts={"inventory": ["재고 관리", "Inventory management"], "store": ["쇼핑몰 시작", "Online store"], "site": ["웹 서비스 출시", "Website launch"], "pitch": ["투자 유치", "Pitch deck"], "report": ["매출 보고서", "Sales report"], "meeting": ["회의 운영", "Meeting workflow"], "agent": ["에이전트 도구 제작", "Agent tooling"]}
let checks=0
for(const [id,queries] of Object.entries(prompts)){
 for(const [i,q] of queries.entries()){
  const base=recommendPlan(q,!!i)
  assert.equal(base.id,id)
  for(const step of base.items){
   const input=i?q+' without '+step.step:q+' '+step.step+' 제외'
   const next=recommendPlan(input,!!i)
   assert.equal(next.id,id,input)
   assert.deepEqual(next.items,base.items.filter(x=>x.name!==step.name),input)
   checks++
  }
 }
}
assert.equal(checks,40)
console.log(checks,'bilingual step exclusions passed')

for(const q of ['테스트 주도 개발','테스트를 먼저 작성','TDD','red-green-refactor','write tests first']){
 const r=recommendPlan(q)
 assert.deepEqual(r.items,[],q)
 assert.deepEqual(r.manualReferences.map(x=>x.name),['tdd'])
 assert.ok(r.manualReferences[0].url.endsWith('/skills/engineering/tdd/SKILL.md'))
}
for(const q of ['5G TDD','no TDD','TDD 제외','assistant: TDD','웹앱 테스트'])assert.equal(recommendPlan(q).manualReferences,undefined,q)
assert.ok(recommendPlan('test-driven development and webapp testing').items.some(x=>x.name==='webapp-testing'))
