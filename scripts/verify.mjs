import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { pathToFileURL } from 'node:url'

const load = file => JSON.parse(readFileSync(new URL(file, import.meta.url), 'utf8'))
const pins = load('./sources.lock.json')
export function validate(catalog, locks) {
  const names = new Set(catalog.map(s => s.name))
  if (names.size !== catalog.length || locks.length !== names.size || !names.size)
    throw Error('Invalid catalog size or duplicate names')
  return catalog.map(skill => {
    const pin = locks.find(p => p.name === skill.name)
    const found = /^https:\/\/github\.com\/(anthropics|openai)\/skills\/blob\/([a-f0-9]{40})\//.exec(pin?.url ?? '')
    if (!found || !/^[a-z0-9-]+$/.test(skill.name) || !/^[a-f0-9]{64}$/.test(pin.sha256))
      throw Error('Invalid source lock')
    const [,owner,commit] = found
    const subdir = owner === 'openai' ? 'skills/.curated/' : 'skills/'
    const expected = 'https://github.com/'+owner+'/skills/blob/main/'+subdir+skill.name+'/SKILL.md'
    if (skill.url !== expected || pin.url !== expected.replace('/main/', '/'+commit+'/'))
      throw Error('Unexpected source path')
    return {...skill, ...pin}
  })
}
export const catalog = validate(load('./catalog.json'), pins)
export function verify(name, bytes) {
  const pin = catalog.find(s => s.name === name)
  return Boolean(pin && pin.sha256 === createHash('sha256').update(bytes).digest('hex'))
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const [, , name, path] = process.argv
  if (!path || !catalog.some(s => s.name === name)) {
    console.error('Usage: node scripts/verify.mjs <catalog-name> <local-SKILL.md>')
    process.exitCode = 2
  } else {
    try {
      const same = verify(name, readFileSync(path))
      console.log(same ? 'MATCH: identical file bytes only. Review before use.' : 'MISMATCH: review the diff before use.')
      if (!same) process.exitCode = 1
    } catch {
      console.error('Cannot read the supplied file.')
      process.exitCode = 2
    }
  }
}
