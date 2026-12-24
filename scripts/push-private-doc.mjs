// Loads a JSON file from private/ into the digitalvalencia_private_docs table (never into git).
// Usage: SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... node scripts/push-private-doc.mjs backlinks private/backlinks/backlinks.json
import { readFile } from 'node:fs/promises'

const [slug, file] = process.argv.slice(2)
const { SUPABASE_URL: url, SUPABASE_SERVICE_ROLE_KEY: key } = process.env
if (!slug || !file || !url || !key) throw new Error('Needs <slug> <file.json>, SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY')

const data = JSON.parse(await readFile(file, 'utf8'))
const res = await fetch(`${url.replace(/\/$/, '')}/rest/v1/digitalvalencia_private_docs?on_conflict=slug`, {
  method: 'POST',
  headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates' },
  body: JSON.stringify({ slug, data, updated_at: new Date().toISOString() }),
})
if (!res.ok) throw new Error(`Supabase answered ${res.status}: ${await res.text()}`)
console.log(`Stored "${slug}"`)
