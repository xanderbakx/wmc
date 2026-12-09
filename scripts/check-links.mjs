// ponytail: post-build smoke check. Every old Gatsby URL must exist, every internal link/src must resolve.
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

for (const file of htmlFiles(DIST)) {
  const html = readFileSync(file, "utf8")
  const urls = [...html.matchAll(/(?:href|src)="(\/[^"]*)"/g), ...html.matchAll(/url\((\/[^)]+)\)/g)].map(m => m[1])
  const srcsets = [...html.matchAll(/srcset="([^"]*)"/g)].flatMap(m => m[1].split(",").map(s => s.trim().split(" ")[0]))
  for (const url of [...urls, ...srcsets]) if (!existsSync(fileFor(url))) missing.push(`${file} -> ${url}`)
}

if (missing.length) {
  console.error("Broken:\n" + missing.join("\n"))
  process.exit(1)
}
console.log(`OK: ${ROUTES.length} routes, all internal links resolve`)
