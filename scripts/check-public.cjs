'use strict';

// Only inspect this repository. Never print the value of a finding.
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const root = path.resolve(__dirname, '..');
const git = (...args) => cp.execFileSync('git', ['-c', `safe.directory=${root.replaceAll('\\', '/')}`, ...args], { cwd: root, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
const rules = [
  ['Google Sheet URL', /docs\.google\.com\/spreadsheets\/d\/[A-Za-z0-9_-]{20,}/],
  ['hardcoded Sheet identifier', /\b(?:SHEET_ID|SPREADSHEET_ID)\s*=\s*['"][A-Za-z0-9_-]{20,}['"]/],
  ['literal Sheet identifier', /SpreadsheetApp\.openById\(\s*['"][A-Za-z0-9_-]{20,}['"]/],
  ['Google API key', /AIza[A-Za-z0-9_-]{30,}/],
  ['GitHub credential', /(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})/],
  ['private key', /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/]
];
let checked = 0;
const findings = [];
function inspect(label, value) {
  checked++;
  for (const [kind, pattern] of rules) if (pattern.test(value)) findings.push({ location: label, kind });
}
for (const file of git('ls-files', '-z', '--cached', '--others', '--exclude-standard').split('\0').filter(Boolean)) {
  const target = path.join(root, file);
  if (fs.existsSync(target) && fs.statSync(target).isFile()) inspect(file, fs.readFileSync(target, 'utf8'));
}
const historyObjects = git('rev-list', '--objects', '--all').split('\n').filter(Boolean);
for (const entry of historyObjects) {
  const oid = entry.split(' ', 1)[0];
  const kind = git('cat-file', '-t', oid).trim();
  if (kind === 'blob' || kind === 'commit') inspect(`git:${oid}`, git('cat-file', '-p', oid));
}
console.log(JSON.stringify({ checked, findings }, null, 2));
if (findings.length) process.exitCode = 1;
