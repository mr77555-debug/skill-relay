import assert from 'node:assert/strict'
import {recommendPlan} from './scripts/plan.mjs'
const cases=[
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
