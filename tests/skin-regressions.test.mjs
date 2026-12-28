// SPDX-License-Identifier: MIT

import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

import { contrast } from './helpers/contrast.mjs'

for (const name of ['nous-girl-light', 'nous-girl-dark']) {
  const source = await readFile(new URL(`../skins/${name}.yaml`, import.meta.url), 'utf8')
  const yaml = source.replaceAll('\r\n', '\n')

  // Hermes prints the logo starting at 95 columns. Each box-drawing
  // character, block or space in this wordmark occupies one cell in Rich.
  test(`${name} banner logo fits six rows within 95 columns`, () => {
    const block = yaml.match(/^banner_logo: \|\n((?:  .+\n?)+)/m)?.[1]
    assert.ok(block, 'missing banner_logo')
    const rows = block.trimEnd().split('\n')
    assert.equal(rows.length, 6)
    for (const [index, row] of rows.entries()) {
      const text = row.match(/^  \[(?:bold )?#[\da-f]{6}\]([ ═║╔╗╚╝█]+)\[\/\]$/i)?.[1]
      assert.ok(text?.trim(), `invalid logo row ${index + 1}`)
      assert.ok(text.length <= 95, `row ${index + 1} spans ${text.length} columns`)
    }
  })

  test(`${name} selected completion metadata meets 4.5:1 contrast`, () => {
    const block = yaml.match(/^colors:\n((?:  .*\n?)+)/m)?.[1]
    assert.ok(block, 'missing colors')
    const colors = Object.fromEntries([...block.matchAll(/^  (\w+): "(#[\da-f]{6})"/gim)]
      .map(([, key, value]) => [key, value]))
    // Hermes inherits the selected row background unless metadata overrides it.
    const background = colors.completion_menu_meta_current_bg ?? colors.completion_menu_current_bg
    assert.ok(colors.ui_label && background, 'missing completion colors')
    const ratio = contrast(colors.ui_label, background)
    assert.ok(ratio >= 4.5, `ui_label contrast is ${ratio.toFixed(2)}:1`)
  })
}
