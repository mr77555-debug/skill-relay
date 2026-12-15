import assert from 'node:assert/strict'
import {match} from './scripts/relay.mjs'
for(const [input,want] of [['엑셀 주문서 정리','xlsx'],['analyze PDF','pdf'],['CI failure','gh-fix-ci'],['스킬 만들기','skill-creator'],['social',undefined],['',undefined]])assert.equal(match(input)[0]?.name,want)
assert.equal(match('엑셀 pdf').length,2)
console.log('7 checks passed')