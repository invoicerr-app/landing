// Turns the `lhci upload --target=filesystem` output into a Markdown table for the job summary and
// the pull request comment. Informative: it never fails on a score.
import fs from 'node:fs'
import path from 'node:path'

const dir = '.lighthouseci'
const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'manifest.json'), 'utf8'))
const pct = (v) => (v == null ? 'n/a' : String(Math.round(v * 100)))

const rows = manifest.map((entry) => {
  const s = entry.summary
  const page = new URL(entry.url).pathname
  return `| \`${page}\` | ${pct(s.performance)} | ${pct(s.accessibility)} | ${pct(s['best-practices'])} | ${pct(s.seo)} |`
})

fs.writeFileSync(
  path.join(dir, 'comment.md'),
  [
    '<!-- lighthouse-ci-comment -->',
    '### Lighthouse CI',
    '',
    'Prerendered build served by `vite preview`, one run per page, Lighthouse defaults (mobile emulation). Informative only.',
    '',
    '| Page | Performance | Accessibility | Best Practices | SEO |',
    '| --- | --- | --- | --- | --- |',
    ...rows,
    '',
    'Full reports: the `lighthouse-report` artifact on this run.',
    '',
  ].join('\n'),
)
