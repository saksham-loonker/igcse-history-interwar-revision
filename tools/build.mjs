// Bundle index.html + src/ + assets/ into one self-contained offline file.
// Usage: node tools/build.mjs   →   IGCSE_History_Revision.html
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = p => readFileSync(resolve(root, p), 'utf8');
const dataUri = p => `data:image/jpeg;base64,${readFileSync(resolve(root, p)).toString('base64')}`;

let html = read('index.html');
html = html.replace(/<link rel="stylesheet" href="((?!https?:)[^"]+)">/g, (_, href) => `<style>\n${read(href)}</style>`);
html = html.replace(/<!--[^]*?-->\n?/g, '');
const scripts = [];
html = html.replace(/<script src="([^"]+)"><\/script>\n?/g, (_, src) => { scripts.push(`/* ${src} */\n${read(src)}`); return ''; });
let js = scripts.join('\n').replace(/'assets\/([\w.-]+\.jpg)'/g, (_, f) => `'${dataUri('assets/' + f)}'`);
js = js.replace(/<\/script/gi, '<\/script');
html = html.replace('</body>', `<script>\n${js}</script>\n</body>`);
writeFileSync(resolve(root, 'IGCSE_History_Revision.html'), html);
console.log(`Built IGCSE_History_Revision.html (${(html.length / 1024).toFixed(0)} KB, ${scripts.length} scripts inlined)`);
