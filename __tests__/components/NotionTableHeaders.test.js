/** @jest-environment node */

import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import patchTableHeaders from '@/lib/build/notionTableHeadersLoader'

const buildDir = path.dirname(require.resolve('react-notion-x'))
const entry = fs.readFileSync(path.join(buildDir, 'index.js'), 'utf8')
const bundleName = entry.match(/from "\.\/(src-[^"]+\.js)"/)[1]
const source = fs.readFileSync(path.join(buildDir, bundleName), 'utf8')
const root = path.resolve(__dirname, '../..')
let fixtureDir

const recordMap = (columnHeader, rowHeader, nested = false) => {
  const table = {
    id: 'table', type: 'table', content: ['r1', 'r2'],
    format: {
      table_block_column_header: columnHeader,
      table_block_row_header: rowHeader,
      table_block_column_order: ['name', 'value'],
      table_block_column_format: { value: { width: 180, color: 'blue' } }
    }
  }
  const blocks = [
    table,
    { id: 'r1', type: 'table_row', parent_id: 'table', properties: { name: [['Name']], value: [['Value']] } },
    { id: 'r2', type: 'table_row', parent_id: 'table', properties: { name: [['A', [['b']]]], value: [['Docs', [['a', 'https://example.com/docs']]]] } }
  ]
  return {
    block: Object.fromEntries(blocks.map(block => [block.id, {
      value: nested ? { role: 'reader', value: block } : block
    }])),
    collection: {}, collection_view: {}, collection_query: {}, signed_urls: {}
  }
}

beforeAll(() => {
  // Keep package resolution real, with all imports resolving from this repo.
  // Only the temporary bundle is patched; installed dependencies stay intact.
  fs.mkdirSync(path.join(root, '.tmp'), { recursive: true })
  fixtureDir = fs.mkdtempSync(path.join(root, '.tmp/table-headers-'))
  fs.writeFileSync(path.join(fixtureDir, 'package.json'), '{"type":"module"}')
  fs.writeFileSync(path.join(fixtureDir, 'index.js'), entry)
  fs.writeFileSync(path.join(fixtureDir, bundleName), patchTableHeaders(source))
})

afterAll(() => {
  if (fixtureDir) fs.rmSync(fixtureDir, { recursive: true, force: true })
})

function render(data) {
  const script = `
    import React from 'react'
    import { renderToStaticMarkup } from 'react-dom/server'
    import { NotionRenderer } from ${JSON.stringify(pathToFileURL(path.join(fixtureDir, 'index.js')).href)}
    process.stdout.write(renderToStaticMarkup(React.createElement(NotionRenderer, {
      recordMap: ${JSON.stringify(data)}, blockId: 'table'
    })))
  `
  return execFileSync(process.execPath, ['--input-type=module', '-e', script], {
    cwd: root, encoding: 'utf8', windowsHide: true
  })
}

describe('Notion simple table header semantics', () => {
  it.each([
    [false, false, 0, 0, 4],
    [true, false, 2, 0, 2],
    [false, true, 0, 2, 2],
    [true, true, 2, 1, 1]
  ])('renders column=%s and row=%s headers in initial HTML', (col, row, cols, rows, data) => {
    const html = render(recordMap(col, row))
    expect((html.match(/<th scope="col"/g) || []).length).toBe(cols)
    expect((html.match(/<th scope="row"/g) || []).length).toBe(rows)
    expect((html.match(/<td\b/g) || []).length).toBe(data)
    expect(html).not.toMatch(/<td[^>]*\bscope=/)
    expect(html).toContain('<tbody><tr')
    expect(html).toContain('<b>A</b>')
    expect(html).toContain('href="https://example.com/docs"')
    expect(html).toContain('width:180px')
    expect(html).toContain('notion-blue')
  })

  it('supports wrapped Notion records and leaves empty cells empty', () => {
    const data = recordMap(true, false, true)
    delete data.block.r2.value.value.properties.value
    const html = render(data)
    expect((html.match(/<th scope="col"/g) || []).length).toBe(2)
    expect((html.match(/<td\b/g) || []).length).toBe(2)
  })

  it('does not invent headers when Notion has no header flags', () => {
    const data = recordMap(undefined, undefined)
    expect(render(data)).not.toContain('<th')
  })

  it('requires review when the upstream table renderer changes', () => {
    expect(() => patchTableHeaders('export default {}')).toThrow(/renderer changed/)
    expect(() => patchTableHeaders(patchTableHeaders(source))).toThrow(/cells changed/)
  })
})
