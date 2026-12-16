import { inflateRawSync } from 'node:zlib'
import { describe, expect, it } from 'vitest'
import { columnName, toCsv, toXlsx } from './table-export'
import { crc32 } from './zip'

// Читает zip через центральный каталог и распаковывает каждый файл.
function unzip(bytes: Uint8Array) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  const end = bytes.length - 22
  expect(view.getUint32(end, true)).toBe(0x06054b50)
  const count = view.getUint16(end + 10, true)
  let at = view.getUint32(end + 16, true)
  const files: Record<string, string> = {}
  for (let i = 0; i < count; i++) {
    expect(view.getUint32(at, true)).toBe(0x02014b50)
    const crc = view.getUint32(at + 16, true)
    const compressed = view.getUint32(at + 20, true)
    const size = view.getUint32(at + 24, true)
    const nameLength = view.getUint16(at + 28, true)
    const local = view.getUint32(at + 42, true)
    const name = new TextDecoder().decode(bytes.subarray(at + 46, at + 46 + nameLength))
    const start = local + 30 + view.getUint16(local + 26, true)
    const data = inflateRawSync(bytes.subarray(start, start + compressed))
    expect(data.length).toBe(size)
    expect(crc32(data)).toBe(crc)
    files[name] = data.toString('utf8')
    at += 46 + nameLength
  }
  return files
}

describe('экспорт таблиц', () => {
  it('имена колонок как в Excel', () => {
    expect([0, 25, 26, 51, 52, 701, 702].map(columnName)).toEqual(['A', 'Z', 'AA', 'AZ', 'BA', 'ZZ', 'AAA'])
  })

  it('CRC32 совпадает с эталоном', () => {
    expect(crc32(new TextEncoder().encode('123456789'))).toBe(0xcbf43926)
  })

  it('CSV: BOM, кавычки и переносы', async () => {
    const text = await toCsv([
      ['Номер', 'Ном'],
      ['10101', 'Касса, "нақд"\nсатри нав'],
    ]).text()
    expect(text).toBe('Номер,Ном\r\n10101,"Касса, ""нақд""\nсатри нав"\r\n')
  })

  it('XLSX: правильный zip, экранирование, числа и автофильтр', async () => {
    const blob = await toXlsx([
      {
        name: 'Қарзӣ',
        table: [
          ['Номер', 'Уровень', 'Ном'],
          ['10101', 2, 'A & B <c> "d"\u0001'],
        ],
        widths: [10, 8, 40],
      },
      { name: 'Буҷетӣ', table: [['Рақам'], ['1']] },
    ])
    const files = unzip(new Uint8Array(await blob.arrayBuffer()))
    expect(Object.keys(files)).toContain('xl/worksheets/sheet1.xml')
    const sheet = files['xl/worksheets/sheet1.xml']!
    expect(sheet).toContain('<t xml:space="preserve">A &amp; B &lt;c&gt; &quot;d&quot;</t>')
    expect(sheet).toContain('<c><v>2</v></c>')
    expect(sheet).toContain('<autoFilter ref="A1:C2"/>')
    expect(files['xl/workbook.xml']).toContain('name="Қарзӣ"')
    expect(files['xl/workbook.xml']).toContain('<sheet name="Буҷетӣ" sheetId="2" r:id="rId2"/>')
    expect(files['xl/worksheets/sheet2.xml']).toContain('<autoFilter ref="A1:A2"/>')
    expect(files['xl/_rels/workbook.xml.rels']).toContain('Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles"')
  })
})
