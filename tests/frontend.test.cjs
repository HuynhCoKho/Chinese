const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
// Git may check text files out with CRLF on Windows and LF elsewhere.
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8').replace(/\r\n/g, '\n');
const bridgeScripts = '<script src="assets/config.js"></script>\n<script src="assets/gas-client.js"></script>\n';

test('the original source is preserved apart from the bridge and compact account header', () => {
  assert.equal(html.split(bridgeScripts).length, 2, 'load the bridge exactly once');
  const original = html.replace(bridgeScripts, '')
    .replace(/    \/\* Pages: compact account header \*\/[\s\S]*?    \/\* End compact account header \*\/\n/, '')
    .replace(
      '        <div class="user-actions">\n          <div class="user-pill" id="userName">👤 Học viên</div>\n          <button class="btn ghost small" onclick="logout()">⎋ Đăng xuất</button>\n        </div>',
      '        <div class="user-pill" id="userName">👤 Học viên</div>\n        <button class="btn ghost small" onclick="logout()">⎋ Đăng xuất</button>'
    );
  const hash = crypto.createHash('sha256').update(original, 'utf8').digest('hex');
  assert.equal(hash, '0136b32db2e7d687d07d5f2a6958fcc323dc436ac71711f24245d15a67b8c535');
});

test('configuration and the bridge load before the unchanged application', () => {
  const config = html.indexOf('<script src="assets/config.js"></script>');
  const bridge = html.indexOf('<script src="assets/gas-client.js"></script>');
  const application = html.indexOf('<script>');
  assert.ok(config >= 0 && config < bridge && bridge < application);
  assert.equal(html.match(/<script\b[^>]*src=/g).length, 2);
});

test('the original application JavaScript is unchanged and has valid syntax', () => {
  const application = html.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(application, 'the original inline application exists');
  const hash = crypto.createHash('sha256').update(application[1], 'utf8').digest('hex');
  assert.equal(hash, 'd582ea920ae56dce8070720a0ef8e11c587d891d7a7300322621ac8afd8510a1');
  new vm.Script(application[1], { filename: 'index.html:inline-script' });
});

test('public configuration contains only the bridge endpoint', () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'assets/config.js'), 'utf8'), context);
  assert.deepEqual(Object.keys(context.window.CHINESE_CONFIG), ['bridgeUrl']);
  assert.equal(typeof context.window.CHINESE_CONFIG.bridgeUrl, 'string');
  assert.ok(!/docs\.google\.com\/spreadsheets|spreadsheetId|sheetId/i.test(html));
});
