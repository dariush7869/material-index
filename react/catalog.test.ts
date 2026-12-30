import { test } from 'node:test'
import assert from 'node:assert/strict'
import type { ProductId } from './catalog.ts'
import { products, categories, isSortOrder, selectProducts, toggleSaved } from './catalog.ts'

test('featured view preserves all six entries in source order', () => {
  assert.deepEqual(selectProducts().map(p => p.id), products.map(p => p.id))
})
test('all three category filters expose only matching products', () => {
  for (const category of categories.slice(1)) {
    const result = selectProducts({ category })
    assert.equal(result.length, 2)
    assert.ok(result.every(p => p.type === category))
  }
})
test('search is case-insensitive, trimmed and includes product identifiers and materials', () => {
  assert.deepEqual(selectProducts({ query: ' STAINLESS ' }).map(p => p.id), ['MI-04'])
  assert.deepEqual(selectProducts({ query: 'mi-06' }).map(p => p.id), ['MI-06'])
  assert.equal(selectProducts({ query: 'not-a-real-material' }).length, 0)
})
test('both sort orders work without mutating source order', () => {
  const names = products.map(p => p.name)
  const sorted = [...names].sort((a, b) => a.localeCompare(b))
  assert.deepEqual(selectProducts({ sort: 'az' }).map(p => p.name), sorted)
  assert.deepEqual(selectProducts({ sort: 'za' }).map(p => p.name), [...sorted].reverse())
  assert.deepEqual(products.map(p => p.name), names)
})
test('shortlist toggles return new sets and preserve previous state', () => {
  const original = new Set<ProductId>()
  const next = toggleSaved(original, 'MI-01')
  assert.equal(original.size, 0)
  assert.equal(next.size, 1)
  assert.deepEqual(selectProducts({ savedOnly: true, saved: next }).map(p => p.id), ['MI-01'])
  assert.equal(toggleSaved(next, 'MI-01').size, 0)
  assert.equal(next.size, 1)
})
test('category, query, sorting and shortlist can be combined', () => {
  const saved = new Set<ProductId>(['MI-01', 'MI-03', 'MI-04'])
  assert.deepEqual(selectProducts({ category: 'Flat products', query: 'steel', sort: 'za', savedOnly: true, saved }).map(p => p.id), ['MI-04', 'MI-03'])
  assert.equal(selectProducts({ category: 'Sections', savedOnly: true, saved }).length, 0)
})

test('sort control accepts only known ordering values', () => {
  for (const value of ['featured', 'az', 'za']) assert.ok(isSortOrder(value))
  for (const value of ['', 'unknown', 'AZ']) assert.equal(isSortOrder(value), false)
})
