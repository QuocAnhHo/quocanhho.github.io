import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
const failures = [];
async function walk(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filename = path.join(directory, entry.name);
    files.push(...(entry.isDirectory() ? await walk(filename) : [filename]));
  }
  return files;
}
const files = await walk(root);
const pages = files.filter(file => file.endsWith('.html'));
for (const file of pages) {
  const html = await readFile(file, 'utf8');
  const name = path.relative(root, file);
  for (const pattern of [/<!doctype html>/i, /<html lang="en">/, /<title>[^<]+<\/title>/, /name="description"/, /<main id="main"/, /name="color-scheme" content="light"/]) {
    if (!pattern.test(html)) failures.push(`${name}: missing ${pattern}`);
  }
  if ((html.match(/<h1(?:\s|>)/g) || []).length !== 1) failures.push(`${name}: needs exactly one H1`);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  if (new Set(ids).size !== ids.length) failures.push(`${name}: duplicate element ID`);
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const href = match[1].replaceAll('&amp;', '&');
    if (/^(https?:|mailto:|data:)/.test(href)) continue;
    if (href.startsWith('#')) { if (!ids.includes(href.slice(1))) failures.push(`${name}: missing anchor ${href}`); continue; }
    const local = decodeURIComponent(href.split(/[?#]/)[0]);
    let target = local.startsWith('/') ? path.join(root, local) : path.resolve(path.dirname(file), local);
    try { if ((await stat(target)).isDirectory()) target = path.join(target, 'index.html'); await stat(target); }
    catch { failures.push(`${name}: missing local resource ${href}`); }
  }
  for (const match of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) {
    if (!/rel="[^"]*noopener/.test(match[0])) failures.push(`${name}: external tab missing noopener`);
  }
  if (/placeholder\.com|lorem ipsum|your name here|TODO/i.test(html)) failures.push(`${name}: unresolved placeholder`);
}
for (const required of ['feed.xml', 'sitemap.xml', 'assets/portrait.jpg', 'teaching.html']) {
  if (!files.some(file => path.relative(root, file).replaceAll(path.sep, '/') === required)) failures.push(`Missing ${required}`);
}
if (files.some(file => /\.(docx?|jfif)$/.test(file))) failures.push('Private source document or original photo copied to output');
if (files.some(file => /(?:^|[\\/])(?:cv\.html|[^\\/]*cv[^\\/]*\.pdf)$/i.test(file))) failures.push('CV is withheld from publication until updated');
const home = await readFile(path.join(root, 'index.html'), 'utf8');
if (!home.includes('Quoc Anh Ho <span class="preferred-name">(Andy)</span>')) failures.push('Home introduction must use Quoc Anh Ho (Andy)');
if (failures.length) { console.error(failures.join('\n')); process.exitCode = 1; }
else console.log(`Verified ${pages.length} HTML pages, all local links/assets, document structure and publication boundary.`);
