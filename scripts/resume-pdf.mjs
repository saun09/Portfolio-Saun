// Prints the built /resume page to public/Saundarya-Subramaniam-Resume.pdf.
// Run after a build:  npm run build && npm run resume:pdf
//
// PRIVACY: the PDF is generated from the web resume, which has no phone number
// or postal code. As a safety net, the script refuses to write the PDF if the
// page text contains anything shaped like an Indian mobile number or a
// 6-digit PIN code. (Generic patterns on purpose: no personal data in the repo.)
import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chrome } from './chrome.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(resolve(root, 'dist/resume.html'), 'utf8');
const text = html
  .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ')
  .replace(/<[^>]+>/g, ' ');

const mobile = /(?:\+91[\s-]*)?\b[6-9]\d{4}[\s-]?\d{5}\b/;
const pin = /\b\d{3}\s?\d{3}\b(?![.\d])/;
for (const [name, re] of [['phone number', mobile], ['postal (PIN) code', pin]]) {
  const m = text.match(re);
  if (m) {
    console.error(`✗ The resume page seems to contain a ${name} ("${m[0]}"). PDF not generated.`);
    process.exit(1);
  }
}

const port = 4391;
const server = spawn('npx', ['astro', 'preview', '--port', String(port)], { cwd: root, shell: true, stdio: 'ignore' });
const url = `http://localhost:${port}/resume`;
try {
  let ok = false;
  for (let i = 0; i < 60 && !ok; i++) {
    try { ok = (await fetch(url)).ok; } catch { /* not up yet */ }
    if (!ok) await new Promise((r) => setTimeout(r, 500));
  }
  if (!ok) throw new Error('Preview server did not start.');
  const out = resolve(root, 'public/Saundarya-Subramaniam-Resume.pdf');
  chrome(['--no-pdf-header-footer', '--virtual-time-budget=3000', `--print-to-pdf=${out}`, url]);
  console.log('✓', out);
} finally {
  if (process.platform === 'win32') spawn('taskkill', ['/pid', String(server.pid), '/t', '/f'], { stdio: 'ignore' });
  else server.kill();
}
