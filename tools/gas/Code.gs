/**
 * SBPB 운영실 구글 연동 — 회계장부(구글 시트) · 회의록(구글 독스) → 운영실 앱
 *
 * 설치: 공용 구글 계정으로 'SBPB 회계장부' 시트 › 확장 프로그램 › Apps Script 에 이 파일 전체를 붙여넣기.
 *       appsscript.json 도 같은 폴더의 파일로 교체. 시트 새로고침 → 메뉴 'SBPB › 자동 동기화 켜기'.
 *
 * 보안
 * - 비밀번호 · 키 저장 없음. 실행 계정(공용 구글 계정)의 구글 로그인으로 앱 서버에 접속.
 * - 앱 서버에는 gsync 컬렉션에만 씀 (아래 fsWrite_ 에서 강제). gsync 는 운영진만 읽음 (firestore.rules).
 * - 읽는 것: events 중 종류가 '회의'인 문서 · pub/roster(이름만, 참석자 표기용).
 * - 구글 문서는 '웹에 게시' 하지 않음. 문서 공유 설정은 드라이브에서 운영진 계정만 지정.
 */

// ---------- 설정 (기존 엑셀 양식으로 바꿀 때 이 부분만 수정) ----------
const LEDGER = {
  sheet: '장부',                 // 장부 탭 이름 (없으면 첫 번째 탭)
  openingLabel: '기초 잔액',     // 이 글자로 시작하는 칸의 오른쪽 칸 = 기초 잔액
  cols: {                        // 머리글 이름 (열 위치 무관)
    date: '날짜',
    kind: '구분',                // 수입 / 지출 (income · expense 열을 따로 쓰면 비워 둠)
    item: '항목',
    amount: '금액',
    memo: '메모',
    income: '',                  // 수입 금액 열이 따로 있으면 머리글 이름 입력 (예: '입금')
    expense: '',                 // 지출 금액 열이 따로 있으면 머리글 이름 입력 (예: '출금')
  },
  incomeWord: '수입',            // 구분 열에서 수입으로 볼 값
  recent: 10,                    // 앱에 보낼 최근 내역 수
};
const MEET = {
  type: '회의',                  // 앱 이벤트 종류
  folder: '01. 회의록',          // 회의록이 만들어질 폴더 (공용 폴더 바로 아래)
  template: 'SBPB 회의록 양식',  // 서식 문서 이름 (회의록 폴더 또는 공용 폴더 안)
  maxText: 30000,                // 앱에 보낼 회의록 본문 최대 글자 수
};
const FB = {
  project: 'sbpb-95e00',
  apiKey: 'AIzaSyAjinew5QBRwESUq9YpTJPPMYkT6dRuIWQ', // 웹 앱 공개 설정값과 같은 키 (비밀 아님)
  referer: 'https://sbpb-official.github.io/',
};
const TZ = 'Asia/Seoul';

// ---------- 메뉴 · 실행 ----------
function onOpen() {
  SpreadsheetApp.getUi().createMenu('SBPB')
    .addItem('지금 앱으로 보내기', 'syncNow')
    .addSeparator()
    .addItem('자동 동기화 켜기 (5분마다)', 'setup')
    .addItem('자동 동기화 끄기', 'teardown')
    .addToUi();
}
function setup() {
  teardown();
  ScriptApp.newTrigger('syncTimer').timeBased().everyMinutes(5).create();
  syncNow();
}
function teardown() {
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
}
function syncNow() {
  const msg = syncAll_(true);
  const P = PropertiesService.getScriptProperties();
  const auto = ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === 'syncTimer');
  const last = P.getProperty('lastTimer') || '기록 없음';
  const text = '이번 결과: ' + msg + '\n\n자동 동기화: ' + (auto ? '켜짐' : '꺼짐') + '\n마지막 자동 실행: ' + last;
  try { SpreadsheetApp.getUi().alert('SBPB 동기화', text, SpreadsheetApp.getUi().ButtonSet.OK); } catch (e) { console.log(text); }
}
function syncTimer() {
  const msg = syncAll_(false);
  PropertiesService.getScriptProperties().setProperty('lastTimer', Utilities.formatDate(new Date(), TZ, 'M/d HH:mm') + ' · ' + msg);
  console.log(msg);
}

function syncAll_(force) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return '다른 동기화 진행 중';
  const out = [];
  try {
    try { out.push(syncLedger_(force)); } catch (e) { out.push('장부 오류: ' + e.message); reportLedgerError_(e); }
    try { out.push(syncMeetings_(force)); } catch (e) { out.push('회의록 오류: ' + e.message); }
  } finally { lock.releaseLock(); }
  return out.join(' · ');
}

// ---------- 회계장부 ----------
function syncLedger_(force) {
  const ss = SpreadsheetApp.getActive();
  const mod = DriveApp.getFileById(ss.getId()).getLastUpdated().getTime();
  const P = PropertiesService.getScriptProperties();
  if (!force && String(mod) === P.getProperty('ledgerMod')) return '장부 변경 없음';

  const sh = ss.getSheetByName(LEDGER.sheet) || ss.getSheets()[0];
  const V = sh.getDataRange().getValues();
  const txt = v => String(v == null ? '' : v).trim();
  let hr = -1;
  for (let r = 0; r < Math.min(20, V.length); r++) if (V[r].map(txt).includes(LEDGER.cols.date)) { hr = r; break; }
  if (hr < 0) throw new Error(`'${LEDGER.cols.date}' 머리글 없음`);
  const H = V[hr].map(txt);
  const ci = k => LEDGER.cols[k] ? H.indexOf(LEDGER.cols[k]) : -1;
  const C = {}; ['date', 'kind', 'item', 'amount', 'memo', 'income', 'expense'].forEach(k => C[k] = ci(k));
  const split = C.income >= 0 || C.expense >= 0;
  if (!split && C.amount < 0) throw new Error(`'${LEDGER.cols.amount}' 머리글 없음`);

  let opening = 0;
  for (let r = 0; r < hr; r++) for (let c = 0; c < V[r].length - 1; c++)
    if (txt(V[r][c]).startsWith(LEDGER.openingLabel)) opening = num_(V[r][c + 1]);

  const rows = [];
  for (let r = hr + 1; r < V.length; r++) {
    const R = V[r]; const d = ymd_(R[C.date]);
    const cell = k => C[k] >= 0 ? R[C[k]] : '';
    let inc = 0, out = 0;
    if (split) { inc = num_(cell('income')); out = num_(cell('expense')); }
    else { const a = num_(cell('amount')); if (txt(cell('kind')) === LEDGER.incomeWord) inc = a; else out = a; }
    if (!d && !inc && !out) continue;
    const base = { date: d, item: cut_(cell('item'), 100), memo: cut_(cell('memo'), 200), n: r };
    if (inc) rows.push({ ...base, kind: 'in', amount: inc });
    if (out) rows.push({ ...base, kind: 'out', amount: out });
  }
  const month = Utilities.formatDate(new Date(), TZ, 'yyyy-MM');
  const sum = (list, k) => list.filter(x => x.kind === k).reduce((s, x) => s + x.amount, 0);
  const thisM = rows.filter(x => x.date.startsWith(month));
  const recent = rows.slice().sort((a, b) => (b.date || '').localeCompare(a.date || '') || b.n - a.n)
    .slice(0, LEDGER.recent).map(({ n, ...x }) => x);
  fsWrite_('gsync/ledger', {
    kind: 'ledger', title: ss.getName(), url: ss.getUrl(),
    opening, totalIn: sum(rows, 'in'), totalOut: sum(rows, 'out'),
    balance: opening + sum(rows, 'in') - sum(rows, 'out'),
    month, monthIn: sum(thisM, 'in'), monthOut: sum(thisM, 'out'),
    count: rows.length, recent, error: '', sheetUpdatedAt: mod, syncedAt: Date.now(),
  });
  P.setProperty('ledgerMod', String(mod));
  return `장부 ${rows.length}건 전송`;
}
function reportLedgerError_(e) {
  try { fsWrite_('gsync/ledger', { ...(fsGet_('gsync/ledger') || {}), error: cut_(e.message, 200), syncedAt: Date.now() }); } catch (x) {}
}

// ---------- 회의록 ----------
function syncMeetings_(force) {
  const root = rootFolder_();
  const folder = childFolder_(root, MEET.folder);
  const tplIt = folder.getFilesByName(MEET.template), tplIt2 = root.getFilesByName(MEET.template); // 서식: 회의록 폴더 또는 공용 폴더
  const tpl = tplIt.hasNext() ? tplIt.next() : tplIt2.hasNext() ? tplIt2.next() : null;
  const evs = fsQuery_('events', 'type', MEET.type);
  const have = {};
  fsList_('gsync').forEach(g => { if (g.kind === 'meeting' && g.eventId) have[g.eventId] = g; });
  let made = 0, upd = 0, gone = 0;
  let roster = null;
  const nameOf = id => {
    if (!roster) { roster = {}; const r = fsGet_('pub/roster'); ((r && r.members) || []).concat((r && r.guests) || []).forEach(m => roster[m.id] = m.name); }
    return roster[id] || '';
  };
  // 일정(일시 · 장소 · 참여자)은 앱이 원본
  const hdrOf = ev => {
    const time = [ev.startTime, ev.endTime].filter(Boolean).join('–');
    const ex = (ev.confirmedExtra || []).map(x => String(x).startsWith('g:') ? nameOf(String(x).slice(2)) : String(x).startsWith('n:') ? String(x).slice(2) : '');
    return { '일시': [ev.date, time].filter(Boolean).join(' '), '장소': ev.place || '', '참석': (ev.confirmed || []).map(nameOf).concat(ex).filter(Boolean).join(', ') };
  };
  for (const ev of evs) {
    const g = have[ev.id]; delete have[ev.id];
    const name = docName_(ev);
    if (!g || !g.docId) {
      if (ev.status === '취소' || !tpl) continue;
      const copy = tpl.makeCopy(name, folder);
      const doc = DocumentApp.openById(copy.getId()); const body = doc.getBody();
      const hv = hdrOf(ev);
      const fill = { '제목': '', ...hv };
      Object.keys(fill).forEach(k => body.replaceText('\\{\\{' + k + '\\}\\}', String(fill[k]).replace(/[\\$]/g, '\\$&')));
      doc.saveAndClose();
      fsWrite_('gsync/meet_' + ev.id, { kind: 'meeting', eventId: ev.id, docId: copy.getId(), url: copy.getUrl(), title: name, hdr: JSON.stringify(hv), text: exportText_(copy.getId()), blocks: docBlocks_(copy.getId()), docUpdatedAt: copy.getLastUpdated().getTime(), syncedAt: Date.now() });
      made++; continue;
    }
    let f; try { f = DriveApp.getFileById(g.docId); if (f.isTrashed()) f = null; } catch (e) { f = null; }
    if (!f) { fsWrite_('gsync/meet_' + ev.id, { ...g, url: '', text: '', docId: '', syncedAt: Date.now() }); continue; } // 문서가 지워지면 다음 실행 때 새로 만듦
    if (g.title === f.getName() && name !== f.getName()) f.setName(name); // 앱에서 제목 · 날짜를 바꾸면 문서 이름도 맞춤 (직접 바꾼 이름은 유지)
    const hv = hdrOf(ev), hj = JSON.stringify(hv);
    let mod = f.getLastUpdated().getTime();
    const docChanged = mod > (g.docUpdatedAt || 0);
    // 앱 일정이 바뀌었거나 문서가 수정되면 표의 일시 · 장소 · 참여자 칸을 앱 값으로 맞춤
    if ((hj !== g.hdr || docChanged || force) && fillHeader_(g.docId, hv)) mod = Date.now();
    if (force || docChanged || hj !== g.hdr || f.getName() !== g.title) {
      fsWrite_('gsync/meet_' + ev.id, { ...g, hdr: hj, title: f.getName(), url: f.getUrl(), text: exportText_(g.docId), blocks: docBlocks_(g.docId), docUpdatedAt: mod, syncedAt: Date.now() });
      upd++;
    }
  }
  // 앱에서 지워진 회의: 연동 기록만 삭제 (드라이브 문서는 보관)
  Object.keys(have).forEach(id => { fsDelete_('gsync/meet_' + id); gone++; });
  return `회의록 생성 ${made} · 갱신 ${upd}${gone ? ' · 정리 ' + gone : ''}${tpl ? '' : ` · '${MEET.template}' 문서 없음`}`;
}
// 표에서 항목 이름 칸 옆의 값 칸을 찾아 앱 값으로 고침 (다를 때만). 바뀌면 true
const HDR_LABELS = { '날짜 및 시간': '일시', '일시': '일시', '날짜': '일시', '장소': '장소', '참여자': '참석', '참석자': '참석', '참석': '참석' };
function fillHeader_(docId, hv) {
  const doc = DocumentApp.openById(docId); const body = doc.getBody(); let changed = false;
  const T = DocumentApp.ElementType;
  for (let i = 0; i < body.getNumChildren(); i++) {
    const el = body.getChild(i); if (el.getType() !== T.TABLE) continue;
    const tb = el.asTable();
    for (let r = 0; r < tb.getNumRows(); r++) {
      const row = tb.getRow(r); const cells = [];
      for (let c = 0; c < row.getNumCells(); c++) { const cell = row.getCell(c); if (cell.getColSpan() !== 0) cells.push(cell); }
      for (let c = 0; c + 1 < cells.length; c += 2) {
        const key = HDR_LABELS[cells[c].getText().trim()]; if (!key) continue;
        const cell = cells[c + 1]; const want = String(hv[key] || '');
        if (cell.getText().trim() === want) continue;
        while (cell.getNumChildren() > 1) cell.removeChild(cell.getChild(cell.getNumChildren() - 1));
        const p = cell.getChild(0);
        if (p.getType() === T.PARAGRAPH) p.asParagraph().setText(want); else cell.setText(want);
        changed = true;
      }
    }
  }
  doc.saveAndClose();
  return changed;
}
// 파일명: yymmdd_회의록_주요안건 (주요안건 = 앱 이벤트 제목)
function docName_(ev) {
  const d = String(ev.date || '').replace(/-/g, '').slice(2);
  return [d, '회의록', String(ev.title || '').replace(/[\\/]/g, ' ').trim()].filter(Boolean).join('_');
}
// 문서 구조 → 앱 표시용 블록: kv(표의 항목 · 값) · h(제목 줄) · li(번호 · 글머리 목록) · p(문단)
function docBlocks_(id) {
  const out = []; const cnt = {};
  const GL = DocumentApp.GlyphType;
  const mark = (li) => {
    const lid = li.getListId(), lv = li.getNestingLevel(), g = li.getGlyphType();
    const c = cnt[lid] = cnt[lid] || [];
    c[lv] = (c[lv] || 0) + 1; c.length = lv + 1;
    const n = c[lv];
    if (g === GL.NUMBER) return n + '.';
    if (g === GL.LATIN_LOWER) return String.fromCharCode(96 + ((n - 1) % 26) + 1) + '.';
    if (g === GL.LATIN_UPPER) return String.fromCharCode(64 + ((n - 1) % 26) + 1) + '.';
    if (g === GL.ROMAN_LOWER) return ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x'][(n - 1) % 10] + '.';
    if (g === GL.ROMAN_UPPER) return ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'][(n - 1) % 10] + '.';
    return '•';
  };
  const push = (b) => { if (out.length < 400) out.push(b); };
  const walk = (el) => {
    const T = DocumentApp.ElementType, t = el.getType();
    if (t === T.LIST_ITEM) { const li = el.asListItem(); const x = li.getText().trim(); if (x) push({ t: 'li', lv: Math.min(li.getNestingLevel(), 4), m: mark(li), x: cut_(x, 500) }); return; }
    if (t === T.PARAGRAPH) {
      const p = el.asParagraph(); const x = p.getText().trim(); if (!x) return;
      push({ t: p.getHeading() !== DocumentApp.ParagraphHeading.NORMAL ? 'h' : 'p', x: cut_(x, 1000) }); return;
    }
    if (t === T.TABLE) {
      const tb = el.asTable();
      for (let r = 0; r < tb.getNumRows(); r++) {
        const row = tb.getRow(r); const cells = [];
        for (let c = 0; c < row.getNumCells(); c++) { const cell = row.getCell(c); if (cell.getColSpan() !== 0) cells.push(cell); }
        if (cells.length === 1) {
          const cell = cells[0]; const simple = cell.getNumChildren() === 1 && cell.getChild(0).getType() === T.PARAGRAPH;
          if (simple) { const x = cell.getText().trim(); if (x) push({ t: 'h', x: cut_(x, 200) }); }
          else for (let i = 0; i < cell.getNumChildren(); i++) walk(cell.getChild(i));
        } else {
          for (let c = 0; c + 1 < cells.length; c += 2) push({ t: 'kv', k: cut_(cells[c].getText().trim(), 50), v: cut_(cells[c + 1].getText().trim(), 500) });
        }
      }
    }
  };
  const body = DocumentApp.openById(id).getBody();
  for (let i = 0; i < body.getNumChildren(); i++) walk(body.getChild(i));
  return out;
}
function exportText_(id) {
  const r = UrlFetchApp.fetch(`https://www.googleapis.com/drive/v3/files/${id}/export?mimeType=text/plain`,
    { headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() }, muteHttpExceptions: true });
  if (r.getResponseCode() !== 200) return '';
  return cut_(r.getContentText('UTF-8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n'), MEET.maxText);
}
function rootFolder_() {
  const sheetFolder = DriveApp.getFileById(SpreadsheetApp.getActive().getId()).getParents().next(); // 02. 회계장부
  return sheetFolder.getParents().next(); // 공용 폴더
}
function childFolder_(root, name) {
  const it = root.getFoldersByName(name);
  return it.hasNext() ? it.next() : root.createFolder(name);
}

// ---------- 앱 서버 (Firestore REST) ----------
const FS_BASE = `https://firestore.googleapis.com/v1/projects/${FB.project}/databases/(default)/documents`;
function fsFetch_(method, url, body) {
  const P = PropertiesService.getScriptProperties();
  const modes = P.getProperty('fsMode') === 'idp' ? ['idp', 'iam'] : ['iam', 'idp'];
  let last;
  for (const m of modes) {
    let headers;
    try {
      headers = m === 'iam'
        ? { Authorization: 'Bearer ' + ScriptApp.getOAuthToken(), 'x-goog-user-project': FB.project }
        : { Authorization: 'Bearer ' + fbIdToken_() };
    } catch (e) { last = e; continue; }
    const r = UrlFetchApp.fetch(url, { method, headers, contentType: 'application/json', payload: body ? JSON.stringify(body) : undefined, muteHttpExceptions: true });
    const code = r.getResponseCode();
    if (code === 401 || code === 403) { last = new Error(`${m} ${code} ${cut_(r.getContentText(), 200)}`); continue; }
    if (P.getProperty('fsMode') !== m) P.setProperty('fsMode', m);
    if (code === 404) return null;
    if (code >= 300) throw new Error(`서버 ${code} ${cut_(r.getContentText(), 200)}`);
    return r.getContentText() ? JSON.parse(r.getContentText()) : {};
  }
  throw new Error('앱 서버 접속 실패 · ' + (last && last.message));
}
// 공용 구글 계정의 구글 로그인 → 앱(Firebase) 로그인. 비밀번호 저장 없음.
function fbIdToken_() {
  const c = CacheService.getScriptCache(); const hit = c.get('fbIdToken'); if (hit) return hit;
  const r = UrlFetchApp.fetch('https://identitytoolkit.googleapis.com/v1/accounts:signInWithIdp?key=' + FB.apiKey, {
    method: 'post', contentType: 'application/json', muteHttpExceptions: true, headers: { Referer: FB.referer },
    payload: JSON.stringify({ postBody: 'access_token=' + ScriptApp.getOAuthToken() + '&providerId=google.com', requestUri: 'http://localhost', returnSecureToken: true, returnIdpCredential: false }),
  });
  const j = JSON.parse(r.getContentText() || '{}');
  if (!j.idToken) throw new Error('앱 로그인 실패 ' + ((j.error && j.error.message) || r.getResponseCode()));
  c.put('fbIdToken', j.idToken, 3000);
  return j.idToken;
}
function fsGet_(path) { const d = fsFetch_('get', `${FS_BASE}/${path}`); return d && d.fields ? fromFs_({ mapValue: { fields: d.fields } }) : null; }
function fsWrite_(path, obj) {
  if (!/^gsync\/[A-Za-z0-9_-]+$/.test(path)) throw new Error('gsync 외 쓰기 금지'); // 보안: 쓰기 범위 제한
  const fields = toFs_(obj).mapValue.fields;
  fsFetch_('patch', `${FS_BASE}/${path}`, { fields });
}
function fsDelete_(path) {
  if (!/^gsync\/[A-Za-z0-9_-]+$/.test(path)) throw new Error('gsync 외 삭제 금지');
  fsFetch_('delete', `${FS_BASE}/${path}`);
}
function fsList_(col) {
  const out = []; let tok = '';
  do {
    const d = fsFetch_('get', `${FS_BASE}/${col}?pageSize=300${tok ? '&pageToken=' + encodeURIComponent(tok) : ''}`) || {};
    (d.documents || []).forEach(x => out.push({ id: x.name.split('/').pop(), ...fromFs_({ mapValue: { fields: x.fields || {} } }) }));
    tok = d.nextPageToken || '';
  } while (tok);
  return out;
}
function fsQuery_(col, field, value) {
  const res = fsFetch_('post', `${FS_BASE}:runQuery`, { structuredQuery: { from: [{ collectionId: col }], where: { fieldFilter: { field: { fieldPath: field }, op: 'EQUAL', value: { stringValue: value } } } } }) || [];
  return res.filter(x => x.document).map(x => ({ id: x.document.name.split('/').pop(), ...fromFs_({ mapValue: { fields: x.document.fields || {} } }) }));
}
function toFs_(v) {
  if (v === null || v === undefined) return { nullValue: null };
  if (typeof v === 'boolean') return { booleanValue: v };
  if (typeof v === 'number') return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
  if (typeof v === 'string') return { stringValue: v };
  if (Array.isArray(v)) return { arrayValue: { values: v.map(toFs_) } };
  const fields = {}; Object.keys(v).forEach(k => fields[k] = toFs_(v[k]));
  return { mapValue: { fields } };
}
function fromFs_(x) {
  if ('stringValue' in x) return x.stringValue;
  if ('integerValue' in x) return Number(x.integerValue);
  if ('doubleValue' in x) return x.doubleValue;
  if ('booleanValue' in x) return x.booleanValue;
  if ('nullValue' in x) return null;
  if ('timestampValue' in x) return x.timestampValue;
  if ('arrayValue' in x) return (x.arrayValue.values || []).map(fromFs_);
  if ('mapValue' in x) { const o = {}; Object.entries(x.mapValue.fields || {}).forEach(([k, v]) => o[k] = fromFs_(v)); return o; }
  return null;
}

// ---------- 도우미 ----------
function num_(v) { if (typeof v === 'number') return v; const n = Number(String(v || '').replace(/[^0-9.\-]/g, '')); return isFinite(n) ? n : 0; }
function ymd_(v) {
  if (v instanceof Date && !isNaN(v)) return Utilities.formatDate(v, TZ, 'yyyy-MM-dd');
  const m = String(v || '').match(/(\d{4})\D+(\d{1,2})\D+(\d{1,2})/);
  return m ? `${m[1]}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}` : '';
}
function cut_(v, n) { const s = String(v == null ? '' : v); return s.length > n ? s.slice(0, n) : s; }
