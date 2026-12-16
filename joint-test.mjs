import assert from 'node:assert/strict'
import {recommendPlan,planLink} from './scripts/plan.mjs'

const prompts=['쇼핑몰을 만들고 재고 관리도 하고 싶어','쇼핑몰 시작과 재고 관리','Launch an online store and manage inventory']
for(const text of prompts){
 const r=recommendPlan(text)
 assert.equal(r.id,'joint-store-inventory')
 assert.deepEqual(r.items.map(x=>x.name),['xlsx','frontend-design','webapp-testing','pdf','docx'])
 assert.deepEqual(r.items.map(x=>x.optional),[false,false,false,true,true])
 assert.equal(r.items[0].step,'상품 관리표 + 재고 수불표')
 assert.ok(r.limit.includes('ERP')&&r.limit.includes('결제'))
}
assert.equal(recommendPlan('재고 관리하고 쇼핑몰 시작').id,'joint-inventory-store')
assert.equal(recommendPlan('쇼핑몰의 재고 관리만').id,'inventory')
assert.equal(recommendPlan('inventory for my online store').id,'inventory')
assert.equal(recommendPlan('쇼핑몰 시작과 재고 관리 디자인 제외').items.some(x=>x.name==='frontend-design'),false)
assert.equal(recommendPlan('쇼핑몰 시작과 재고 관리 상품 관리표는 이미 만들었어').items.find(x=>x.name==='xlsx').step,'재고 수불표')
assert.equal(recommendPlan('쇼핑몰 시작과 재고 관리 재고 수불표 제외').items.find(x=>x.name==='xlsx').step,'상품 관리표')
assert.equal(recommendPlan('쇼핑몰 시작과 재고 관리 엑셀 제외').items.some(x=>x.name==='xlsx'),false)
assert.equal(recommendPlan(prompts[2]+' without product catalog',true).items.find(x=>x.name==='xlsx').step,'Inventory ledger')
assert.equal(recommendPlan(prompts[2]+' without Excel',true).items.some(x=>x.name==='xlsx'),false)
assert.equal(recommendPlan('sales report and meeting workflow').id,'joint-report-meeting')
for(const text of ['쇼핑몰 시작 또는 재고 관리','online store or inventory','sales report and inventory and meeting workflow','online store and inventory only','쇼핑몰 시작과 재고 관리 세금']){
 assert.ok(!recommendPlan(text).id?.startsWith('joint-'),text)
}

const url=planLink(recommendPlan(prompts[2]+' without product catalog private-987'))
assert.equal(url.split('#')[1],'plan1=joint-store-inventory-a:frontend-design,webapp-testing,xlsx,pdf~,docx~')
assert.equal(planLink({...recommendPlan(prompts[1]),id:'joint-store-secret'}),null)
console.log('Joint tasks, exclusions, link privacy and negative examples passed')
