#!/usr/bin/env node
/**
 * 结构自检：检查 SKILL.md 的 frontmatter、name 合法性、引用文件是否存在。
 * 用法：node scripts/validate.mjs
 */
import { existsSync, readFileSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const errors = []
const notes = []

function check(condition, message) {
  if (!condition) errors.push(message)
}

function read(relative) {
  return readFileSync(join(root, relative), 'utf8')
}

const SKILL = 'SKILL.md'
check(existsSync(join(root, SKILL)), `${SKILL} 不存在`)
if (errors.length === 0) {
  const raw = read(SKILL)
  check(!raw.includes('\r\n'), `${SKILL} 含 CRLF 换行，请转成 LF`)
  check(raw.startsWith('---\n'), `${SKILL} 必须以 --- 开头（YAML frontmatter）`)

  const closing = raw.indexOf('\n---\n', 4)
  check(closing > 0, `${SKILL} frontmatter 没有闭合的 ---`)
  const frontmatter = closing > 0 ? raw.slice(4, closing) : ''

  const nameMatch = frontmatter.match(/^name:\s*(.+)$/m)
  const descriptionMatch = frontmatter.match(/^description:\s*(.+)$/m)
  check(nameMatch, `${SKILL} 缺少 name`)
  check(descriptionMatch, `${SKILL} 缺少 description`)

  if (nameMatch) {
    const name = nameMatch[1].trim().replace(/^["']|["']$/g, '')
    check(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name), `技能名 "${name}" 必须是小写 kebab-case`)
    notes.push(`name = ${name}`)
  }
  if (descriptionMatch) {
    const description = descriptionMatch[1].trim()
    check(description.length >= 20, `${SKILL} 的 description 太短，至少 20 字`)
    notes.push(`description 长度 = ${description.length}`)
  }

  const body = closing > 0 ? raw.slice(closing + 5) : ''
  const referenced = new Set([...body.matchAll(/(?:^|[\s(`'"])((?:\.\/)?references\/[\w.-]+\.md)/g)].map(m => m[1].replace(/^\.\//, '')))
  for (const file of referenced) {
    check(existsSync(join(root, file)), `SKILL.md 引用了不存在的文件：${file}`)
    if (existsSync(join(root, file))) {
      check(statSync(join(root, file)).size > 200, `${file} 内容过短`)
    }
  }
  notes.push(`引用的参考文件 = ${referenced.size} 个`)
}

for (const file of ['README.md', 'LICENSE', 'references/chant.md', 'references/style-guide.md', 'references/lexicon.md', 'references/examples.md']) {
  check(existsSync(join(root, file)), `缺少文件：${file}`)
}

const corpus = join(root, 'references/corpus.md')
if (existsSync(corpus)) notes.push('corpus.md 存在：公开发布前请确认版权')

if (errors.length > 0) {
  console.error('✗ 校验失败：')
  for (const error of errors) console.error(`  - ${error}`)
  process.exit(1)
}

console.log('✓ 校验通过')
for (const note of notes) console.log(`  · ${note}`)
