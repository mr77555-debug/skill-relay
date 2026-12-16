import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {runInNewContext} from 'node:vm'
import {recommendPlan} from './scripts/plan.mjs'
const html=readFileSync(new URL('skill-relay.html',import.meta.url),'utf8').replaceAll('\r\n','\n')
const script=html.match(/<script>([\s\S]+)<\/script>/)[1]
assert.ok(html.includes("script-src 'sha256-"+createHash('sha256').update(script).digest('base64')+"'"))
assert.ok(html.includes("default-src 'none'"))
assert.doesNotMatch(script,/localStorage|sessionStorage|innerHTML|fetch\(|XMLHttpRequest|WebSocket|sendBeacon|document\.cookie/)
const logic=script.split('const el=id=>document.getElementById')[0]
const plan=runInNewContext(logic+'\nrecommendPlan',{}, {timeout:1500})
for(const en of [false,true]){
 for(const q of ['쇼핑몰 시작 디자인 제외','매출 보고서','재고 관리','회의 안건','start an online store','Inventory management','Sales report','Meeting agenda','쇼핑몰 시작과 재고 관리','결제 오류 문구','Excel PDF','unknown','<img src=x>']){
  assert.equal(JSON.stringify(plan(q,en)),JSON.stringify(recommendPlan(q,en)))
 }
}
console.log('26 offline plan comparisons and embedded script integrity passed')
