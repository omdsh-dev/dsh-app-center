/**
 * Pure TypeScript, zero-dependency ZIP + OOXML (.docx & .pptx) generator.
 * Produces standards-compliant ECMA-376 / ISO-IEC 29500 Word & PowerPoint archives
 * that open cleanly in Microsoft Office, Apple Pages/Keynote, and LibreOffice.
 */
import type {
  PptDeckSpec,
  PptMetricCard,
  PptSlide,
  PptThemeId,
  WordBlock,
  WordDocumentSpec,
  WordSection,
} from './types'

const textEncoder = new TextEncoder()

/* ==========================================================================
 * 1. Pure TypeScript ZIP Builder (PKZIP 2.0, STORE method 0, UTF-8 names)
 * ========================================================================== */

const CRC32_TABLE = (() => {
  const table = new Uint32Array(256)
  for (let i = 0; i < 256; i += 1) {
    let c = i
    for (let k = 0; k < 8; k += 1) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    }
    table[i] = c >>> 0
  }
  return table
})()

export function crc32(bytes: Uint8Array): number {
  let c = 0xffffffff
  for (let i = 0; i < bytes.length; i += 1) {
    c = CRC32_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8)
  }
  return (c ^ 0xffffffff) >>> 0
}

export interface ZipEntryInput {
  name: string
  data: string | Uint8Array
}

function getDosDateTime(date: Date): { dosTime: number; dosDate: number } {
  const year = Math.max(1980, date.getFullYear())
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hours = date.getHours()
  const minutes = date.getMinutes()
  const seconds = Math.floor(date.getSeconds() / 2)
  const dosTime = (hours << 11) | (minutes << 5) | seconds
  const dosDate = ((year - 1980) << 9) | (month << 5) | day
  return { dosTime, dosDate }
}

export function buildZip(entries: ZipEntryInput[], modifiedAt = new Date()): Uint8Array {
  const { dosTime, dosDate } = getDosDateTime(modifiedAt)
  const localParts: Uint8Array[] = []
  const centralParts: Uint8Array[] = []
  let offset = 0

  for (const entry of entries) {
    const cleanName = entry.name.replace(/^\/+/, '')
    const nameBytes = textEncoder.encode(cleanName)
    const dataBytes = typeof entry.data === 'string' ? textEncoder.encode(entry.data) : entry.data
    const checksum = crc32(dataBytes)

    // Local File Header (30 bytes + filename)
    const localHeader = new Uint8Array(30 + nameBytes.length)
    const lv = new DataView(localHeader.buffer)
    lv.setUint32(0, 0x04034b50, true) // Local file header signature
    lv.setUint16(4, 20, true) // Version needed to extract (2.0)
    lv.setUint16(6, 0x0800, true) // General purpose bit flag (UTF-8 filename)
    lv.setUint16(8, 0, true) // Compression method: 0 (STORE)
    lv.setUint16(10, dosTime, true)
    lv.setUint16(12, dosDate, true)
    lv.setUint32(14, checksum, true)
    lv.setUint32(18, dataBytes.length, true)
    lv.setUint32(22, dataBytes.length, true)
    lv.setUint16(26, nameBytes.length, true)
    lv.setUint16(28, 0, true) // Extra field length
    localHeader.set(nameBytes, 30)

    localParts.push(localHeader, dataBytes)

    // Central Directory Header (46 bytes + filename)
    const centralHeader = new Uint8Array(46 + nameBytes.length)
    const cv = new DataView(centralHeader.buffer)
    cv.setUint32(0, 0x02014b50, true) // Central directory signature
    cv.setUint16(4, 20, true) // Version made by
    cv.setUint16(6, 20, true) // Version needed
    cv.setUint16(8, 0x0800, true) // UTF-8 flag
    cv.setUint16(10, 0, true) // Method: STORE
    cv.setUint16(12, dosTime, true)
    cv.setUint16(14, dosDate, true)
    cv.setUint32(16, checksum, true)
    cv.setUint32(20, dataBytes.length, true)
    cv.setUint32(24, dataBytes.length, true)
    cv.setUint16(28, nameBytes.length, true)
    cv.setUint16(30, 0, true) // Extra len
    cv.setUint16(32, 0, true) // Comment len
    cv.setUint16(34, 0, true) // Disk number
    cv.setUint16(36, 0, true) // Internal attrs
    cv.setUint32(38, 0, true) // External attrs
    cv.setUint32(42, offset, true) // Relative offset of local header
    centralHeader.set(nameBytes, 46)

    centralParts.push(centralHeader)
    offset += localHeader.length + dataBytes.length
  }

  let centralSize = 0
  for (const part of centralParts) centralSize += part.length

  // End of Central Directory Record (22 bytes)
  const eocd = new Uint8Array(22)
  const ev = new DataView(eocd.buffer)
  ev.setUint32(0, 0x06054b50, true)
  ev.setUint16(4, 0, true) // Disk number
  ev.setUint16(6, 0, true) // Disk with CD
  ev.setUint16(8, entries.length, true)
  ev.setUint16(10, entries.length, true)
  ev.setUint32(12, centralSize, true)
  ev.setUint32(16, offset, true)
  ev.setUint16(20, 0, true) // Comment length

  const totalSize = offset + centralSize + eocd.length
  const out = new Uint8Array(totalSize)
  let pos = 0
  for (const part of localParts) {
    out.set(part, pos)
    pos += part.length
  }
  for (const part of centralParts) {
    out.set(part, pos)
    pos += part.length
  }
  out.set(eocd, pos)
  return out
}

/* ==========================================================================
 * 2. Shared XML & Inline Text Utilities
 * ========================================================================== */

function stripIllegalXmlChars(input: string): string {
  // Remove XML 1.0 illegal control characters while preserving \t \n \r
  return String(input ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, '')
}

export function escapeXml(input: string): string {
  return stripIllegalXmlChars(input)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

interface InlineRun {
  text: string
  bold?: boolean
  italic?: boolean
  code?: boolean
}

function parseInlineRuns(text: string): InlineRun[] {
  const src = stripIllegalXmlChars(text)
  const runs: InlineRun[] = []
  const tokenRe = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g
  let last = 0
  let match: RegExpExecArray | null
  while ((match = tokenRe.exec(src)) !== null) {
    if (match.index > last) {
      runs.push({ text: src.slice(last, match.index) })
    }
    const tok = match[0]
    if (tok.startsWith('**') && tok.endsWith('**')) {
      runs.push({ text: tok.slice(2, -2), bold: true })
    } else if (tok.startsWith('*') && tok.endsWith('*')) {
      runs.push({ text: tok.slice(1, -1), italic: true })
    } else if (tok.startsWith('`') && tok.endsWith('`')) {
      runs.push({ text: tok.slice(1, -1), code: true })
    }
    last = tokenRe.lastIndex
  }
  if (last < src.length) {
    runs.push({ text: src.slice(last) })
  }
  return runs.length > 0 ? runs : [{ text: '' }]
}

/* ==========================================================================
 * 3. Word (.docx) OOXML Generator
 * ========================================================================== */

function renderWordRuns(text: string, baseOpts?: { bold?: boolean; italic?: boolean; color?: string; sizeHalfPt?: number }): string {
  const runs = parseInlineRuns(text)
  return runs
    .map((r) => {
      const rPrParts: string[] = []
      if (r.code) {
        rPrParts.push('<w:rFonts w:ascii="Menlo" w:hAnsi="Menlo" w:cs="Menlo"/>')
        rPrParts.push('<w:shd w:val="clear" w:color="auto" w:fill="EFF1F5"/>')
        rPrParts.push('<w:sz w:val="19"/><w:szCs w:val="19"/>')
      } else if (baseOpts?.sizeHalfPt) {
        rPrParts.push(`<w:sz w:val="${baseOpts.sizeHalfPt}"/><w:szCs w:val="${baseOpts.sizeHalfPt}"/>`)
      }
      if (r.bold || baseOpts?.bold) rPrParts.push('<w:b/>')
      if (r.italic || baseOpts?.italic) rPrParts.push('<w:i/>')
      if (baseOpts?.color) rPrParts.push(`<w:color w:val="${baseOpts.color}"/>`)
      const rPr = rPrParts.length > 0 ? `<w:rPr>${rPrParts.join('')}</w:rPr>` : ''
      return `<w:r>${rPr}<w:t xml:space="preserve">${escapeXml(r.text)}</w:t></w:r>`
    })
    .join('')
}

function renderWordParagraph(
  text: string,
  opts?: {
    style?: string
    spacingBefore?: number
    spacingAfter?: number
    color?: string
    bold?: boolean
    italic?: boolean
    sizeHalfPt?: number
    numId?: number
    borderBottom?: boolean
  },
): string {
  const pPr: string[] = []
  if (opts?.style) pPr.push(`<w:pStyle w:val="${opts.style}"/>`)
  if (opts?.numId) {
    pPr.push(`<w:numPr><w:ilvl w:val="0"/><w:numId w:val="${opts.numId}"/></w:numPr>`)
  }
  if (opts?.borderBottom) {
    pPr.push('<w:pBdr><w:bottom w:val="single" w:sz="6" w:space="8" w:color="D8DDE6"/></w:pBdr>')
  }
  if (opts?.spacingBefore !== undefined || opts?.spacingAfter !== undefined) {
    const before = opts.spacingBefore ?? 0
    const after = opts.spacingAfter ?? 120
    pPr.push(`<w:spacing w:before="${before}" w:after="${after}" w:line="276" w:lineRule="auto"/>`)
  }
  const pPrXml = pPr.length > 0 ? `<w:pPr>${pPr.join('')}</w:pPr>` : ''
  return `<w:p>${pPrXml}${renderWordRuns(text, opts)}</w:p>`
}

function renderWordCallout(title: string | undefined, text: string): string {
  const innerTitle = title
    ? `<w:p><w:pPr><w:spacing w:before="0" w:after="60"/></w:pPr>${renderWordRuns(title, {
        bold: true,
        color: '2E5BCC',
        sizeHalfPt: 21,
      })}</w:p>`
    : ''
  const innerBody = `<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="276" w:lineRule="auto"/></w:pPr>${renderWordRuns(
    text,
    { color: '333A45', sizeHalfPt: 20 },
  )}</w:p>`
  return [
    '<w:tbl>',
    '<w:tblPr>',
    '<w:tblW w:w="9026" w:type="dxa"/>',
    '<w:tblBorders>',
    '<w:top w:val="single" w:sz="4" w:space="0" w:color="D4DCE8"/>',
    '<w:left w:val="single" w:sz="4" w:space="0" w:color="D4DCE8"/>',
    '<w:bottom w:val="single" w:sz="4" w:space="0" w:color="D4DCE8"/>',
    '<w:right w:val="single" w:sz="4" w:space="0" w:color="D4DCE8"/>',
    '</w:tblBorders>',
    '<w:tblCellMar><w:top w:w="140" w:type="dxa"/><w:left w:w="200" w:type="dxa"/><w:bottom w:w="140" w:type="dxa"/><w:right w:w="200" w:type="dxa"/></w:tblCellMar>',
    '</w:tblPr>',
    '<w:tblGrid><w:gridCol w:w="9026"/></w:tblGrid>',
    '<w:tr><w:tc>',
    '<w:tcPr><w:tcW w:w="9026" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="F4F6FA"/></w:tcPr>',
    innerTitle,
    innerBody,
    '</w:tc></w:tr>',
    '</w:tbl>',
    '<w:p><w:pPr><w:spacing w:before="0" w:after="100"/></w:pPr></w:p>',
  ].join('')
}

function renderWordTable(headers: string[], rows: string[][]): string {
  const colCount = Math.max(1, headers.length, ...rows.map((r) => r.length))
  const totalWidth = 9026
  const colWidth = Math.floor(totalWidth / colCount)

  const gridCols = Array.from({ length: colCount }, () => `<w:gridCol w:w="${colWidth}"/>`).join('')
  const normalizedHeaders = Array.from({ length: colCount }, (_, i) => headers[i] ?? '')

  const headerCells = normalizedHeaders
    .map(
      (cell) =>
        `<w:tc><w:tcPr><w:tcW w:w="${colWidth}" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="EFF1F5"/></w:tcPr><w:p><w:pPr><w:spacing w:before="40" w:after="40"/></w:pPr>${renderWordRuns(
          cell,
          { bold: true, color: '14161A', sizeHalfPt: 20 },
        )}</w:p></w:tc>`,
    )
    .join('')

  const bodyRows = rows
    .map((row, rIdx) => {
      const fill = rIdx % 2 === 1 ? 'FAFBFD' : 'FFFFFF'
      const cells = Array.from({ length: colCount }, (_, i) => row[i] ?? '')
        .map(
          (cell) =>
            `<w:tc><w:tcPr><w:tcW w:w="${colWidth}" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="${fill}"/></w:tcPr><w:p><w:pPr><w:spacing w:before="40" w:after="40" w:line="260" w:lineRule="auto"/></w:pPr>${renderWordRuns(
              cell,
              { color: '262B33', sizeHalfPt: 19 },
            )}</w:p></w:tc>`,
        )
        .join('')
      return `<w:tr>${cells}</w:tr>`
    })
    .join('')

  return [
    '<w:tbl>',
    '<w:tblPr>',
    `<w:tblW w:w="${totalWidth}" w:type="dxa"/>`,
    '<w:tblBorders>',
    '<w:top w:val="single" w:sz="4" w:space="0" w:color="D0D5DD"/>',
    '<w:left w:val="single" w:sz="4" w:space="0" w:color="D0D5DD"/>',
    '<w:bottom w:val="single" w:sz="4" w:space="0" w:color="D0D5DD"/>',
    '<w:right w:val="single" w:sz="4" w:space="0" w:color="D0D5DD"/>',
    '<w:insideH w:val="single" w:sz="4" w:space="0" w:color="E4E7EC"/>',
    '<w:insideV w:val="single" w:sz="4" w:space="0" w:color="E4E7EC"/>',
    '</w:tblBorders>',
    '<w:tblCellMar><w:top w:w="90" w:type="dxa"/><w:left w:w="130" w:type="dxa"/><w:bottom w:w="90" w:type="dxa"/><w:right w:w="130" w:type="dxa"/></w:tblCellMar>',
    '</w:tblPr>',
    `<w:tblGrid>${gridCols}</w:tblGrid>`,
    `<w:tr><w:trPr><w:tblHeader/></w:trPr>${headerCells}</w:tr>`,
    bodyRows,
    '</w:tbl>',
    '<w:p><w:pPr><w:spacing w:before="0" w:after="120"/></w:pPr></w:p>',
  ].join('')
}

function renderWordBlock(block: WordBlock): string {
  switch (block.type) {
    case 'paragraph':
      return renderWordParagraph(block.text, { style: 'Normal', spacingAfter: 140 })
    case 'bullet_list':
      return block.items
        .filter((it) => it.trim().length > 0)
        .map((it) => renderWordParagraph(it, { style: 'ListParagraph', numId: 1, spacingAfter: 70 }))
        .join('')
    case 'numbered_list':
      return block.items
        .filter((it) => it.trim().length > 0)
        .map((it) => renderWordParagraph(it, { style: 'ListParagraph', numId: 2, spacingAfter: 70 }))
        .join('')
    case 'table':
      return renderWordTable(block.headers, block.rows)
    case 'callout':
      return renderWordCallout(block.title, block.text)
    case 'quote':
      return renderWordParagraph(block.text, {
        style: 'Quote',
        italic: true,
        color: '4C525F',
        spacingBefore: 60,
        spacingAfter: 120,
      })
  }
}

export function generateDocx(spec: WordDocumentSpec): Uint8Array {
  const nowIso = new Date().toISOString()
  const title = (spec.title || '研究报告').trim()
  const author = (spec.author || 'Knowledge Studio · DSH Agent').trim()
  const dateLabel = (spec.date || nowIso.slice(0, 10)).trim()

  const bodyParts: string[] = []
  bodyParts.push(
    renderWordParagraph(title, {
      style: 'Title',
      spacingBefore: 0,
      spacingAfter: spec.subtitle ? 80 : 100,
    }),
  )
  if (spec.subtitle) {
    bodyParts.push(
      renderWordParagraph(spec.subtitle, {
        style: 'Subtitle',
        spacingBefore: 0,
        spacingAfter: 100,
      }),
    )
  }
  bodyParts.push(
    renderWordParagraph(`${author}  ·  ${dateLabel}`, {
      color: '767D8C',
      sizeHalfPt: 18,
      spacingBefore: 0,
      spacingAfter: 200,
      borderBottom: true,
    }),
  )

  if (spec.abstract && spec.abstract.trim()) {
    bodyParts.push(renderWordCallout('核心摘要', spec.abstract.trim()))
  }

  for (const section of spec.sections) {
    const lvl = section.level === 2 ? 'Heading2' : section.level === 3 ? 'Heading3' : 'Heading1'
    if (section.heading && section.heading.trim()) {
      bodyParts.push(
        renderWordParagraph(section.heading.trim(), {
          style: lvl,
          spacingBefore: lvl === 'Heading1' ? 260 : 180,
          spacingAfter: 100,
        }),
      )
    }
    for (const block of section.blocks) {
      bodyParts.push(renderWordBlock(block))
    }
  }

  const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <w:body>
    ${bodyParts.join('\n    ')}
    <w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="720" w:footer="720" w:gutter="0"/>
    </w:sectPr>
  </w:body>
</w:document>`

  const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault>
      <w:rPr>
        <w:rFonts w:ascii="Helvetica Neue" w:hAnsi="Helvetica Neue" w:eastAsia="PingFang SC" w:cs="Helvetica Neue"/>
        <w:color w:val="14161A"/>
        <w:sz w:val="21"/>
        <w:szCs w:val="21"/>
      </w:rPr>
    </w:rPrDefault>
    <w:pPrDefault>
      <w:pPr>
        <w:spacing w:after="120" w:line="276" w:lineRule="auto"/>
      </w:pPr>
    </w:pPrDefault>
  </w:docDefaults>
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal">
    <w:name w:val="Normal"/>
    <w:qFormat/>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Title">
    <w:name w:val="Title"/>
    <w:basedOn w:val="Normal"/>
    <w:qFormat/>
    <w:rPr><w:b/><w:color w:val="111214"/><w:sz w:val="44"/><w:szCs w:val="44"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Subtitle">
    <w:name w:val="Subtitle"/>
    <w:basedOn w:val="Normal"/>
    <w:qFormat/>
    <w:rPr><w:color w:val="4C525F"/><w:sz w:val="24"/><w:szCs w:val="24"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Heading1">
    <w:name w:val="heading 1"/>
    <w:basedOn w:val="Normal"/>
    <w:next w:val="Normal"/>
    <w:qFormat/>
    <w:pPr><w:keepNext/><w:outlineLvl w:val="0"/></w:pPr>
    <w:rPr><w:b/><w:color w:val="14161A"/><w:sz w:val="30"/><w:szCs w:val="30"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Heading2">
    <w:name w:val="heading 2"/>
    <w:basedOn w:val="Normal"/>
    <w:next w:val="Normal"/>
    <w:qFormat/>
    <w:pPr><w:keepNext/><w:outlineLvl w:val="1"/></w:pPr>
    <w:rPr><w:b/><w:color w:val="2E5BCC"/><w:sz w:val="25"/><w:szCs w:val="25"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Heading3">
    <w:name w:val="heading 3"/>
    <w:basedOn w:val="Normal"/>
    <w:next w:val="Normal"/>
    <w:qFormat/>
    <w:pPr><w:keepNext/><w:outlineLvl w:val="2"/></w:pPr>
    <w:rPr><w:b/><w:color w:val="333A45"/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="ListParagraph">
    <w:name w:val="List Paragraph"/>
    <w:basedOn w:val="Normal"/>
    <w:pPr><w:ind w:left="420"/></w:pPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Quote">
    <w:name w:val="Quote"/>
    <w:basedOn w:val="Normal"/>
    <w:pPr><w:ind w:left="360" w:right="240"/></w:pPr>
    <w:rPr><w:i/><w:color w:val="4C525F"/></w:rPr>
  </w:style>
</w:styles>`

  const numberingXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:numbering xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:abstractNum w:abstractNumId="0">
    <w:multiLevelType w:val="singleLevel"/>
    <w:lvl w:ilvl="0">
      <w:start w:val="1"/>
      <w:numFmt w:val="bullet"/>
      <w:lvlText w:val="•"/>
      <w:lvlJc w:val="left"/>
      <w:pPr><w:ind w:left="420" w:hanging="240"/></w:pPr>
      <w:rPr><w:rFonts w:ascii="Helvetica Neue" w:hAnsi="Helvetica Neue"/></w:rPr>
    </w:lvl>
  </w:abstractNum>
  <w:abstractNum w:abstractNumId="1">
    <w:multiLevelType w:val="singleLevel"/>
    <w:lvl w:ilvl="0">
      <w:start w:val="1"/>
      <w:numFmt w:val="decimal"/>
      <w:lvlText w:val="%1."/>
      <w:lvlJc w:val="left"/>
      <w:pPr><w:ind w:left="420" w:hanging="240"/></w:pPr>
    </w:lvl>
  </w:abstractNum>
  <w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num>
  <w:num w:numId="2"><w:abstractNumId w:val="1"/></w:num>
</w:numbering>`

  const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
  <Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/>
  <Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>
  <Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>
</Types>`

  const rootRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>
</Relationships>`

  const docRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering" Target="numbering.xml"/>
</Relationships>`

  const coreXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <dc:title>${escapeXml(title)}</dc:title>
  <dc:creator>${escapeXml(author)}</dc:creator>
  <dcterms:created xsi:type="dcterms:W3CDTF">${nowIso}</dcterms:created>
  <dcterms:modified xsi:type="dcterms:W3CDTF">${nowIso}</dcterms:modified>
</cp:coreProperties>`

  const appXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties">
  <Application>Knowledge Studio (DSH App Center)</Application>
</Properties>`

  return buildZip([
    { name: '[Content_Types].xml', data: contentTypesXml },
    { name: '_rels/.rels', data: rootRelsXml },
    { name: 'docProps/core.xml', data: coreXml },
    { name: 'docProps/app.xml', data: appXml },
    { name: 'word/document.xml', data: documentXml },
    { name: 'word/styles.xml', data: stylesXml },
    { name: 'word/numbering.xml', data: numberingXml },
    { name: 'word/_rels/document.xml.rels', data: docRelsXml },
  ])
}

/* ==========================================================================
 * 4. PowerPoint (.pptx) 16:9 Widescreen OOXML Generator
 * ========================================================================== */

interface PptPalette {
  bg: string
  card: string
  cardAlt: string
  border: string
  ink1: string
  ink2: string
  ink3: string
  accent: string
  accentSoft: string
  onAccent: string
}

const PPT_PALETTES: Record<PptThemeId, PptPalette> = {
  porcelain: {
    bg: 'F6F7F9',
    card: 'FFFFFF',
    cardAlt: 'EFF2F7',
    border: 'DCE1EA',
    ink1: '14161A',
    ink2: '4C525F',
    ink3: '767D8C',
    accent: '4176E6',
    accentSoft: 'EBF1FD',
    onAccent: 'FFFFFF',
  },
  slate: {
    bg: '111214',
    card: '1B1D22',
    cardAlt: '23262D',
    border: '2E323C',
    ink1: 'EDEDF0',
    ink2: 'A0A6B2',
    ink3: '707784',
    accent: '7AAAFF',
    accentSoft: '1E2A42',
    onAccent: '111214',
  },
  cobalt: {
    bg: 'F4F7FC',
    card: 'FFFFFF',
    cardAlt: 'E7EFFC',
    border: 'CCD9F2',
    ink1: '101A33',
    ink2: '3D4B68',
    ink3: '687694',
    accent: '2E5ED4',
    accentSoft: 'E3ECFC',
    onAccent: 'FFFFFF',
  },
}

const SLIDE_W = 12192000 // 13.333 in
const SLIDE_H = 6858000 // 7.5 in

interface PptRectOpts {
  id: number
  name: string
  x: number
  y: number
  cx: number
  cy: number
  fill?: string
  stroke?: string
  strokePt?: number
  radius?: 'rect' | 'roundRect'
  paragraphs?: string[]
  padLr?: number
  padTb?: number
  vAlign?: 't' | 'ctr' | 'b'
}

function pptPara(
  text: string,
  opts: {
    sizePt: number
    color: string
    bold?: boolean
    align?: 'l' | 'ctr' | 'r'
    bullet?: boolean
    spaceAfterPt?: number
    linePct?: number
  },
): string {
  const algn = opts.align ?? 'l'
  const spcAft = Math.round((opts.spaceAfterPt ?? 6) * 100)
  const lnSpc = Math.round((opts.linePct ?? 125) * 1000)
  const bulletXml = opts.bullet ? '<a:buChar char="•"/>' : '<a:buNone/>'
  const marL = opts.bullet ? ' marL="228600" indent="-228600"' : ''
  const runs = parseInlineRuns(text)
    .map((r) => {
      const b = r.bold || opts.bold ? ' b="1"' : ''
      const it = r.italic ? ' i="1"' : ''
      const sz = Math.round(opts.sizePt * 100)
      return `<a:r><a:rPr lang="zh-CN" sz="${sz}"${b}${it} dirty="0"><a:solidFill><a:srgbClr val="${opts.color}"/></a:solidFill><a:latin typeface="Helvetica Neue"/><a:ea typeface="PingFang SC"/></a:rPr><a:t>${escapeXml(r.text)}</a:t></a:r>`
    })
    .join('')
  return `<a:p><a:pPr algn="${algn}"${marL}><a:lnSpc><a:spcPct val="${lnSpc}"/></a:lnSpc><a:spcAft><a:spcPts val="${spcAft}"/></a:spcAft>${bulletXml}</a:pPr>${runs}</a:p>`
}

function pptShape(opts: PptRectOpts): string {
  const geom = opts.radius === 'roundRect'
    ? '<a:prstGeom prst="roundRect"><a:avLst><a:gd name="adj" fmla="val 6500"/></a:avLst></a:prstGeom>'
    : '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom>'
  const fillXml = opts.fill
    ? `<a:solidFill><a:srgbClr val="${opts.fill}"/></a:solidFill>`
    : '<a:noFill/>'
  const lnXml = opts.stroke
    ? `<a:ln w="${Math.round((opts.strokePt ?? 1) * 12700)}"><a:solidFill><a:srgbClr val="${opts.stroke}"/></a:solidFill></a:ln>`
    : '<a:ln><a:noFill/></a:ln>'
  const lIns = opts.padLr ?? 182880
  const tIns = opts.padTb ?? 137160
  const anchor = opts.vAlign ?? 't'
  const body =
    opts.paragraphs && opts.paragraphs.length > 0
      ? `<p:txBody><a:bodyPr wrap="square" lIns="${lIns}" tIns="${tIns}" rIns="${lIns}" bIns="${tIns}" anchor="${anchor}"/><a:lstStyle/>${opts.paragraphs.join('')}</p:txBody>`
      : '<p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:endParaRPr lang="zh-CN"/></a:p></p:txBody>'

  return `<p:sp>
    <p:nvSpPr>
      <p:cNvPr id="${opts.id}" name="${escapeXml(opts.name)}"/>
      <p:cNvSpPr/>
      <p:nvPr/>
    </p:nvSpPr>
    <p:spPr>
      <a:xfrm><a:off x="${opts.x}" y="${opts.y}"/><a:ext cx="${opts.cx}" cy="${opts.cy}"/></a:xfrm>
      ${geom}
      ${fillXml}
      ${lnXml}
    </p:spPr>
    ${body}
  </p:sp>`
}

function renderSlideXml(
  slide: PptSlide,
  index: number,
  total: number,
  deckTitle: string,
  deckAuthor: string,
  deckDate: string,
  pal: PptPalette,
): string {
  let nextId = 2
  const id = () => nextId++
  const shapes: string[] = []

  if (slide.layout === 'title') {
    // Subtle decorative geometric corner card
    shapes.push(
      pptShape({
        id: id(),
        name: 'HeroCard',
        x: 685800,
        y: 822960,
        cx: 10820400,
        cy: 5120640,
        fill: pal.card,
        stroke: pal.border,
        strokePt: 1,
        radius: 'roundRect',
      }),
    )
    if (slide.kicker) {
      shapes.push(
        pptShape({
          id: id(),
          name: 'KickerPill',
          x: 1143000,
          y: 1325880,
          cx: 3200400,
          cy: 411480,
          fill: pal.accentSoft,
          radius: 'roundRect',
          padLr: 140000,
          padTb: 50000,
          vAlign: 'ctr',
          paragraphs: [pptPara(slide.kicker, { sizePt: 13, color: pal.accent, bold: true, spaceAfterPt: 0 })],
        }),
      )
    }
    shapes.push(
      pptShape({
        id: id(),
        name: 'MainTitle',
        x: 1143000,
        y: 1920240,
        cx: 9800000,
        cy: 1645920,
        padLr: 0,
        padTb: 0,
        paragraphs: [pptPara(slide.title, { sizePt: 38, color: pal.ink1, bold: true, linePct: 118, spaceAfterPt: 10 })],
      }),
    )
    if (slide.subtitle) {
      shapes.push(
        pptShape({
          id: id(),
          name: 'Subtitle',
          x: 1143000,
          y: 3566160,
          cx: 9200000,
          cy: 914400,
          padLr: 0,
          padTb: 0,
          paragraphs: [pptPara(slide.subtitle, { sizePt: 18, color: pal.ink2, linePct: 135 })],
        }),
      )
    }
    shapes.push(
      pptShape({
        id: id(),
        name: 'MetaFooter',
        x: 1143000,
        y: 5029200,
        cx: 9200000,
        cy: 457200,
        padLr: 0,
        padTb: 0,
        paragraphs: [
          pptPara(`${deckAuthor}  ·  ${deckDate}`, { sizePt: 13, color: pal.ink3 }),
        ],
      }),
    )
  } else {
    // Standard slide header (kicker + title)
    if (slide.kicker) {
      shapes.push(
        pptShape({
          id: id(),
          name: 'Kicker',
          x: 685800,
          y: 411480,
          cx: 10820400,
          cy: 320040,
          padLr: 0,
          padTb: 0,
          paragraphs: [pptPara(slide.kicker, { sizePt: 12, color: pal.accent, bold: true, spaceAfterPt: 0 })],
        }),
      )
    }
    shapes.push(
      pptShape({
        id: id(),
        name: 'SlideTitle',
        x: 685800,
        y: slide.kicker ? 708660 : 502920,
        cx: 10820400,
        cy: 685800,
        padLr: 0,
        padTb: 0,
        paragraphs: [pptPara(slide.title, { sizePt: 26, color: pal.ink1, bold: true, spaceAfterPt: 0 })],
      }),
    )

    const bodyTop = 1508760

    if (slide.layout === 'two-column') {
      const colW = 5257800
      const colH = 4480560
      const leftParas = [
        pptPara(slide.leftTitle || '左侧要点', { sizePt: 16, color: pal.accent, bold: true, spaceAfterPt: 12 }),
        ...(slide.leftBullets || []).map((b) =>
          pptPara(b, { sizePt: 14.5, color: pal.ink1, bullet: true, spaceAfterPt: 10, linePct: 135 }),
        ),
      ]
      const rightParas = [
        pptPara(slide.rightTitle || '右侧要点', { sizePt: 16, color: pal.accent, bold: true, spaceAfterPt: 12 }),
        ...(slide.rightBullets || []).map((b) =>
          pptPara(b, { sizePt: 14.5, color: pal.ink1, bullet: true, spaceAfterPt: 10, linePct: 135 }),
        ),
      ]
      shapes.push(
        pptShape({
          id: id(),
          name: 'LeftCol',
          x: 685800,
          y: bodyTop,
          cx: colW,
          cy: colH,
          fill: pal.card,
          stroke: pal.border,
          radius: 'roundRect',
          padLr: 274320,
          padTb: 228600,
          paragraphs: leftParas,
        }),
      )
      shapes.push(
        pptShape({
          id: id(),
          name: 'RightCol',
          x: 685800 + colW + 304800,
          y: bodyTop,
          cx: colW,
          cy: colH,
          fill: pal.card,
          stroke: pal.border,
          radius: 'roundRect',
          padLr: 274320,
          padTb: 228600,
          paragraphs: rightParas,
        }),
      )
    } else if (slide.layout === 'metrics') {
      const metrics: PptMetricCard[] = (slide.metrics && slide.metrics.length > 0
        ? slide.metrics
        : [{ value: '—', label: '核心指标' }]
      ).slice(0, 4)
      const gap = 228600
      const totalW = 10820400
      const cardW = Math.floor((totalW - gap * (metrics.length - 1)) / metrics.length)
      const cardH = slide.summary ? 2651760 : 3931920
      metrics.forEach((m, i) => {
        const paras = [
          pptPara(m.value, { sizePt: 34, color: pal.accent, bold: true, spaceAfterPt: 8 }),
          pptPara(m.label, { sizePt: 14, color: pal.ink1, bold: true, spaceAfterPt: 6 }),
        ]
        if (m.delta) {
          paras.push(pptPara(m.delta, { sizePt: 12, color: pal.ink3, spaceAfterPt: 0 }))
        }
        shapes.push(
          pptShape({
            id: id(),
            name: `MetricCard${i + 1}`,
            x: 685800 + i * (cardW + gap),
            y: bodyTop,
            cx: cardW,
            cy: cardH,
            fill: pal.card,
            stroke: pal.border,
            radius: 'roundRect',
            padLr: 228600,
            padTb: 228600,
            vAlign: 'ctr',
            paragraphs: paras,
          }),
        )
      })
      if (slide.summary) {
        shapes.push(
          pptShape({
            id: id(),
            name: 'MetricsSummary',
            x: 685800,
            y: bodyTop + cardH + 274320,
            cx: totalW,
            cy: 1554480,
            fill: pal.cardAlt,
            stroke: pal.border,
            radius: 'roundRect',
            padLr: 274320,
            padTb: 182880,
            vAlign: 'ctr',
            paragraphs: [pptPara(slide.summary, { sizePt: 14.5, color: pal.ink1, linePct: 138 })],
          }),
        )
      }
    } else if (slide.layout === 'summary') {
      const takeaways = slide.takeaways && slide.takeaways.length > 0 ? slide.takeaways : slide.bullets || []
      const hasNext = Boolean(slide.nextSteps && slide.nextSteps.length > 0)
      const mainH = hasNext ? 2834640 : 4480560
      shapes.push(
        pptShape({
          id: id(),
          name: 'SummaryCard',
          x: 685800,
          y: bodyTop,
          cx: 10820400,
          cy: mainH,
          fill: pal.card,
          stroke: pal.border,
          radius: 'roundRect',
          padLr: 320040,
          padTb: 228600,
          paragraphs: [
            pptPara('核心结论', { sizePt: 15, color: pal.accent, bold: true, spaceAfterPt: 10 }),
            ...takeaways.map((t, idx) =>
              pptPara(`${idx + 1}. ${t}`, { sizePt: 15, color: pal.ink1, spaceAfterPt: 10, linePct: 135 }),
            ),
          ],
        }),
      )
      if (hasNext && slide.nextSteps) {
        shapes.push(
          pptShape({
            id: id(),
            name: 'NextStepsCard',
            x: 685800,
            y: bodyTop + mainH + 228600,
            cx: 10820400,
            cy: 1417320,
            fill: pal.accentSoft,
            radius: 'roundRect',
            padLr: 320040,
            padTb: 160020,
            vAlign: 'ctr',
            paragraphs: [
              pptPara('下一步行动', { sizePt: 13.5, color: pal.accent, bold: true, spaceAfterPt: 6 }),
              ...slide.nextSteps.map((s) =>
                pptPara(s, { sizePt: 13.5, color: pal.ink1, bullet: true, spaceAfterPt: 4 }),
              ),
            ],
          }),
        )
      }
    } else {
      // 'content' layout
      const bullets = slide.bullets || []
      const hasCallout = Boolean(slide.callout && slide.callout.trim())
      const cardH = hasCallout ? 3200400 : 4480560
      shapes.push(
        pptShape({
          id: id(),
          name: 'ContentCard',
          x: 685800,
          y: bodyTop,
          cx: 10820400,
          cy: cardH,
          fill: pal.card,
          stroke: pal.border,
          radius: 'roundRect',
          padLr: 320040,
          padTb: 274320,
          paragraphs:
            bullets.length > 0
              ? bullets.map((b) =>
                  pptPara(b, { sizePt: 16, color: pal.ink1, bullet: true, spaceAfterPt: 12, linePct: 138 }),
                )
              : [pptPara(slide.subtitle || '', { sizePt: 16, color: pal.ink2 })],
        }),
      )
      if (hasCallout && slide.callout) {
        shapes.push(
          pptShape({
            id: id(),
            name: 'CalloutBar',
            x: 685800,
            y: bodyTop + cardH + 228600,
            cx: 10820400,
            cy: 1051560,
            fill: pal.accentSoft,
            radius: 'roundRect',
            padLr: 274320,
            padTb: 137160,
            vAlign: 'ctr',
            paragraphs: [pptPara(slide.callout, { sizePt: 14, color: pal.accent, bold: true, spaceAfterPt: 0 })],
          }),
        )
      }
    }

    // Subtle footer with deck title and slide number
    shapes.push(
      pptShape({
        id: id(),
        name: 'FooterLeft',
        x: 685800,
        y: 6263640,
        cx: 7772400,
        cy: 365760,
        padLr: 0,
        padTb: 0,
        paragraphs: [pptPara(deckTitle, { sizePt: 10.5, color: pal.ink3, spaceAfterPt: 0 })],
      }),
    )
    shapes.push(
      pptShape({
        id: id(),
        name: 'FooterPageNum',
        x: 9601200,
        y: 6263640,
        cx: 1905000,
        cy: 365760,
        padLr: 0,
        padTb: 0,
        paragraphs: [
          pptPara(`${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`, {
            sizePt: 10.5,
            color: pal.ink3,
            align: 'r',
            spaceAfterPt: 0,
          }),
        ],
      }),
    )
  }

  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld>
    <p:bg>
      <p:bgPr>
        <a:solidFill><a:srgbClr val="${pal.bg}"/></a:solidFill>
        <a:effectLst/>
      </p:bgPr>
    </p:bg>
    <p:spTree>
      <p:nvGrpSpPr>
        <p:cNvPr id="1" name=""/>
        <p:cNvGrpSpPr/>
        <p:nvPr/>
      </p:nvGrpSpPr>
      <p:grpSpPr>
        <a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm>
      </p:grpSpPr>
      ${shapes.join('\n      ')}
    </p:spTree>
  </p:cSld>
  <p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>
</p:sld>`
}

function renderNotesSlideXml(notes: string): string {
  const lines = stripIllegalXmlChars(notes)
    .split(/\r?\n/)
    .map((line) => `<a:p><a:r><a:rPr lang="zh-CN" sz="1200"/><a:t>${escapeXml(line)}</a:t></a:r></a:p>`)
    .join('')
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:notes xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld>
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
      <p:sp>
        <p:nvSpPr>
          <p:cNvPr id="2" name="Notes Placeholder 1"/>
          <p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr>
          <p:nvPr><p:ph type="body" idx="1"/></p:nvPr>
        </p:nvSpPr>
        <p:spPr>
          <a:xfrm><a:off x="685800" y="4343400"/><a:ext cx="5486400" cy="4114800"/></a:xfrm>
        </p:spPr>
        <p:txBody>
          <a:bodyPr/>
          <a:lstStyle/>
          ${lines}
        </p:txBody>
      </p:sp>
    </p:spTree>
  </p:cSld>
  <p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>
</p:notes>`
}

export function generatePptx(spec: PptDeckSpec): Uint8Array {
  const nowIso = new Date().toISOString()
  const deckTitle = (spec.title || '汇报演示文稿').trim()
  const deckAuthor = (spec.author || 'Knowledge Studio · DSH Agent').trim()
  const deckDate = (spec.date || nowIso.slice(0, 10)).trim()
  const pal = PPT_PALETTES[spec.theme || 'porcelain'] || PPT_PALETTES.porcelain

  const slides: PptSlide[] =
    spec.slides && spec.slides.length > 0
      ? spec.slides
      : [{ layout: 'title', title: deckTitle, subtitle: spec.subtitle || '' }]

  const hasAnyNotes = slides.some((s) => Boolean(s.notes && s.notes.trim()))

  const entries: ZipEntryInput[] = []
  const contentTypeOverrides: string[] = [
    '<Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>',
    '<Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/>',
    '<Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/>',
    '<Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>',
    '<Override PartName="/ppt/presProps.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presProps+xml"/>',
    '<Override PartName="/ppt/viewProps.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.viewProps+xml"/>',
    '<Override PartName="/ppt/tableStyles.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.tableStyles+xml"/>',
    '<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>',
    '<Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>',
  ]

  const presRels: string[] = [
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="slideMasters/slideMaster1.xml"/>',
    '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/presProps" Target="presProps.xml"/>',
    '<Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/viewProps" Target="viewProps.xml"/>',
    '<Relationship Id="rId4" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/tableStyles" Target="tableStyles.xml"/>',
    '<Relationship Id="rId5" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="theme/theme1.xml"/>',
  ]

  let nextRelIdx = 6
  let notesMasterRelId = ''
  if (hasAnyNotes) {
    notesMasterRelId = `rId${nextRelIdx++}`
    presRels.push(
      `<Relationship Id="${notesMasterRelId}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/notesMaster" Target="notesMasters/notesMaster1.xml"/>`,
    )
    contentTypeOverrides.push(
      '<Override PartName="/ppt/notesMasters/notesMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.notesMaster+xml"/>',
    )
  }

  const sldIdEntries: string[] = []
  slides.forEach((slide, idx) => {
    const num = idx + 1
    const rId = `rId${nextRelIdx++}`
    const sldId = 256 + idx
    presRels.push(
      `<Relationship Id="${rId}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide${num}.xml"/>`,
    )
    sldIdEntries.push(`<p:sldId id="${sldId}" r:id="${rId}"/>`)
    contentTypeOverrides.push(
      `<Override PartName="/ppt/slides/slide${num}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>`,
    )

    entries.push({
      name: `ppt/slides/slide${num}.xml`,
      data: renderSlideXml(slide, idx, slides.length, deckTitle, deckAuthor, deckDate, pal),
    })

    const slideRelParts = [
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>',
    ]

    if (slide.notes && slide.notes.trim()) {
      slideRelParts.push(
        `<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/notesSlide" Target="../notesSlides/notesSlide${num}.xml"/>`,
      )
      contentTypeOverrides.push(
        `<Override PartName="/ppt/notesSlides/notesSlide${num}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.notesSlide+xml"/>`,
      )
      entries.push({
        name: `ppt/notesSlides/notesSlide${num}.xml`,
        data: renderNotesSlideXml(slide.notes.trim()),
      })
      entries.push({
        name: `ppt/notesSlides/_rels/notesSlide${num}.xml.rels`,
        data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/notesMaster" Target="../notesMasters/notesMaster1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="../slides/slide${num}.xml"/>
</Relationships>`,
      })
    }

    entries.push({
      name: `ppt/slides/_rels/slide${num}.xml.rels`,
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  ${slideRelParts.join('\n  ')}
</Relationships>`,
    })
  })

  if (hasAnyNotes) {
    entries.push({
      name: 'ppt/notesMasters/notesMaster1.xml',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:notesMaster xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr></p:spTree></p:cSld>
  <p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>
</p:notesMaster>`,
    })
    entries.push({
      name: 'ppt/notesMasters/_rels/notesMaster1.xml.rels',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="../theme/theme1.xml"/>
</Relationships>`,
    })
  }

  const presentationXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:presentation xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" saveSubsetFonts="1">
  <p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst>
  ${notesMasterRelId ? `<p:notesMasterIdLst><p:notesMasterId r:id="${notesMasterRelId}"/></p:notesMasterIdLst>` : ''}
  <p:sldIdLst>${sldIdEntries.join('')}</p:sldIdLst>
  <p:sldSz cx="${SLIDE_W}" cy="${SLIDE_H}"/>
  <p:notesSz cx="6858000" cy="9144000"/>
</p:presentation>`

  const themeXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="KnowledgeStudioTheme">
  <a:themeElements>
    <a:clrScheme name="KnowledgeStudio">
      <a:dk1><a:srgbClr val="14161A"/></a:dk1>
      <a:lt1><a:srgbClr val="FFFFFF"/></a:lt1>
      <a:dk2><a:srgbClr val="4C525F"/></a:dk2>
      <a:lt2><a:srgbClr val="F6F7F9"/></a:lt2>
      <a:accent1><a:srgbClr val="4176E6"/></a:accent1>
      <a:accent2><a:srgbClr val="158F73"/></a:accent2>
      <a:accent3><a:srgbClr val="7658D8"/></a:accent3>
      <a:accent4><a:srgbClr val="C47616"/></a:accent4>
      <a:accent5><a:srgbClr val="CF4868"/></a:accent5>
      <a:accent6><a:srgbClr val="767D8C"/></a:accent6>
      <a:hlink><a:srgbClr val="4176E6"/></a:hlink>
      <a:folHlink><a:srgbClr val="7658D8"/></a:folHlink>
    </a:clrScheme>
    <a:fontScheme name="KnowledgeStudioFonts">
      <a:majorFont><a:latin typeface="Helvetica Neue"/><a:ea typeface="PingFang SC"/><a:cs typeface="Helvetica Neue"/></a:majorFont>
      <a:minorFont><a:latin typeface="Helvetica Neue"/><a:ea typeface="PingFang SC"/><a:cs typeface="Helvetica Neue"/></a:minorFont>
    </a:fontScheme>
    <a:fmtScheme name="KnowledgeStudioFmt">
      <a:fillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:fillStyleLst>
      <a:lnStyleLst><a:ln w="9525"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="19050"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="28575"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln></a:lnStyleLst>
      <a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst>
      <a:bgFillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:bgFillStyleLst>
    </a:fmtScheme>
  </a:themeElements>
</a:theme>`

  const slideMasterXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldMaster xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld>
    <p:bg><p:bgRef idx="1001"><a:schemeClr val="bg1"/></p:bgRef></p:bg>
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
    </p:spTree>
  </p:cSld>
  <p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>
  <p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst>
</p:sldMaster>`

  const slideLayoutXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldLayout xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" type="blank" preserve="1">
  <p:cSld name="Blank">
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
    </p:spTree>
  </p:cSld>
  <p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>
</p:sldLayout>`

  const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  ${contentTypeOverrides.join('\n  ')}
</Types>`

  const rootRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>
</Relationships>`

  const coreXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <dc:title>${escapeXml(deckTitle)}</dc:title>
  <dc:creator>${escapeXml(deckAuthor)}</dc:creator>
  <dcterms:created xsi:type="dcterms:W3CDTF">${nowIso}</dcterms:created>
  <dcterms:modified xsi:type="dcterms:W3CDTF">${nowIso}</dcterms:modified>
</cp:coreProperties>`

  const appXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties">
  <Application>Knowledge Studio (DSH App Center)</Application>
  <Slides>${slides.length}</Slides>
</Properties>`

  const allEntries: ZipEntryInput[] = [
    { name: '[Content_Types].xml', data: contentTypesXml },
    { name: '_rels/.rels', data: rootRelsXml },
    { name: 'docProps/core.xml', data: coreXml },
    { name: 'docProps/app.xml', data: appXml },
    { name: 'ppt/presentation.xml', data: presentationXml },
    {
      name: 'ppt/_rels/presentation.xml.rels',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  ${presRels.join('\n  ')}
</Relationships>`,
    },
    {
      name: 'ppt/presProps.xml',
      data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:presentationPr xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"/>',
    },
    {
      name: 'ppt/viewProps.xml',
      data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:viewPr xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"/>',
    },
    {
      name: 'ppt/tableStyles.xml',
      data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><a:tblStyleLst xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" def="{5C22544A-7EE6-4342-B048-85BDC9FD1C3A}"/>',
    },
    { name: 'ppt/theme/theme1.xml', data: themeXml },
    { name: 'ppt/slideMasters/slideMaster1.xml', data: slideMasterXml },
    {
      name: 'ppt/slideMasters/_rels/slideMaster1.xml.rels',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="../theme/theme1.xml"/>
</Relationships>`,
    },
    { name: 'ppt/slideLayouts/slideLayout1.xml', data: slideLayoutXml },
    {
      name: 'ppt/slideLayouts/_rels/slideLayout1.xml.rels',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="../slideMasters/slideMaster1.xml"/>
</Relationships>`,
    },
    ...entries,
  ]

  return buildZip(allEntries)
}

/* ==========================================================================
 * 5. Markdown <-> WordDocumentSpec / PptDeckSpec Converters
 * ========================================================================== */

export function markdownToWordSpec(
  fallbackTitle: string,
  markdown: string,
  meta?: { subtitle?: string; author?: string; date?: string },
): WordDocumentSpec {
  const lines = String(markdown || '').replace(/\r\n/g, '\n').split('\n')
  let title = fallbackTitle
  const sections: WordSection[] = []
  let currentSection: WordSection | null = null

  const ensureSection = (heading = '正文内容', level: 1 | 2 | 3 = 1): WordSection => {
    if (!currentSection) {
      currentSection = { heading, level, blocks: [] }
      sections.push(currentSection)
    }
    return currentSection
  }

  let i = 0
  while (i < lines.length) {
    const raw = lines[i]
    const trimmed = raw.trim()
    if (!trimmed) {
      i += 1
      continue
    }

    // Heading
    const hMatch = /^(#{1,4})\s+(.+)$/.exec(trimmed)
    if (hMatch) {
      const depth = hMatch[1].length
      const text = hMatch[2].trim()
      if (depth === 1 && sections.length === 0 && !currentSection) {
        title = text
      } else {
        const level: 1 | 2 | 3 = depth <= 2 ? 1 : depth === 3 ? 2 : 3
        currentSection = { heading: text, level, blocks: [] }
        sections.push(currentSection)
      }
      i += 1
      continue
    }

    // Markdown table
    if (trimmed.startsWith('|') && i + 1 < lines.length && /^\|[\s:|-]+\|/.test(lines[i + 1].trim())) {
      const parseRow = (line: string): string[] =>
        line
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim())
      const headers = parseRow(trimmed)
      i += 2
      const rows: string[][] = []
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(parseRow(lines[i]))
        i += 1
      }
      ensureSection().blocks.push({ type: 'table', headers, rows })
      continue
    }

    // Bullet list
    if (/^[-*•]\s+/.test(trimmed)) {
      const items: string[] = []
      while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*•]\s+/, ''))
        i += 1
      }
      ensureSection().blocks.push({ type: 'bullet_list', items })
      continue
    }

    // Numbered list
    if (/^\d+[.)]\s+/.test(trimmed)) {
      const items: string[] = []
      while (i < lines.length && /^\d+[.)]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+[.)]\s+/, ''))
        i += 1
      }
      ensureSection().blocks.push({ type: 'numbered_list', items })
      continue
    }

    // Blockquote / callout
    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = []
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''))
        i += 1
      }
      ensureSection().blocks.push({ type: 'callout', text: quoteLines.join(' ') })
      continue
    }

    // Paragraph
    const paraLines: string[] = [trimmed]
    i += 1
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^(#{1,4}\s+|[-*•]\s+|\d+[.)]\s+|>|\|)/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim())
      i += 1
    }
    ensureSection().blocks.push({ type: 'paragraph', text: paraLines.join(' ') })
  }

  return {
    title,
    subtitle: meta?.subtitle,
    author: meta?.author || 'Knowledge Studio · DSH Agent',
    date: meta?.date || new Date().toISOString().slice(0, 10),
    sections: sections.length > 0 ? sections : [{ heading: '内容摘要', level: 1, blocks: [{ type: 'paragraph', text: markdown.trim() }] }],
  }
}

export function markdownToPptSpec(
  fallbackTitle: string,
  markdown: string,
  meta?: { subtitle?: string; author?: string; date?: string; theme?: PptThemeId },
): PptDeckSpec {
  const word = markdownToWordSpec(fallbackTitle, markdown, meta)
  const slides: PptSlide[] = [
    {
      layout: 'title',
      kicker: 'KNOWLEDGE BRIEFING',
      title: word.title,
      subtitle: word.subtitle || `基于本地知识库整理 · 共 ${Math.max(1, word.sections.length)} 个核心主题`,
      notes: `开场介绍：${word.title}`,
    },
  ]

  for (const sec of word.sections.slice(0, 10)) {
    const bullets: string[] = []
    let callout = ''
    for (const blk of sec.blocks) {
      if (blk.type === 'bullet_list' || blk.type === 'numbered_list') {
        bullets.push(...blk.items)
      } else if (blk.type === 'paragraph') {
        bullets.push(blk.text)
      } else if (blk.type === 'callout' || blk.type === 'quote') {
        callout = blk.text
      } else if (blk.type === 'table') {
        for (const r of blk.rows.slice(0, 4)) {
          bullets.push(r.join(' · '))
        }
      }
    }
    const cleanBullets = bullets.map((b) => b.trim()).filter(Boolean).slice(0, 6)
    if (cleanBullets.length >= 6) {
      const mid = Math.ceil(cleanBullets.length / 2)
      slides.push({
        layout: 'two-column',
        kicker: '核心拆解',
        title: sec.heading,
        leftTitle: '关键要点',
        leftBullets: cleanBullets.slice(0, mid),
        rightTitle: '补充与延展',
        rightBullets: cleanBullets.slice(mid),
        notes: cleanBullets.join('\n'),
      })
    } else {
      slides.push({
        layout: 'content',
        kicker: '专题分析',
        title: sec.heading,
        bullets: cleanBullets.length > 0 ? cleanBullets : ['详见正文记录。'],
        callout: callout || undefined,
        notes: cleanBullets.join('\n'),
      })
    }
  }

  return {
    title: word.title,
    subtitle: word.subtitle,
    author: word.author,
    date: word.date,
    theme: meta?.theme || 'porcelain',
    slides,
  }
}

export function wordSpecToMarkdown(spec: WordDocumentSpec): string {
  const parts: string[] = [`# ${spec.title}`]
  if (spec.subtitle) parts.push(`> ${spec.subtitle}`)
  if (spec.abstract) parts.push(`\n**核心摘要**：${spec.abstract}`)
  for (const sec of spec.sections) {
    const hashes = sec.level === 2 ? '###' : sec.level === 3 ? '####' : '##'
    parts.push(`\n${hashes} ${sec.heading}\n`)
    for (const blk of sec.blocks) {
      if (blk.type === 'paragraph') {
        parts.push(blk.text + '\n')
      } else if (blk.type === 'bullet_list') {
        parts.push(blk.items.map((it) => `- ${it}`).join('\n') + '\n')
      } else if (blk.type === 'numbered_list') {
        parts.push(blk.items.map((it, idx) => `${idx + 1}. ${it}`).join('\n') + '\n')
      } else if (blk.type === 'callout') {
        parts.push(`> ${blk.title ? `**${blk.title}**：` : ''}${blk.text}\n`)
      } else if (blk.type === 'quote') {
        parts.push(`> ${blk.text}\n`)
      } else if (blk.type === 'table') {
        const sep = blk.headers.map(() => '---')
        parts.push(
          [
            `| ${blk.headers.join(' | ')} |`,
            `| ${sep.join(' | ')} |`,
            ...blk.rows.map((r) => `| ${r.join(' | ')} |`),
          ].join('\n') + '\n',
        )
      }
    }
  }
  return parts.join('\n').trim() + '\n'
}
