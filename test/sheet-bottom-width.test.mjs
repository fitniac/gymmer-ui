/**
 * A bottom sheet is full width on a phone and a centred column from 768px.
 *
 * Until v0.7.8 the bottom sheet was `w-full max-w-none` at every width, so on
 * a 2000px desktop window the app's Train sheet spanned all of it (Igor,
 * 2026-12-05). The cap lives in the class string, which nothing renders here,
 * so this reads the source. Each assertion first checks the parse found the
 * class branch, so a reshaped template fails rather than passing vacuously.
 */
import { readFileSync } from 'node:fs'
import { strict as assert } from 'node:assert'
import test from 'node:test'

const shell = readFileSync(new URL('../app/components/GmSheetShell.vue', import.meta.url), 'utf8')
const bottom = shell.match(/isBottom \? '([^']+)'/)

test('the bottom-sheet class branch is found', () => {
  assert.ok(bottom, "no `isBottom ? '…'` class branch in GmSheetShell.vue — reshaped?")
})

test('a bottom sheet stays full width below the tab breakpoint', () => {
  const cls = bottom[1].split(/\s+/)
  assert.ok(cls.includes('w-full'), bottom[1])
  assert.ok(cls.includes('max-w-none'), bottom[1])
})

test('from the tab breakpoint a bottom sheet is capped and centred', () => {
  const cls = bottom[1].split(/\s+/)
  const cap = cls.find(c => c.startsWith('tab:max-w-['))
  assert.ok(cap, `no tab:max-w-[…] in "${bottom[1]}" — the sheet spans the whole window on a desktop`)
  assert.ok(cls.includes('mx-auto'), `no mx-auto in "${bottom[1]}" — a capped sheet would hug the left edge`)
  assert.ok(cls.includes('mt-auto'), `no mt-auto in "${bottom[1]}" — the sheet would leave the bottom edge`)
})
