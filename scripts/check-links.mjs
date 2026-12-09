// ponytail: post-build smoke check, run on every Netlify deploy. Fails the build when:
// an old URL is missing, an internal link/src is broken, a page lacks exactly one <h1>
// or a canonical link, two pages share a meta description, or the sitemap is missing.
import { readFileSync, existsSync, readdirSync } from "node:fs"
import { join } from "node:path"

const DIST = "dist"
const ROUTES = ["/", "/about/", "/products/", "/drop-off/", "/education/", "/faq/", "/contact/", "/404.html"]

const fileFor = url => {
  const path = decodeURI(url.split(/[?#]/)[0])
  return join(DIST, path.endsWith("/") ? path + "index.html" : path)
}

const htmlFiles = dir =>
  readdirSync(dir, { withFileTypes: true }).flatMap(e =>
    e.isDirectory() ? htmlFiles(join(dir, e.name)) : e.name.endsWith(".html") ? [join(dir, e.name)] : []
  )

const missing = ROUTES.filter(r => !existsSync(fileFor(r))).map(r => `route ${r}`)

if (!existsSync(join(DIST, "sitemap-index.xml"))) missing.push("sitemap-index.xml")
const descriptions = new Map()

for (const file of htmlFiles(DIST)) {
  const html = readFileSync(file, "utf8")
  const h1s = html.match(/<h1[\s>]/g)?.length ?? 0
  if (h1s !== 1) missing.push(`${file}: ${h1s} <h1> (want 1)`)
  if (!/<link rel="canonical"/.test(html)) missing.push(`${file}: no canonical link`)
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1]
  if (!desc) missing.push(`${file}: no meta description`)
  else if (descriptions.has(desc)) missing.push(`${file}: same description as ${descriptions.get(desc)}`)
  else descriptions.set(desc, file)

  const urls = [...html.matchAll(/(?:href|src)="(\/[^"]*)"/g), ...html.matchAll(/url\((\/[^)]+)\)/g)].map(m => m[1])
  const srcsets = [...html.matchAll(/srcset="([^"]*)"/g)].flatMap(m => m[1].split(",").map(s => s.trim().split(" ")[0]))
  for (const url of [...urls, ...srcsets]) if (!existsSync(fileFor(url))) missing.push(`${file} -> ${url}`)
}

if (missing.length) {
  console.error("Broken:\n" + missing.join("\n"))
  process.exit(1)
}
console.log(`OK: ${ROUTES.length} routes, all internal links resolve, headings/descriptions/canonicals/sitemap OK`)
