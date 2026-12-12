/**
 * AI Chinese Tutor - Backend (Google Apps Script) - Phiên bản 3
 * Mỗi người học có TÀI KHOẢN RIÊNG: tiến độ, từ vựng, kiểm tra, lịch sử, hồ sơ
 * đều tách theo từng tài khoản. Giáo trình và khóa học dùng chung cho mọi người.
 *
 * Google Sheet dữ liệu:
 * [Private Google Sheet configured on the server]
 *
 * Các tab (tự tạo nếu chưa có):
 *  - Users      : tài khoản (mật khẩu được băm, không lưu mật khẩu gốc)
 *  - Courses    : danh sách khóa học (dùng chung)
 *  - Curriculum : các bài học của từng khóa (dùng chung, anh tự thêm bài trên Sheet)
 *  - Profile, Progress, Vocabulary, Reviews, Quizzes, History : dữ liệu riêng từng người (cột userId)
 */

const SHEET_ID = PropertiesService.getScriptProperties().getProperty('SHEET_ID');
const DEFAULT_COURSE = 'nen-tang-30';

// Tên đăng nhập của anh: dùng cho hàm claimLegacyData() để nhận lại dữ liệu cũ (xem hướng dẫn)
const OWNER_USERNAME = '';

// Dùng cho hàm adminResetPassword() khi có người quên mật khẩu (điền xong chạy hàm, rồi xóa lại mật khẩu)
const ADMIN_RESET_USERNAME = '';
const ADMIN_RESET_PASSWORD = '';

const TOKEN_DAYS = 30;
const MAX_VOCAB_PER_USER = 1000;

const SCHEMA = {
  Users:      ['userId', 'username', 'salt', 'hash', 'createdAt', 'lastLogin'],
  Courses:    ['courseId', 'name', 'description', 'active'],
  Curriculum: ['courseId', 'day', 'week', 'title', 'objective', 'vocab', 'practice', 'content'],
  Profile:    ['key', 'value', 'userId'],
  Progress:   ['day', 'title', 'status', 'completedAt', 'courseId', 'userId'],
  Vocabulary: ['id', 'word', 'pinyin', 'meaning', 'topic', 'example', 'exampleMeaning', 'createdAt', 'userId'],
  Reviews:    ['word', 'pinyin', 'meaning', 'status', 'dueDate', 'createdAt', 'userId'],
  Quizzes:    ['time', 'day', 'score', 'total', 'details', 'courseId', 'userId'],
  History:    ['time', 'action', 'detail', 'userId']
};

const USER_SHEETS = ['Profile', 'Progress', 'Vocabulary', 'Reviews', 'Quizzes', 'History'];
const CHECKED_ = {};
let SS_ = null;

/* ================= WEB APP ================= */
function doGet(e) {
  if (e && e.parameter && e.parameter.bridge === '1') {
    const channel = String(e.parameter.channel || '');
    if (!/^[a-f0-9]{64}$/.test(channel)) throw new Error('Kết nối không hợp lệ.');
    const bridge = HtmlService.createTemplateFromFile('Bridge');
    bridge.bridgeChannel = channel;
    return bridge.evaluate()
      .setTitle('Kết nối Chinese Tutor')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  }
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Chinese Tutor - Học tiếng Trung mỗi ngày')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/** The external page can request only the existing learner APIs. */
function bridgeCall(method, args) {
  const methods = {
    login: { fn: login, arity: 1 },
    register: { fn: register, arity: 1 },
    getBootstrapData: { fn: getBootstrapData, arity: 1 },
    setCurrentCourse: { fn: setCurrentCourse, arity: 2 },
    saveLessonProgress: { fn: saveLessonProgress, arity: 2 },
    saveVocabulary: { fn: saveVocabulary, arity: 2 },
    saveQuizResult: { fn: saveQuizResult, arity: 2 },
    saveProfile: { fn: saveProfile, arity: 2 }
  };
  try {
    if (typeof method !== 'string' || !Object.prototype.hasOwnProperty.call(methods, method) || !Array.isArray(args)) throw new Error('RPC_INVALID');
    const entry = methods[method];
    if (args.length !== entry.arity || !bridgeJsonValue_(args, 0, []) || JSON.stringify(args).length > 65536) throw new Error('RPC_INVALID');
    if (method === 'login' || method === 'register') {
      if (!args[0] || typeof args[0] !== 'object' || Array.isArray(args[0])) throw new Error('RPC_INVALID');
    } else {
      if (typeof args[0] !== 'string' || !args[0] || args[0].length > 2048) throw new Error('RPC_INVALID');
      if (method === 'setCurrentCourse') {
        if (typeof args[1] !== 'string' || args[1].length > 200) throw new Error('RPC_INVALID');
      } else if (entry.arity === 2 && (!args[1] || typeof args[1] !== 'object' || Array.isArray(args[1]))) throw new Error('RPC_INVALID');
    }
    const result = entry.fn.apply(null, args);
    return { ok: true, result: result === undefined ? null : result };
  } catch (error) {
    return { ok: false, error: { message: bridgeError_(error) } };
  }
}

function bridgeJsonValue_(value, depth, parents) {
  if (depth > 12) return false;
  if (value === null || typeof value === 'string' || typeof value === 'boolean') return true;
  if (typeof value === 'number') return Number.isFinite(value);
  if (typeof value !== 'object' || parents.indexOf(value) !== -1) return false;
  const keys = Object.keys(value);
  if (keys.length > 5000) return false;
  parents.push(value);
  const valid = keys.every(key => key !== '__proto__' && key !== 'constructor' && key !== 'prototype' && bridgeJsonValue_(value[key], depth + 1, parents));
  parents.pop();
  return valid;
}

function bridgeError_(error) {
  // Forward application validation messages only. Infrastructure exceptions can
  // contain private spreadsheet identifiers, service URLs, or server internals.
  const safeMessages = [
    'AUTH_REQUIRED',
    'Hệ thống đang bận, vui lòng thử lại sau ít phút.',
    'Tên đăng nhập gồm 3 đến 20 ký tự: chữ thường không dấu, số, dấu chấm hoặc gạch dưới.',
    'Mật khẩu cần từ 6 đến 64 ký tự.',
    'Tên đăng nhập này đã có người dùng.',
    'Đăng nhập sai quá nhiều lần. Vui lòng thử lại sau 10 phút.',
    'Sai tên đăng nhập hoặc mật khẩu.',
    'Khóa học không tồn tại hoặc đang tắt.',
    'Bài học không tồn tại trong khóa này.',
    'Cần nhập chữ Hán và nghĩa.',
    'Sổ tay đã đạt giới hạn ' + MAX_VOCAB_PER_USER + ' từ.'
  ];
  const message = error && typeof error.message === 'string' ? error.message : '';
  if (safeMessages.indexOf(message) !== -1) return message;
  if (message === 'RPC_INVALID') return 'Yêu cầu gửi tới Google không hợp lệ.';
  return 'Không xử lý được dữ liệu trên máy chủ Google. Vui lòng thử lại sau.';
}

/* ================= TIỆN ÍCH SHEET ================= */
function getSS_() {
  if (!SS_) SS_ = SpreadsheetApp.openById(SHEET_ID);
  return SS_;
}

function getSheet_(name) {
  const ss = getSS_();
  let sh = ss.getSheetByName(name);
  const headers = SCHEMA[name];
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.getRange(1, 1, 1, headers.length).setValues([headers])
      .setFontWeight('bold').setBackground('#267653').setFontColor('#ffffff');
    sh.setFrozenRows(1);
    // Định dạng văn bản thuần để Google Sheets không tự đổi "3/5" thành ngày
    sh.getRange(1, 1, sh.getMaxRows(), headers.length).setNumberFormat('@');
    CHECKED_[name] = true;
  } else if (!CHECKED_[name]) {
    migrate_(sh, name);
    CHECKED_[name] = true;
  }
  return sh;
}

/** Nâng cấp sheet cũ: thêm cột mới (courseId, userId) mà không mất dữ liệu. */
function migrate_(sh, name) {
  const headers = SCHEMA[name];
  const lastCol = sh.getLastColumn();
  // Curriculum content is an append-only extension. Refuse unexpected columns
  // before writing so a renamed/reordered sheet cannot silently lose its data.
  if (name === 'Curriculum') {
    const existing = lastCol ? sh.getRange(1, 1, 1, lastCol).getDisplayValues()[0] : [];
    if ((lastCol !== headers.length - 1 && lastCol !== headers.length) ||
        !existing.every((header, i) => header === headers[i])) {
      throw new Error('Cấu trúc cột Curriculum không đúng. Vui lòng kiểm tra tiêu đề trước khi cập nhật.');
    }
  }
  if (lastCol >= headers.length) return;
  const missing = headers.slice(lastCol);
  sh.getRange(1, lastCol + 1, 1, missing.length).setValues([missing])
    .setFontWeight('bold').setBackground('#267653').setFontColor('#ffffff');
  sh.getRange(1, lastCol + 1, sh.getMaxRows(), missing.length).setNumberFormat('@');
  const lastRow = sh.getLastRow();
  if (lastRow < 2) return;
  missing.forEach((h, i) => {
    let v = null;
    if (h === 'courseId') v = DEFAULT_COURSE;
    else if (h === 'userId') v = 'legacy';   // dữ liệu cũ trước khi có tài khoản
    if (v === null) return;
    const fill = [];
    for (let r = 2; r <= lastRow; r++) fill.push([v]);
    sh.getRange(2, lastCol + 1 + i, lastRow - 1, 1).setValues(fill);
  });
}

function now_() {
  return Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd HH:mm:ss');
}

function today_() {
  return Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd');
}

function safe_(v, max) {
  let s = (v === null || v === undefined) ? '' : String(v).trim();
  s = s.slice(0, max || 300);
  return /^[=+@]/.test(s) ? "'" + s : s;
}

/** Đọc toàn bộ (hoặc tailRows dòng cuối) của một sheet thành mảng object. */
function readAll_(name, tailRows) {
  const sh = getSheet_(name);
  const last = sh.getLastRow();
  if (last < 2) return [];
  const headers = SCHEMA[name];
  let start = 2;
  if (tailRows && last - 1 > tailRows) start = last - tailRows + 1;
  const values = sh.getRange(start, 1, last - start + 1, headers.length).getDisplayValues();
  return values
    .filter(r => r.some(c => c !== ''))
    .map(r => {
      const o = {};
      headers.forEach((h, i) => o[h] = r[i]);
      return o;
    });
}

function mine_(name, userId, tailRows) {
  return readAll_(name, tailRows).filter(r => r.userId === userId);
}

function appendRow_(name, obj) {
  const sh = getSheet_(name);
  const row = SCHEMA[name].map(h => obj[h] === undefined ? '' : obj[h]);
  sh.appendRow(row);
}

function log_(userId, action, detail) {
  appendRow_('History', { time: now_(), action: action, detail: detail || '', userId: userId });
}

function withLock_(fn) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try { return fn(); } finally { lock.releaseLock(); }
}

function rateLimit_(key, max, seconds) {
  const cache = CacheService.getScriptCache();
  const n = Number(cache.get(key) || 0);
  if (n >= max) throw new Error('Hệ thống đang bận, vui lòng thử lại sau ít phút.');
  cache.put(key, String(n + 1), seconds);
}

/** Chạy hàm này 1 lần trong trình soạn thảo để tạo sẵn các sheet, nạp giáo trình mẫu và cấp quyền. */
function setupSheets() {
  Object.keys(SCHEMA).forEach(getSheet_);
  seedIfEmpty_();
  secret_();
  return 'Đã khởi tạo các sheet: ' + Object.keys(SCHEMA).join(', ');
}

/** Lần đầu: nạp khóa "Nền tảng 30 ngày" vào sheet Courses và Curriculum. */
function seedIfEmpty_() {
  if (getSheet_('Courses').getLastRow() >= 2 && getSheet_('Curriculum').getLastRow() >= 2) return;
  withLock_(() => {
    const cs = getSheet_('Courses');
    const cu = getSheet_('Curriculum');
    if (cs.getLastRow() < 2) {
      cs.appendRow([DEFAULT_COURSE, 'Nền tảng 30 ngày', 'Từ Pinyin đến giao tiếp thực tế trong 30 ngày.', 'yes']);
    }
    if (cu.getLastRow() < 2) {
      const rows = getSeedCurriculum_().map(x => [
        DEFAULT_COURSE, String(x.day), x.week, x.title, x.objective,
        x.vocab.map(v => v.join('|')).join(';'), x.practice || '', ''
      ]);
      cu.getRange(2, 1, rows.length, SCHEMA.Curriculum.length).setValues(rows);
    }
  });
}

/* ================= XÁC THỰC TÀI KHOẢN ================= */
function hex_(bytes) {
  return bytes.map(b => ('0' + (b & 0xff).toString(16)).slice(-2)).join('');
}

function hashPw_(pw, salt) {
  let h = salt + ':' + pw;
  for (let i = 0; i < 300; i++) {
    h = hex_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, h + salt, Utilities.Charset.UTF_8));
  }
  return h;
}

function secret_() {
  const props = PropertiesService.getScriptProperties();
  let s = props.getProperty('TOKEN_SECRET');
  if (!s) {
    s = Utilities.getUuid() + Utilities.getUuid();
    props.setProperty('TOKEN_SECRET', s);
  }
  return s;
}

function sign_(payload) {
  return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(payload, secret_())).replace(/=+$/, '');
}

function makeToken_(userId) {
  const payload = userId + '.' + (Date.now() + TOKEN_DAYS * 86400000);
  return payload + '.' + sign_(payload);
}

/** Kiểm tra phiên đăng nhập, trả về userId. */
function requireUser_(token) {
  const t = String(token || '').split('.');
  if (t.length !== 3) throw new Error('AUTH_REQUIRED');
  if (sign_(t[0] + '.' + t[1]) !== t[2] || Number(t[1]) < Date.now()) throw new Error('AUTH_REQUIRED');
  return t[0];
}

function normUser_(v) {
  return String(v || '').trim().toLowerCase();
}

function register(p) {
  const username = normUser_(p && p.username);
  const password = String((p && p.password) || '');
  if (!/^[a-z0-9_.]{3,20}$/.test(username)) {
    throw new Error('Tên đăng nhập gồm 3 đến 20 ký tự: chữ thường không dấu, số, dấu chấm hoặc gạch dưới.');
  }
  if (password.length < 6 || password.length > 64) throw new Error('Mật khẩu cần từ 6 đến 64 ký tự.');
  rateLimit_('reg', 40, 3600);

  const userId = Utilities.getUuid();
  const salt = Utilities.getUuid();
  const hash = hashPw_(password, salt);

  return withLock_(() => {
    if (readAll_('Users').some(u => u.username === username)) throw new Error('Tên đăng nhập này đã có người dùng.');
    appendRow_('Users', { userId: userId, username: username, salt: salt, hash: hash, createdAt: now_(), lastLogin: now_() });
    const name = safe_(p.displayName, 40);
    if (name) upsertProfile_(userId, { learnerName: name });
    log_(userId, 'Tạo tài khoản', username);
    return { token: makeToken_(userId) };
  });
}

function login(p) {
  const username = normUser_(p && p.username);
  const password = String((p && p.password) || '');
  const cache = CacheService.getScriptCache();
  const failKey = 'fail:' + username;
  if (Number(cache.get(failKey) || 0) >= 5) throw new Error('Đăng nhập sai quá nhiều lần. Vui lòng thử lại sau 10 phút.');

  const u = readAll_('Users').find(x => x.username === username);
  if (!u || hashPw_(password, u.salt) !== u.hash) {
    cache.put(failKey, String(Number(cache.get(failKey) || 0) + 1), 600);
    throw new Error('Sai tên đăng nhập hoặc mật khẩu.');
  }
  cache.remove(failKey);
  touchLastLogin_(u.userId);
  return { token: makeToken_(u.userId) };
}

function touchLastLogin_(userId) {
  try {
    const sh = getSheet_('Users');
    const last = sh.getLastRow();
    if (last < 2) return;
    const ids = sh.getRange(2, 1, last - 1, 1).getDisplayValues();
    for (let i = 0; i < ids.length; i++) {
      if (ids[i][0] === userId) { sh.getRange(i + 2, 6).setValue(now_()); return; }
    }
  } catch (e) { /* không quan trọng */ }
}

/* ================= ĐỌC GIÁO TRÌNH TỪ SHEET (dùng chung) ================= */
function parseVocab_(s) {
  // A semicolon inside a meaning is not a record boundary; the next record has two pipes.
  return String(s || '').split(/[;；](?=[^;；\r\n|｜]+[|｜][^;；\r\n|｜]*[|｜])|[\r\n]+/)
    .map(x => x.split(/[|｜]/).map(y => y.trim()))
    .filter(a => a[0])
    .map(a => [a[0], a[1] || '', a[2] || '']);
}

function parsePractice_(s) {
  const a = String(s || '').split(/[|｜]/).map(x => x.trim());
  if (!a[0]) return null;
  return { prompt: a[0], answer: a[1] || '', pinyin: a[2] || '' };
}

/** Optional structured lesson data. Invalid cells keep the legacy lesson usable. */
function parseLessonContent_(s) {
  if (typeof s !== 'string' || !s.trim() || s.length > 48000) return null;
  try {
    const data = JSON.parse(s);
    const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);
    const text = (value, max, required) => typeof value === 'string' && value.length <= max && (!required || !!value.trim());
    if (!record(data) || !bridgeJsonValue_(data, 0, []) ||
        !Number.isInteger(data.minutes) || data.minutes < 1 || data.minutes > 600 ||
        ['lesson', 'review', 'mock'].indexOf(data.kind) === -1) return null;

    const list = (key, max, valid) => {
      const values = data[key] === undefined ? [] : data[key];
      if (!Array.isArray(values) || values.length > max || !values.every(valid)) throw new Error('LESSON_CONTENT_INVALID');
      return values;
    };
    const fields = (item, keys) => record(item) && keys.every(key => text(item[key], key === 'explanation' ? 4000 : 2000, false));
    const grammar = list('grammar', 20, item => fields(item, ['pattern', 'explanation', 'example', 'pinyin', 'meaning']) && text(item.pattern, 2000, true));
    const dialogue = list('dialogue', 80, item => fields(item, ['zh', 'py', 'vi']) && text(item.zh, 2000, true));
    const exercises = list('exercises', 50, item => fields(item, ['prompt', 'answer', 'pinyin', 'explanation']) &&
      text(item.prompt, 2000, true) &&
      (text(item.answer, 2000, true) || /^Tự đánh giá đoạn văn:/.test(item.prompt)) &&
      (item.alternatives === undefined || (Array.isArray(item.alternatives) && item.alternatives.length <= 20 && item.alternatives.every(answer => text(answer, 2000, true)))));
    const quiz = list('quiz', 100, item => fields(item, ['prompt', 'explanation']) && text(item.prompt, 2000, true) &&
      ['listening', 'reading'].indexOf(item.kind) !== -1 &&
      (item.audio === undefined || text(item.audio, 2000, false)) &&
      Array.isArray(item.options) && item.options.length >= 2 && item.options.length <= 8 && item.options.every(option => text(option, 2000, true)) &&
      Number.isInteger(item.answer) && item.answer >= 0 && item.answer < item.options.length);
    const reviewDays = list('reviewDays', 60, day => Number.isInteger(day) && day >= 1 && day <= 366);
    const tasks = list('tasks', 20, task => text(task, 2000, true));
    const pick = (item, keys) => {
      const value = {};
      keys.forEach(key => { if (item[key] !== undefined) value[key] = item[key]; });
      return value;
    };
    return {
      minutes: data.minutes,
      kind: data.kind,
      grammar: grammar.map(item => pick(item, ['pattern', 'explanation', 'example', 'pinyin', 'meaning'])),
      dialogue: dialogue.map(item => pick(item, ['zh', 'py', 'vi'])),
      exercises: exercises.map(item => pick(item, ['prompt', 'answer', 'alternatives', 'pinyin', 'explanation'])),
      quiz: quiz.map(item => pick(item, ['kind', 'prompt', 'audio', 'options', 'answer', 'explanation'])),
      reviewDays: reviewDays,
      tasks: tasks
    };
  } catch (_) {
    return null;
  }
}

function isActive_(v) {
  return ['no', 'false', '0', 'không', 'khong', 'off'].indexOf(String(v || '').trim().toLowerCase()) === -1;
}

function getCurriculumFor_(courseId, all) {
  return all
    .filter(r => r.courseId === courseId && Number(r.day) > 0)
    .map(r => ({
      day: Number(r.day),
      week: r.week,
      title: r.title,
      objective: r.objective,
      vocab: parseVocab_(r.vocab),
      practice: parsePractice_(r.practice),
      content: parseLessonContent_(r.content)
    }))
    .sort((a, b) => a.day - b.day);
}

/* ================= API CHO GIAO DIỆN (mọi hàm cần token) ================= */
function getBootstrapData(token) {
  const userId = requireUser_(token);
  seedIfEmpty_();

  const user = readAll_('Users').find(u => u.userId === userId);
  if (!user) throw new Error('AUTH_REQUIRED');

  const profile = {};
  mine_('Profile', userId).forEach(r => profile[r.key] = r.value);

  const allCurr = readAll_('Curriculum');
  const myProgress = mine_('Progress', userId).map(p => {
    p.courseId = p.courseId || DEFAULT_COURSE;
    return p;
  });
  const myQuizzes = mine_('Quizzes', userId).map(q => {
    q.courseId = q.courseId || DEFAULT_COURSE;
    return q;
  });

  // Danh sách khóa học đang bật, kèm tiến độ của riêng người này
  const courses = readAll_('Courses')
    .filter(c => c.courseId && isActive_(c.active))
    .map(c => {
      const lessons = getCurriculumFor_(c.courseId, allCurr);
      const doneDays = {};
      myProgress.forEach(p => {
        if (p.courseId === c.courseId && p.status === 'completed') doneDays[Number(p.day)] = true;
      });
      const total = lessons.length;
      const done = lessons.filter(l => doneDays[l.day]).length;
      return { id: c.courseId, name: c.name || c.courseId, description: c.description, total: total, done: done };
    });

  let courseId = profile.currentCourse;
  if (!courses.some(c => c.id === courseId)) courseId = courses.length ? courses[0].id : DEFAULT_COURSE;

  const curriculum = getCurriculumFor_(courseId, allCurr);

  return {
    username: user.username,
    profile: profile,
    courses: courses,
    courseId: courseId,
    totalDays: curriculum.length,
    curriculum: curriculum,
    progress: myProgress.filter(p => p.courseId === courseId),
    quizzes: myQuizzes.filter(q => q.courseId === courseId),
    vocabulary: mine_('Vocabulary', userId).reverse(),
    reviews: mine_('Reviews', userId),
    history: mine_('History', userId, 3000).reverse().slice(0, 40)
  };
}

function setCurrentCourse(token, courseId) {
  const userId = requireUser_(token);
  return withLock_(() => {
    const id = safe_(courseId, 60);
    const ok = readAll_('Courses').some(c => c.courseId === id && isActive_(c.active));
    if (!ok) throw new Error('Khóa học không tồn tại hoặc đang tắt.');
    upsertProfile_(userId, { currentCourse: id });
    log_(userId, 'Chuyển khóa học', id);
    return { ok: true };
  });
}

function upsertProfile_(userId, entries) {
  const sh = getSheet_('Profile');
  const last = sh.getLastRow();
  const existing = {};
  if (last >= 2) {
    sh.getRange(2, 1, last - 1, 3).getDisplayValues().forEach((r, i) => {
      if (r[2] === userId) existing[r[0]] = i + 2;
    });
  }
  Object.keys(entries).forEach(k => {
    if (existing[k]) sh.getRange(existing[k], 2).setValue(entries[k]);
    else sh.appendRow([k, entries[k], userId]);
  });
}

function saveLessonProgress(token, p) {
  const userId = requireUser_(token);
  return withLock_(() => {
    const courseId = safe_(p.courseId, 60) || DEFAULT_COURSE;
    const day = Number(p.day);
    const lessons = getCurriculumFor_(courseId, readAll_('Curriculum'));
    if (!day || !lessons.some(l => l.day === day)) throw new Error('Bài học không tồn tại trong khóa này.');
    const lesson = lessons.find(l => l.day === day);

    const sh = getSheet_('Progress');
    const last = sh.getLastRow();
    let rowIndex = -1;
    if (last >= 2) {
      const vals = sh.getRange(2, 1, last - 1, SCHEMA.Progress.length).getDisplayValues();
      for (let i = 0; i < vals.length; i++) {
        const cid = vals[i][4] || DEFAULT_COURSE;
        if (Number(vals[i][0]) === day && cid === courseId && vals[i][5] === userId) { rowIndex = i + 2; break; }
      }
    }
    const values = [[String(day), safe_(lesson.title, 200), p.completed ? 'completed' : 'in_progress', now_(), courseId, userId]];
    if (rowIndex > 0) sh.getRange(rowIndex, 1, 1, values[0].length).setValues(values);
    else sh.appendRow(values[0]);
    log_(userId, 'Hoàn thành bài học', '[' + courseId + '] Ngày ' + day + ': ' + safe_(lesson.title, 200));
    return { ok: true };
  });
}

function saveVocabulary(token, p) {
  const userId = requireUser_(token);
  return withLock_(() => {
    const word = safe_(p.word, 60), meaning = safe_(p.meaning, 200);
    if (!word || !meaning) throw new Error('Cần nhập chữ Hán và nghĩa.');

    const myVocab = mine_('Vocabulary', userId);
    if (myVocab.some(v => v.word === word)) {
      log_(userId, 'Từ vựng đã có', word);
      return { ok: true, duplicate: true };
    }
    if (myVocab.length >= MAX_VOCAB_PER_USER) throw new Error('Sổ tay đã đạt giới hạn ' + MAX_VOCAB_PER_USER + ' từ.');

    appendRow_('Vocabulary', {
      id: Utilities.getUuid(),
      word: word,
      pinyin: safe_(p.pinyin, 100),
      meaning: meaning,
      topic: safe_(p.topic, 100),
      example: safe_(p.example, 300),
      exampleMeaning: safe_(p.exampleMeaning, 300),
      createdAt: now_(),
      userId: userId
    });
    appendRow_('Reviews', {
      word: word,
      pinyin: safe_(p.pinyin, 100),
      meaning: meaning,
      status: 'due',
      dueDate: today_(),
      createdAt: now_(),
      userId: userId
    });
    log_(userId, 'Lưu từ vựng', word + ' = ' + meaning);
    return { ok: true };
  });
}

function saveQuizResult(token, p) {
  const userId = requireUser_(token);
  return withLock_(() => {
    const score = Math.max(0, Math.min(100, Number(p.score) || 0));
    appendRow_('Quizzes', {
      time: now_(),
      day: String(Number(p.day) || ''),
      score: String(score),
      total: '100',
      details: 'Đúng ' + safe_(p.details, 300) + ' câu',
      courseId: safe_(p.courseId, 60) || DEFAULT_COURSE,
      userId: userId
    });
    log_(userId, 'Làm bài kiểm tra', 'Điểm ' + score + '/100');
    return { ok: true };
  });
}

function saveProfile(token, p) {
  const userId = requireUser_(token);
  return withLock_(() => {
    const entries = {
      learnerName: safe_(p.learnerName, 40),
      dailyGoal: String(Math.max(1, Math.min(600, Number(p.dailyGoal) || 20))),
      notes: safe_(p.notes, 500)
    };
    upsertProfile_(userId, entries);
    log_(userId, 'Cập nhật hồ sơ', entries.learnerName);
    return { ok: true };
  });
}

/* ================= QUẢN TRỊ (chỉ chạy trong trình soạn thảo, không gọi từ web) ================= */

/**
 * Nhận lại dữ liệu học cũ (từ trước khi có tài khoản) về tài khoản của anh.
 * Cách dùng: đăng ký tài khoản trên web, điền tên đăng nhập vào OWNER_USERNAME ở đầu file, rồi chạy hàm này.
 */
function claimLegacyData() {
  const username = normUser_(OWNER_USERNAME);
  if (!username) throw new Error('Hãy điền OWNER_USERNAME ở đầu file trước.');
  const u = readAll_('Users').find(x => x.username === username);
  if (!u) throw new Error('Chưa có tài khoản "' + username + '". Hãy đăng ký trên web trước.');
  let count = 0;
  USER_SHEETS.forEach(name => {
    const sh = getSheet_(name);
    const last = sh.getLastRow();
    if (last < 2) return;
    const col = SCHEMA[name].indexOf('userId') + 1;
    const rng = sh.getRange(2, col, last - 1, 1);
    const vals = rng.getValues();
    vals.forEach(r => { if (r[0] === 'legacy') { r[0] = u.userId; count++; } });
    rng.setValues(vals);
  });
  return 'Đã chuyển ' + count + ' dòng dữ liệu cũ về tài khoản ' + username;
}

/** Đặt lại mật khẩu cho người quên. Điền ADMIN_RESET_USERNAME và ADMIN_RESET_PASSWORD rồi chạy. */
function adminResetPassword() {
  const username = normUser_(ADMIN_RESET_USERNAME);
  if (!username || ADMIN_RESET_PASSWORD.length < 6) throw new Error('Hãy điền ADMIN_RESET_USERNAME và mật khẩu mới (từ 6 ký tự) ở đầu file.');
  const sh = getSheet_('Users');
  const last = sh.getLastRow();
  const rows = sh.getRange(2, 1, Math.max(last - 1, 0), 6).getDisplayValues();
  for (let i = 0; i < rows.length; i++) {
    if (rows[i][1] === username) {
      const salt = Utilities.getUuid();
      sh.getRange(i + 2, 3, 1, 2).setValues([[salt, hashPw_(ADMIN_RESET_PASSWORD, salt)]]);
      return 'Đã đặt lại mật khẩu cho ' + username + '. Nhớ xóa mật khẩu khỏi ADMIN_RESET_PASSWORD.';
    }
  }
  throw new Error('Không tìm thấy tài khoản "' + username + '".');
}

/* ================= GIÁO TRÌNH MẪU (chỉ dùng để nạp lần đầu vào Sheet) ================= */
function getSeedCurriculum_() {
  const weeks = ['Nền tảng', 'Giao tiếp cơ bản', 'Tình huống đời sống', 'Mở rộng thực tế', 'Tổng ôn'];
  const L = [
    ['Làm quen Pinyin và cấu tạo âm', 'Nắm bảng Pinyin cơ bản và học các câu chào đầu tiên.', [['你好','nǐ hǎo','Xin chào'],['谢谢','xièxie','Cảm ơn'],['再见','zàijiàn','Tạm biệt'],['我','wǒ','Tôi']]],
    ['Bốn thanh điệu', 'Phân biệt và phát âm đúng 4 thanh điệu.', [['妈','mā','Mẹ (thanh 1)'],['麻','má','Tê, gai (thanh 2)'],['马','mǎ','Ngựa (thanh 3)'],['骂','mà','Mắng (thanh 4)']]],
    ['Chào hỏi hằng ngày', 'Chào hỏi lịch sự theo từng thời điểm.', [['您','nín','Ngài (kính trọng)'],['好','hǎo','Tốt'],['早上好','zǎoshang hǎo','Chào buổi sáng'],['晚安','wǎn ān','Chúc ngủ ngon']]],
    ['Giới thiệu bản thân', 'Nói tên và giới thiệu ngắn về mình.', [['叫','jiào','Tên là, gọi'],['名字','míngzi','Tên'],['是','shì','Là'],['人','rén','Người']], 'Hãy thử dịch câu “Xin chào, tôi tên là An” sang tiếng Trung.|你好，我叫安|Nǐ hǎo, wǒ jiào Ān'],
    ['Quốc tịch và ngôn ngữ', 'Nói mình là người nước nào, nói tiếng gì.', [['越南','Yuènán','Việt Nam'],['中国','Zhōngguó','Trung Quốc'],['说','shuō','Nói'],['汉语','Hànyǔ','Tiếng Hán']]],
    ['Số đếm 1 đến 10', 'Đếm số và đọc số điện thoại cơ bản.', [['一','yī','Một'],['二','èr','Hai'],['三','sān','Ba'],['十','shí','Mười']]],
    ['Ôn tập tuần 1', 'Củng cố các câu lịch sự thường dùng.', [['对不起','duìbuqǐ','Xin lỗi'],['没关系','méi guānxi','Không sao'],['请','qǐng','Xin mời'],['不客气','bú kèqi','Đừng khách sáo']]],
    ['Đại từ nhân xưng', 'Dùng đúng tôi, bạn, anh ấy, cô ấy, chúng tôi.', [['你','nǐ','Bạn'],['他','tā','Anh ấy'],['她','tā','Cô ấy'],['我们','wǒmen','Chúng tôi']]],
    ['Gia đình', 'Gọi tên các thành viên trong gia đình.', [['爸爸','bàba','Bố'],['妈妈','māma','Mẹ'],['哥哥','gēge','Anh trai'],['姐姐','jiějie','Chị gái']]],
    ['Hỏi và nói về tuổi', 'Hỏi tuổi và trả lời tuổi của mình.', [['岁','suì','Tuổi'],['多大','duō dà','Bao nhiêu tuổi'],['几','jǐ','Mấy'],['今年','jīnnián','Năm nay']]],
    ['Ngày tháng và thời gian', 'Nói hôm nay, ngày mai, hôm qua.', [['今天','jīntiān','Hôm nay'],['明天','míngtiān','Ngày mai'],['昨天','zuótiān','Hôm qua'],['现在','xiànzài','Bây giờ']]],
    ['Giờ giấc', 'Đọc giờ và nói về các ngày trong tuần.', [['点','diǎn','Giờ'],['分','fēn','Phút'],['半','bàn','Rưỡi'],['星期','xīngqī','Tuần, thứ']]],
    ['Câu hỏi thường gặp', 'Đặt câu hỏi với các từ để hỏi cơ bản.', [['什么','shénme','Cái gì'],['谁','shéi','Ai'],['哪里','nǎlǐ','Ở đâu'],['为什么','wèishénme','Tại sao']]],
    ['Ôn tập tuần 2', 'Dùng trợ từ và phó từ để câu tự nhiên hơn.', [['吗','ma','Không (trợ từ hỏi)'],['呢','ne','Còn... thì sao'],['也','yě','Cũng'],['都','dōu','Đều']]],
    ['Ăn uống', 'Nói về món ăn, đồ uống quen thuộc.', [['吃','chī','Ăn'],['喝','hē','Uống'],['水','shuǐ','Nước'],['饭','fàn','Cơm']]],
    ['Gọi món tại nhà hàng', 'Gọi món và thanh toán.', [['菜单','càidān','Thực đơn'],['点菜','diǎn cài','Gọi món'],['好吃','hǎochī','Ngon'],['买单','mǎidān','Thanh toán']]],
    ['Mua sắm và hỏi giá', 'Hỏi giá, mặc cả cơ bản.', [['多少钱','duōshao qián','Bao nhiêu tiền'],['贵','guì','Đắt'],['便宜','piányi','Rẻ'],['买','mǎi','Mua']]],
    ['Màu sắc', 'Gọi tên các màu thông dụng.', [['红色','hóngsè','Màu đỏ'],['蓝色','lánsè','Màu xanh dương'],['白色','báisè','Màu trắng'],['黑色','hēisè','Màu đen']]],
    ['Phương tiện giao thông', 'Nói về cách di chuyển.', [['出租车','chūzūchē','Taxi'],['地铁','dìtiě','Tàu điện ngầm'],['公共汽车','gōnggòng qìchē','Xe buýt'],['机场','jīchǎng','Sân bay']]],
    ['Hỏi đường', 'Hỏi và chỉ đường đơn giản.', [['左','zuǒ','Trái'],['右','yòu','Phải'],['直走','zhí zǒu','Đi thẳng'],['在','zài','Ở, tại']]],
    ['Ôn tập tuần 3', 'Các câu nhờ giúp đỡ khi đi lại.', [['请问','qǐngwèn','Xin hỏi'],['洗手间','xǐshǒujiān','Nhà vệ sinh'],['帮助','bāngzhù','Giúp đỡ'],['不知道','bù zhīdào','Không biết']]],
    ['Khách sạn', 'Đặt phòng và nhận phòng.', [['酒店','jiǔdiàn','Khách sạn'],['房间','fángjiān','Phòng'],['预订','yùdìng','Đặt trước'],['护照','hùzhào','Hộ chiếu']]],
    ['Du lịch tham quan', 'Hỏi về điểm đến, vé và chụp ảnh.', [['旅游','lǚyóu','Du lịch'],['景点','jǐngdiǎn','Điểm tham quan'],['照片','zhàopiàn','Ảnh'],['票','piào','Vé']]],
    ['Thời tiết', 'Nói về thời tiết hằng ngày.', [['天气','tiānqì','Thời tiết'],['热','rè','Nóng'],['冷','lěng','Lạnh'],['下雨','xià yǔ','Mưa']]],
    ['Công việc', 'Nói về nơi làm việc và đồng nghiệp.', [['工作','gōngzuò','Làm việc, công việc'],['公司','gōngsī','Công ty'],['同事','tóngshì','Đồng nghiệp'],['老板','lǎobǎn','Sếp']]],
    ['Họp và liên lạc', 'Trao đổi qua điện thoại, thư và ứng dụng.', [['会议','huìyì','Cuộc họp'],['电话','diànhuà','Điện thoại'],['邮件','yóujiàn','Thư điện tử'],['微信','Wēixìn','WeChat']]],
    ['Sở thích', 'Nói về điều mình thích.', [['喜欢','xǐhuan','Thích'],['音乐','yīnyuè','Âm nhạc'],['电影','diànyǐng','Phim'],['运动','yùndòng','Thể thao']]],
    ['Sức khỏe', 'Nói khi không khỏe, đi khám.', [['医生','yīshēng','Bác sĩ'],['医院','yīyuàn','Bệnh viện'],['头疼','tóuténg','Đau đầu'],['药','yào','Thuốc']]],
    ['Ôn tổng hợp', 'Kết hợp từ vựng các tuần để hội thoại liền mạch.', [['学习','xuéxí','Học tập'],['朋友','péngyou','Bạn bè'],['开心','kāixīn','Vui vẻ'],['希望','xīwàng','Hy vọng']]],
    ['Tổng kết lộ trình', 'Nhìn lại hành trình và đặt mục tiêu tiếp theo.', [['加油','jiāyóu','Cố lên'],['坚持','jiānchí','Kiên trì'],['进步','jìnbù','Tiến bộ'],['明天见','míngtiān jiàn','Mai gặp lại']]]
  ];

  return L.map((x, i) => {
    const day = i + 1;
    const w = Math.min(Math.ceil(day / 7), 5) - 1;
    return { day: day, week: weeks[w], title: x[0], objective: x[1], vocab: x[2], practice: x[3] || '' };
  });
}
