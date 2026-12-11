/* Google Apps Script compatibility client. No account data is persisted here. */
(function (window, document) {
  'use strict';

  const ARITY = Object.freeze({ login: 1, register: 1, getBootstrapData: 1, setCurrentCourse: 2, saveLessonProgress: 2, saveVocabulary: 2, saveQuizResult: 2, saveProfile: 2 });
  const MAX_REQUEST = 65536;
  const MAX_RESPONSE = 4 * 1024 * 1024;
  const MAX_PENDING = 32;
  const READY_TIMEOUT = 25000;
  const REQUEST_TIMEOUT = 60000;
  const pending = new Map();
  let state = 'connecting';
  let failure;
  let iframe;
  let source;
  let sourceOrigin;
  let channel;
  let sequence = 0;
  let readyTimer;
  const readyWaiters = [];

  function notifyStatus() {
    if (typeof window.CustomEvent === 'function') {
      window.dispatchEvent(new window.CustomEvent('chinese-bridge-status', { detail: { state: state } }));
    }
  }

  function invoke(handler, value) {
    if (typeof handler !== 'function') return;
    try { handler(value); }
    catch (error) {
      // Keep other requests independent; surface a UI bug outside the transport
      // listener rather than misclassifying it as a server or payload failure.
      window.setTimeout(() => { throw error; }, 0);
    }
  }

  function finish(id, ok, value) {
    const request = pending.get(id);
    if (!request) return;
    pending.delete(id);
    window.clearTimeout(request.timer);
    // Drop argument references (including login passwords) as soon as a call ends.
    request.args = null;
    invoke(ok ? request.success : request.failure, value);
  }

  function failAll(message) {
    if (state === 'failed') return;
    failure = new Error(message);
    state = 'failed';
    window.clearTimeout(readyTimer);
    source = null;
    sourceOrigin = null;
    notifyStatus();
    readyWaiters.splice(0).forEach(waiter => waiter.reject(failure));
    [...pending.keys()].forEach(id => finish(id, false, failure));
  }

  function validGoogleOrigin(origin) {
    try {
      const url = new URL(origin);
      return url.origin === origin && url.protocol === 'https:' && !url.port &&
        (url.hostname === 'script.google.com' || /^[a-z0-9.-]+\.googleusercontent\.com$/.test(url.hostname));
    } catch (_) { return false; }
  }

  function belongsToFrame(candidate) {
    // Apps Script runs our HTML inside its own sandbox iframe. Window.parent is
    // cross-origin readable; never inspect a foreign document or location.
    try {
      for (let depth = 0; candidate && depth < 12; depth++) {
        if (candidate === iframe.contentWindow) return true;
        const parent = candidate.parent;
        if (parent === candidate) break;
        candidate = parent;
      }
    } catch (_) { /* A source whose ancestry cannot be checked is refused. */ }
    return false;
  }

  function jsonValue(value, depth, seen) {
    if (depth > 12) return false;
    if (value === null || typeof value === 'boolean' || typeof value === 'string') return true;
    if (typeof value === 'number') return Number.isFinite(value);
    if (typeof value !== 'object' || seen.has(value)) return false;
    seen.add(value);
    const keys = Object.keys(value);
    if (keys.length > 5000) return false;
    const valid = keys.every(key => key !== '__proto__' && key !== 'constructor' && key !== 'prototype' && jsonValue(value[key], depth + 1, seen));
    seen.delete(value);
    return valid;
  }

  function send(id, request) {
    if (state !== 'ready' || request.sent) return;
    try {
      source.postMessage({ type: 'chinese-rpc-request', channel: channel, id: id, method: request.method, args: request.args }, sourceOrigin);
      request.sent = true;
      request.args = null;
    } catch (_) {
      finish(id, false, new Error('Không gửi được yêu cầu tới Google. Vui lòng tải lại trang.'));
    }
  }

  function onMessage(event) {
    if (state === 'failed') return;
    const data = event.data;
    if (!data || typeof data !== 'object' || data.channel !== channel) return;
    if (data.type === 'chinese-rpc-ready') {
      if (state !== 'connecting' || !iframe || !validGoogleOrigin(event.origin) || !event.source || !belongsToFrame(event.source)) return;
      source = event.source;
      sourceOrigin = event.origin;
      state = 'ready';
      window.clearTimeout(readyTimer);
      notifyStatus();
      readyWaiters.splice(0).forEach(waiter => waiter.resolve());
      pending.forEach((request, id) => send(id, request));
      return;
    }
    if (state !== 'ready' || event.source !== source || event.origin !== sourceOrigin || data.type !== 'chinese-rpc-result' || typeof data.id !== 'string' || !pending.has(data.id)) return;
    try {
      if (JSON.stringify(data).length > MAX_RESPONSE) throw new Error();
      if (data.ok === true && Object.prototype.hasOwnProperty.call(data, 'result')) {
        finish(data.id, true, data.result);
      } else if (data.ok === false && data.error && typeof data.error.message === 'string' && data.error.message.length <= 500) {
        finish(data.id, false, new Error(data.error.message));
      } else {
        finish(data.id, false, new Error('Google trả về dữ liệu không hợp lệ. Vui lòng tải lại trang.'));
      }
    } catch (_) {
      finish(data.id, false, new Error('Dữ liệu từ Google vượt giới hạn hoặc không hợp lệ.'));
    }
  }

  function call(method, args, success, onFailure) {
    let problem;
    if (!Object.prototype.hasOwnProperty.call(ARITY, method)) problem = 'Chức năng này không được phép qua kết nối Google.';
    else if (args.length !== ARITY[method]) problem = 'Tham số gửi tới Google không hợp lệ.';
    else if (state === 'failed') problem = failure.message;
    else if (pending.size >= MAX_PENDING) problem = 'Đang có quá nhiều yêu cầu. Vui lòng chờ một chút.';
    else {
      try {
        if (!jsonValue(args, 0, new Set()) || JSON.stringify(args).length > MAX_REQUEST) problem = 'Dữ liệu gửi tới Google vượt giới hạn hoặc không hợp lệ.';
      } catch (_) { problem = 'Dữ liệu gửi tới Google không hợp lệ.'; }
    }
    if (problem) {
      window.setTimeout(() => invoke(onFailure, new Error(problem)), 0);
      return;
    }
    const id = 'r' + (++sequence);
    const request = { method: method, args: args, success: success, failure: onFailure, sent: false };
    request.timer = window.setTimeout(() => finish(id, false, new Error('Google chưa trả lời trong thời gian chờ. Kiểm tra dữ liệu rồi thử lại; yêu cầu không được tự gửi lại.')), REQUEST_TIMEOUT);
    pending.set(id, request);
    send(id, request);
  }

  function runner(success, onFailure) {
    const target = Object.create(null);
    target.withSuccessHandler = fn => runner(fn, onFailure);
    target.withFailureHandler = fn => runner(success, fn);
    Object.keys(ARITY).forEach(method => { target[method] = (...args) => call(method, args, success, onFailure); });
    return new Proxy(Object.freeze(target), {
      get(object, property) {
        if (typeof property !== 'string' || property === 'then' || property === 'toJSON') return undefined;
        if (Object.prototype.hasOwnProperty.call(object, property)) return object[property];
        return (...args) => call(property, args, success, onFailure);
      }
    });
  }

  function start() {
    if (iframe || state === 'failed') return;
    try {
      const url = new URL((window.CHINESE_CONFIG || {}).bridgeUrl);
      if (url.protocol !== 'https:' || url.hostname !== 'script.google.com' || url.port || url.username || url.password || url.hash || !/^\/macros\/(?:u\/\d+\/)?s\/[A-Za-z0-9_-]+\/exec$/.test(url.pathname)) throw new Error();
      const bytes = new Uint8Array(32);
      window.crypto.getRandomValues(bytes);
      channel = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
      url.searchParams.set('bridge', '1');
      url.searchParams.set('channel', channel);
      iframe = document.createElement('iframe');
      iframe.title = 'Kết nối dữ liệu Google';
      iframe.setAttribute('aria-hidden', 'true');
      iframe.setAttribute('tabindex', '-1');
      iframe.style.display = 'none';
      iframe.referrerPolicy = 'no-referrer';
      iframe.addEventListener('error', () => failAll('Không tải được kết nối Google. Vui lòng kiểm tra mạng và tải lại trang.'));
      iframe.src = url.href;
      readyTimer = window.setTimeout(() => failAll('Chưa kết nối được Google. Vui lòng mở ứng dụng Google bằng liên kết gốc để kiểm tra quyền truy cập, rồi tải lại trang này.'), READY_TIMEOUT);
      document.body.appendChild(iframe);
    } catch (_) {
      failAll('Chưa cấu hình đúng kết nối Google. Vui lòng kiểm tra địa chỉ ứng dụng đã triển khai.');
    }
  }

  window.addEventListener('message', onMessage);
  window.google = window.google || {};
  window.google.script = window.google.script || {};
  window.google.script.run = runner();
  window.ChineseBridge = Object.freeze({
    status: () => state,
    ready: () => state === 'ready' ? Promise.resolve() : state === 'failed' ? Promise.reject(failure) : new Promise((resolve, reject) => readyWaiters.push({ resolve: resolve, reject: reject }))
  });
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start, { once: true });
})(window, document);
