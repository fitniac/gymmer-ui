/**
 * The two small sizes carry no letter-spacing.
 *
 * Tailwind v4 applies `--text-<size>--letter-spacing` to every element that
 * uses the size. At 0.22em / 0.2em (drawn for uppercase labels) that spaced
 * out every line of words at 10–11px in the consumer — the build-25 TestFlight
 * review's "wide second lines". Labels name their own tracking where they are
 * drawn; a default here would put it back on every sentence at once.
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'

const css = readFileSync(join(import.meta.dirname, '..', 'app/assets/css/gymmer.css'), 'utf8')

const tracking = size => css.match(new RegExp(`--text-${size}--letter-spacing:\\s*([^;]+);`))?.[1].trim()

test('text-2xs and text-xs set letter-spacing to normal', () => {
  assert.equal(tracking('2xs'), 'normal')
  assert.equal(tracking('xs'), 'normal')
})

test('the reader finds a value that is there (positive control)', () => {
  assert.equal(tracking('h3'), '-0.01em')
})
