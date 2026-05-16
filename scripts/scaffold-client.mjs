#!/usr/bin/env node
/**
 * Copy apps/web → apps/<slug>, set package.json name, omit install artifacts.
 * Usage: pnpm scaffold:client -- <kebab-case-slug>
 * Example: pnpm scaffold:client -- acme-marketing
 */

import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, "..")

const slugArg = process.argv.slice(2).filter((a) => a !== "--")[0]
const slug =
  slugArg ??
  (() => {
    console.error("Usage: pnpm scaffold:client -- <kebab-case-slug>")
    console.error("Example: pnpm scaffold:client -- acme-marketing")
    process.exitCode = 1
    return null
  })()

if (!slug || slug === null) {
  process.exit(1)
}

if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
  console.error("Slug must be lowercase kebab-case (e.g. acme-marketing).")
  process.exit(1)
}

const templateDir = path.join(root, "apps", "web")
const destDir = path.join(root, "apps", slug)

if (!fs.existsSync(templateDir)) {
  console.error(`Missing template: ${templateDir}`)
  process.exit(1)
}

if (fs.existsSync(destDir)) {
  console.error(`Already exists: apps/${slug}`)
  process.exit(1)
}

/**
 * @param {string} srcPath
 * @returns {boolean}
 */
function shouldCopy(srcPath) {
  const relative = path.relative(templateDir, srcPath)
  if (relative.startsWith("node_modules")) return false
  if (relative.startsWith(".next")) return false
  return true
}

fs.cpSync(templateDir, destDir, {
  recursive: true,
  filter: shouldCopy,
})

const pkgPath = path.join(destDir, "package.json")
const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"))
pkg.name = slug
fs.writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`)

console.log(`Created apps/${slug}`)
console.log(
  `Next: from repo root run pnpm install, then pnpm exec turbo run dev --filter=${slug}`,
)
