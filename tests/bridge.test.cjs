'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const { webcrypto } = require('node:crypto');

const root = path.resolve(__dirname, '..');
const read = name => fs.existsSync(path.join(root, name)) ? fs.readFileSync(path.join(root, name), 'utf8') : '';
const parentOrigin = 'https://huynhcokho.github.io';
const googleOrigin = 'https://example-script.googleusercontent.com';
const endpoint = 'https://script.google.com/macros/s/test-deployment/exec';
const channel = 'a'.repeat(64);
const plain = value => JSON.parse(JSON.stringify(value));

function timerHost() {
  let now = 0;
  let sequence = 0;
  const timers = new Map();
  return {
    setTimeout(fn, delay) { const id = ++sequence; timers.set(id, { due: now + delay, fn }); return id; },
    clearTimeout(id) { timers.delete(id); },
    tick(ms) {
      const end = now + ms;
      for (;;) {
        const next = [...timers].filter(([, t]) => t.due <= end).sort((a, b) => a[1].due - b[1].due)[0];
        if (!next) break;
        now = next[1].due;
        timers.delete(next[0]);
        next[1].fn();
      }
      now = end;
    }
  };
}

function client(config = { bridgeUrl: endpoint }) {
  const timers = timerHost();
  const listeners = new Map();
  const sent = [];
  let iframe;
  const window = {
    CHINESE_CONFIG: config,
    crypto: webcrypto,
    location: { origin: parentOrigin, href: parentOrigin + '/Chinese/' },
    addEventListener(type, fn) { listeners.set(type, fn); },
    dispatchEvent() {},
    console: { warn() {}, error() {} },
    ...timers
  };
  window.top = window;
  const outer = { parent: window };
  const source = { parent: outer, postMessage(data, origin) { sent.push({ data: plain(data), origin }); } };
  const document = {
    body: { appendChild(node) { iframe = node; } },
    readyState: 'complete',
    createElement() {
      const events = {};
      return { style: {}, contentWindow: outer, setAttribute() {}, addEventListener(type, fn) { events[type] = fn; }, events };
    },
    addEventListener(type, fn) { listeners.set(type, fn); }
  };
  window.document = document;
  vm.runInNewContext(read('assets/gas-client.js'), { window, document, URL, Uint8Array, Error, CustomEvent: class {}, ...timers });
  assert.ok(window.google && window.google.script && window.google.script.run, 'client must install google.script.run');
  const dispatch = (data, origin = googleOrigin, eventSource = source) => listeners.get('message')({ data, origin, source: eventSource });
  const nonce = () => new URL(iframe.src).searchParams.get('channel');
  const ready = () => dispatch({ type: 'chinese-rpc-ready', channel: nonce() });
  return { window, iframe: () => iframe, source, sent, dispatch, nonce, ready, timers };
}

function bridge() {
  const html = read('apps-script/Bridge.html');
  const match = html.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(match, 'bridge HTML must contain executable transport');
  const script = match[1].replace(/<\?!= JSON\.stringify\(bridgeChannel\) \?>/g, JSON.stringify(channel));
  const sent = [];
  const calls = [];
  let receive;
  const top = { postMessage(data, origin) { sent.push({ data: plain(data), origin }); } };
  const runner = {
    withSuccessHandler(fn) { this.success = fn; return this; },
    withFailureHandler(fn) { this.failure = fn; return this; },
    bridgeCall(method, args) { calls.push({ method, args: plain(args), success: this.success, failure: this.failure }); }
  };
  const window = { top, addEventListener(type, fn) { if (type === 'message') receive = fn; } };
  vm.runInNewContext(script, { window, google: { script: { run: runner } }, Set, JSON });
  return {
    sent, calls, top,
    request(overrides = {}, origin = parentOrigin, source = top) {
      receive({ origin, source, data: { type: 'chinese-rpc-request', channel, id: 'r1', method: 'getBootstrapData', args: ['test-token'], ...overrides } });
    }
  };
}

function backend() {
  const result = vm.createContext({
    PropertiesService: { getScriptProperties: () => ({ getProperty: () => 'private-test-fixture' }) },
    HtmlService: {
      XFrameOptionsMode: { ALLOWALL: 'allowall' },
      createTemplateFromFile(name) { return { name, evaluate() { return htmlOutput(name, this.bridgeChannel); } }; },
      createHtmlOutputFromFile(name) { return htmlOutput(name); }
    }
  });
  function htmlOutput(name, nonce) {
    return { name, channel: nonce, setTitle() { return this; }, addMetaTag() { return this; }, setXFrameOptionsMode(value) { this.frameMode = value; return this; } };
  }
  vm.runInContext(read('apps-script/Code.gs'), result);
  assert.equal(typeof result.bridgeCall, 'function', 'server must expose a bounded RPC dispatcher');
  return result;
}

test('queues RPC until nonce-authenticated nested Google iframe is ready', () => {
  const c = client();
  let value;
  c.window.google.script.run.withSuccessHandler(v => { value = v; }).login({ username: 'student', password: 'example' });
  assert.equal(c.sent.length, 0);
  assert.match(c.nonce(), /^[a-f0-9]{64}$/);
  assert.equal(new URL(c.iframe().src).searchParams.get('bridge'), '1');
  c.ready();
  assert.equal(c.sent.length, 1);
  assert.deepEqual(c.sent[0].data.args, [{ username: 'student', password: 'example' }]);
  assert.equal(c.sent[0].origin, googleOrigin);
  c.dispatch({ type: 'chinese-rpc-result', channel: c.nonce(), id: c.sent[0].data.id, ok: true, result: { token: 'test-token' } });
  assert.deepEqual(value, { token: 'test-token' });
});

test('ready rejects a wrong origin, nonce, and unrelated Google window', () => {
  const c = client();
  c.window.google.script.run.getBootstrapData('test-token');
  const message = { type: 'chinese-rpc-ready', channel: c.nonce() };
  for (const origin of ['https://attacker.test', 'https://googleusercontent.com.attacker.test', 'http://example-script.googleusercontent.com', 'null']) c.dispatch(message, origin);
  c.dispatch({ ...message, channel: 'b'.repeat(64) });
  c.dispatch(message, googleOrigin, { parent: c.window, postMessage() {} });
  assert.equal(c.sent.length, 0);
  c.ready();
  assert.equal(c.sent.length, 1);
});

test('responses require pinned source, pinned origin, nonce, and request id', () => {
  const c = client();
  let count = 0;
  c.window.google.script.run.withSuccessHandler(() => { count++; }).getBootstrapData('test-token');
  c.ready();
  const message = { type: 'chinese-rpc-result', channel: c.nonce(), id: c.sent[0].data.id, ok: true, result: {} };
  c.dispatch(message, googleOrigin, { parent: c.iframe().contentWindow });
  c.dispatch(message, 'https://another-script.googleusercontent.com');
  c.dispatch({ ...message, channel: 'b'.repeat(64) });
  c.dispatch({ ...message, id: 'r9999' });
  assert.equal(count, 0);
  c.dispatch(message);
  c.dispatch(message);
  assert.equal(count, 1);
});

test('immutable handler chains route independent success and failure callbacks', () => {
  const c = client();
  const results = [];
  const base = c.window.google.script.run.withSuccessHandler(v => results.push(v));
  base.withFailureHandler(e => results.push(e.message)).getBootstrapData('test-token');
  base.saveProfile('test-token', { learnerName: 'Student' });
  c.ready();
  c.dispatch({ type: 'chinese-rpc-result', channel: c.nonce(), id: c.sent[0].data.id, ok: false, error: { message: 'AUTH_REQUIRED' } });
  c.dispatch({ type: 'chinese-rpc-result', channel: c.nonce(), id: c.sent[1].data.id, ok: true, result: 'saved' });
  assert.deepEqual(results, ['AUTH_REQUIRED', 'saved']);
});

test('admin/private methods and oversized input fail without being transmitted', () => {
  const c = client();
  const errors = [];
  const run = c.window.google.script.run.withFailureHandler(e => errors.push(e.message));
  run.adminResetPassword();
  run.getSS_();
  run.login({ username: 'x'.repeat(70000), password: 'example' });
  c.ready();
  c.timers.tick(0);
  assert.equal(c.sent.length, 0);
  assert.equal(errors.length, 3);
});

test('handshake failure and RPC timeout return actionable failures without retrying writes', () => {
  const c = client();
  const errors = [];
  c.window.google.script.run.withFailureHandler(e => errors.push(e.message)).saveProfile('test-token', {});
  c.timers.tick(25000);
  assert.equal(errors.length, 1);
  assert.match(errors[0], /Google|kết nối/i);
  const d = client();
  d.ready();
  d.window.google.script.run.withFailureHandler(e => errors.push(e.message)).saveProfile('test-token', {});
  d.timers.tick(60000);
  assert.equal(errors.length, 2);
  assert.equal(d.sent.length, 1);
  assert.match(errors[1], /thời gian|timeout/i);
});

test('invalid endpoints and iframe errors fail closed', () => {
  for (const bridgeUrl of ['https://attacker.test/exec', 'http://script.google.com/macros/s/test/exec', endpoint + '#fragment']) {
    const c = client({ bridgeUrl });
    let failure;
    c.window.google.script.run.withFailureHandler(e => { failure = e; }).login({});
    c.timers.tick(0);
    assert.ok(failure);
    assert.equal(c.iframe(), undefined);
  }
  const c = client();
  let failed = false;
  c.window.google.script.run.withFailureHandler(() => { failed = true; }).getBootstrapData('test-token');
  c.iframe().events.error();
  assert.equal(failed, true);
});

test('a throwing UI failure handler cannot prevent other queued calls from settling', () => {
  const c = client();
  let settled = false;
  c.window.google.script.run.withFailureHandler(() => { throw new Error('UI handler failed'); }).getBootstrapData('test-token');
  c.window.google.script.run.withFailureHandler(() => { settled = true; }).saveProfile('test-token', {});
  c.iframe().events.error();
  assert.equal(settled, true);
  assert.throws(() => c.timers.tick(0), /UI handler failed/);
});

test('pending-call cap bounds the queue and a large response fails just its own request', () => {
  const c = client();
  let failures = 0;
  const run = c.window.google.script.run.withFailureHandler(() => { failures++; });
  for (let i = 0; i < 33; i++) run.getBootstrapData('test-token');
  c.timers.tick(0);
  assert.equal(failures, 1);
  c.ready();
  assert.equal(c.sent.length, 32);
  c.dispatch({ type: 'chinese-rpc-result', channel: c.nonce(), id: c.sent[0].data.id, ok: true, result: 'x'.repeat(4 * 1024 * 1024) });
  assert.equal(failures, 2);
  assert.equal(c.window.ChineseBridge.status(), 'ready');
});

test('bridge announces readiness only to the pinned GitHub origin', () => {
  const b = bridge();
  assert.deepEqual(b.sent, [{ origin: parentOrigin, data: { type: 'chinese-rpc-ready', channel } }]);
});

test('bridge rejects other parents, origins, nonce values, and forbidden methods', () => {
  const b = bridge();
  b.request({}, 'https://attacker.test');
  b.request({}, parentOrigin, {});
  b.request({ channel: 'b'.repeat(64) });
  b.request({ method: 'adminResetPassword', args: [] });
  b.request({ method: 'getSS_', args: [] });
  b.request({ args: ['test-token', {}] });
  assert.equal(b.calls.length, 0);
});

test('bridge relays dispatcher success/failure and deduplicates request ids', () => {
  const b = bridge();
  b.request();
  b.request();
  assert.equal(b.calls.length, 1);
  b.calls[0].success({ ok: true, result: { courses: [] } });
  assert.deepEqual(b.sent[1], { origin: parentOrigin, data: { type: 'chinese-rpc-result', channel, id: 'r1', ok: true, result: { courses: [] } } });
  b.request({ id: 'r2' });
  b.calls[1].success({ ok: false, error: { message: 'AUTH_REQUIRED' } });
  assert.equal(b.sent[2].data.error.message, 'AUTH_REQUIRED');
  b.request({ id: 'r3' });
  b.calls[2].failure({ message: 'internal error with private server data' });
  assert.equal(b.sent[3].data.ok, false);
  assert.doesNotMatch(b.sent[3].data.error.message, /private server data/);
});

test('server routes a validated bridge channel and preserves the original app', () => {
  const gas = backend();
  assert.equal(gas.doGet().name, 'Index');
  assert.equal(gas.doGet({ parameter: { bridge: '1', channel } }).name, 'Bridge');
  assert.equal(gas.doGet({ parameter: { bridge: '1', channel } }).channel, channel);
  assert.throws(() => gas.doGet({ parameter: { bridge: '1', channel: '<script>' } }));
});

test('server dispatcher refuses admin/prototype access and malformed arguments', () => {
  const gas = backend();
  let called = 0;
  gas.login = () => { called++; return { token: 'test-token' }; };
  for (const [method, args] of [['adminResetPassword', []], ['constructor', []], ['getSS_', []], ['login', []], ['login', [{ username: 'x'.repeat(70000) }]]]) {
    assert.equal(gas.bridgeCall(method, args).ok, false);
  }
  assert.equal(called, 0);
  assert.deepEqual(plain(gas.bridgeCall('login', [{ username: 'student', password: 'example' }])), { ok: true, result: { token: 'test-token' } });
});

test('server dispatcher preserves expected app errors and suppresses infrastructure details', () => {
  const gas = backend();
  gas.getBootstrapData = () => { throw new Error('AUTH_REQUIRED'); };
  assert.equal(gas.bridgeCall('getBootstrapData', ['test-token']).error.message, 'AUTH_REQUIRED');
  gas.getBootstrapData = () => { throw new Error('Spreadsheet access failed: private-test-fixture'); };
  const failure = gas.bridgeCall('getBootstrapData', ['test-token']);
  assert.equal(failure.ok, false);
  assert.doesNotMatch(failure.error.message, /private-test-fixture/);
});
