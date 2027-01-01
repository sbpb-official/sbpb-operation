/* ---------- page shell + public snapshot block ---------- */
const PAGE_HEAD="<title>SBPB 운영실<\/title>\n<meta name=\"claude:viewport-fit-sides\" content=\"cover\">\n<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">\n<link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>\n<link rel=\"stylesheet\" href=\"https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@75..100,500..800&family=IBM+Plex+Sans+KR:wght@400;500;600;700&display=swap\">\n<script src=\"html2canvas-1.4.1.min.js\"><\/script>\n";
const SHELL="\n<header class=\"top\">\n  <div class=\"top-in\">\n    <a class=\"brand\" href=\"#home\" aria-label=\"SBPB 운영실 대시보드\"><img src=\"logo-t-dark.png\" alt=\"SBPB Tennis Club\" width=\"87\" height=\"58\"><div class=\"sub\"><b>운영실<\/b>사방팔방<\/div><\/a>\n    <nav class=\"tabs\" id=\"tabs\">\n      <a href=\"#home\">대시보드<\/a>\n      <a href=\"#members\">회원<\/a>\n      <a href=\"#draw\">대진표<\/a>\n      <a href=\"#events\">이벤트<\/a>\n      <a href=\"#courts\">코트<\/a>\n      <a href=\"#money\">정산<\/a>\n      <a href=\"#settings\">설정<\/a>\n    <\/nav>\n    <div class=\"conn\" id=\"conn\"><i><\/i><span>연결 중<\/span><\/div>\n    <button type=\"button\" class=\"mode-btn\" id=\"mode-btn\" data-act=\"mode-switch\" hidden>운영실<\/button>\n  <\/div>\n<\/header>\n<main id=\"view\"><\/main>\n<div id=\"gate\" class=\"gate\" hidden><form class=\"gate-card\" id=\"gate-form\"><img src=\"logo-g-xl.png\" alt=\"SBPB Tennis Club\" width=\"260\" height=\"173\"><div><span class=\"gate-badge\" id=\"gate-badge\" hidden>운영진 전용<\/span><h2>사방팔방 운영실<\/h2><p>운영진 비밀번호 입력<\/p><\/div><div class=\"pwrow\"><input class=\"in\" type=\"password\" id=\"gate-pw\" autocomplete=\"current-password\" placeholder=\"비밀번호\" aria-label=\"비밀번호\"><button type=\"button\" class=\"btn\" id=\"gate-eye\" aria-label=\"비밀번호 보기\">보기<\/button><\/div><p class=\"gate-hint\" id=\"gate-hint\">2시간 미사용 시 재입력 필요<\/p><button class=\"btn pri\" type=\"submit\" style=\"padding:10px\">입장하기<\/button><div class=\"err\" id=\"gate-err\" role=\"alert\"><\/div><\/form><button type=\"button\" class=\"btn ghost gate-alt\" id=\"gate-alt\">회원 화면으로<\/button><\/div>\n<div id=\"modal-root\"><\/div>\n<button type=\"button\" class=\"top-fab\" id=\"top-fab\" data-act=\"to-top\" aria-label=\"맨 위로\" tabindex=\"-1\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 15l6-6 6 6\"/><\/svg><\/button>\n<button type=\"button\" class=\"theme-fab\" id=\"theme-fab\" data-act=\"theme\" aria-label=\"화면 모드 전환\"><svg class=\"i-sun\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4.2\"/><path d=\"M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6\"/><\/svg><svg class=\"i-moon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z\"/><\/svg><\/button>\n\n";
const SKEL='<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"><style>:root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#000}img{max-width:100%}[hidden]:not([hidden=until-found i]){display:none!important}</style></head><body>';
document.body.insertAdjacentHTML('afterbegin',SHELL);
(function(){if(!/iPhone|iPad|iPod/.test(navigator.userAgent)&&!(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1))return;
  let m=document.querySelector('meta[name=viewport]');if(!m){m=document.createElement('meta');m.name='viewport';document.head.appendChild(m)}
  m.setAttribute('content','width=device-width,initial-scale=1,maximum-scale=1,viewport-fit=cover,interactive-widget=overlays-content')})();
(function(){try{const t=localStorage.getItem('sbpb-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}})();
(function(){const r=document.documentElement;function sync(){const v=window.visualViewport;if(!v)return;r.style.setProperty('--vvh',v.height+'px');r.style.setProperty('--vvt',v.offsetTop+'px')}
  if(window.visualViewport){visualViewport.addEventListener('resize',sync);visualViewport.addEventListener('scroll',sync)}sync()})();
const WEB=!!window.SBPB_WEB;
// show what broke instead of a blank page (send a screenshot of this box)
function showFatal(msg){try{const v=document.getElementById('view');const box=`<div class="banner" style="border-color:var(--bad);white-space:pre-wrap;word-break:break-all"><b>화면 오류</b> · 이 화면을 캡처해서 보내 주세요<br>${String(msg).replace(/[<>&]/g,'')}<br><button class="btn sm" onclick="location.reload()">새로고침</button></div>`;if(v&&!v.querySelector('.fatal')){v.insertAdjacentHTML('afterbegin','<div class="fatal">'+box+'</div>')}}catch(e){}}
// only errors from this app's own code (browsers hide other sites' script errors as "Script error.")
window.addEventListener('error',e=>{if(!e.filename||!/\/app\.js/.test(e.filename))return;showFatal((e.message||'오류')+' @app.js:'+e.lineno)});   // standalone web app (Firebase) — window.SBPB_WEB is set by index.html
let PUB={};try{PUB=window.SBPB_PUB||JSON.parse(document.getElementById('sbpb-pub').textContent||'{}')}catch(e){PUB={}}
// publish the encrypted public snapshot: web → Firestore doc, artifact → republish the page
function buildPage(pub){
  return SKEL+'\n'+PAGE_HEAD+'<style id="css">'+document.getElementById('css').textContent+'</style>\n<script type="application/json" id="sbpb-pub">'+JSON.stringify(pub).replace(/</g,'\\u003c')+'<\/script>\n<script id="app">'+document.getElementById('app').textContent+'<\/script>\n</body></html>';
}
/* ---------- crypto (PBKDF2 -> AES-GCM) ---------- */
const TE=new TextEncoder(),TD=new TextDecoder();
function u8b64(u8){let s='';for(let i=0;i<u8.length;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s)}
function b64u8(b){const s=atob(b);const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u}
async function deriveKey(pw,saltB64){const base=await crypto.subtle.importKey('raw',TE.encode(pw),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt:b64u8(saltB64),iterations:200000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},true,['encrypt','decrypt'])}
async function exportKey(k){return u8b64(new Uint8Array(await crypto.subtle.exportKey('raw',k)))}
async function importKey(b){return crypto.subtle.importKey('raw',b64u8(b),{name:'AES-GCM'},false,['decrypt','encrypt'])}
async function encryptJSON(obj,key){const iv=crypto.getRandomValues(new Uint8Array(12));const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,TE.encode(JSON.stringify(obj)));return {iv:u8b64(iv),ct:u8b64(new Uint8Array(ct))}}
async function decryptJSON(snap,key){const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:b64u8(snap.iv)},key,b64u8(snap.ct));return JSON.parse(TD.decode(pt))}

/* ---------- utils ---------- */
const $=s=>document.querySelector(s);
const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const parseYmd=s=>{if(!s)return null;const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const today0=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
const WD=['일','월','화','수','목','금','토'];
const fmtD=s=>{const d=parseYmd(s);return d?`${d.getMonth()+1}.${d.getDate()} (${WD[d.getDay()]})`:''};
const fmtFull=s=>{const d=parseYmd(s);return d?`${d.getFullYear()}.${pad(d.getMonth()+1)}.${pad(d.getDate())} (${WD[d.getDay()]})`:''};
const diffDays=s=>Math.round((parseYmd(s)-today0())/864e5);
/* square date box: month (small, grey) · day (large) · weekday (Sat blue, Sun red) */
const dateBox=ds=>{const d=ds?parseYmd(ds):null;if(!d||isNaN(d))return '<div class="datebox"><b>?</b></div>';const w=d.getDay();return `<div class="datebox"><span class="db-m">${d.getMonth()+1}월</span><b>${d.getDate()}</b><span class="db-w${w===0?' sun':w===6?' sat':''}">${WD[w]}요일</span></div>`};
/* 운영진: 연도별 임기 (staffYears {연도: 직책}). 화면 표시는 올해 기준, 내년만 정해진 경우 흐린 배지 */
const curY=()=>new Date().getFullYear();
const staffMap=m=>(m&&m.staffYears)||{};
const isStaff=(m,y=curY())=>Object.prototype.hasOwnProperty.call(staffMap(m),String(y));
const staffRole=(m,y=curY())=>staffMap(m)[String(y)]||'';
const nextStaff=m=>!isStaff(m)&&isStaff(m,curY()+1);
const staffChip=m=>isStaff(m)?` <span class="chip staff">${h((staffRole(m)||'운영진').slice(0,2))}</span>`:nextStaff(m)?` <span class="chip staff next" title="${curY()+1}년 운영진">${h((staffRole(m,curY()+1)||'운영진').slice(0,2))}</span>`:'';
const ddayLabel=s=>{const n=diffDays(s);return n===0?'D-DAY':n>0?`D-${n}`:`D+${-n}`};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const SEOUL=['강남구','강동구','강북구','강서구','관악구','광진구','구로구','금천구','노원구','도봉구','동대문구','동작구','마포구','서대문구','서초구','성동구','성북구','송파구','양천구','영등포구','용산구','은평구','종로구','중구','중랑구'];
/* 경기도 시 전체 (가나다순 · 군 제외, 군은 직접 입력) */
const NEAR=['고양시','과천시','광명시','광주시','구리시','군포시','김포시','남양주시','동두천시','부천시','성남시','수원시','시흥시','안산시','안성시','안양시','양주시','여주시','오산시','용인시','의왕시','의정부시','이천시','파주시','평택시','포천시','하남시','화성시'];
const EV_TYPES=['정기모임','내부대회','교류전','MT','개인대회','회의','기타'];
/* 보안: 회의 일정은 운영진 전용 · 회원은 vis=='all' 문서만 읽음 (firestore.rules · 회원 화면 쿼리) */
const evVis=e=>e&&e.type==='회의'?'staff':'all';
const EV_STATUS=['기획중','확정','완료','취소'];
const REG={weekday:6,start:'09:00',end:'12:00',gameStart:'09:25',gameStarts:['09:30','09:25'],place:'서울시립대',title:'SBPB 정기모임'};
/* 다음 정기모임: 이번 주 토요일(종료 시각이 지나면 다음 주) · 코트 측 취소의 대체일 중 가장 가까운 날 */
const mkDates=()=>{try{return (S.regstat||[]).filter(r=>isCourtCx(r)&&r.mkDate&&!r.mkUnused).map(r=>({d:r.mkDate,rs:r}))}catch(e){return []}};
function nextRegNow(){const n=new Date();const t=today0();const endM=REG.end.split(':').reduce((h,m)=>h*60+ +m,0),nowM=n.getHours()*60+n.getMinutes();if(n.getDay()===REG.weekday&&nowM>=endM)t.setDate(t.getDate()+1);let best=nextReg(t);
  const td=ymd(today0());mkDates().forEach(({d})=>{const passed=d<td||(d===td&&nowM>=endM);if(!passed&&d<best)best=d});return best}
function nextReg(from=today0()){const d=new Date(from);while(d.getDay()!==REG.weekday)d.setDate(d.getDate()+1);return ymd(d)}
const NOTE_KIND={yellow:'회의',pink:'할 일',sky:'아이디어',green:'결정'};
/* 전화번호: 숫자만 남겨 010-1234-5678 형태로 · 누르면 전화 연결 */
const telDigits=s=>String(s||'').replace(/[^0-9+]/g,'');
const fmtPhone=s=>{const d=telDigits(s);if(/^02\d{7,8}$/.test(d))return d.replace(/^(02)(\d{3,4})(\d{4})$/,'$1-$2-$3');if(/^0\d{9,10}$/.test(d))return d.replace(/^(0\d{2})(\d{3,4})(\d{4})$/,'$1-$2-$3');return String(s||'').trim()};
const telLink=s=>s?`<a class="tel" href="tel:${h(telDigits(s))}" data-act="tel">${h(fmtPhone(s))}</a>`:'';
/* 글 속 전화번호만 전화 연결 링크로 (나머지 글자는 이스케이프) */
const telText=t=>{const re=/(?:\+82[-\s.]?|0)\d{1,2}[-\s.)]?\d{3,4}[-\s.]?\d{4}/g;let out='',i=0,m;t=String(t||'');while((m=re.exec(t))){out+=h(t.slice(i,m.index))+telLink(m[0]);i=m.index+m[0].length}return out+h(t.slice(i))};
const normArea=s=>String(s||'').trim().replace(/\s+/g,'');
/* 거주지 표시: 서울은 "서울시 ○○구", 경기는 "경기도 ○○시" (저장 값은 구·시 그대로) */
const areaLabel=v=>{v=String(v||'').trim();if(!v||/^(서울|경기)/.test(v))return v;if(SEOUL.includes(v))return '서울시 '+v;if(NEAR.includes(v)||/시$/.test(v))return '경기도 '+v;return v};
function stars(lv){if(lv===null||lv===undefined||lv==='')return '<span class="muted small">레벨 모름</span>';lv=Number(lv)||0;let o='';for(let i=1;i<=5;i++){o+= lv>=i?'★':(lv>=i-.5?'<span class="half">★</span>':'<span class="off">★</span>')}return `<span class="stars" title="레벨 ${lv}">${o}</span>`}
function ageOf(b){const d=parseYmd(b);if(!d)return null;const t=today0();let a=t.getFullYear()-d.getFullYear();if(t.getMonth()<d.getMonth()||(t.getMonth()===d.getMonth()&&t.getDate()<d.getDate()))a--;return a}
function bdayIn(b,year){const d=parseYmd(b);if(!d)return null;let m=d.getMonth(),dd=d.getDate();if(m===1&&dd===29&&new Date(year,1,29).getMonth()!==1)dd=28;return `${year}-${pad(m+1)}-${pad(dd)}`}
function nextBday(b){const t=today0();let s=bdayIn(b,t.getFullYear());if(s&&parseYmd(s)<t)s=bdayIn(b,t.getFullYear()+1);return s}
function career(ym){if(!ym)return '';const [y,m]=ym.split('-').map(Number);const n=new Date();let mo=(n.getFullYear()-y)*12+(n.getMonth()+1-m);if(mo<0)return '';const yy=Math.floor(mo/12),mm=mo%12;return yy?`${yy}년${mm?' '+mm+'개월':''}`:`${mm}개월`}
const numOf=v=>Math.max(0,parseInt(String(v||'').replace(/[^\d]/g,''),10)||0);
document.addEventListener('input',e=>{const t=e.target;if(!t.dataset||!t.dataset.comma)return;const before=t.value.length-(t.selectionEnd||0);const n=String(t.value).replace(/[^\d]/g,'');t.value=n?Number(n).toLocaleString('ko-KR'):'';try{const p=Math.max(0,t.value.length-before);t.setSelectionRange(p,p)}catch(err){}});
function toast(msg){document.querySelectorAll('.toast').forEach(o=>o.remove());const t=document.createElement('div');t.className='toast';t.textContent=msg;document.body.appendChild(t);setTimeout(()=>t.remove(),2600)}
function lsGet(k,f){try{const v=localStorage.getItem(k);return v?JSON.parse(v):f}catch(e){return f}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}

/* ---------- star picker ---------- */
function starPicker(name,val,allowUnknown){
  return `<div class="starpick" data-sp="${name}"><input type="hidden" name="${name}" value="${val===null||val===undefined?'':val}"><div class="sp-stars" role="radiogroup" aria-label="실력 레벨">${[1,2,3,4,5].map(i=>`<span class="sp-star"><button type="button" class="sp-h l" data-act="sp" data-v="${i===1?1:i-0.5}" aria-label="별 ${i===1?1:i-0.5}개"></button><button type="button" class="sp-h r" data-act="sp" data-v="${i}" aria-label="별 ${i}개"></button><span class="sp-g" aria-hidden="true">★</span></span>`).join('')}</div>${allowUnknown?`<button type="button" class="sp-unk" data-act="sp" data-v="">모름</button>`:''}<span class="sp-desc"></span></div>`;
}
function paintPicker(el){const v=el.querySelector('input').value;const n=v===''?null:Number(v);el.querySelectorAll('.sp-star').forEach((st,i)=>{st.className='sp-star '+(n===null?'off':n>=i+1?'full':n>=i+0.5?'half':'off')});el.querySelector('.sp-desc').textContent=n===null?'레벨 모름 · 대진 편성 시 중간 레벨로 계산':(LEVEL_DESC[n]||'');const u=el.querySelector('.sp-unk');if(u)u.setAttribute('aria-pressed',String(n===null))}
const ACT={noop:()=>{}};
/* ---------- level dropdown (custom so the half star can be drawn) ---------- */
function levelSelect(name,val,allowUnknown){
  const opts=(allowUnknown?[null]:[]).concat(LEVELS);
  return `<div class="lvsel"><input type="hidden" name="${name}" value="${val===null||val===undefined?'':val}"><button type="button" class="in lv-btn" data-act="lv-open" aria-haspopup="listbox" aria-expanded="false"></button><div class="lv-pop" role="listbox" hidden>${opts.map(v=>`<button type="button" role="option" data-act="lv-pick" data-v="${v===null?'':v}">${v===null?'<span class="lv-unk">모름</span><span class="lv-d">레벨 모름 · 대진 편성 시 중간 레벨로 계산</span>':`${stars(v)}<span class="lv-n">${v.toFixed(1)}</span><span class="lv-d">${LEVEL_DESC[v]}</span>`}</button>`).join('')}</div></div>`;
}
function paintLv(el){const v=el.querySelector('input').value;const n=v===''?null:Number(v);el.querySelector('.lv-btn').innerHTML=(n===null?'<span class="lv-unk">모름</span><span class="lv-d">레벨 모름</span>':`${stars(n)}<span class="lv-n">${n.toFixed(1)}</span><span class="lv-d">${LEVEL_DESC[n]||''}</span>`)+'<span class="lv-caret" aria-hidden="true">▾</span>';el.querySelectorAll('.lv-pop button').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.v===v)))}
/* simple custom dropdown (one choice from a short list) */
function optSel(name,val,opts,ph='선택',{label=v=>v,none=true}={}){const list=[...opts];if(val&&!list.includes(val))list.push(val);
  return `<div class="lvsel optsel"><input type="hidden" name="${name}" value="${h(val||'')}"><button type="button" class="in pickbtn lv-btn${val?'':' ph'}" data-act="lv-open" data-ph="${h(ph)}" aria-haspopup="listbox" aria-expanded="false">${h(val?label(val):ph)}<span class="lv-caret" aria-hidden="true">▾</span></button><div class="lv-pop" role="listbox" hidden>${(none?['',...list]:list).map(v=>`<button type="button" role="option" data-act="opt-pick" data-v="${h(v)}" data-l="${h(v?label(v):'')}" aria-selected="${String(v===(val||''))}">${v?h(label(v)):'선택 안 함'}</button>`).join('')}</div></div>`}
ACT['opt-pick']=t=>{const el=t.closest('.optsel');const v=t.dataset.v;el.querySelector('input').value=v;const b=el.querySelector('.lv-btn');b.classList.toggle('ph',!v);b.innerHTML=h(v?(t.dataset.l||v):b.dataset.ph)+'<span class="lv-caret" aria-hidden="true">▾</span>';el.querySelectorAll('.lv-pop button').forEach(x=>x.setAttribute('aria-selected',String(x===t)));closeLv()};
/* long memo: preview in the form, edit in a larger window above the modal */
function bigMemo(name,val,ph,title){return `<div class="bigmemo"><textarea name="${name}" hidden>${h(val||'')}</textarea><button type="button" class="in memo-prev${val?'':' ph'}" data-act="memo-big" data-title="${h(title)}" data-ph="${h(ph)}">${h(val||ph)}</button></div>`}
ACT['memo-big']=t=>{const ta=t.closest('.bigmemo').querySelector('textarea');closeLv();
  const ov=document.createElement('div');ov.className='me-ov';ov.id='memoed';
  ov.innerHTML=`<div class="me-box" role="dialog" aria-modal="true" aria-label="${h(t.dataset.title)}"><div class="me-bar"><button type="button" class="btn ghost" data-act="me-cancel">취소</button><b>${h(t.dataset.title)}</b><button type="button" class="btn pri" data-act="me-done">완료</button></div><textarea class="in me-ta" placeholder="${h(t.dataset.ph)}"></textarea></div>`;
  ov._ta=ta;ov._btn=t;document.body.appendChild(ov);const e=ov.querySelector('.me-ta');e.value=ta.value;e.focus();e.setSelectionRange(e.value.length,e.value.length);e.scrollTop=e.scrollHeight};
ACT['me-cancel']=()=>{const ov=$('#memoed');if(ov)ov.remove()};
ACT['me-done']=()=>{const ov=$('#memoed');if(!ov)return;const v=ov.querySelector('.me-ta').value;ov._ta.value=v;const b=ov._btn;b.textContent=v||b.dataset.ph;b.classList.toggle('ph',!v);ov.remove()};
/* price and count fields: tapping again selects the whole number, so typing replaces it */
document.addEventListener('focusin',e=>{const t=e.target;if(!t.dataset||!(t.dataset.comma||t.dataset.selall))return;t._selAt=Date.now();setTimeout(()=>{try{t.setSelectionRange(0,t.value.length)}catch(_){t.select()}},30)});
document.addEventListener('mouseup',e=>{const t=e.target;if(t.dataset&&(t.dataset.comma||t.dataset.selall)&&t._selAt&&Date.now()-t._selAt<500){e.preventDefault();try{t.setSelectionRange(0,t.value.length)}catch(_){}}},true);
/* ---------- 업데이트 내역 ----------
   화면·기능이 바뀌는 배포마다 맨 위에 항목 추가 (id는 겹치지 않게, 날짜순).
   기기마다 마지막으로 본 id를 기억해, 다음 접속 때 그 이후 항목만 '업데이트' 창으로 보여 줌. 설정 탭에는 버전별 전체 기록 */
const NEWS=[
  {id:'2027-01-01',v:'1.23',date:'2027-01-01',items:[
    {k:'postersquare',t:'대진표 표 모서리 사각형 적용 (12px>0)'},
    {k:'postercorner',t:'대진표 이미지 표 모서리 · 테두리 표시 오류 수정 (하단 모서리 둥글게 마감 · 헤더 칸 정렬)'},
    {k:'regtime0925b',t:'2027-01-01 이후 정기모임 대진표 09:25 시작 시간 미적용 오류 수정 (저장된 시간과 관계없이 표시 · 생성 적용)'},
    {k:'regtime0925',t:'정기모임 경기 시간 변경 (1경기 09:30>09:25 시작 · 30분 단위 · 2027-01-02 대진표부터 적용, 상단 모임 시간 09:00–12:00 유지)'},
    {k:'postertime2',t:'대진표 타임 시간 표기 변경 (09:25 ~ 09:55 한 줄 · 타임 칸 84px>96px)'},
    {k:'posterzoom',t:'대진표 이미지 다운로드 화면 확대 · 축소 배율 영향 제거 (글자 크기 · 배치 원래대로 고정)'},
    {k:'courtabc2',t:'대진 히스토리 · 회원 화면 정기모임 코트 이름 A · B · C 표시 오류 수정 (저장값과 관계없이 표시 적용 · 1코트 형식 포함)'},
    {k:'courtabc',t:'정기모임 코트 이름 변경 (코트 1 · 2 · 3>코트 A · B · C, 대진 히스토리 · 저장된 초안 일괄 적용)'},
    {k:'postertime',t:'대진표 시간 표시 두 줄 고정 적용 (시작 · 종료 줄 분리 · 기기 · 확대 배율 관계없이 숫자 중간 줄바꿈 방지)'}]},
  {id:'2026-12-28',v:'1.22',date:'2026-12-28',items:[
    {k:'mverr',t:'회원 화면 데이터 불러오기 실패 안내 추가 (사용량 한도 초과 · 서버 연결 불가 등 원인 표시)'}]},
  {id:'2026-12-18',v:'1.21',date:'2026-12-18',items:[
    {k:'drawrestf',t:'대진 생성 필수 조건 여자 휴식 1회 이상 추가 (4번 · 전 타임 연속 출전 없음 · 휴식 2–4타임 우선, 여복 1회 이상 4번>5번)'},
    {k:'drawstaff',t:'대진 생성 추가 기준 운영진 우선 휴식 적용 (같은 경기 수면 일반 회원 먼저 출전)'},
    {k:'drawwd',t:'대진 생성 필수 조건 여복 1회 이상 추가 (4번 · 여자 참석자 4명 이상 시 여복 최소 1경기 · 행사 팀전 제외 · 조건 검증 반영)'}]},
  {id:'2026-12-17',v:'1.20',date:'2026-12-17',items:[
    {k:'scoreimp',t:'대진표 점수 파일 가져오기 추가 (같은 타임 · 같은 경기 자동 연결 · 미연결 경기 안내)'},
    {k:'tourcancel',t:'대회 결과 선택지 주최 측 취소 추가'},
    {k:'courtq',t:'코트 추가 코트 예약 이름 검색창 추가 (지역 필터와 함께 적용 · 띄어쓰기 무시)'}]},
  {id:'2026-12-09',v:'1.19',date:'2026-12-09',items:[
    {k:'notice',t:'대시보드 공지 히스토리 섹션 추가 (주요 공지 날짜 · 종류 · 개요 · 작성자 · 내용 기록 · 개요 목록 · 눌러 전체 확인 · 종류별 보기 · 내용 복사 · 접기 · 펼치기, 운영진 전용 · 엑셀 백업 포함)'},
    {k:'noticesec',t:'공지 히스토리 저장소 운영진 전용 적용 (notices 컬렉션 · 회원 읽기 범위 제외)'}]},
  {id:'2026-12-06',v:'1.18',date:'2026-12-06',items:[
    {k:'drawpri7',t:'대진 생성 필수 조건 우선순위 조정 (필수 페어 1번>7번 · 최근 페어 분산 필수 조건 6번 추가 · 직전 2회 정기모임 파트너 같은 팀 편성 지양 · 조건 검증 · 미충족 표시 반영)'},
  ]},
  {id:'2026-12-02',v:'1.17',date:'2026-12-02',items:[
    {k:'gsync-sec',t:'보안 · 구글 연동 데이터 운영진 전용 저장 (회원 읽기 차단 · 구글 문서 주소만 링크 허용)'},
    {k:'meetvis',t:'보안 · 회의 일정 회원 화면 비공개 처리 (서버 규칙 적용)'},
    {k:'meetdoc',t:'이벤트 회의 종류 추가 (구글 독스 회의록 자동 생성 · 파일명 yymmdd_회의록_주요안건 · 회의록 본문 동기화 · 표 항목 · 번호 목록 구조 반영 · 일시 · 장소 · 참여자 앱 기준 자동 반영 · 운영진 전용)'},
    {k:'gledger',t:'정산 탭 회계장부 섹션 추가 (구글 시트 연동 · 현재 잔액 · 이번 달 수입 · 지출 · 최근 내역)'},
    {k:'mustopp',t:'필수 페어 상대편 지정 추가 (선택 입력 · 지정 시 해당 두 사람과 대결 배정)'},
    {k:'mustpair',t:'대진표 필수 페어 추가 (참석자 · 두 사람 같은 팀 최소 1타임 · 최우선 조건 · 조건 검증 1번)'},
  ]},
  {id:'2026-11-30',v:'1.16',date:'2026-11-30',items:[
    {k:'tierfix',t:'대진 생성 레벨 기준 수정 (별표 레벨 우선 · 티어리스트는 같은 별표 레벨 안에서만 소수점 보정 · 팀 실력 균형 검증은 별표 레벨 기준)'},
  ]},
  {id:'2026-11-28',v:'1.15',date:'2026-11-28',items:[
    {k:'posterimg',t:'대진표 이미지 저장 방식 개선 (아이폰 글자 겹침 · 띄어쓰기 누락 · 칸 넘침 · 글자 비율 오류 수정)'},
    {k:'availtag',t:'대진표 늦참 · 조퇴 태그 컬러 조정 (라이트 · 다크 모드 동일 · 글자 대비 개선)'},
    {k:'avail',t:'대진표 참석 시간 설정 추가 (참석자 선택 · 늦참 · 조퇴 · 시간 밖 타임 미배정 · 경기 수 참석 타임 비례 · 휴식 칸 표시)'},
  ]},
  {id:'2026-11-27',v:'1.14',date:'2026-11-27',items:[
    {k:'courtfav',t:'코트 즐겨찾기 추가 (이름 옆 별표 · D-7 이내 예약 오픈 다음 순서 노출)'},
    {k:'courtopens',t:'코트 카드 예약 오픈 칸 배치 조정 (주민 우선 있는 코트 한 줄 2칸 · 없는 코트 한 줄 전체)'},
  ]},
  {id:'2026-11-25',v:'1.13',date:'2026-11-25',items:[
    {k:'indbar',t:'운영실 MO ver. 섹션 바로가기 추가 (대시보드 외 전 탭 · 상단 고정 · 누르면 이동 · 현재 섹션 표시)'},
    {k:'courtimport3',t:'코트 일괄 가져오기 빈 칸만 채우기 옵션 추가 (기존 입력값 유지 · 편의시설 합치기 · 이름 일치 우선)'},
    {k:'courtimport2',t:'코트 일괄 가져오기 메모 정리 옵션 추가 (요금 · 시간 · 연락처 항목 이동 시 메모 갱신)'},
    {k:'courtgrid',t:'코트 카드 항목 위치 통일 (같은 줄 카드끼리 항목 높이 맞춤 · 빈 항목 - 표시 · 연락처 · 이용 시간 · 취소 규정 · 예약 오픈 칸 항상 표시)'},
    {k:'postit2',t:'회원 화면 코트 안내 메모 문구 수정 (추가 요청 · 잘못된 정보 제보 안내)'},
    {k:'courtimport',t:'코트 일괄 가져오기 추가 (설정 › 데이터 가져오기 · 같은 이름 코트 정보 합치기 · 허용 형식만 저장)'},
    {k:'courtkv',t:'코트 카드 요금 · 이용 시간 · 편의시설 · 메모 간격 조정 (4px>12px) · 메모 전체 보기 버튼 제거 (3줄 초과 시 내부 스크롤)'},
    {k:'rentfold',t:'정기대관 코트 관리 연간 현황 · 취소 기록 아카이브 접기 · 펼치기 적용 (기본 접힘 · 기기별 상태 기억)'},
    {k:'courtfee2',t:'코트 요금 입력 개선 (장소 · 요일 · 시간대 · 단위 구분 · 최저 요금 표시 · 상세 펼치기)'},
    {k:'courthours',t:'코트 이용 시간 입력 · 표시 추가 (하절기 · 동절기 · 평일 · 주말 구분 · 오늘 기준 표시 · 상세 펼치기)'},
    {k:'courteq',t:'코트 카드 높이 통일 · 메모 3줄 표시 적용 (공공 · 사설 묶음별 · 메모 전체 보기)'},
    {k:'courtinfo2',t:'코트 카드 정보 순서 · 아이콘 조정 (주소 핀 · 연락처 전화기 아이콘 · 요금 · 편의시설 · 취소 규정 · 메모 순 · 주차 미선택 시 주차 불가 표시)'},
    {k:'courtcancel',t:'코트 취소 규정 입력 추가'},
    {k:'secrent',t:'정기대관 대관료 · 계약 기간 · 담당·연락처 · 메모 운영진 전용 저장 적용 (회원 화면 열람 불가 · 청구 금액 미표시)'},
    {k:'courtamen',t:'코트 편의시설 선택 · 표시 추가 (주차 · 샤워실 · 탈의실 · 화장실 · 야간 조명 · 매점 · 휴게실 · 버튼 선택 · 카드 칩 표시)'},
    {k:'courttel',t:'코트 연락처 입력 · 전화 연결 추가 (추가 코트 · 정기대관 담당·연락처 번호 터치 시 전화 연결)'},
    {k:'cheer',t:'오늘의 축하 · 응원 팝업 추가 (생일 · 개인대회 출전 · 기기별 하루 1회 · 운영실 · 회원 화면)'},
    {k:'secrules',t:'보안 규칙 강화 (운영진 목록 운영진만 열람 · 회원 화면 확정 대진표만 열람 · 공개본 읽기 규칙 제거)'},
    {k:'secevpriv',t:'행사 예산 · 설명 · 담당자 운영진 전용 저장 적용 (회원 화면 열람 불가)'},
    {k:'secbday',t:'회원 화면 생일 표시 조정 (월 · 일만 표시 · 출생 연도 비공개)'},
    {k:'securl',t:'코트 예약 · 지도 · 공 구매 링크 검증 적용 (http · https 주소만 허용)'},
    {k:'secpub',t:'예전 공개본 갱신 기능 · 비밀번호 해시 제거'},
    {k:'seclib',t:'이미지 저장 라이브러리 사이트 내부 제공 적용 (외부 CDN 미사용)'},
    {k:'phname',t:'행사 대진 참가 입력 예시 이름 변경 (일반 예시 이름 적용)'},
    {k:'mvcourtnote',t:'회원 화면 코트 추가 코트 예약 섹션 안내 메모 추가 (포스트잇 형태)'},
    {k:'bigo',t:'공 재고 공 구매 바로가기 버튼 텍스트 정렬 조정'},
  ]},
  {id:'2026-11-24',v:'1.12',date:'2026-11-24',items:[
    {k:'ballinfo',t:'공 재고 참고 메모 · 공 구매 바로가기 버튼 추가 (사용량 · 구매처 · 연습구 · 보관 장소)'},
    {k:'trfl',t:'행사 대진 결선 리그 추가 (조별 진출 3 · 6팀 시 부전승 없이 풀리그 · 우승 칸 · 연결선 표시)'},
    {k:'trtie',t:'리그 순위 동률 기준 적용 (승수 · 득실 · 맞대결 순)'},
    {k:'trrec',t:'대진 만들기 구성 추천 추가 (팀 수별 후보 · 총 경기 수 · 예상 시간)'},
    {k:'trref',t:'본선 · 결선 빈 칸 표기 변경 (조 경기 종료 전 "A조 1위" 형태)'},
    {k:'mvdraw',t:'회원 화면 대진표 탭 구성 변경 (이번 주 정기모임 대진표 상단 · 대진 히스토리 하단, 미등록 이름 · 임시 게스트 숨김)'},
    {k:'dhgap',t:'회원 화면 대시보드 상단 간격 조정 (버튼 없는 빈 줄 제거, 다음 모임 카드 · 요약 카드 간격 통일)'},
    {k:'dhwide',t:'대시보드 다음 모임 · 행사 카드 너비 조정 (아래 카드들과 좌우 끝 맞춤, PC ver. 버튼 날짜 줄 오른쪽 배치)'},
    {k:'dashout',t:'대시보드 로그아웃 버튼 추가 (행사 추가 옆 · 붉은 글씨 · 확인 창)'},
    {k:'verswipe',t:'설정 업데이트 기록 좌우 스와이프 쪽 넘기기 추가 (처음 · 끝에서 멈춤)'},
    {k:'staykeep',t:'운영실 로그인 유지 기준 변경 (하루 1회 재입력 > 로그아웃 전까지 유지)'},
    {k:'plalign',t:'대진표 참석자 목록 정렬 수정 (회원 · 게스트 성별 · 레벨 표시 시작 위치 통일)'},
    {k:'tiertab',t:'티어리스트 남자 · 여자 탭 성별 컬러 적용 (하늘색 · 분홍색, 편집 버튼과 구분)'},
    {k:'roundsbrk',t:'대진표 모임 설정 타임 수 · 쉬는 시간 입력 추가 (종료 시각 자동 계산, 정기모임 기본값 5타임 · 쉬는 시간 없음)'},
    {k:'postererr',t:'대진표 조건 검증 미충족 위치 표시 (경기 칸 · 이름 주황 표시 · 라이트 · 다크 동일 컬러, 눌러서 내용 확인, 이미지 다운로드 미반영)'},
    {k:'pclight',t:'PC ver. 라이트 모드 명도 상향 (배경 · 카드 · 안쪽 상자 · 선, #EBECEA>#F8F9F7)'},
    {k:'drawpc',t:'PC ver. 대진표 레이아웃 정렬 (모임 설정 · 참석자와 대진표 · 조건 검증 위 · 아래 끝 맞춤, 대진 통계 상단 여백 제거)'},
    {k:'dashpc',t:'PC ver. 대시보드 레이아웃 변경 (캘린더 옆 공유게시판 · 시작 · 끝 위치 정렬, 행사 · 대회 · 예약 오픈 · 회원 개요 하단 가로 배치 · 높이 맞춤)'},
    {k:'mvhide',t:'회원 화면 노출 범위 조정 (대진표 확정본만 표시 · 행사 담당 · 예산 숨김)'},
    {k:'board',t:'대시보드 공유게시판 추가 (칠판형 · 관련 회원 · 작성자 (운영진 이력 회원 · 버튼 선택) · 처리 완료, 운영진 전용)'}]},
  {id:'2026-11-23',v:'1.11',date:'2026-11-23',items:[
    {k:'extraord',t:'대진 생성 추가 기준 우선순위 지정 (상하위 우위 금지 · 티어리스트 반영 · 최근 페어 분산 순), 게스트 분산 기준 제거 · 번호 회색 표시'},
    {k:'slotdnd',t:'대진표 이름 끌어 놓기 교체 추가 (같은 타임 · 동성끼리, 휴대폰 길게 눌러 시작 · 교체 대상 확대 강조 · 근처 자리 자동 선택 · 딥그린 이름표 흰 글씨)'},
    {k:'drawcheck',t:'대진 생성 필수 조건 5가지 적용 (경기 수 균등 · 팀 평균 차 0.5 이하 · 연속 휴식 지양 · 전원 혼복 1회 · 같은 페어 최대 2회, 번호 = 우선순위) · 추가 조건 상하위 우위 금지, 대진표 하단 조건 검증 결과 표시'},
    {k:'lgdrag',t:'리그 경기 순서 끌어 놓기 저장 오류 수정'},
    {k:'tier',t:'회원 티어리스트 추가 (남녀 구분 · 편집 버튼으로 끌어 놓기 · 저장 시 반영 · 날짜별 히스토리 (변동 있을 때만 기록) · 되돌리기 · 운영진 전용), 대진 생성 실력 균형에 같은 성별 · 같은 레벨 안 순위 반영'},
    {k:'evedit',t:'행사 상세 수정 버튼 위치 이동 (박스 우상단 코너 · 연필 아이콘)'},
    {k:'regtime',t:'시립대 정기모임 행사 시간 일괄 입력 (09:00–12:00)'},
    {k:'evtime',t:'행사 시작 · 종료 시간 입력 추가 (10분 단위 · 선택 입력, 행사 상세 · 목록 · 대시보드 · 캘린더 표시)'},
    {k:'fabtone',t:'화면 모드 · TOP 버튼 컬러 개선 (연한 초록 바탕 · 초록 아이콘 · 그림자, 가시성 향상)'},
    {k:'guides',t:'기능 안내 문구 형식 통일 (i 아이콘 안내 바 · [대상] 눌러 [동작] 형식, 대진표 · 페어 · 대진 직접 입력 · 팀 · 리그 · 토너먼트 · 회비 · 정산 · 문구 복사 · 이미지 저장 12곳)'},
    {k:'stageui',t:'대진표 편집 안내 바 추가 (안내 문구 14px · 크게 보기 버튼 40px · 돋보기 아이콘), 저장 · 확정 · 이미지 다운로드 버튼 대진표 이미지 하단 이동'}]},
  {id:'2026-11-22',v:'1.10',date:'2026-11-22',items:[
    {k:'medit-fix',t:'회원 정보 수정 · 삭제 오류 수정 (행사 매치 수정과 버튼 충돌)'}]},
  {id:'2026-11-21',v:'1.9',date:'2026-11-21',items:[
    {k:'courtgo',t:'대시보드 예약 오픈 임박 클릭 시 코트 탭 해당 코트 카드 이동 (캘린더 날짜 팝업 예약 오픈 항목 포함)'},
    {k:'regleg',t:'캘린더 정기모임 범례 수정 (사각형>원형 · 시간 표기 제거 · 딥그린 컬러 적용), 범례 점 · 글자 간격 통일 (4px)'},
    {k:'moncal',t:'대시보드 이번 달 캘린더 추가 (일정 이름 표시 · 월 이동 · 스와이프), 연간 캘린더 접기 · 펼치기 전환 (기본 접힘)'},
    {k:'gateorder',t:'입장 화면 정보 순서 조정 (비밀번호 유지 안내 입력칸 아래 배치 · 운영실 · 회원 화면 전환 버튼 화면 하단 분리)'},
    {k:'gatestaff',t:'운영실 입장 화면 딥그린 테마 적용 (그린 버전 로고 · 운영진 전용 배지, 회원 입장 화면과 구분)'},
    {k:'mview',t:'회원 화면 추가 (회원 비밀번호 입장 · 대시보드 · 대진표 · 이벤트 · 코트 보기 전용, 운영실 전환 버튼)'},
    {k:'mpw',t:'설정 회원 비밀번호 관리 추가 (변경 · 마지막 변경일 · 6개월 경과 시 변경 권장)'}]},
  {id:'2026-11-20',v:'1.8',date:'2026-11-20',items:[
    {k:'askdel',t:'삭제 확인 창 통일 (회원 · 게스트 · 행사 · 대진표 · 코트 · 정산 등 저장 데이터 삭제 전 확인)'}]},
  {id:'2026-11-19',v:'1.7',date:'2026-11-19',items:[
    {k:'court-jamsil',t:'코트 추가 (잠실유수지 테니스장, 송파구체육회 이용안내 기준 · 송파구민 · 재직자 우선 접수)'},
    {k:'migfix',t:'데이터 일괄 반영 오류 수정 (신규 코트 미등록)'},
    {k:'lighttone',t:'라이트 모드 배경 · 카드 · 입력칸 컬러 톤다운 (#FAFAF9>#EBECEA, 눈부심 완화 · 보조 글자 대비 유지)'},
    {k:'trcolor',t:'토너먼트 대진표 컬러 개편 (로테이션 대진표와 종목 색 통일 · 우승 하이라이트 · 승리 경로 강조, 앱 · 이미지 공통)'},
    {k:'etcgames',t:'기타 행사 대진 섹션 기본 숨김 처리 (+ 버튼으로 추가)'},
    {k:'openlive',t:'코트 예약 오픈 표시 기준 수정 (오픈 당일 D-DAY 유지 · 주민 우선 예약 기간 표시)'}]},
  {id:'2026-11-18',v:'1.6',date:'2026-11-18',items:[
    {k:'sttabs',t:'대진 통계 박스 간격 조정 (0px>16px), 출석률 · 페어 통계 탭 구분'},
    {k:'evmobile',t:'MO ver. 행사 클릭 시 상세 화면 전환 (목록 복귀 시 스크롤 위치 유지)'},
    {k:'topfade',t:'TOP 버튼 노출 방식 개선 (스크롤 위치 따라 페이드 인 · 아웃)'},
    {k:'fabsize',t:'화면 모드 · TOP 버튼 크기 조정 (38px>44px)'},
    {k:'topfab',t:'TOP 버튼 추가 (전 탭 · 스크롤 시 노출)'},
    {k:'kpigo',t:'대시보드 요약 카드 클릭 시 해당 섹션 이동 추가'},
    {k:'mkday',t:'정기모임 대체일 반영 (취소일 행사 우선 노출 · 코트 측 취소 대체일 정기모임 처리)'},
    {k:'trlabel',t:'토너먼트 라운드명 표기 위치 개선 (층별 1회 · 좌측 고정)'},
    {k:'trtree',t:'토너먼트 대진표 트리 구조 개편 (연결선 · 대진 상자 구조)'},
    {k:'trvs',t:'토너먼트 매치 카드 VS 표기 추가'},
    {k:'trvert',t:'토너먼트 대진표 방향 변경 (하단 → 상단 진행, 우승 최상단)'},
    {k:'byepick',t:'토너먼트 부전승 직접 지정 기능 추가'},
    {k:'koname',t:'토너먼트 대진 구성 기준 수정 (1라운드 전원 경기 · 홀수 라운드만 부전승, 라운드명 규칙화)'},
    {k:'mform2',t:'매치 추가 옵션 노출 조건 수정 (리그 형식만 조 · 진출 옵션 노출), 참가자 성별 표시'},
    {k:'teambox',t:'행사 팀 카드 통합 (팀명 · 성적 · 멤버)'},
    {k:'mpick',t:'매치 참가자 선택 오류 수정 (개별 선택 · 선택 표시), 버튼 간격 조정'},
    {k:'mview',t:'대진 히스토리 매치별 보기 · 통합본 추가 (이미지 다운로드)'},
    {k:'matches',t:'행사 매치 모듈 추가 (종목 · 형식 조합, 매치별 대진 · 결과 · 순위)'},
    {k:'drawevbtn',t:'대진표 탭 행사 대진 버튼 제거 (행사 상세 매치 추가로 이동)'},
    {k:'eggames',t:'행사 경기 현황 추가 (팀 성적 상시 노출 · 경기별 점수)'},
    {k:'fperr',t:'저장 연결 끊김 안내 추가 (새로고침 버튼)'},
    {k:'areanogun',t:'거주지 · 직장 선택지 경기도 군 제외'},
    {k:'subsep',t:'행사 목록 메타 정보 간격 조정 (G 표시 · 구분점)'},
    {k:'logictime',t:'대진표 생성 로직 안내 정리 (설정값 항목 제외 · 최근 페어 분산 추가)'},
    {k:'memtbl',t:'PC ver. 회원 표 전화번호 열 추가 · 열 너비 조정'},
    {k:'balls',t:'정산 공 재고 관리 추가 (구매 · 사용 · 연습구)'},
    {k:'manualdraw',t:'행사 대진 직접 입력 기능 추가'},
    {k:'fmtsync',t:'대회 형식 변경 시 대진 재생성 연동'},
    {k:'pecell',t:'페어 칸 탭 입력 추가 (빈 칸 목록 선택 · 채워진 칸 해제)'},
    {k:'pairsave',t:'페어 설정 저장 오류 수정'},
    {k:'evsetup',t:'행사 상세 대진 준비 흐름 추가 (형식 선택 · 팀 · 페어 설정 · 대진 생성)'},
    {k:'areaall',t:'거주지 · 직장 선택지 경기도 전체 시 추가, 직접 입력 후 목록 복귀 개선'},
    {k:'evdraw',t:'대진표 행사 대진 생성 기능 추가 (형식 프리셋 · 옵션 조합)'},
    {k:'trtree',t:'행사 리그 · 토너먼트 결과 기록 개선 (리그 순서 변경 · 순위 자동 계산 · 승자만 기록 가능)'},
    {k:'tourney',t:'행사 토너먼트 기록 기능 추가 (조별 예선 · 본선 · 우승)'},
    {k:'evgames',t:'행사 팀전 기능 추가 (팀 설정 · 점수 입력 · 승수 · 득실 순위 · 시상)'},
    {k:'attdays',t:'출석률 상세 추가 (출석 · 결석 날짜 확인)'}]},
  {id:'2026-11-17c',alias:['2026-11-17b','2026-11-16e','2026-11-16b','2026-11-16c','2026-11-16d'],v:'1.5',date:'2026-11-17',items:[
    {k:'evbtn',t:'이벤트 상단 버튼 정리 (행사 추가 단일화)'},
    {k:'statpick',t:'페어 통계 대상 정리 (현 회원 한정)'},
    {k:'attendvote',t:'대진표 미보유 정기모임 출석 반영 (출석 투표 가져오기)'},
    {k:'drawstats',t:'대진 통계 추가 (정기모임 출석률 · 페어 통계)'},
    {k:'genhist',t:'대진 자동 생성 로직 개선 (최근 페어 분산 반영)'},
    {k:'mergepick',t:'미등록 이름 합치기 대상 정리 (게스트 · 미등록 순 · 회원 제외)'},
    {k:'mcard2',t:'MO ver. 회원 카드 정보 배치 개선 (기본 정보 · 연락 정보 2줄)'},
    {k:'phone',t:'회원 전화번호 추가 (클릭 시 전화 연결)'},
    {k:'arealabel',t:'거주지 표기 통일 (서울시 ○○구 · 경기도 ○○시)'},
    {k:'memberinfo',t:'회원 정보 일괄 가져오기 추가 (생년월일 · 거주지)'},
    {k:'mixfix',t:'지난 대진 경기 종류 자동 판정 개선 (성별 기준)'},
    {k:'singles',t:'대진표 단식 경기 표시 추가'},
    {k:'resbox',t:'코트 카드 오픈 상자 컬러 구분 (주민 우선 주황 · 일반 초록)'},
    {k:'resdday',t:'주민 우선 오픈 D-day 컬러 통일 (주황)'},
    {k:'chipgap2',t:'행사 목록 배지 · 상태 간격 · 정렬 조정 (8px)'},
    {k:'tempguest',t:'미등록 이름 명칭 변경 (일회성 > 임시 게스트)'},
    {k:'unregsort',t:'미등록 이름 목록 가나다순 정렬'},
    {k:'choicewrap',t:'선택 창 버튼 설명 줄바꿈 처리'},
    {k:'mergenick',t:'미등록 이름 합치기 개선 (본명 선택 · 닉네임 저장 · 되돌리기)'},
    {k:'tabs7',t:'MO ver. 탭 간격 조정 (7개 탭 한 화면 노출)'},
    {k:'unregreview',t:'미등록 이름 검수 기능 추가 (게스트 등록 · 합치기 · 일회성 표시)'},
    {k:'bracketcopy',t:'지난 대진 복사 기능 추가 (새 대진으로 복사 · 원본 날짜 수정 선택)'},
    {k:'blank',t:'대진표 공란 허용 옵션 추가'},
    {k:'archive',t:'대진 히스토리 섹션 추가 (지난 대진 기록 가져오기)'},
    {k:'historyui',t:'업데이트 기록 구성 개선 (버전 통합 · 페이지 단위 보기)'},
    {k:'news',t:'업데이트 안내 간소화 (버전 · 항목 수 안내)'},
    {k:'staff',t:'운영진 임기 연도 관리 추가'},
    {k:'partner',t:'개인 대회 외부 파트너 게스트 연동'},
    {k:'datebox',t:'날짜 박스 표기 개선 (월 · 일 · 요일)'},
    {k:'settings',t:'설정 탭 추가 (버전 정보 · 업데이트 기록 · 데이터 백업)'}]},
  {id:'2026-11-16a',v:'1.4',date:'2026-11-16',items:[
    {k:'cfxlabel',t:'확정 인원 게스트 표기 통일 · 배지 정렬 수정'},
    {k:'dateboxcenter',t:'날짜 박스 글자 정렬 수정'},
    {k:'court-imun',t:'코트 추가 (이문체육문화센터 테니스장)'},
    {k:'courtform',t:'코트 정보 입력 방식 개선 (면 수 · 요금 숫자 입력 · 바닥 · 실내외 선택)'},
    {k:'inputcolor',t:'입력값 글자색 수정 (본문색)'},
    {k:'priceselect',t:'금액 칸 탭 시 전체 선택 처리'},
    {k:'calendar',t:'달력 월 이동 개선 (버튼 확대 · 스와이프 · iOS 닫힘 오류 수정)'},
    {k:'confirmed',t:'행사 확정 인원 기능 추가 (멤버 체크 · 게스트 추가)'},
    {k:'dues',t:'월 회비 면제 버튼 제거'},
    {k:'birthday',t:'대시보드 생일 표기 개선 (날짜 · 요일 강조)'},
    {k:'bracketmenu',t:'대진표 이름 메뉴 닫기 개선 (재클릭 시 닫힘)'},
    {k:'inviter',t:'게스트 목록 초대 회원 표시 수정'},
    {k:'guestreset',t:'게스트 전 회원 기록 초기화 기능 추가'},
    {k:'chipgap',t:'이벤트 목록 배지 간격 조정'},
    {k:'result',t:'대회 결과 표기 정리 (우승 · 입상만 배지)'}]},
  {id:'2026-11-15',alias:['2026-11-14'],v:'1.3',date:'2026-11-15',items:[
    {k:'court-yongma',t:'코트 추가 (용마폭포공원 테니스장)'},
    {k:'court-jungnang',t:'코트 추가 (중랑구립테니스장)'},
    {k:'court-myeonmok',t:'코트 추가 (면목구립테니스장)'}]},
  {id:'2026-11-14c',alias:['2026-11-14b'],v:'1.2',date:'2026-11-14',part:'오후',items:[
    {k:'manualcal',t:'코트 오픈 규칙 날짜 직접 입력 달력 적용'},
    {k:'emptyrule',t:'코트 오픈 규칙 빈 값 저장 오류 수정'},
    {k:'feeclean',t:'코트 요금 · 메모 안내 문구 정리'},
    {k:'courtsync',t:'코트 정보 서버 동기화 오류 수정'},
    {k:'mapname',t:'코트 지도 링크 보완 (주소 미입력 시 이름 검색)'},
    {k:'timeinput',t:'시각 · 회비 시작 월 휠 입력 적용 (10분 단위)'},
    {k:'ledgercal',t:'행사 정산 표 달력 잘림 수정'},
    {k:'accordion',t:'아코디언 클릭 영역 확대 (제목 줄 전체)'},
    {k:'dashnext',t:'대시보드 다음 정기모임 표시 기준 수정 (종료 후 다음 모임 · 행사 대체 표시)'},
    {k:'drawdate',t:'대진표 기본 날짜 기준 수정 (정기모임 종료 후 다음 주)'},
    {k:'courtlist',t:'코트 목록 구성 개선 (공공 · 사설 구분 · 오픈 임박 순)'},
    {k:'courtcard',t:'코트 카드 배지 추가 (구 · 바닥 · 실내외 · 주소 지도 연결)'},
    {k:'courtadd',t:'코트 추가 · 정리 (아차산배수지 · 보라매 · 계남 · TS · 엠무브)'},
    {k:'drawsort',t:'대진표 참석자 가나다순 정렬'},
    {k:'evfilter',t:'이벤트 목록 필터 개선 (전체 · 예정 · 지난 이벤트)'},
    {k:'joined',t:'회원 가입일 일괄 입력 (2026.01.01)'},
    {k:'guestpair',t:'대진 생성 게스트 분산 반영'},
    {k:'swapcand',t:'대진표 자리 변경 후보 정리 (참석자 한정 · 창 높이 고정)'},
    {k:'modal',t:'입력 창 크기 통일 (고정 크기 · 내부 스크롤)'},
    {k:'dropdown',t:'선택 목록 펼침 방향 통일 (누른 위치 아래)'},
    {k:'dateinput',t:'날짜 입력 방식 개선 (일정 달력 · 생년월일 등 휠)'}]},
  {id:'2026-11-14a',v:'1.1',date:'2026-11-14',part:'오전',items:[
    {k:'relogin',t:'로그인 유지 기준 변경 (1일 1회 재입력)'},
    {k:'autoupdate',t:'홈 화면 앱 자동 업데이트 적용'},
    {k:'cancelreason',t:'정기모임 취소 사유 정리 (우천 · 코트 측 · 행사 대체 · 기타)'},
    {k:'errors',t:'오류 안내 개선 (오류 내용 · 저장 실패 원인 표시)'},
    {k:'memo3',t:'이벤트 메모 표시 개선 (3줄 말줄임 · 스티커 · 목록 보기)'},
    {k:'toast',t:'안내 메시지 위치 변경 (화면 중앙)'},
    {k:'cheer',t:'지난 대회 응원단 표시 정리 (응원 참석 멤버만)'}]},
  {id:'2026-11-13',v:'1.0',date:'2026-11-13',items:[
    {k:'webapp',t:'독립 웹사이트 전환 (휴대폰 · PC 실시간 연동)'},
    {k:'login',t:'운영진 공용 비밀번호 입장 적용'},
    {k:'migrate',t:'기존 데이터 전체 이전'}]},
  {id:'a-1112-3',alias:['a12','a11','a10','a9','a8','a7','a6','a5','a4','a3','a2','a1'],v:'0.4',date:'2026-11-12',part:'저녁 · Claude 아티팩트',items:[
    {k:'duecomma',t:'회비 금액 천 단위 쉼표 적용'},
    {k:'ledgerfirst',t:'행사 정산 표 첫 줄 기본 제공'},
    {k:'ledgerpick',t:'행사 정산 항목 · 결제 담당 선택 목록 적용'},
    {k:'ledgerpick2',t:'선택 목록 스크롤 · 선택 동작 수정'},
    {k:'bank',t:'모임 통장 관리 추가 (이월 잔액 · 수입 · 지출 · 월별 흐름 · 잔액 대조)'}]},
  {id:'a-1112-2',v:'0.3',date:'2026-11-12',part:'오전 · Claude 아티팩트',items:[
    {k:'zoom',t:'MO ver. 입력 시 화면 확대 방지'},
    {k:'prelim',t:'개인 대회 결과 명칭 변경 (예선 탈락 > 예선)'},
    {k:'years',t:'회원 등록 연도 관리 추가 (연장 · 게스트 전환 · 탈퇴)'},
    {k:'makeup',t:'정기대관 코트 측 취소 대체일 관리 추가'},
    {k:'money',t:'정산 탭 추가 (월 회비 · 행사 정산)'},
    {k:'duemsg',t:'미납 안내 문구 추가 (미리보기 · 복사)'},
    {k:'ledgersheet',t:'행사 정산 표 입력 방식 개선 (엑셀식 직접 입력)'},
    {k:'wording',t:'안내 문구 위치 표현 정리 (섹션명 지칭)'},
    {k:'dashclock',t:'대시보드 상단 개편 (실시간 시계 · 다음 정기모임 카드)'}]},
  {id:'a-1112-1b',v:'0.2',date:'2026-11-12',part:'새벽 2 · Claude 아티팩트',items:[
    {k:'regcancel',t:'정기모임 취소 기능 추가 (사유 선택 · 기록)'},
    {k:'courttab',t:'코트 탭 개편 (정기대관 관리 · 추가 코트 예약)'},
    {k:'mixgray',t:'대진표 잡복 컬러 변경 (회색)'},
    {k:'modal0',t:'MO ver. 입력 창 크기 · 스크롤 개선'},
    {k:'pickjump',t:'대진표 참석자 체크 시 스크롤 위치 유지'},
    {k:'guestpool',t:'게스트 명단 추가 (대진표 참석자 연동)'},
    {k:'gbadge',t:'대진표 게스트 배지 추가'},
    {k:'guestbtn',t:'대진표 게스트 추가 버튼 명칭 변경 (신규 게스트 추가)'},
    {k:'benchrows',t:'대진표 벤치 2줄 배치'},
    {k:'backup',t:'데이터 백업 · 화면 모드 전환 추가'},
    {k:'daypop',t:'캘린더 날짜 팝업 중앙 배치'},
    {k:'evtoggle',t:'이벤트 메모 펼침 방식 개선 (행사 클릭 · 목록 보기)'},
    {k:'entsort',t:'개인 대회 입력 개선 (가나다순 · 단식 구분)'},
    {k:'guestcols',t:'게스트 명단 열 구성 통일'},
    {k:'pinch',t:'MO ver. 본문 확대 · 축소 적용 (헤더 고정)'},
    {k:'courts0',t:'코트 예약 기능 추가 (오픈 규칙 · 요금 · 오픈 일정)'},
    {k:'cancelsmall',t:'정기모임 취소 창 간소화'}]},
  {id:'a-1112-1',v:'0.1',date:'2026-11-12',part:'새벽 1 · Claude 아티팩트',items:[
    {k:'start',t:'첫 버전 (대시보드 · 회원 · 대진표 · 이벤트 · 코트 예약)'},
    {k:'brand',t:'브랜드 디자인 적용 (로고 · 딥그린 헤더 · 중립 회색)'},
    {k:'bracket0',t:'대진표 자동 생성 · 이미지 저장 (카카오톡 공지 형식)'},
    {k:'logic0',t:'대진표 생성 로직 안내 정리'},
    {k:'gate',t:'비밀번호 입장 적용 (2시간 미사용 시 재입력)'},
    {k:'staff0',t:'운영진 직책 관리 추가'},
    {k:'birth',t:'회원 생년월일 추가 (만 나이 · 캘린더 생일)'},
    {k:'level0',t:'회원 레벨 표기 개선 (반 별 · 설명 선택 목록)'},
    {k:'area0',t:'회원 거주지 선택 목록 적용'},
    {k:'numcol',t:'회원 명단 번호 열 추가'},
    {k:'events0',t:'이벤트 기능 추가 (행사 기록 · 스티커 메모 · 개인 대회 · 응원단)'},
    {k:'regmark',t:'대시보드 정기모임 표시 정리'},
    {k:'overview',t:'대시보드 회원 개요 컬러 조정'},
    {k:'drawdate0',t:'대진표 날짜 자동 입력 · 게스트 모집 문구 미리보기'},
    {k:'calpop0',t:'캘린더 날짜 클릭 시 일정 요약 · 추가 · 삭제'}]}
];
const NEWS_KEY='sbpb-news-seen';
/* 본 상태는 "id#항목수"로 저장: 같은 날 항목이 추가되면 그만큼만 새로 안내 */
const newsMark=()=>NEWS[0].id+'#'+NEWS[0].items.length;
const verLabel=n=>n.date?fmtFull(n.date)+(n.part?' '+n.part:''):(n.period||'');
function newsUnseen(){const raw=lsGet(NEWS_KEY,null);let n=0;const vs=[];
  if(!raw){const cut=new Date();cut.setDate(cut.getDate()-14);NEWS.filter(x=>x.date&&parseYmd(x.date)>=cut).forEach(x=>{n+=x.items.length;vs.push(x.v)});return {n,vs}}
  const [sid,sn]=String(raw).split('#');const i=NEWS.findIndex(x=>x.id===sid||(x.alias||[]).includes(sid));
  const full=i<0?NEWS:NEWS.slice(0,i);full.forEach(x=>{n+=x.items.length;vs.push(x.v)});
  if(i>=0&&sn!==undefined&&NEWS[i].id===sid){const extra=NEWS[i].items.length-Number(sn);if(extra>0){n+=extra;vs.push(NEWS[i].v)}}
  return {n,vs}}
/* 오늘의 축하 · 응원: 오늘 생일 · 개인대회 출전 회원 (기기마다 하루 한 번 · 업데이트 안내 뒤) · 회원 화면 공개 범위 데이터만 사용 */
const CHEER_KEY='sbpb-cheer-day';
function cheerData(){const t=today0();const ds=ymd(t);
  const bd=S.members.filter(m=>m.birth&&ST(m)==='활동'&&bdayIn(m.birth,t.getFullYear())===ds).map(m=>m.name).filter(Boolean);
  const tr=eventsOn(ds).filter(e=>e.type==='개인대회'&&e.status!=='취소'&&(e.entrants||[]).length);return {ds,bd,tr}}
function maybeShowCheer(tries=0){const ready=loaded.has('events')&&S.members.length;if(!ready){if(tries<20)setTimeout(()=>maybeShowCheer(tries+1),1500);return}
  const c=cheerData();if(!c.bd.length&&!c.tr.length||lsGet(CHEER_KEY,'')===c.ds)return;
  if($('#modal-root').innerHTML){if(tries<200)setTimeout(()=>maybeShowCheer(tries+1),3000);return}
  lsSet(CHEER_KEY,c.ds);
  const bd=c.bd.length?`<div class="cheer-b"><span class="cheer-i" aria-hidden="true">🎂</span><div><b>오늘은 ${h(c.bd.join(', '))} 님 생일이에요!</b><p>다 같이 축하해 주세요 🎉</p></div></div>`:'';
  const tr=c.tr.map(e=>{const day=e.endDate&&e.date!==c.ds?Math.round((parseYmd(c.ds)-parseYmd(e.date))/864e5)+1:0;const who=(e.entrants||[]).map(nameOf).join(', ');const pt=ptNames(e);
    return `<div class="cheer-b"><span class="cheer-i" aria-hidden="true">🎾</span><div><b>${h(who)} 님이 오늘 ${day?`대회 ${day}일차 경기를 치러요!`:'대회에 출전해요!'}</b><p class="cheer-t">${h(e.title)}${e.division||e.category?` · ${h([e.division,e.category].filter(Boolean).join(' · '))}`:''}${pt.length?` · 파트너 ${h(pt.join(', '))}`:''}</p><p>모두 힘찬 응원 부탁드려요 💪</p></div></div>`}).join('');
  openModal('오늘의 축하 · 응원',`<div class="cheer-pop">${bd}${tr}</div>`,()=>{},'','sm');
  const f=$('#mform');if(f){f.querySelectorAll('.acts button:not([type=submit])').forEach(b=>b.hidden=true);const sb=f.querySelector('button[type=submit]');if(sb)sb.textContent='확인'}}
/* 운영실 MO ver. 섹션 인디케이터: 대시보드 외 탭 · 섹션 제목(h2)으로 칩 생성 · 누르면 이동 · 스크롤 위치 표시 */
const indOn=()=>!MV&&route!=='home'&&window.matchMedia('(max-width:720px)').matches;
function indTargets(v){return [...v.querySelectorAll('h2')].filter(h=>!h.closest('.modal,.ind-bar')&&h.offsetParent).map(h=>{const box=h.closest('section,.panel,.sec-h,details')||h;const raw=[...h.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join(' ')||h.textContent;const label=raw.replace(/\s+/g,' ').replace(/\s*[·\d].*$/,'').trim();return {box,label}}).filter(x=>x.label)}
function buildInd(v){v=v||$('#view');if(!v)return;const old=v.querySelector('.ind-bar');if(old)old.remove();if(!indOn())return;const ts=indTargets(v);if(ts.length<2)return;
  const head=v.querySelector('.page-head');const top=(head&&head.querySelector('h1')||{}).textContent||'맨 위';
  const bar=document.createElement('nav');bar.className='ind-bar';bar.setAttribute('aria-label','섹션 바로가기');
  bar.innerHTML=`<button type="button" data-ind="-1">${h(top.trim())}</button>`+ts.map((t,i)=>`<button type="button" data-ind="${i}">${h(t.label)}</button>`).join('');
  (head?head.after(bar):v.prepend(bar));bar._t=ts;const tp=$('.top');document.documentElement.style.setProperty('--ind-top',(tp?tp.getBoundingClientRect().height:0)+'px');indSpy()}
const indOff=()=>{const tp=$('.top');const bar=$('.ind-bar');return (tp?tp.offsetHeight:0)+(bar?bar.offsetHeight:0)+8};
document.addEventListener('click',e=>{const b=e.target.closest('.ind-bar [data-ind]');if(!b)return;const bar=b.closest('.ind-bar');const i=+b.dataset.ind;
  const y=i<0?0:bar._t[i].box.getBoundingClientRect().top+window.scrollY-indOff();window.scrollTo({top:Math.max(0,y),behavior:'smooth'})});
function indSpy(){const bar=$('.ind-bar');if(!bar||!bar._t)return;const off=indOff()+4;let a=-1;bar._t.forEach((t,i)=>{if(t.box.getBoundingClientRect().top<=off)a=i});
  if((window.innerHeight+window.scrollY)>=document.documentElement.scrollHeight-4)a=bar._t.length-1;
  bar.querySelectorAll('button').forEach(x=>{const on=+x.dataset.ind===a;if(on!==x.classList.contains('on')){x.classList.toggle('on',on);if(on)x.scrollIntoView({block:'nearest',inline:'center'})}})}
window.addEventListener('scroll',()=>{if(indSpy._r)return;indSpy._r=requestAnimationFrame(()=>{indSpy._r=0;indSpy()})},{passive:true});
window.addEventListener('resize',()=>{clearTimeout(buildInd._t);buildInd._t=setTimeout(()=>{const want=indOn();if(want!==!!$('.ind-bar'))buildInd()},200)});
function maybeShowNews(){if(RO||!NEWS.length)return;const {n,vs}=newsUnseen();
  if(!n){lsSet(NEWS_KEY,newsMark());return}
  if($('#modal-root').innerHTML){setTimeout(maybeShowNews,4000);return}
  /* 접속 때는 짧은 안내만: 상세는 설정 › 업데이트 기록 */
  const u=[...new Set(vs)];
  openModal('업데이트',`<div class="upd-note"><b class="upd-v">v${h(NEWS[0].v)}</b><p>${u.length>1?`v${h(u[u.length-1])}부터 v${h(u[0])}까지 `:''}${n}개 항목 변경</p><p class="muted">상세 내역은 설정 › 업데이트 기록에서 확인</p></div>`,()=>{},`<button type="button" class="btn" data-act="news-open">상세 보기</button>`,'sm');
  const f=$('#mform');if(f){f.querySelectorAll('.acts button:not([type=submit]):not([data-act=news-open])').forEach(b=>b.hidden=true);const s=f.querySelector('button[type=submit]');if(s)s.textContent='확인'}
  lsSet(NEWS_KEY,newsMark())/* 확인이든 × 든 한 번 보면 끝 */}
/* 설정 › 업데이트 기록: 고정 높이 상자 + 페이지 */
const VER_PER=2;let verPage=0;
function verBox(){const pages=Math.max(1,Math.ceil(NEWS.length/VER_PER));verPage=Math.min(Math.max(0,verPage),pages-1);
  const list=NEWS.slice(verPage*VER_PER,verPage*VER_PER+VER_PER);
  return `<div class="vers" id="vers">${list.map(n=>`<div class="ver"><div class="ver-h"><b>v${h(n.v||'')}</b><span>${h(verLabel(n))}</span><span class="ver-n">${n.items.length}개 항목</span></div><ul>${n.items.map(it=>`<li>${h(it.t||it)}</li>`).join('')}</ul></div>`).join('')}</div>
  <div class="ver-pg"><button type="button" class="btn sm" data-act="ver-pg" data-v="-1"${verPage===0?' disabled':''} aria-label="최신 쪽">‹ 최신</button><span class="num">${verPage+1} / ${pages}</span><button type="button" class="btn sm" data-act="ver-pg" data-v="1"${verPage>=pages-1?' disabled':''} aria-label="이전 버전 쪽">이전 ›</button></div>`}
/* 업데이트 기록 좌우 스와이프로 쪽 넘기기 (처음 · 끝에서는 멈춤) */
document.addEventListener('touchstart',e=>{const w=e.target.closest&&e.target.closest('#verwrap');if(!w)return;const t0=e.touches[0];w._sw={x:t0.clientX,y:t0.clientY}},{passive:true});
document.addEventListener('touchend',e=>{const w=e.target.closest&&e.target.closest('#verwrap');if(!w||!w._sw)return;const t1=e.changedTouches[0];const dx=t1.clientX-w._sw.x,dy=t1.clientY-w._sw.y;w._sw=null;
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5){const v=dx<0?1:-1;const pages=Math.max(1,Math.ceil(NEWS.length/VER_PER));if(verPage+v<0||verPage+v>pages-1)return;ACT['ver-pg']({dataset:{v}})}},{passive:true});
ACT['ver-pg']=t=>{verPage+=Number(t.dataset.v);const w=$('#verwrap');if(w){w.innerHTML=verBox();const v=$('#vers');if(v)v.scrollTop=0}};
ACT['news-open']=()=>{closeModal();verPage=0;location.hash='#settings'};
const APP_V=()=>NEWS.length?'v'+NEWS[0].v:'';
function closeLv(){if(typeof releaseRoom==='function')releaseRoom();document.querySelectorAll('.lv-pop').forEach(p=>{p.hidden=true;const w=p._wrap;if(w){delete p._wrap;if(w.isConnected){w.appendChild(p);w.querySelector('.dbtn').setAttribute('aria-expanded','false')}else p.remove();return}p.previousElementSibling&&p.previousElementSibling.setAttribute('aria-expanded','false')})}
document.addEventListener('click',e=>{if(!e.target.closest('.lvsel,.calpop'))closeLv()},true);
/* a popup inside a <label> must not re-trigger the label's button (it reset the calendar to the selected month) */
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.lv-pop')&&e.target.closest('label'))e.preventDefault()},true);
/* ---------- wheel picker (bottom sheet, scroll-snap columns) ---------- */
const WH=44;
function openWheel(title,cols,onDone,onChange){
  closeWheel();
  const ov=document.createElement('div');ov.className='wh-ov';ov.id='wheel';
  ov.innerHTML=`<div class="wh-sheet" role="dialog" aria-modal="true" aria-label="${h(title)}"><div class="wh-bar"><button type="button" class="btn ghost" data-act="wh-cancel">취소</button><b>${h(title)}</b><button type="button" class="btn pri" data-act="wh-done">완료</button></div><div class="wh-cols"><div class="wh-band" aria-hidden="true"></div>${cols.map((c,i)=>`<div class="wh-col" data-i="${i}" tabindex="0" style="flex:${c.flex||1}"></div>`).join('')}</div></div>`;
  document.body.appendChild(ov);
  const state={cols,onDone,onChange,el:ov};ov._st=state;
  cols.forEach((c,i)=>fillCol(ov,i,c.items,c.index||0));
  ov.addEventListener('click',e=>{if(e.target===ov)closeWheel()});
  ov.querySelectorAll('.wh-col').forEach(col=>{let t;col.addEventListener('scroll',()=>{clearTimeout(t);t=setTimeout(()=>settle(col),90)},{passive:true});
    col.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const i=Math.round(col.scrollTop/WH)+(e.key==='ArrowDown'?1:-1);col.scrollTo({top:i*WH,behavior:'smooth'})}});
    col.addEventListener('click',e=>{const it=e.target.closest('.wh-it');if(it)col.scrollTo({top:+it.dataset.i*WH,behavior:'smooth'})})});
}
function fillCol(ov,i,items,idx){const col=ov.querySelector(`.wh-col[data-i="${i}"]`);ov._st.cols[i].items=items;col.innerHTML=`<div class="wh-pad"></div>${items.map((it,j)=>`<div class="wh-it" data-i="${j}">${h(it.l)}</div>`).join('')}<div class="wh-pad"></div>`;idx=Math.max(0,Math.min(items.length-1,idx));col.scrollTop=idx*WH;ov._st.cols[i].index=idx;markCol(col,idx)}
function markCol(col,idx){col.querySelectorAll('.wh-it').forEach((x,j)=>x.classList.toggle('on',j===idx))}
function settle(col){const ov=$('#wheel');if(!ov)return;const i=+col.dataset.i;const c=ov._st.cols[i];const idx=Math.max(0,Math.min(c.items.length-1,Math.round(col.scrollTop/WH)));if(Math.abs(col.scrollTop-idx*WH)>1)col.scrollTo({top:idx*WH,behavior:'smooth'});c.index=idx;markCol(col,idx);ov._st.onChange&&ov._st.onChange(ov,i)}
function closeWheel(){const w=$('#wheel');if(w)w.remove()}
ACT['wh-cancel']=closeWheel;
ACT['wh-done']=()=>{const ov=$('#wheel');if(!ov)return;ov.querySelectorAll('.wh-col').forEach(col=>{const i=+col.dataset.i;ov._st.cols[i].index=Math.max(0,Math.min(ov._st.cols[i].items.length-1,Math.round(col.scrollTop/WH)))});const vals=ov._st.cols.map(c=>c.items[c.index].v);const f=ov._st.onDone;closeWheel();f(vals)};
/* birth date: typed (YYYY.MM.DD) or wheel */
function fmtBirth(b){return b?b.replace(/-/g,'.'):''}
function setBirth(iso){const hid=$('#birth-val'),txt=$('#birth-txt'),o=$('#age-out');if(!hid)return;hid.value=iso||'';if(txt)txt.value=fmtBirth(iso);if(o)o.value=iso?'만 '+ageOf(iso)+'세':''}
function birthDays(y,m){return new Date(y,m,0).getDate()}
ACT['birth-wheel']=()=>{
  const cur=parseYmd($('#birth-val').value)||new Date(1990,0,1);const ty=today0().getFullYear();
  const years=[];for(let y=ty;y>=1940;y--)years.push({v:y,l:y+'년'});
  const months=Array.from({length:12},(_,i)=>({v:i+1,l:(i+1)+'월'}));
  const days=(y,m)=>Array.from({length:birthDays(y,m)},(_,i)=>({v:i+1,l:(i+1)+'일'}));
  openWheel('생년월일',[{items:years,index:ty-cur.getFullYear(),flex:1.3},{items:months,index:cur.getMonth()},{items:days(cur.getFullYear(),cur.getMonth()+1),index:cur.getDate()-1}],
    vals=>{const [y,m,d]=vals;setBirth(`${y}-${pad(m)}-${pad(d)}`)},
    (ov,i)=>{if(i===2)return;const st=ov._st;const y=st.cols[0].items[st.cols[0].index].v,m=st.cols[1].items[st.cols[1].index].v;const n=birthDays(y,m);if(st.cols[2].items.length!==n)fillCol(ov,2,days(y,m),Math.min(st.cols[2].index,n-1))});
};
document.addEventListener('input',e=>{
  if(e.target.id!=='birth-txt')return;
  const d=e.target.value.replace(/\D/g,'').slice(0,8);let out=d.slice(0,4);if(d.length>4)out+='.'+d.slice(4,6);if(d.length>6)out+='.'+d.slice(6,8);e.target.value=out;
  const hid=$('#birth-val'),o=$('#age-out');
  if(d.length===8){const y=+d.slice(0,4),m=+d.slice(4,6),dd=+d.slice(6,8);const dt=new Date(y,m-1,dd);const ok=dt.getFullYear()===y&&dt.getMonth()===m-1&&dt.getDate()===dd&&dt<=today0()&&y>=1900;
    e.target.setCustomValidity(ok?'':'올바른 날짜 입력 필요');if(ok){const iso=`${y}-${pad(m)}-${pad(dd)}`;hid.value=iso;if(o)o.value='만 '+ageOf(iso)+'세'}else{hid.value='';if(o)o.value=''}}
  else{e.target.setCustomValidity(d.length?'8자리 숫자로 입력 (예: 19900115)':'');hid.value='';if(o)o.value=''}
});

/* ---------- date fields ----------
   달력: 일정 날짜 (요일이 보이도록) · 휠: 기본 정보 날짜 (생년월일·테니스 시작 연월·가입일) */
const fmtCal=(s,short)=>s?(short?fmtD(s):fmtFull(s)):'';
function calField(val,{name='',id='',extra='',cell=false,required=false,ph='날짜 선택'}={}){
  return `<div class="lvsel dfield${cell?' dcell':''}"${required?' data-required="1"':''} data-short="${cell?1:''}"><input type="hidden"${name?` name="${name}"`:''}${id?` id="${id}"`:''} ${extra} value="${h(val||'')}"><button type="button" class="${cell?'cell':'in'} pickbtn dbtn${val?'':' ph'}" data-act="cal-open" aria-haspopup="dialog">${val?fmtCal(val,cell):ph}<span class="lv-caret" aria-hidden="true">▾</span></button><div class="lv-pop calpop" hidden></div></div>`}
const calWrap=el=>{const p=el.closest('.calpop');return (p&&p._wrap)||el.closest('.dfield')};
let lastDown=null;document.addEventListener('pointerdown',e=>{lastDown=e.target},true);
function calHtml(pop){const wrap=calWrap(pop);const val=wrap.querySelector('input').value;const [y,m]=pop.dataset.ym.split('-').map(Number);
  const first=new Date(y,m-1,1),days=new Date(y,m,0).getDate(),td=ymd(today0());let cells=WD.map((w,i)=>`<span class="${i===0?'sun':i===6?'sat':''}">${w}</span>`).join('');
  for(let i=0;i<first.getDay();i++)cells+='<span></span>';
  for(let d=1;d<=days;d++){const ds=`${y}-${pad(m)}-${pad(d)}`;const wd=new Date(y,m-1,d).getDay();cells+=`<button type="button" data-act="cal-pick" data-v="${ds}" class="${wd===0?'sun':wd===6?'sat':''}${ds===td?' today':''}${ds===val?' sel':''}">${d}</button>`}
  return `<div class="cal-h"><button type="button" data-act="cal-nav" data-v="-1" aria-label="이전 달">‹</button><b>${y}년 ${m}월</b><button type="button" data-act="cal-nav" data-v="1" aria-label="다음 달">›</button></div><div class="cal-g">${cells}</div><div class="cal-f"><button type="button" data-act="cal-pick" data-v="${td}">오늘</button>${wrap.dataset.required?'':'<button type="button" data-act="cal-pick" data-v="">지우기</button>'}</div>`}
ACT['cal-open']=t=>{if(lastDown&&lastDown.isConnected!==undefined&&lastDown.closest&&lastDown.closest('.calpop'))return;const wrap=t.closest('.dfield');const pop=wrap.querySelector('.calpop')||[...document.querySelectorAll('body>.calpop')].find(p=>p._wrap===wrap);const open=pop.hidden;closeLv();if(!open)return;
  if(wrap.classList.contains('dcell')){pop._wrap=wrap;document.body.appendChild(pop)}/* table cells clip popups: show it at page level */
  const v=wrap.querySelector('input').value||ymd(today0());pop.dataset.ym=v.slice(0,7);pop.innerHTML=calHtml(pop);pop.hidden=false;t.setAttribute('aria-expanded','true');placePop(t,pop)};
/* swipe left/right on the calendar to change month */
document.addEventListener('touchstart',e=>{const g=e.target.closest&&e.target.closest('.calpop .cal-g');if(!g)return;const t0=e.touches[0];g._sw={x:t0.clientX,y:t0.clientY}},{passive:true});
document.addEventListener('touchend',e=>{const g=e.target.closest&&e.target.closest('.calpop .cal-g');if(!g||!g._sw)return;const t1=e.changedTouches[0];const dx=t1.clientX-g._sw.x,dy=t1.clientY-g._sw.y;g._sw=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5){const b=g.closest('.calpop').querySelector(`[data-act=cal-nav][data-v="${dx<0?1:-1}"]`);if(b)ACT['cal-nav'](b)}},{passive:true});
ACT['cal-nav']=t=>{const pop=t.closest('.calpop');let [y,m]=pop.dataset.ym.split('-').map(Number);m+=+t.dataset.v;if(m<1){m=12;y--}if(m>12){m=1;y++}pop.dataset.ym=`${y}-${pad(m)}`;const tmp=document.createElement('div');tmp.innerHTML=calHtml(pop);pop.querySelector('.cal-h b').textContent=tmp.querySelector('.cal-h b').textContent;pop.querySelector('.cal-g').replaceWith(tmp.querySelector('.cal-g'))};
ACT['cal-pick']=t=>{const wrap=calWrap(t);const inp=wrap.querySelector('input');const btn=wrap.querySelector('.dbtn');const v=t.dataset.v;
  inp.value=v;btn.classList.toggle('ph',!v);btn.innerHTML=(v?fmtCal(v,!!wrap.dataset.short):'날짜 선택')+'<span class="lv-caret" aria-hidden="true">▾</span>';closeLv();
  inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}))};
function wheelText(v,kind){if(!v)return '';const [y,m,d]=v.split('-').map(Number);return kind==='ym'?`${y}년 ${m}월`:`${y}.${pad(m)}.${pad(d)}`}
function wheelField(val,name,kind,title){return `<div class="wfield"><input type="hidden" name="${name}" value="${h(val||'')}"><button type="button" class="in pickbtn${val?'':' ph'}" data-act="wheel-open" data-kind="${kind}" data-title="${h(title)}">${val?wheelText(val,kind):'선택'}<span class="lv-caret" aria-hidden="true">▾</span></button></div>`}
ACT['wheel-open']=t=>{const wrap=t.closest('.wfield');const inp=wrap.querySelector('input');const kind=t.dataset.kind;const ty=today0().getFullYear();
  const cur=inp.value?inp.value.split('-').map(Number):[ty,today0().getMonth()+1,today0().getDate()];
  const top=kind==='ym'&&t.dataset.title!=='회비 시작 월'?ty:ty+1,bottom=kind==='ym'?1970:2015;const years=[];for(let y=top;y>=bottom;y--)years.push({v:y,l:y+'년'});
  const months=Array.from({length:12},(_,i)=>({v:i+1,l:(i+1)+'월'}));const days=(y,m)=>Array.from({length:birthDays(y,m)},(_,i)=>({v:i+1,l:(i+1)+'일'}));
  const cols=[{items:years,index:Math.max(0,top-cur[0]),flex:1.3},{items:months,index:(cur[1]||1)-1}];if(kind==='ymd')cols.push({items:days(cur[0],cur[1]||1),index:(cur[2]||1)-1});
  openWheel(t.dataset.title,cols,vals=>{const v=kind==='ym'?`${vals[0]}-${pad(vals[1])}`:`${vals[0]}-${pad(vals[1])}-${pad(vals[2])}`;inp.value=v;t.classList.remove('ph');t.innerHTML=wheelText(v,kind)+'<span class="lv-caret" aria-hidden="true">▾</span>'},
    kind==='ymd'?(ov,i)=>{if(i===2)return;const st=ov._st;const y=st.cols[0].items[st.cols[0].index].v,m=st.cols[1].items[st.cols[1].index].v;const n=birthDays(y,m);if(st.cols[2].items.length!==n)fillCol(ov,2,days(y,m),Math.min(st.cols[2].index,n-1))}:undefined)};


/* time: wheel (시 · 10분 단위) */
function timeField(val,{name='',id='',extra='',title='시각',clear=false}={}){return `<div class="wfield tfield${clear?' tclear':''}"><input type="hidden"${name?` name="${name}"`:''}${id?` id="${id}"`:''} ${extra} value="${h(val||'')}"><button type="button" class="in pickbtn${val?'':' ph'}" data-act="time-open" data-title="${h(title)}">${val?h(val):'선택'}<span class="lv-caret" aria-hidden="true">▾</span></button>${clear?`<button type="button" class="t-x" data-act="time-clear" aria-label="${h(title)} 지우기"${val?'':' hidden'}>×</button>`:''}</div>`}
ACT['time-clear']=t=>{const f=t.closest('.tfield');const inp=f.querySelector('input');inp.value='';const b=f.querySelector('.pickbtn');b.classList.add('ph');b.innerHTML='선택<span class="lv-caret" aria-hidden="true">▾</span>';t.hidden=true;inp.dispatchEvent(new Event('change',{bubbles:true}))};
/* 행사 시간 표시: 14:00–18:00 · 시작만 있으면 14:00~ */
const evTime=e=>e&&e.startTime?(e.endTime?`${e.startTime}–${e.endTime}`:`${e.startTime}~`):'';
ACT['time-open']=t=>{const inp=t.closest('.tfield').querySelector('input');const [hh,mm]=(inp.value||'10:00').split(':').map(Number);
  const hours=Array.from({length:24},(_,i)=>({v:i,l:pad(i)+'시'}));const ms=[0,10,20,30,40,50];if(!ms.includes(mm||0))ms.push(mm);ms.sort((x,y)=>x-y);const mins=ms.map(m=>({v:m,l:pad(m)+'분'}));
  openWheel(t.dataset.title,[{items:hours,index:hh||0},{items:mins,index:ms.indexOf(mm||0)}],vals=>{const v=`${pad(vals[0])}:${pad(vals[1])}`;inp.value=v;t.classList.remove('ph');t.innerHTML=h(v)+'<span class="lv-caret" aria-hidden="true">▾</span>';
    {const x=t.closest('.tfield').querySelector('.t-x');if(x)x.hidden=false}inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}))})};
/* court rule: 방식에 따라 일/요일 입력 또는 달력 */
document.addEventListener('change',e=>{const s=e.target;if(!s.matches||!s.matches('select[name$="type"]'))return;const g=s.closest('.grid3');if(!g||!g.querySelector('.rv-date'))return;
  const man=s.value==='manual';g.querySelector('.rv-text').hidden=man;g.querySelector('.rv-date').hidden=!man});

/* area: wheel with "직접 입력" */
const AREA_ITEMS=()=>[{v:'',l:'선택 안 함'},...SEOUL.map(a=>({v:a,l:areaLabel(a)})),...NEAR.map(a=>({v:a,l:areaLabel(a)})),{v:'__custom',l:'직접 입력'}];
function areaField(name,val,ph){
  const known=!val||SEOUL.includes(val)||NEAR.includes(val);
  const opt=(v,l)=>`<button type="button" role="option" data-act="area-pick" data-v="${h(v)}" aria-selected="${String(v===val)}">${h(l)}</button>`;
  return `<div class="areaf lvsel" data-area="${name}" data-ph="${h(ph)}"><button type="button" class="in pickbtn${val?'':' ph'}" data-act="area-open" aria-haspopup="listbox" aria-expanded="false"${known?'':' hidden'}>${h(val?areaLabel(val):ph)}<span class="lv-caret" aria-hidden="true">▾</span></button><div class="lv-pop" role="listbox" hidden>${opt('','선택 안 함')}<div class="lv-grp">서울</div>${SEOUL.map(a=>opt(a,a)).join('')}<div class="lv-grp">경기</div>${NEAR.map(a=>opt(a,a)).join('')}<div class="lv-grp">목록에 없으면</div><button type="button" role="option" data-act="area-pick" data-v="__custom">직접 입력</button></div><div class="area-cust"${known?' hidden':''}><input class="in" type="text" name="${name}" value="${h(val)}" placeholder="예: 세종시 · 인천 부평구"><button type="button" class="btn" data-act="area-open" aria-haspopup="listbox" aria-expanded="false">목록</button></div></div>`;
}
// dropdown lists (level, area): float over the form at the button, always fully on screen with their own scroll
// all custom dropdowns: open DOWNWARD from the pressed control, list scrolls inside.
// if there is not enough room below, the form (or page) scrolls up first to make room.
const POP_MIN=240;
function scrollBoxOf(el){return el.closest('.m-body')||el.closest('.modal')||null}
function roomBelow(btn,box){const vv=window.visualViewport;const vb=(vv?vv.offsetTop+vv.height:innerHeight);const lo=Math.min(vb,box?box.getBoundingClientRect().bottom:vb);return lo-btn.getBoundingClientRect().bottom-8}
function makeRoom(btn,need){const box=scrollBoxOf(btn);let below=roomBelow(btn,box);if(below>=need)return below;
  const d=need-below;
  if(box){const max=box.scrollHeight-box.clientHeight-box.scrollTop;if(max<d){box.dataset.padx=box.dataset.padx||box.style.paddingBottom||'';box.style.paddingBottom=(parseFloat(getComputedStyle(box).paddingBottom)+d-max+8)+'px'}box.scrollTop+=d}
  else{const b=document.body,max=document.documentElement.scrollHeight-innerHeight-scrollY;if(max<d){b.dataset.padx=b.dataset.padx||b.style.paddingBottom||'';b.style.paddingBottom=(parseFloat(getComputedStyle(b).paddingBottom)+d-max+8)+'px'}window.scrollBy(0,d)}
  return roomBelow(btn,box)}
function placePop(btn,pop){pop.style.maxHeight='none';const cal=pop.classList.contains('calpop');const cap=cal?460:360;const want=Math.min(pop.scrollHeight+2,cap);/* +border */
  const below=makeRoom(btn,cal?want:Math.min(want,POP_MIN));/* a calendar is shown whole */const r=btn.getBoundingClientRect();
  const w=Math.min(Math.max(r.width,240),innerWidth-16);const left=Math.max(8,Math.min(r.left,innerWidth-w-8));
  Object.assign(pop.style,{position:'fixed',left:left+'px',right:'auto',width:w+'px',minWidth:'0',maxHeight:Math.max(120,Math.min(cap,below))+'px',zIndex:'45',top:(r.bottom+4)+'px'})}
function releaseRoom(){document.querySelectorAll('[data-padx]').forEach(b=>{b.style.paddingBottom=b.dataset.padx;delete b.dataset.padx})}
function placeOpenPop(e){const p=document.querySelector('.lv-pop:not([hidden])');if(!p||(e&&e.target&&e.target.nodeType===1&&p.contains(e.target)))return;const b=p._wrap?p._wrap.querySelector('.dbtn'):p.previousElementSibling;if(b&&b.offsetParent)placePop(b,p);else closeLv()}
document.addEventListener('scroll',placeOpenPop,true);window.addEventListener('resize',()=>placeOpenPop());if(window.visualViewport)visualViewport.addEventListener('resize',()=>placeOpenPop());
ACT['area-open']=t=>{const wrap=t.closest('.areaf');const pop=wrap.querySelector('.lv-pop');const open=pop.hidden;closeLv();pop.hidden=!open;t.setAttribute('aria-expanded',String(open));if(open){placePop(t,pop);const s=pop.querySelector('[aria-selected="true"]');if(s)pop.scrollTop=s.offsetTop-pop.clientHeight/2+s.offsetHeight/2}};
ACT['area-pick']=t=>{const wrap=t.closest('.areaf');const btn=wrap.querySelector('.pickbtn');const inp=wrap.querySelector('input');const v=t.dataset.v;closeLv();
  const cust=wrap.querySelector('.area-cust');
  if(v==='__custom'){btn.hidden=true;cust.hidden=false;inp.value='';inp.focus();return}
  btn.hidden=false;cust.hidden=true;inp.value=v;btn.classList.toggle('ph',!v);btn.innerHTML=h(v?areaLabel(v):wrap.dataset.ph)+'<span class="lv-caret" aria-hidden="true">▾</span>';
  wrap.querySelectorAll('.lv-pop [data-act="area-pick"]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.v===v)));btn.focus()};
/* ---------- store ---------- */
const COLS=['members','events','notes','courts','brackets','guests','regstat','rentals','dues','ledger','names','attend','presets','balls','evpriv','rentpriv','gsync','notices'];
/* 보안: 행사 예산 · 설명 · 담당자는 운영진 전용 evpriv에 따로 저장 (events는 회원도 읽음) · 화면에서는 합쳐서 사용 */
const EV_PRIV=['budget','desc','owner'];
/* 보안: 정기대관 대관료 · 계약 기간 · 담당·연락처 · 메모도 운영진 전용 rentpriv에 따로 저장 (rentals는 회원도 읽음) */
const RENT_PRIV=['fee','from','to','contact','memo'];
const PRIV={events:{col:'evpriv',keys:EV_PRIV},rentals:{col:'rentpriv',keys:RENT_PRIV}};
const PRIV_OF={evpriv:'events',rentpriv:'rentals'};
const privMerge=base=>{const P=PRIV[base];const pv={};(S[P.col]||[]).forEach(x=>pv[x.id]=x);S[base]=(S[base]||[]).map(e=>{const x=pv[e.id];if(!x)return e;/* 비공개 문서가 없으면 원래 문서 값 그대로 (옮기기 전 데이터 보존) */const o={...e};P.keys.forEach(k=>{if(x[k]!=null)o[k]=x[k];else delete o[k]});return o})};
const evMerge=()=>privMerge('events');
const S={members:[],events:[],notes:[],courts:[],brackets:[],guests:[],regstat:[],rentals:[],dues:[],ledger:[],names:[],attend:[],presets:[],balls:[],evpriv:[],rentpriv:[],gsync:[],notices:[]};
const CANCEL_REASONS=['우천 취소','코트 측 취소','행사 대체','기타'];
const regStat=ds=>S.regstat.find(x=>x.id===ds);
const COURT_CX='코트 측 취소';
const isCourtCx=rs=>!!rs&&rs.status==='취소'&&rs.reason===COURT_CX;
// 대체일 상태: 미정 → 예정 → 사용 (지난 날짜) / 미사용 (표시 시)
const mkState=rs=>!rs?'미정':rs.mkUnused?'미사용':!rs.mkDate?'미정':diffDays(rs.mkDate)<0?'사용':'예정';
const mkOn=ds=>S.regstat.find(r=>isCourtCx(r)&&r.mkDate===ds&&!r.mkUnused);
const MK_CLS={'미정':'st-plan','예정':'st-plan','사용':'st-used','미사용':'st-del'};
function mkInfo(rs){if(!isCourtCx(rs))return '';const st=mkState(rs);
  return `<div class="mk-info">대체일 ${rs.mkDate?`<b>${fmtD(rs.mkDate)} ${h(rs.mkStart||REG.start)}–${h(rs.mkEnd||REG.end)}</b>`:'미정'} <span class="st ${MK_CLS[st]}">${st==='미정'?'지정 전':st==='미사용'?'미사용 · 비용 없음':st}</span></div>`}
function mkFields(rs){return `<div class="grid3"><label class="f">대체일${calField(rs.mkDate,{name:'mkDate'})}</label><label class="f">시작${timeField(rs.mkStart||REG.start,{name:'mkStart',title:'대체일 시작'})}</label><label class="f">종료${timeField(rs.mkEnd||REG.end,{name:'mkEnd',title:'대체일 종료'})}</label></div>`}
let db=null,userCap=null,myId=null,dl=null,mode='connecting',slow=false,RO=false,art=null,snapKey=null;
/* 회원 화면 (MV): 회원 공용 비밀번호로 들어오는 보기 전용 화면 · 운영실은 지금 앱 그대로 */
let MV=false,mvDenied=false,mvErr='';const MV_TABS=['home','draw','events','courts'];const MV_COLS=['courts','events','regstat','brackets','rentals','presets','names'];
const loaded=new Set();
const names={};
function loadLocal(){const d=lsGet('sbpb-local',null);if(d)COLS.forEach(c=>S[c]=d[c]||[])}
function saveLocal(){const o={};COLS.forEach(c=>o[c]=S[c]);lsSet('sbpb-local',o)}
function errMsg(e){const c=e&&e.code;if(WEB){const why=String(c||e&&e.message||'').replace(/^firestore\//,'');
  if(why==='failed-precondition'&&!errMsg._ask){errMsg._ask=1;setTimeout(async()=>{const ch=await choiceDialog({title:'저장 연결 끊김',msg:'앱이 오래 백그라운드에 있으면 휴대폰이 저장 연결을 끊음 · 새로고침하면 복구',choices:[{key:'go',label:'새로고침',sub:'입력 중이던 창은 닫힘 · 다시 저장 필요',cls:'pri'}]});errMsg._ask=0;if(ch==='go')location.reload()},50);return '저장 연결 끊김 · 새로고침 필요'}return why==='permission-denied'?'저장 권한 없음. 로그아웃 후 다시 로그인 필요 ('+why+')':why==='unavailable'?'인터넷 연결 확인 필요 ('+why+')':'저장 실패 ('+(why||'원인 미상')+')'}return c==='quota_exceeded'?'저장 공간 부족. 오래된 항목 삭제 후 재시도 필요':c==='invalid_argument'?'저장 권한 없음. 아티팩트 소유자에게 편집 권한 요청 필요':'저장 실패. 잠시 후 재시도 필요'}
async function put(col,id,data){
  if(RO){toast('보기 전용 화면에서는 수정 불가');throw new Error('read-only')}
  const body={...data,updatedAt:Date.now()};delete body.id;
  if(col==='events')body.vis=evVis(body);
  if(db&&PRIV[col]){const P=PRIV[col];const pv={};P.keys.forEach(k=>{if(body[k]!=null&&body[k]!==''){pv[k]=body[k]}delete body[k]});
    try{await db.collection(P.col).doc(id).set({...pv,updatedAt:body.updatedAt});await db.collection(col).doc(id).set(body)}catch(e){toast(errMsg(e));throw e}return}
  if(db){try{await db.collection(col).doc(id).set(body)}catch(e){toast(errMsg(e));throw e}}
  else{const i=S[col].findIndex(x=>x.id===id);const v={id,...body};if(i>=0)S[col][i]=v;else S[col].push(v);saveLocal();render()}
}
async function del(col,id){
  if(RO){toast('보기 전용 화면에서는 수정 불가');throw new Error('read-only')}
  if(db){try{await db.collection(col).doc(id).delete();if(PRIV[col])await db.collection(PRIV[col].col).doc(id).delete()}catch(e){toast(errMsg(e));throw e}}
  else{S[col]=S[col].filter(x=>x.id!==id);saveLocal();render()}
}
const pendingCount=()=>{const at=(PUB.snap&&PUB.snap.at)||0;return COLS.reduce((n,c)=>n+S[c].filter(x=>(x.updatedAt||0)>at).length,0)};
function setConn(){const c=$('#conn');const sp=c.querySelector('span');c.removeAttribute('data-act');c.removeAttribute('role');c.removeAttribute('tabindex');
  const mb=$('#mode-btn');if(mb){mb.hidden=!WEB||!(MV||mode==='db');mb.textContent=MV?'운영실':'회원 화면'}
  if(mode==='db'){c.className='conn on';const p=pendingCount();sp.textContent=slow?'동기화 지연':(art?`공개본 갱신${p?` · 변경 ${p}건`:''}`:'운영진 편집 모드');if(art){c.dataset.act='pub-open';c.setAttribute('role','button');c.setAttribute('tabindex','0');c.classList.add('click')}}
  else if(mode==='ro'&&WEB){c.className='conn click';sp.textContent='운영진 로그인';c.dataset.act='web-login';c.setAttribute('role','button');c.setAttribute('tabindex','0')}
  else if(mode==='ro'){c.className='conn';sp.textContent=PUB.snap?`보기 전용 · ${new Date(PUB.snap.at).toLocaleDateString('ko-KR',{month:'numeric',day:'numeric'})} 기준`:'보기 전용'}
  else if(mode==='local'){c.className='conn';sp.textContent='이 기기에만 저장'}}
async function resolveNames(ids){
  if(!userCap)return;const miss=[...new Set(ids)].filter(i=>i&&!(i in names));if(!miss.length)return;
  try{const ps=await userCap.profiles(miss);miss.forEach(i=>names[i]=(ps&&ps[i]&&ps[i].name)||'');render()}catch(e){}
}
async function boot(){
  const timer=setTimeout(()=>{if(mode==='db'&&loaded.size<COLS.length){slow=true;setConn();render()}},10000);
  const c=window.claude;
  if(!c||!c.use){mode='local';loadLocal();setConn();render();return}
  const [d,u]=await Promise.all([c.use('db'),c.use('user')]);
  userCap=u;let canWrite=null;
  if(u){try{canWrite=await u.can('data.write')}catch(e){}try{myId=await u.id()}catch(e){}}
  c.use('downloads').then(x=>{dl=x});
  if(!d||canWrite===false){clearTimeout(timer);await enterRO();if(WEB&&window.SBPB_WEB.user())toast('운영진 권한 없는 계정. 운영진 계정에 이메일 등록 필요');return}
  db=d;mode='db';setConn();setTimeout(maybeShowNews,1800);setTimeout(maybeShowCheer,2600);
  c.use('artifact').then(x=>{art=x;setConn();render()});
  const fresh=new Set();let migRan=false;
  COLS.forEach(col=>{
    db.collection(col).onSnapshot(snap=>{
      S[col]=snap.docs.map(d=>({id:d.id,...d.data()}));if(PRIV[col])privMerge(col);else if(PRIV_OF[col])privMerge(PRIV_OF[col]);
      loaded.add(col);
      if(!snap.metadata.fromCache)fresh.add(col);if(fresh.size===COLS.length&&!migRan){migRan=true;clearTimeout(timer);if(slow){slow=false}runMigrations()}
      if(col==='notes')resolveNames(S.notes.map(n=>n.authorId));
      if((col==='members'||col==='guests')&&fresh.has('members')&&fresh.has('guests'))syncRoster();
      setConn();render();
    },err=>{loaded.add(col);toast('데이터 불러오기 실패: '+col);render()});
  });
  render();
}
// one-time data fixes, run once by the first operator who loads the data (a flag doc prevents re-runs)
let migBusy=false;
async function runMigrations(){
  setTimeout(()=>relinkArchive(),1500);/* 매 접속: 새로 등록된 회원 · 게스트를 지난 대진 기록에 연결 */
  if(migBusy||RO||!db)return;
  const F='mig-joined-2026';                         // 2026-11-14: 현 회원 22명 가입일을 2026-01-01로 일괄 적용 (덮어쓰기)
  const F2='mig-court-achasan';                      // 2026-11-14: 아차산배수지 테니스장 코트 정보 추가 (같은 이름 코트가 있으면 건너뜀)
  const F3='mig-court-ts';
  const F4='mig-court-addr';
  const F5='mig-court-boramae-mmove';
  const F6='mig-court-boramae-addr';
  const F7='mig-court-ts-link';
  const F8='mig-court-gyenam';
  const F9='mig-court-ts-naver';
  const F10='mig-court-yongma';
  const F11='mig-court-yongma-info';
  const F12='mig-court-jungnang';
  const F13='mig-court-myeonmok';
  const F14='mig-court-imun';
  const F15='mig-court-fee-num';
  const F25='mig-time-0925b';                        // 2027-01-02~ 정기모임 경기 시작 09:30 → 09:25 (1경기 09:25–09:55)
  const F24='mig-court-letter2';                     // 2027-01-01: 정기모임 대진표(히스토리 · 초안) 코트 이름 1 · 2 · 3 → A · B · C
  const F23='mig-ev-vis';                            // 2026-12-02: 보안 · 이벤트 공개 범위 표시(vis) 일괄 입력 (회의는 운영진 전용)
  const F22='mig-rent-private';                      // 2026-11-25: 보안 · 정기대관 대관료 · 계약 기간 · 담당·연락처 · 메모를 운영진 전용 rentpriv로 이동
  const F21='mig-ev-private';                        // 2026-11-25: 보안 · 행사 예산 · 설명 · 담당자를 운영진 전용 evpriv로 이동
  const F20='mig-ball-info';                         // 2026-11-24: 공 재고 참고 메모 · 공 구매 링크 (인수인계 내용)
  const F19='mig-ev-reg-time';                       // 2026-11-23: 시립대 정기모임 행사 시간 09:00–12:00 일괄 입력 (시간 비어 있을 때만)
  const F18='mig-court-jamsil-info';                  // 2026-11-19: 잠실유수지 테니스장 송파구체육회 이용안내 반영 (요금 · 주민 우선 접수 · 운영시간)
  const F17='mig-court-jamsil-yusuji';                // 2026-11-19: 잠실유수지 테니스장 (송파구) 추가 · 송파구체육회 대관신청
  const F16='mig-staff-years';                       // 2026-11-16: 지금 운영진 3명은 2027년 임기로 기록 (2026년 운영진은 직접 입력)                     // 2026-11-16: 요금을 숫자+단위로 (단위가 분명한 코트만) · 상세 요금은 메모로 · 이문 요금표 반영                        // 2026-11-16: 이문체육문화센터 테니스장 (동대문구) 추가                    // 2026-11-15: 면목구립테니스장 추가 (공단 이용안내 기준)                    // 2026-11-15: 중랑구립테니스장 추가 (예약 링크·순위는 용마와 같은 공단 규정)                 // 2026-11-15: 용마 테니스장 공단 이용안내 반영 (요금·예약 순위·예약 사이트)                      // 2026-11-15: 용마폭포공원 테니스장 (중랑구) 추가                     // 2026-11-14: TS는 네이버 링크 예약 (스매시 아님) · 메모의 '○○에서 예약' 안내 문구 제거                       // 2026-11-14: 계남테니스장 (구로구) 추가                      // 2026-11-14: TS 예약·지도 링크 보정(이름이 다른 TS 코트 포함), 요금·메모의 '고비용'·'엠무브 사이트' 안내 문구 제거                 // 2026-11-14: 보라매 도로명주소 (비어 있을 때만)                // 2026-11-14: 보라매 예약 오픈 규칙(14일 전 09시), 엠무브 주소·지도 링크, TS 지도 링크                         // 2026-11-14: 주소 칸 추가에 맞춰 기존 코트·정기대관 주소 채움 (비어 있을 때만)
  const TS_MEMO='예약 링크는 네이버 지도 · 9호선 둔촌오륜역 1번 출구 도보 약 860m\n대관료 (개장 당시): 평일 야간·주말 주간 35,000원 · 주말 야간 40,000원\n※ 현재 요금·예약 오픈 방식은 네이버 지도 업체 정보로 확인 필요';                           // 2026-11-14: TS SPORT TENNIS CLUB (하남) 코트 정보 추가
  const has=id=>S.dues.find(d=>d.id===id);
  if([F,F2,F3,F4,F5,F6,F7,F8,F9,F10,F11,F12,F13,F14,F15,F16,F17,F18,F19,F20,F21,F22,F23].every(has))return /* 새 플래그는 이 목록에도 추가 */;
  migBusy=true;
  try{if(!has(F)){const targets=S.members.filter(m=>isCur(m)&&!m.sample);
    for(const m of targets)if(m.joined!=='2026-01-01')await put('members',m.id,{...m,joined:'2026-01-01'});
    await put('dues',F,{done:true,count:targets.length,at:Date.now()});
    toast(`가입일 일괄 적용 완료 (${targets.length}명 · 2026.01.01)`)}
  if(!has(F2)){const dup=S.courts.some(c=>/아차산/.test(c.name||''));
    if(!dup)await put('courts','c-achasan',{name:'아차산배수지체육공원 테니스장',district:'광진구',address:'서울 광진구 천호대로 731',courts:'',surface:'',fee:'시간당 주간 8,000원 · 야간 10,400원 (2022년 기준)',
      url:'https://booking.gwangjin.or.kr/fmcs/3',platform:'etc',
      genRule:{type:'monthly',day:'25',time:'09:00'},resident:true,resRule:{type:'monthly',day:'20',time:'09:00'},area:'광진구',workers:false,
      memo:'광진구통합예약시스템 · 이용 전월에 신청\n구민 우선 접수 20~21일 (주민등록 주소지 기준, 마이페이지 거주지 인증 필요 · 타구민 신청은 관리자 취소 가능)\n일반 접수 25일 09:00\n운영 06:00~23:00 · 1회 최대 4시간\n당일 예약: 빈 코트만, 운영 사무실 전화 02-3437-7234 (09~18시, 이용 1시간 전까지 결제)\n※ 면 수·바닥·구민 우선 시각·현재 요금은 공단 공지로 확인 필요',createdAt:Date.now()});
    await put('dues',F2,{done:true,skipped:dup,at:Date.now()});
    if(!dup)toast('코트 추가 완료 · 아차산배수지 테니스장')}
  if(!has(F3)){const dup=S.courts.some(c=>/TS\s*SPORT|TS\s*테니스/i.test(c.name||''));
    if(!dup)await put('courts','c-ts-hanam',{name:'TS SPORT TENNIS CLUB',district:'하남시',address:'경기 하남시 서하남로 9-16',courts:'5면',surface:'하드',fee:'시간당 35,000~40,000원 (2021년 개장 당시 기준)',url:'https://naver.me/xKy8BCdY',platform:'naver',
      resident:false,area:'',workers:false,memo:TS_MEMO,createdAt:Date.now()});
    await put('dues',F3,{done:true,skipped:dup,at:Date.now()});
    if(!dup)toast('코트 추가 완료 · TS SPORT TENNIS CLUB')}
  if(!has(F4)){let n=0;const fix=async(col,id,patch)=>{const cur=(col==='courts'?S.courts:S.rentals).find(x=>x.id===id);if(cur&&!cur.address){await put(col,id,{...cur,...patch});n++}};
    await fix('courts','c-achasan',{address:'서울 광진구 천호대로 731'});
    {const cur=S.courts.find(x=>x.id==='c-ts-hanam');if(cur&&!cur.address)await fix('courts','c-ts-hanam',{address:'경기 하남시 서하남로 9-16',courts:cur.courts||'5면',surface:cur.surface||'하드',fee:cur.fee||'시간당 35,000~40,000원 (2021년 개장 당시 기준)',memo:TS_MEMO})}
    if(S.rentals.find(x=>x.id==='main'))await fix('rentals','main',{address:'서울 동대문구 서울시립대로 163'});
    await put('dues',F4,{done:true,count:n,at:Date.now()});
    if(n)toast(`코트 주소 입력 완료 (${n}곳)`)}
  if(!has(F5)){const done=[];const BM_NOTE='예약 가능: 이용일 14일 전 09:00 ~ 이용 당일 20:00 (예: 11.30 이용분은 11.16 09:00부터)';
    const bm=S.courts.filter(c=>/보라매/.test(c.name||''));
    for(const c of bm){await put('courts',c.id,{...c,genRule:{type:'rolling',days:14,time:'09:00'},memo:/14일 전/.test(c.memo||'')?c.memo:[c.memo,BM_NOTE].filter(Boolean).join('\n')});done.push('보라매')}
    if(!bm.length){await put('courts','c-boramae',{name:'보라매공원 테니스장',district:'동작구',address:'서울 동작구 여의대방로20길 33',courts:'',surface:'',fee:'',url:'',platform:'seoul',genRule:{type:'rolling',days:14,time:'09:00'},resident:false,area:'',workers:false,memo:BM_NOTE,createdAt:Date.now()});done.push('보라매 (새로 추가)')}
    const MV={address:'서울 중랑구 망우로70길 103',map:'https://naver.me/FbV4sRlZ'};const mv=S.courts.filter(c=>/엠무브|mmove/i.test(c.name||''));
    for(const c of mv){await put('courts',c.id,{...c,...MV,district:c.district||'중랑구'});done.push('엠무브')}
    if(!mv.length){await put('courts','c-mmove',{name:'엠무브테니스 용마점',district:'중랑구',...MV,courts:'',surface:'',fee:'',url:MMOVE,platform:'smash',resident:false,area:'',workers:false,memo:'',createdAt:Date.now()});done.push('엠무브 (새로 추가)')}
    const ts=S.courts.find(c=>c.id==='c-ts-hanam');if(ts&&!ts.map)await put('courts',ts.id,{...ts,map:ts.url||'https://naver.me/xKy8BCdY'});
    await put('dues',F5,{done:true,list:done,at:Date.now()});
    toast('코트 정보 반영 완료 · '+done.join(', '))}
  if(!has(F6)){const bm=S.courts.filter(c=>/보라매/.test(c.name||'')&&!c.address);
    for(const c of bm)await put('courts',c.id,{...c,address:'서울 동작구 여의대방로20길 33'});
    await put('dues',F6,{done:true,count:bm.length,at:Date.now()})}
  if(!has(F7)){let n=0;const TS='https://naver.me/xKy8BCdY';
    const clean=s=>String(s||'').split('\n').map(l=>l.replace(/\(?\s*고비용\s*\)?/g,'').replace(/\(?\s*엠무브는\s*엠무브\s*사이트\s*\)?/g,'').trim()).filter(Boolean).join('\n');
    for(const c of S.courts){const isTS=/^\s*TS\b|TS\s*SPORT|TS\s*스포츠|TS\s*테니스/i.test(c.name||'');
      const next={...c,fee:clean(c.fee),memo:clean(c.memo)};if(isTS){if(!next.url)next.url=TS;if(!next.map)next.map=TS;if(!next.address)next.address='경기 하남시 서하남로 9-16'}
      if(JSON.stringify(next)!==JSON.stringify(c)){await put('courts',c.id,next);n++}}
    await put('dues',F7,{done:true,count:n,at:Date.now()})}
  if(!has(F8)){const dup=S.courts.some(c=>/계남/.test(c.name||''));
    if(!dup)await put('courts','c-gyenam',{name:'계남테니스장',district:'구로구',address:'서울 구로구 고척동 산6-1 (계남근린공원)',map:mapUrl('계남테니스장'),courts:'',surface:'',indoor:true,outdoor:true,
      fee:'실내 평일 30,000원 · 주말·공휴일 39,000원 / 실외 평일 10,000원 · 주말·공휴일 13,000원 · 실외 야간 조명 1시간 3,000원',url:'',platform:'seoul',kind:'public',
      genRule:{type:'monthly',day:'25',time:'07:00'},resident:false,resRule:{},area:'',workers:false,
      memo:'서울시 공공서비스예약 · 다음 달 일일 대관 매월 25일 07:00부터 신청\n1인·1팀 최대 1코트 2시간 · 당일 신청 불가 · 공휴일 휴관\n문의 구로구시설관리공단 02-2611-9007\n※ 요금 단위(1회 2시간 추정)·면 수·바닥은 예약 페이지로 확인 필요',createdAt:Date.now()});
    await put('dues',F8,{done:true,skipped:dup,at:Date.now()});
    if(!dup)toast('코트 추가 완료 · 계남테니스장')}
  if(!has(F9)){let n=0;const drop=s=>String(s||'').split('\n').filter(l=>!/^\s*(스매시\s*앱|엠무브\s*사이트)에서\s*예약\s*$/.test(l)).join('\n').trim();
    for(const c0 of S.courts){const c=S.courts.find(x=>x.id===c0.id);const isTS=/^\s*TS\b|TS\s*SPORT|TS\s*스포츠|TS\s*테니스/i.test(c.name||'');
      const next={...c,memo:drop(c.memo)};if(/고비용/.test(next.fee||''))next.fee=String(next.fee).replace(/\(?\s*고비용\s*\)?/g,'').trim();
      if(isTS){next.smash=false;next.kind='private';if(!next.url)next.url='https://naver.me/xKy8BCdY';if(!next.map)next.map=next.url;if(!next.address)next.address='경기 하남시 서하남로 9-16'}
      if(JSON.stringify(next)!==JSON.stringify(c)){await put('courts',c.id,next);n++}}
    await put('dues',F9,{done:true,count:n,at:Date.now()});if(n)toast(`코트 정보 정리 완료 (${n}곳)`)}
  if(!has(F10)){const dup=S.courts.some(c=>/용마폭포/.test(c.name||''));
    if(!dup)await put('courts','c-yongma',{name:'용마폭포공원 테니스장',district:'중랑구',address:'서울 중랑구 용마산로 250-12',map:'',courts:'3면',surface:'인조잔디',indoor:false,outdoor:true,
      fee:'2시간 주간 평일 8,000원 · 주말·공휴일 10,400원',url:'https://www.jungnangimc.or.kr/html/01100100',platform:'etc',kind:'public',smash:false,
      genRule:{},resident:false,resRule:{},area:'',workers:false,
      memo:'중랑구시설관리공단 대관신청 · 운영 06:00~22:00 (야간 조명)\n경로(65세 이상) 30%, 청소년·장애인·국가유공자 50% 감면\n주차 10분당 200원 · 문의 02-437-2949\n※ 예약 오픈일은 공단 대관신청 안내로 확인 필요',createdAt:Date.now()});
    await put('dues',F10,{done:true,skipped:dup,at:Date.now()});
    if(!dup)toast('코트 추가 완료 · 용마폭포공원 테니스장')}
  if(!has(F11)){const ym=S.courts.filter(c=>/용마폭포|용마\s*테니스/.test(c.name||''));
    for(const c of ym)await put('courts',c.id,{...c,
      fee:'1시간 기준 · 평일 주간 5,000원 · 야간 6,500원 / 토·일·공휴일 6,500원 · 야간 조명 1시간 3,000원',
      url:c.url&&!/jungnangimc\.or\.kr\/html\/01100100/.test(c.url)?c.url:'https://jnrent2.jungnangimc.or.kr/',
      genRule:{type:'weekly',weekday:3,time:'00:00'},resident:true,area:'중랑구',workers:false,resRule:{type:'weekly',weekday:1,time:'09:00'},
      memo:'예약 우선순위 (매주)\n· 1순위 월요일 09:00~18:00: 팀원 3명 이상 중랑구민\n· 2순위 화요일 09:00~18:00: 팀원 2명 이상 중랑구민\n· 3순위 수요일~일요일: 누구나 (24시간)\n예약 제한 1일 1회(2시간) · 1주 2회(4시간) · 취소된 빈자리는 누구나 실시간 신청\n운영 매일 06:00~22:00 (주간 ~18:00 · 야간 18:00~22:00) · 설·추석 연휴 휴관\n할인: 중랑구민 10% · 경로 30% · 장애인·기초수급·국가유공자 50% · 다자녀 (코트당 이용자 50% 이상 대상일 때)\n문의 02-433-2949'});
    await put('dues',F11,{done:true,count:ym.length,at:Date.now()});if(ym.length)toast('용마폭포공원 테니스장 정보 업데이트 완료')}
  if(!has(F12)){const dup=S.courts.some(c=>/중랑\s*구립/.test(c.name||''));
    const ym=S.courts.find(c=>/용마폭포|용마\s*테니스/.test(c.name||''));
    if(!dup)await put('courts','c-jungnang',{name:'중랑구립테니스장',district:'중랑구',address:'',map:mapUrl('중랑구립테니스장'),courts:'',surface:'',indoor:false,outdoor:false,
      fee:'1면 1시간 기준 · 평일 주간 5,000원 · 야간 6,500원 / 토·일·공휴일 6,500원 · 야간 조명 1시간 3,000원',
      url:(ym&&ym.url)||'https://jnrent2.jungnangimc.or.kr/',platform:'etc',kind:'public',smash:false,
      genRule:{type:'weekly',weekday:3,time:'00:00'},resident:true,area:'중랑구',workers:false,resRule:{type:'weekly',weekday:1,time:'09:00'},
      memo:'예약 우선순위 (매주)\n· 1순위 월요일 09:00~18:00: 팀원 3명 이상 중랑구민\n· 2순위 화요일 09:00~18:00: 팀원 2명 이상 중랑구민\n· 3순위 수요일~일요일: 누구나 (24시간)\n예약 제한 1일 1회(2시간) · 1주 2회(4시간) · 취소된 빈자리는 누구나 실시간 신청\n운영 매일 06:00~22:00 (주간 ~18:00 · 야간 18:00~22:00) · 설·추석 연휴 휴관\n할인: 중랑구민 10% · 경로 30% · 장애인·기초수급·국가유공자 50% · 다자녀 (코트당 이용자 50% 이상 대상일 때)\n위치: 신내동 중랑IC 고가 하부 · ※ 주소·면 수·바닥 확인 필요',createdAt:Date.now()});
    await put('dues',F12,{done:true,skipped:dup,at:Date.now()});
    if(!dup)toast('코트 추가 완료 · 중랑구립테니스장')}
  if(!has(F13)){const dup=S.courts.some(c=>/면목/.test(c.name||''));
    if(!dup)await put('courts','c-myeonmok',{name:'면목구립테니스장',district:'중랑구',address:'',map:mapUrl('면목구립테니스장'),courts:'',surface:'',indoor:false,outdoor:false,
      fee:'1코트 2시간 (휴장 10분 포함) · 평일 10,000원 · 토·일·공휴일 13,000원',
      url:'https://tennis.jungnangimc.or.kr/',platform:'etc',kind:'public',smash:false,
      genRule:{type:'weekly',weekday:3,time:'00:00'},resident:true,area:'중랑구',workers:false,resRule:{type:'weekly',weekday:1,time:'09:00'},
      memo:'2주 후 1주(월~일) 이용분 사전예약 · 온라인 결제만 (현장결제 불가) · 팀 2~4명\n예약 우선순위 (매주)\n· 1순위 월요일 09:00~18:00: 팀원 3명 이상 중랑구민\n· 2순위 화요일 09:00~18:00: 팀원 2명 이상 중랑구민\n· 3순위 수요일~일요일: 누구나 (24시간)\n예약 제한: 평일 제한 없음 · 주말 1일 1회(2시간) · 1주 2회(4시간) · 취소된 빈자리는 누구나 실시간 신청\n운영 2시간 단위 (10분 휴장 포함): 4~9월 1부 07:00 ~ 6부 18:50 · 10~3월 1부 08:00 ~ 5부 17:00 · 일출·일몰에 따라 탄력 운영\n휴장: 신정·설·추석 당일, 12월 1일 (공단 창립기념일), 우천·폭설·행사 시\n할인: 중랑구민 10% · 경로 30% · 장애인·기초수급·국가유공자 50% · 다자녀 (코트당 이용자 50% 이상 대상일 때 최저 할인율) · 할인 신분증 지참\n취소: 이용 1일 전까지 (당일 불가) · 7일 전 카드취소 · 6~4일 전 5% · 3~1일 전 10% 공제 환불 · 이용월 취소 2회당 1개월 이용 제한\n※ 주소·면 수·바닥 확인 필요',createdAt:Date.now()});
    await put('dues',F13,{done:true,skipped:dup,at:Date.now()});
    if(!dup)toast('코트 추가 완료 · 면목구립테니스장')}
  if(!has(F14)){const dup=S.courts.some(c=>/이문/.test(c.name||''));
    if(!dup)await put('courts','c-imun',{name:'이문체육문화센터 테니스장',district:'동대문구',address:'서울 동대문구 이문동 189',map:'',courts:'',surface:'',indoor:false,outdoor:false,
      fee:'',url:'https://www.dfmc.kr:8443/course/sports/fmcs/14',platform:'etc',kind:'public',smash:false,
      genRule:{type:'monthly',day:'20',time:'09:00'},resident:true,area:'동대문구',workers:false,resRule:{type:'monthly',day:'19',time:'09:00'},
      memo:'다음 달 대관 신청: 매월 19일 09:00 동대문구민 한정 · 20일 09:00 누구나 · 말일까지\n대관 시간: 화·수 12:00~15:00 · 주말 09:00~18:00 (계절·기상·센터 사정에 따라 변경 가능)\n1시간 단위 신청 · 인터넷 예약 후 카드결제 (승인 후 3시간 안에 미결제 시 자동 취소)',createdAt:Date.now()});
    await put('dues',F14,{done:true,skipped:dup,at:Date.now()});
    if(!dup)toast('코트 추가 완료 · 이문체육문화센터 테니스장')}
  if(!has(F15)){let n=0;const conv=[[/이문/,4500,'1시간'],[/용마폭포|용마\s*테니스/,5000,'1시간'],[/중랑\s*구립/,5000,'1시간'],[/면목/,10000,'2시간'],[/아차산/,8000,'1시간'],[/^\s*TS\b|TS\s*SPORT|TS\s*스포츠|TS\s*테니스/i,35000,'1시간']];
    for(const c of S.courts){if(c.feeN)continue;const hit=conv.find(([re])=>re.test(c.name||''));if(!hit)continue;
      let memo=c.memo||'';
      if(/이문/.test(c.name||''))memo=memo.split('\n').filter(l=>!/^대관 시간/.test(l)).concat(['요금·시간: 화·수 12:00~15:00 시간당 4,500원 · 일 09:00~12:00, 12:00~15:00 시간당 9,500원','매월 넷째 일요일 정기 휴관 · 계절·기상 여건에 따라 운영시간 변경 가능']).join('\n');
      else if(c.fee)memo=['요금 상세: '+c.fee,memo].filter(Boolean).join('\n');
      await put('courts',c.id,{...c,feeN:hit[1],feeUnit:hit[2],fee:'',memo});n++}
    await put('dues',F15,{done:true,count:n,at:Date.now()})}
  if(!has(F16)){let n=0;for(const m of S.members){if(m.staff&&!m.staffYears){await put('members',m.id,{...m,staffYears:{'2027':m.role||''}});n++}}
    await put('dues',F16,{done:true,count:n,at:Date.now()});if(n)toast(`운영진 ${n}명 2027년 임기로 기록 완료`)}
  if(!has(F17)){const dup=S.courts.some(c=>/잠실\s*유수지/.test(c.name||''));
    if(!dup)await put('courts','c-jamsil-yusuji',{name:'잠실유수지 테니스장',district:'송파구',address:'',map:mapUrl('잠실유수지 테니스장'),courts:'',surface:'',indoor:false,outdoor:false,
      fee:'',feeN:15000,feeUnit:'1시간',url:'https://club.esongpa.or.kr/',platform:'etc',kind:'public',smash:false,
      genRule:{type:'monthly',day:'20',time:'10:00'},resident:false,area:'',workers:false,resRule:{},
      memo:'예약: 송파구체육회 사이트 › 잠실유수지테니스장 대관신청\n다음 달 대관 신청: 매월 20일 10:00 선착순 · 서울시민 누구나\n요금: 평일 06:00~18:00 시간당 15,000원 · 평일 18:00 이후 · 주말 · 공휴일 시간당 19,500원\n신청 제한: 아이디 1개당 월 4타임 · 신청 직후 카드결제 (미결제 시 자동 취소) · 변경 불가 (취소 후 재예약) · 양도 · 레슨 금지\n문의: 사무실 02-402-5526 · 관리실 02-2202-7330\n※ 2025년 3월 공고 기준 · 면 수 · 바닥 확인 필요',createdAt:Date.now()});
    await put('dues',F17,{done:true,skipped:dup,at:Date.now()});
    if(!dup)toast('코트 추가 완료 · 잠실유수지 테니스장')}
  if(!has(F18)){let n=0;for(const c of S.courts){if(!/잠실\s*유수지/.test(c.name||''))continue;
      await put('courts',c.id,{...c,feeN:8000,feeUnit:'1시간',fee:'',url:c.url||'https://club.esongpa.or.kr/',
        genRule:{type:'monthly',day:'21',time:'10:00'},resident:true,area:'송파구',workers:true,resRule:{type:'monthly',day:'20',time:'10:00'},
        memo:'예약: 송파구체육회 사이트 › 잠실유수지테니스장 대관신청 · 2시간 단위 사용\n다음 달 대관 접수 (10:00~18:00 선착순)\n· 매월 20일: 송파구민 · 송파구 재직자 우선 (재직자는 재직증명서를 spcosa7330@hanmail.net로 송부 후 등록)\n· 매월 21일부터: 서울시민 누구나\n· 20일이 주말 · 공휴일이면 다음 평일 접수\n이용 제한: 평일 야간 · 주말 · 공휴일은 송파구민 · 재직자만 이용 · 1개 ID당 월 총 8타임\n요금 (1시간): 평일 주간 8,000원 · 평일 야간 · 토 · 일 · 공휴일 10,400원 · 행사 · 촬영 · 체육대회 150,000원 / 195,000원\n결제: 온라인 카드결제 · 2시간 안에 미결제 시 취소\n운영: 매일 06:00~22:00\n휴관: 신정 · 설날 · 추석 당일 · 공단 지정일 · 행사 · 대관 · 시설점검 시 임시 휴관\n문의: 사무실 02-402-5526 · 관리실 02-2202-7330\n※ 면 수 · 바닥 확인 필요'});n++}
    await put('dues',F18,{done:true,count:n,at:Date.now()});if(n)toast('잠실유수지 테니스장 정보 업데이트 완료')}
  if(!has(F19)){let n=0;for(const e of S.events){if(e.type!=='정기모임'||!/시립대/.test(e.place||'')||e.startTime)continue;const {id,...rest}=e;await put('events',id,{...rest,startTime:'09:00',endTime:'12:00'});n++}
    await put('dues',F19,{done:true,count:n,at:Date.now()});if(n)toast(`시립대 정기모임 ${n}건 시간 09:00–12:00 입력 완료`)}
  if(!has(F20)){if(!(S.balls||[]).some(b=>b.id==='info'))await put('balls','info',{kind:'info',memo:BALL_MEMO,url:'https://link.coupang.com/a/iW0oeGV8sS',at:Date.now()});
    await put('dues',F20,{done:true,at:Date.now()})}
  if(!has(F21)){let n=0;for(const e of S.events){if(!EV_PRIV.some(k=>e[k]!=null&&e[k]!==''))continue;const {id,...rest}=e;await put('events',id,rest);n++}
    await put('dues',F21,{done:true,count:n,at:Date.now()})}
  if(!has(F22)){let n=0;for(const r of S.rentals){if(!RENT_PRIV.some(k=>r[k]!=null&&r[k]!==''))continue;const {id,...rest}=r;await put('rentals',id,rest);n++}
    await put('dues',F22,{done:true,count:n,at:Date.now()})}
  if(!has(F23)){let n=0;for(const e of S.events){if(e.vis===evVis(e))continue;const {id,...rest}=e;await put('events',id,rest);n++}
    await put('dues',F23,{done:true,count:n,at:Date.now()})}
  }
  catch(e){}
  try{if(!has(F24)){let n=0;for(const b of S.brackets){if(!b.cfg||b.cfg.eventId)continue;const cl=b.cfg.courtList||(Array.isArray(b.rounds)?Array.from({length:Math.max(0,...b.rounds.map(R=>(R.matches||[]).length))},(_,i)=>({name:`코트 ${i+1}`,pref:''})):[]);const a=letterCourts(cl);if(!a)continue;const {id,...rest}=b;await put('brackets',id,{...rest,cfg:{...b.cfg,courtList:a}});n++}
    await put('dues',F24,{done:true,count:n,at:Date.now()})}}
  catch(e){}
  try{if(!has(F25)){let n=0;for(const b of S.brackets){const c=b.cfg;if(!c||c.eventId||!(c.date>='2027-01-01')||!is930(c.start))continue;const {id,...rest}=b;await put('brackets',id,{...rest,cfg:{...c,start:'09:25',end:c.end==='12:00'?'11:55':c.end},rounds:(b.rounds||[]).map(R=>{const {time,...r2}=R;return r2})});n++}
    await put('dues',F25,{done:true,count:n,at:Date.now()})}}
  catch(e){}
  migBusy=false;
}
async function getSnapKey(){if(snapKey)return snapKey;const s=lsGet('sbpb-k',null);if(s&&PUB.snap&&s.salt===PUB.snap.salt){try{snapKey=await importKey(s.k);return snapKey}catch(e){}}return null}
/* 회원 화면용 공개 명단: 이름 · 성별 · 생년월일 · 상태만 (전화번호 · 거주지 · 직장 · 메모 제외) */
let rosterT=null,rosterLast='';
function syncRoster(){if(!WEB||RO||!db||!window.SBPB_WEB.saveRoster)return;clearTimeout(rosterT);rosterT=setTimeout(()=>{
  const r={members:S.members.filter(m=>!m.sample).map(m=>({id:m.id,name:m.name||'',gender:m.gender||'',bd:/^\d{4}-\d{2}-\d{2}$/.test(m.birth||'')?m.birth.slice(5):'',status:ST(m)}))/* 보안: 회원 공개 명단은 생일 월 · 일만 (출생 연도 제외) */,guests:S.guests.map(g=>({id:g.id,name:g.name||'',gender:g.gender||''}))};
  const j=JSON.stringify(r);if(j===rosterLast)return;rosterLast=j;window.SBPB_WEB.saveRoster({...r,at:Date.now()}).catch(()=>{rosterLast=''})},3000)}
/* 회원 화면 시작: 회원 계정으로 공개 범위 데이터만 실시간 읽기 */
async function bootMember(){
  MV=true;RO=true;mode='member';started=true;document.body.classList.add('ro','mv');document.body.classList.remove('locked');$('#gate').hidden=true;
  const m=window.SBPB_WEB.member;COLS.filter(c=>!MV_COLS.includes(c)).forEach(c=>{S[c]=S[c]||[];loaded.add(c)});
  const fail=err=>{if(err&&(err.code==='permission-denied'||err.code==='unauthenticated')){if(!m.user()){showGate('member','회원 비밀번호 변경됨. 새 비밀번호 입력 필요');return}if(!mvDenied){mvDenied=true;render()}return}/* 그 밖의 오류 (사용량 한도 등): 원인 표시 */const c=String(err&&err.code||err&&err.message||'unknown').replace(/^firestore\//,'');if(mvErr!==c){mvErr=c;render()}};
  MV_COLS.forEach(col=>m.db.collection(col).onSnapshot(snap=>{S[col]=snap.docs.map(d=>({id:d.id,...d.data()}));/* 회원 화면: 확정된 대진표만 */if(col==='brackets')S.brackets=S.brackets.filter(b=>b.status==='확정');if(col==='events')S.events=S.events.filter(e=>e.vis==='all');loaded.add(col);render()},err=>{loaded.add(col);fail(err)}));
  setTimeout(maybeShowCheer,2600);
  m.roster(r=>{S.members=((r&&r.members)||[]).map(x=>({...x,birth:x.bd?'2000-'+x.bd:'',noYear:true}));S.guests=(r&&r.guests)||[];render()},fail);
  setConn();render();
}
async function enterRO(){
  RO=true;mode='ro';document.body.classList.add('ro');
  if(PUB.snap){const k=await getSnapKey();if(!k){lock('공개본 열람을 위해 비밀번호 재입력 필요');return}
    try{const data=await decryptJSON(PUB.snap,k);COLS.forEach(c=>S[c]=data[c]||[])}catch(e){snapKey=null;lock('공개본 열기 실패. 비밀번호 재입력 필요');return}}
  setConn();render();
}

/* ---------- derived ---------- */
const CLUB_Y=2026;
const ST=m=>m.status||'활동';
const isCur=m=>!['게스트','탈퇴'].includes(ST(m));            // 현 회원 (활동·휴면)
const activeMembers=()=>S.members.filter(m=>ST(m)==='활동');
const yearsOf=m=>Array.isArray(m.years)?m.years.map(Number):(m.id?[CLUB_Y]:[new Date().getFullYear()]);
const regYears=()=>{const mx=Math.max(new Date().getFullYear(),...S.members.flatMap(m=>yearsOf(m)));const o=[];for(let y=CLUB_Y;y<=mx;y++)o.push(y);return o};
const yrsHtml=m=>{const ys=yearsOf(m).slice().sort();return ys.length?`<span class="yrs" title="등록 연도 ${ys.join(', ')}">${ys.map(y=>"'"+String(y).slice(2)).join(' ')}</span>`:''};
const ST_LABEL={'활동':'활동','휴면':'휴면','게스트':'게스트 전환','탈퇴':'탈퇴'};
const stChip=m=>{const s=ST(m);return `<span class="chip${s==='활동'?' ok':s==='탈퇴'?' out':''}">${ST_LABEL[s]||h(s)}</span>`};
const memberById=id=>S.members.find(m=>m.id===id);
function nextOpen(rule,from=new Date()){
  if(!rule||!rule.type)return null;
  const [hh,mi]=(rule.time||'00:00').split(':').map(Number);
  if(rule.type==='monthly'){
    const days=String(rule.day||1).split(',').map(x=>x.trim()==='L'?99:Number(x)).filter(n=>(n>=1&&n<=31)||n===99).sort((a,b)=>a-b);
    for(let k=0;k<3;k++){const y=from.getFullYear(),m=from.getMonth()+k;const last=new Date(y,m+1,0).getDate();for(const day of days){const d=new Date(y,m,Math.min(day,last),hh,mi);if(d>=from)return d}}
  }
  if(rule.type==='weekly'){
    const wd=Number(rule.weekday)||0;for(let k=0;k<8;k++){const d=new Date(from.getFullYear(),from.getMonth(),from.getDate()+k,hh,mi);if(d.getDay()===wd&&d>=from)return d}
  }
  if(rule.type==='manual'&&rule.date){const d=parseYmd(rule.date);d.setHours(hh,mi);return d}
  return null;
}
/* 가장 최근(지금 이전) 오픈 시각 */
function prevOpen(rule,now=new Date()){if(!rule||!rule.type||rule.type==='rolling')return null;let best=null;
  if(rule.type==='manual'){const d=nextOpen(rule);return d&&d<=now?d:null}
  const from=new Date(now);from.setMonth(from.getMonth()-(rule.type==='monthly'?2:0));if(rule.type==='weekly')from.setDate(from.getDate()-8);from.setHours(0,0,0,0);
  for(let i=0,d=nextOpen(rule,from);d&&d<=now&&i<12;i++,d=nextOpen(rule,new Date(d.getTime()+60000)))best=d;return best}
/* 코트 카드에 보일 오픈: 일반은 오픈 당일 하루 동안 D-DAY 유지, 주민 우선은 그 다음 일반 오픈 전까지(예약 기간) 유지 */
function shownOpen(c,kind){const now=new Date();const rule=kind==='res'?c.resRule:c.genRule;if(!rule||!rule.type)return {d:null};if(rule.type==='rolling')return {d:null};
  const p=prevOpen(rule,now);const same=p&&ymd(p)===ymd(today0());
  if(kind==='res'&&p){const g=nextOpen(c.genRule,p);if(same||(g&&g>now))return {d:p,live:true,until:g}}
  if(kind==='gen'&&same)return {d:p,live:true};
  return {d:nextOpen(rule,now)}}
/* 코트 일괄 가져오기 (예: 서울시 공공예약): 이름이 같은 코트는 빈 칸 · 구조화 정보만 채워 합치고, 없으면 새로 추가 · 값은 허용 형식만 저장 (보안) */
const cNorm=s=>String(s||'').replace(/\s|\(.*?\)|테니스장|테니스|코트/g,'');
const strL=(v,n)=>String(v==null?'':v).trim().slice(0,n);
function courtClean(x){const rule=r=>{r=r||{};const t=['monthly','weekly','rolling','manual'].includes(r.type)?r.type:'';const time=/^\d\d:\d\d$/.test(r.time||'')?r.time:'';if(t==='monthly')return {type:t,day:strL(r.day,10),time};if(t==='rolling')return {type:t,days:Math.max(1,parseInt(r.days)||30),time};if(t==='weekly')return {type:t,weekday:Math.min(6,Math.max(0,parseInt(r.weekday)||0)),time};if(t==='manual')return {type:t,date:/^\d{4}-\d{2}-\d{2}$/.test(r.date||'')?r.date:'',time};return {type:''}};
  const fees=(Array.isArray(x.fees)?x.fees:[]).map(r=>({pl:pick(r.pl,FEE_PL,'공통'),dy:pick(r.dy,FEE_DY,'매일'),tm:pick(r.tm,FEE_TM,'종일'),n:Math.max(0,Math.round(+r.n||0)),u:pick(r.u,FEE_U,'1시간'),note:strL(r.note,80)})).filter(r=>r.n>0).slice(0,20);
  const hours=(Array.isArray(x.hours)?x.hours:[]).map(r=>({ss:pick(r.ss,HR_SS,'연중'),dy:pick(r.dy,FEE_DY,'매일'),s:r.s,e:r.e})).filter(r=>/^\d\d:\d\d$/.test(r.s||'')&&/^\d\d:\d\d$/.test(r.e||'')).slice(0,12);
  const ss=x.season||{};const mo=v=>Math.min(12,Math.max(1,Math.round(+v||0)))||null;
  return {name:strL(x.name,60),district:strL(x.district,20),address:strL(x.address,120),phone:fmtPhone(strL(x.phone,30)),courts:strL(x.courts,10),surface:strL(x.surface,30),indoor:!!x.indoor,outdoor:!!x.outdoor,
    fees,hours,season:{s:mo(ss.s)||3,e:mo(ss.e)||10},amen:(Array.isArray(x.amen)?x.amen:[]).map(a=>strL(a,12)).filter(Boolean).slice(0,12),cancel:strL(x.cancel,300),memo:strL(x.memo,1200),fee:strL(x.fee,60),
    url:safeUrl(x.url),platform:['seoul','etc','naver','smash'].includes(x.platform)?x.platform:'etc',kind:x.kind==='private'?'private':'public',smash:!!x.smash,genRule:rule(x.genRule),resident:!!x.resident,resRule:rule(x.resRule),area:strL(x.area,20),workers:!!x.workers,match:strL(x.match,20),memoReplace:!!x.memoReplace,keepRules:!!x.keepRules,onlyEmpty:!!x.onlyEmpty}}
async function courtsImport(list,src){const rows=list.map(courtClean).filter(c=>c.name);const hit=c=>S.courts.find(o=>cNorm(o.name)===cNorm(c.name))||(c.match?S.courts.find(o=>(o.name||'').includes(c.match)):null);
  const up=rows.filter(hit),nw=rows.filter(c=>!hit(c));const mr=up.filter(c=>c.memoReplace).length;
  const ch=await choiceDialog({title:'코트 일괄 가져오기',msg:`${src?src+' · ':''}새 코트 ${nw.length}곳 추가 · 기존 코트 ${up.length}곳 정보 채움${mr?` · 메모 정리 ${mr}곳 (요금 · 시간 · 연락처는 항목으로 옮기고 나머지 안내만 메모에 남김)`:' (기존 메모 유지)'}`,choices:[{key:'go',label:'가져오기',sub:up.length?'같은 이름 코트: '+up.map(c=>hit(c).name).join(', '):'',cls:'pri'}]});if(ch!=='go')return;
  let n=0;toast('가져오는 중…');
  for(const c of rows){const {match,memoReplace,keepRules,onlyEmpty,...v}=c;const o=hit(c);if(keepRules){delete v.genRule;delete v.resRule;delete v.resident;delete v.area;delete v.workers}
    if(o){const m={...o};Object.entries(v).forEach(([k,val])=>{const empty=val===''||val==null||val===false||(Array.isArray(val)&&!val.length)||(typeof val==='object'&&!Array.isArray(val)&&!Object.values(val).some(Boolean));if(k==='memo'){if((memoReplace||!o.memo)&&val)m.memo=val;return}if(k==='name')return;if(k==='amen'){m.amen=[...new Set([...(o.amen||[]),...val])];return}
      if(onlyEmpty){const cur=o[k];const has=Array.isArray(cur)?cur.length:(cur&&typeof cur==='object')?Object.values(cur).some(Boolean):!!cur;if(has||(k==='fees'&&o.feeN)||(k==='fee'&&feesOf(o).length))return}if(!empty)m[k]=val});if(m.fees&&m.fees.length&&m.fees!==o.fees){m.feeN=0;m.feeUnit=''}const {id,...rest}=m;await put('courts',o.id,rest)}
    else await put('courts','c-'+uid(),{...v,createdAt:Date.now()});n++}
  toast(`코트 ${n}곳 가져오기 완료`);render()}
function ruleText(rule){
  if(!rule||!rule.type)return '미입력';
  const t=rule.time?` ${rule.time}`:'';
  if(rule.type==='monthly')return `매월 ${String(rule.day).split(',').map(x=>x.trim()==='L'?'말':x).join('·')}일${t}`;
  if(rule.type==='rolling')return `이용일 ${rule.days}일 전${t}`;
  if(rule.type==='weekly')return `매주 ${WD[rule.weekday||0]}요일${t}`;
  if(rule.type==='manual')return rule.date?`${fmtFull(rule.date)}${t}`:'오픈일 미확인';
  return '';
}
function openings(rangeDays=60){
  const out=[];const end=new Date();end.setDate(end.getDate()+rangeDays);
  S.courts.forEach(c=>{
    [['res',c.resRule],['gen',c.genRule]].forEach(([k,r])=>{
      if(k==='res'&&!c.resident)return;
      let from=new Date();from.setHours(0,0,0,0);
      if(r&&r.type==='rolling')return;
      for(let i=0;i<4;i++){const d=nextOpen(r,from);if(!d||d>end)break;out.push({court:c,kind:k,date:d});if(r.type==='manual')break;from=new Date(d.getTime()+60000)}
    });
  });
  return out.sort((a,b)=>a.date-b.date);
}
function priorityMembers(c){
  if(MV||!c.resident)return [];
  const area=normArea(c.area||c.district);if(!area)return [];
  return activeMembers().filter(m=>normArea(m.district)===area||(c.workers&&normArea(m.work)===area)).map(m=>({m,why:normArea(m.district)===area?'거주':'직장'}));
}

/* ---------- render core ---------- */
let route='home';let courtFocus=null,courtHashDone='';let evRoute=null;let evListY=0;let evFromList=false;
const evMobile=()=>window.innerWidth<=1000;
function render(){
  S.events.forEach(e=>{if(e.result==='예선 탈락')e.result='예선';if(e.cancelReason==='인원 부족')e.cancelReason='기타'});S.regstat.forEach(r=>{if(r.reason==='인원 부족')r.reason='기타'});
  const v=$('#view');const ae=document.activeElement;let keep=null;
  if(ae&&ae.id&&v.contains(ae)){let s=null,e2=null;try{s=ae.selectionStart;e2=ae.selectionEnd}catch(err){}keep={id:ae.id,s,e:e2,top:ae.scrollTop,val:ae.dataset&&ae.dataset.led?ae.value:undefined}}
  const hp=(location.hash||'#home').slice(1).split('/');const r=hp[0];route=VIEWS[r]&&(!MV||MV_TABS.includes(r))?r:'home';evRoute=route==='events'&&hp[1]?decodeURIComponent(hp[1]):null;if(evRoute)evSel=evRoute;if(route==='courts'&&hp[1]&&location.hash!==courtHashDone){courtHashDone=location.hash;courtFocus=decodeURIComponent(hp[1])}else if(route!=='courts')courtHashDone='';
  document.querySelectorAll('#tabs a').forEach(a=>a.setAttribute('aria-current',a.getAttribute('href')==='#'+route?'page':'false'));
  let banner='';
  if(MV)banner=mvDenied?`<div class="banner"><b>회원 화면 준비 중.</b> 운영진의 보안 규칙 적용 후 표시</div>`:mvErr?`<div class="banner"><b>데이터 불러오기 실패.</b> ${mvErr==='resource-exhausted'?'오늘 데이터 사용량 한도 초과 · 오후 5시(한국 시간) 이후 자동 복구':mvErr==='unavailable'?'서버 연결 불가 · 잠시 후 새로고침 필요':'잠시 후 새로고침 필요'} (${h(mvErr)})</div>`:'';
  else if(mode==='ro')banner=PUB.snap?`<div class="banner"><b>보기 전용 화면</b> · ${new Date(PUB.snap.at).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})} 기준 공개본. ${WEB?'수정은 운영진 로그인 후 가능':'수정은 Claude 로그인 운영진만 가능'}</div>`:`<div class="banner"><b>공개된 데이터 없음.</b> 운영진의 '공개본 갱신' 이후 로그인 없이 비밀번호로 열람 가능</div>`;
  else if(mode==='local')banner=`<div class="banner">공유 저장소 미연결 상태. 이 브라우저에만 저장됨</div>`;
  else if(slow)banner=`<div class="banner">저장소 응답 지연. 표시 내용이 최신이 아닐 수 있음</div>`;
  const ks={};v.querySelectorAll('[data-ks]').forEach(el=>ks[el.dataset.ks]=el.scrollTop);const wy=window.scrollY;
  try{v.innerHTML=banner+VIEWS[route]()}catch(err){v.innerHTML=banner;showFatal('화면 그리기 실패('+route+'): '+(err&&err.message)+'\n'+((err&&err.stack)||'').split('\n').slice(0,3).join('\n'));return}
  v.querySelectorAll('[data-ks]').forEach(el=>{if(ks[el.dataset.ks])el.scrollTop=ks[el.dataset.ks]});if(Math.abs(window.scrollY-wy)>1)window.scrollTo(0,wy);
  if(keep){const el=document.getElementById(keep.id);if(el){if(keep.val!==undefined)el.value=keep.val;el.focus({preventScroll:true});try{if(keep.s!=null)el.setSelectionRange(keep.s,keep.e)}catch(e){}}}
  if(typeof cz!=='undefined'&&cz!==1)v.style.zoom=String(cz);
  AFTER[route]&&AFTER[route]();
  buildInd(v);
  bkLabels(v);
  const rb=$('#renew-body');if(rb)rb.innerHTML=renewBody();
}
window.addEventListener('hashchange',()=>{const back=route==='events'&&evRoute&&/^#events\/?$/.test(location.hash||'');render();window.scrollTo(0,back&&evMobile()?evListY:0)});

/* ---------- modal ---------- */
let modalSubmit=null;
function openModal(title,body,onSubmit,extraActs='',cls=''){
  modalSubmit=onSubmit;
  $('#modal-root').innerHTML=`<div class="ov" data-act="ov-close"><div class="modal fm${cls?' '+cls:''}" role="dialog" aria-modal="true" aria-label="${h(title)}"><div class="m-head"><h2>${h(title)}</h2><button type="button" class="modal-x" data-act="close-modal" aria-label="닫기">×</button></div><form id="mform" novalidate><div class="m-body">${body}</div><div class="acts"><div class="row">${extraActs}</div><div class="row">${onSubmit?'<button type="button" class="btn" data-act="close-modal">취소</button><button class="btn pri" type="submit">저장</button>':'<button type="button" class="btn" data-act="close-modal">닫기</button>'}</div></div></form></div></div>`;
  const f=$('#mform');f.querySelectorAll('.starpick').forEach(paintPicker);f.querySelectorAll('.lvsel:not(.areaf):not(.dfield):not(.optsel)').forEach(paintLv);lockPage();if(window.matchMedia&&matchMedia('(pointer:fine)').matches){const first=f.querySelector('input:not([type=hidden]),select,textarea');first&&first.focus()}
}
let lockY=0;
function lockPage(){const r=document.documentElement;if(r.classList.contains('modal-open'))return;lockY=window.scrollY;r.classList.add('modal-open');document.body.style.top=`-${lockY}px`}
function unlockPage(){const r=document.documentElement;if(!r.classList.contains('modal-open'))return;r.classList.remove('modal-open');document.body.style.top='';window.scrollTo(0,lockY)}
function closeModal(){const me=$('#memoed');if(me)me.remove();const cp=$('#cfxpick');if(cp)cp.remove();$('#modal-root').innerHTML='';modalSubmit=null;unlockPage()}
document.addEventListener('submit',async e=>{
  if(e.target.id==='mform'){e.preventDefault();const f=e.target;if(f.dataset.busy)return;
    const missD=[...f.querySelectorAll('.dfield[data-required]')].find(d=>!d.querySelector('input').value);
    if(missD){const lb=missD.closest('label.f,div.f');toast(`${lb?lb.firstChild.textContent.trim():'날짜'} 입력 필요`);missD.scrollIntoView({block:'center'});return}
    const bad=[...f.elements].find(el=>el.willValidate&&!el.disabled&&!el.checkValidity());
    if(bad){const lb=bad.closest('label.f,div.f');const nm=lb?(lb.firstChild&&lb.firstChild.nodeType===3?lb.firstChild.textContent:lb.textContent).trim().split('\n')[0]:'';toast(bad.validationMessage&&bad.validity.customError?bad.validationMessage:`${nm||'필수 항목'} 입력 필요`);bad.focus({preventScroll:true});bad.scrollIntoView({block:'center',behavior:'smooth'});return}
    const fd=Object.fromEntries(new FormData(f));f.querySelectorAll('input[type=checkbox]').forEach(cb=>fd[cb.name]=cb.checked);
    const sb=f.querySelector('button[type=submit]');const lbl=sb&&sb.textContent;f.dataset.busy='1';if(sb){sb.disabled=true;sb.textContent='처리 중…'}
    try{await modalSubmit(fd);closeModal()}catch(err){delete f.dataset.busy;if(sb&&document.body.contains(sb)){sb.disabled=false;sb.textContent=lbl}}}
});
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if($('#daypop')&&!$('#modal-root').innerHTML){closeDayPop();return}if($('#wheel')){closeWheel();return}if(document.querySelector('.lv-pop:not([hidden])')){closeLv();return}if($('#modal-root').innerHTML)closeModal()});

/* ---------- actions ---------- */
const WRITE_ACTS=new Set(['admin-open','data-import','bank-cfg','rent-pay','cp-open','cp-pick','due-set','due-cfg','led-new','led-edit','led-del','led-row','reg-makeup','mk-clear','reg-mk-at','m-to-guest','g-to-member','renew-open','rn-yes','rn-undo','rn-guest','rn-out','rn-back','reg-cancel','reg-del','reg-restore','ev-cancel','ev-restore','rent-edit','m-new','m-edit','m-del','mt-edit','mt-del','m-sample','m-clear-sample','ev-new','ev-edit','ev-del','note-add','note-del','note-edit','cheer','c-new','c-edit','c-del','gen','br-save','br-confirm','br-unconfirm','br-load','bv-del','guest-new','guest-edit','guest-del','slot','reg-defaults','reg-draw','pick-all','pick-none','court-n','pub-open']);
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('dp-it')&&e.target.dataset.act){e.preventDefault();e.target.click()}});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.id==='conn'&&e.target.dataset.act){e.preventDefault();(ACT[e.target.dataset.act]||(()=>{}))(e.target)}});
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-act]');if(!t)return;
  if(t.dataset.act==='ov-close'&&e.target!==t)return;
  if(RO&&WRITE_ACTS.has(t.dataset.act)){toast('보기 전용 화면에서는 수정 불가');return}
  ACT[t.dataset.act]&&ACT[t.dataset.act](t,e);
});
ACT['ov-close']=closeModal;
/* 맨 위로 버튼: 화면 한 높이 이상 내려가면 표시 · 누르면 최상단으로 */
ACT['to-top']=()=>window.scrollTo({top:0,behavior:'smooth'});
(()=>{const upd=()=>{const b=document.getElementById('top-fab');if(!b)return;const on=window.scrollY>=window.innerHeight*0.6;b.classList.toggle('show',on);b.tabIndex=on?0:-1;b.setAttribute('aria-hidden',String(!on))};window.addEventListener('scroll',upd,{passive:true});window.addEventListener('hashchange',()=>setTimeout(upd,50));setTimeout(upd,500)})();
/* 대시보드 숫자 카드 → 해당 섹션으로 이동 (고정 헤더 높이만큼 띄움) · 도착 섹션 잠깐 강조 */
/* 요소를 헤더 아래 남은 화면 가운데로 스크롤 + 잠깐 강조 */
function focusEl(el){const hd=document.querySelector('.top');const H=hd?hd.getBoundingClientRect().height:0;const avail=window.innerHeight-H,eh=el.getBoundingClientRect().height;
  /* 헤더 아래 남은 화면의 가운데 · 섹션이 더 길면 헤더 바로 아래 */const off=H+(eh<avail?(avail-eh)/2:12);
  window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-off,behavior:'smooth'});el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash');setTimeout(()=>el.classList.remove('flash'),1400)}
ACT['dash-go']=t=>{const el=document.getElementById(t.dataset.to);if(el)focusEl(el)};
/* 예약 오픈 항목 → 코트 탭의 해당 코트 카드 (#courts/코트id) */
ACT['court-go']=t=>{closeDayPop();const h2='#courts/'+encodeURIComponent(t.dataset.id);if(location.hash!==h2)location.hash=h2;else{courtFocus=t.dataset.id;render()}};
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.dataset&&e.target.dataset.act==='court-go'){e.preventDefault();ACT['court-go'](e.target)}});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.dataset&&e.target.dataset.act==='dash-go'){e.preventDefault();ACT['dash-go'](e.target)}});
// overlays must never scroll themselves (iOS scrolls overflow:hidden ancestors when focusing inputs)
document.addEventListener('scroll',e=>{const t=e.target;if(t&&t.classList&&(t.classList.contains('ov')||t.classList.contains('wh-ov'))&&(t.scrollTop||t.scrollLeft)){t.scrollTop=0;t.scrollLeft=0}},true);
function isDark(){const t=document.documentElement.dataset.theme;return t?t==='dark':!!(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)}
function paintThemeFab(){const b=$('#theme-fab');if(!b)return;const d=isDark();b.classList.toggle('dark',d);b.setAttribute('aria-label',d?'라이트 모드로 전환':'다크 모드로 전환');b.title=d?'라이트 모드':'다크 모드'}
ACT['theme']=()=>{const next=isDark()?'light':'dark';document.documentElement.dataset.theme=next;try{localStorage.setItem('sbpb-theme',next)}catch(e){}paintThemeFab()};
setTimeout(paintThemeFab,0);if(window.matchMedia)matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',paintThemeFab);
ACT['lv-open']=t=>{const pop=t.nextElementSibling;const open=pop.hidden;closeLv();pop.hidden=!open;t.setAttribute('aria-expanded',String(open));if(open){placePop(t,pop);const s=pop.querySelector('[aria-selected="true"]');if(s)pop.scrollTop=s.offsetTop-pop.clientHeight/2+s.offsetHeight/2}};
ACT['lv-pick']=t=>{const el=t.closest('.lvsel');el.querySelector('input').value=t.dataset.v;closeLv();paintLv(el);el.querySelector('.lv-btn').focus()};
ACT['sp']=t=>{const el=t.closest('.starpick');el.querySelector('input').value=t.dataset.v;paintPicker(el)};ACT['close-modal']=closeModal;

/* =========================================================
   DASHBOARD
   ========================================================= */
let calYear=new Date().getFullYear(),calSel=null;
function eventsOn(ds){return S.events.filter(ev=>ev.date&&(ev.date===ds||(ev.endDate&&ev.date<=ds&&ds<=ev.endDate)))}
function clockText(){const d=new Date();return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`}
setInterval(()=>{const c=document.getElementById('clock');if(c)c.textContent=clockText()},1000);
let lastDay=new Date().getDate()+'|'+nextRegNow();setInterval(()=>{const d=new Date().getDate()+'|'+nextRegNow();if(d!==lastDay){lastDay=d;if(route==='home'&&!$('#modal-root').innerHTML&&!$('#daypop'))render()}},30000);
function viewHome(){
  const act=activeMembers();const M=act.filter(m=>m.gender==='M').length,F=act.filter(m=>m.gender==='F').length;
  const avg=act.length?(act.reduce((s,m)=>s+(Number(m.level)||0),0)/act.length):0;
  const up=S.events.filter(e=>e.date&&diffDays(e.endDate||e.date)>=0&&e.status!=='취소').sort((a,b)=>a.date.localeCompare(b.date));
  const ops=openings(30);const opsWeek=ops.filter(o=>(o.date-new Date())/864e5<=7);
  const t=new Date();
  const kp=`<div class="kpis${MV?' mv2':''}">${MV?'':`
    <div class="kpi go" data-act="dash-go" data-to="dash-mem" role="button" tabindex="0"><div class="l">활동 회원</div><div class="v">${act.length}</div><div class="s">남 ${M} · 여 ${F} · 운영진 ${act.filter(m=>isStaff(m)).length}${S.members.filter(m=>ST(m)==='휴면').length?` · 휴면 ${S.members.filter(m=>ST(m)==='휴면').length}`:''}</div></div>
    <div class="kpi go" data-act="dash-go" data-to="dash-mem" role="button" tabindex="0"><div class="l">평균 레벨</div><div class="v">${act.length?avg.toFixed(1):'–'}</div><div class="s">${act.length?stars(Math.round(avg*2)/2):'회원 등록 후 표시'}</div></div>
    `}<div class="kpi go" data-act="dash-go" data-to="dash-ev" role="button" tabindex="0"><div class="l">다가오는 행사</div><div class="v">${up.length}</div><div class="s">${up[0]?`${h(up[0].title)} ${ddayLabel(up[0].date)}`:'예정된 행사 없음'}</div></div>
    <div class="kpi go" data-act="dash-go" data-to="dash-open" role="button" tabindex="0"><div class="l">7일 내 예약 오픈</div><div class="v">${opsWeek.length}</div><div class="s">${opsWeek[0]?`${h(opsWeek[0].court.name)} ${opsWeek[0].date.getMonth()+1}/${opsWeek[0].date.getDate()}`:'등록된 코트 기준'}</div></div>
  </div>`;
  // calendar
  const openSet=new Set(openings(400).map(o=>ymd(o.date)));
  const mkSetC=new Set(mkDates().map(x=>x.d));
  const bdMap={};S.members.filter(x=>x.birth&&ST(x)==='활동').forEach(x=>{const k=bdayIn(x.birth,calYear);(bdMap[k]=bdMap[k]||[]).push(x)});
  let months='';
  for(let m=0;m<12;m++){
    const first=new Date(calYear,m,1),days=new Date(calYear,m+1,0).getDate();
    let cells=WD.map((w,i)=>`<span class="wd${i===0?' sun':''}${i===REG.weekday?' satreg':''}">${w}</span>`).join('');
    for(let i=0;i<first.getDay();i++)cells+='<span></span>';
    for(let d=1;d<=days;d++){
      const ds=`${calYear}-${pad(m+1)}-${pad(d)}`;const evs=eventsOn(ds);
      const live=evs.filter(e=>e.status!=='취소');const cls=[evs.length?'ev t-'+(live[0]||evs[0]).type+(live.length?'':' cx'):'',openSet.has(ds)?'open':'',ds===ymd(t)?'today':'',ds===calSel?'sel':'',new Date(calYear,m,d).getDay()===0&&!evs.length?'sun':''].filter(Boolean).join(' ');
      const rs=regStat(ds);const isReg=(new Date(calYear,m,d).getDay()===REG.weekday||mkSetC.has(ds))&&!evs.length&&!(rs&&rs.status==='삭제');const regCx=isReg&&rs&&rs.status==='취소';const bds=bdMap[ds];
      cells+=`<button class="${cls}${isReg?(regCx?' regx':' reg'):(!evs.length&&mkOn(ds)?' reg':'')}${bds?' bd':''}" data-act="cal-day" data-d="${ds}" aria-label="${m+1}월 ${d}일${evs.length?' 행사 '+evs.length+'건':''}${bds?' 생일 '+bds.length+'명':''}">${d}</button>`;
    }
    months+=`<div class="mon${calYear===t.getFullYear()&&m===t.getMonth()?' cur':''}"><h4>${m+1}월</h4><div class="mgrid">${cells}</div></div>`;
  }
  let dayInfo='';
  if(calSel){
    const evs=eventsOn(calSel);const ops2=openings(400).filter(o=>ymd(o.date)===calSel);
    const regLi=parseYmd(calSel).getDay()===REG.weekday?`<div class="li t-정기모임"><span class="dot tdot"></span><div class="grow"><div class="ttl">정기모임</div><div class="sub">${REG.start}–${REG.end} · ${REG.place}</div></div>${diffDays(calSel)>=0?`<button class="btn sm" data-act="reg-draw" data-d="${calSel}">대진표 만들기</button>`:''}</div>`:'';
    const bdLi=(bdMap[calSel]||[]).map(x=>`<div class="li${MV?'':' click'}"${MV?'':` data-act="m-edit" data-id="${x.id}"`}><span class="dot" style="background:var(--t-bd)"></span><div class="grow"><div class="ttl">${h(x.name)} 생일</div><div class="sub">${x.noYear?`${+x.birth.slice(5,7)}월 ${+x.birth.slice(8,10)}일`:`${parseYmd(calSel).getFullYear()-parseYmd(x.birth).getFullYear()}번째 생일 · ${x.birth.slice(0,4)}년생`}</div></div></div>`).join('');
    dayInfo=`<div class="dayinfo"><div class="row" style="justify-content:space-between"><h3>${fmtFull(calSel)}</h3><button class="btn sm" data-act="ev-new" data-d="${calSel}">이 날 행사 추가</button></div>
    <div class="list">${regLi}${S.brackets.filter(b=>b.cfg&&b.cfg.date===calSel).map(b=>`<div class="li click" data-act="bv-open" data-id="${b.id}"><span class="dot" style="background:var(--ball)"></span><div class="grow"><div class="ttl">대진표 · ${h(b.cfg.title)}</div><div class="sub">${h(b.status)} · ${Object.keys(b.players||{}).length}명 · 눌러서 보기</div></div></div>`).join('')}${bdLi}${evs.map(ev=>`<div class="li click t-${h(ev.type)}" data-act="ev-open" data-id="${ev.id}"><span class="dot tdot"></span><div class="grow"><div class="ttl">${h(ev.title)}</div><div class="sub">${h(ev.type)} · ${h(ev.place||'장소 미정')}</div></div></div>`).join('')}
    ${ops2.map(o=>`<div class="li"><span class="dot" style="background:var(--ball)"></span><div class="grow"><div class="ttl">${h(o.court.name)} ${o.kind==='res'?'주민 우선':'일반'} 예약 오픈</div><div class="sub">${pad(o.date.getHours())}:${pad(o.date.getMinutes())}</div></div></div>`).join('')}
    ${!regLi&&!bdLi&&!evs.length&&!ops2.length&&!S.brackets.some(b=>b.cfg&&b.cfg.date===calSel)?'<div class="li muted">일정 없음</div>':''}</div></div>`;
  }
  const legend=`<div class="legend"><span><i class="dot" style="background:var(--t-reg)"></i>정기모임</span><span><i class="dot" style="background:var(--t-bd)"></i>회원 생일</span>${EV_TYPES.filter(x=>x!=='정기모임'&&!(MV&&x==='회의')).map(x=>`<span class="t-${x}"><i class="dot tdot"></i>${x}</span>`).join('')}<span><i class="dot" style="background:var(--ball)"></i>예약 오픈일</span></div>`;
  /* 이번 달 캘린더 (크게) + 연간 캘린더 (접기 · 펼치기, 기본 접힘) */
  const cal=`<section class="panel" id="dash-cal">${monthCal(t)}${legend}
    <details class="due-yr yr-fold" id="yr-box"${lsGet('sbpb-yr-box',false)?' open':''}><summary><h2 style="margin:0">${calYear} 연간 캘린더</h2><span class="led-tg"><span class="tg-o">펼치기</span><span class="tg-c">접기</span> <i>▾</i></span></summary>
      <div class="row yr-nav"><button class="btn sm" data-act="cal-y" data-v="-1" aria-label="이전 해">‹</button><button class="btn sm" data-act="cal-y" data-v="0">올해</button><button class="btn sm" data-act="cal-y" data-v="1" aria-label="다음 해">›</button></div>
      <div class="year">${months}</div></details>
    </section>`;
  // side
  const upHtml=up.length?up.slice(0,5).map(ev=>`<div class="li click t-${h(ev.type)}" data-act="ev-open" data-id="${ev.id}">${dateBox(ev.date)}<div class="grow"><div class="ttl">${h(ev.title)}</div><div class="sub"><span class="chip ttag">${h(ev.type)}</span><span class="sub-t">${evTime(ev)?`${evTime(ev)}<span class="sep">·</span>`:''}${h(ev.status||'')}</span></div></div><span class="dday">${ddayLabel(ev.date)}</span></div>`).join(''):`<div class="empty"><b>예정된 행사 없음</b>내부대회·교류전·MT 등록 가능<div class="row"><button class="btn pri sm" data-act="ev-new">행사 추가</button></div></div>`;
  const opHtml=ops.length?ops.slice(0,5).map(o=>{const pm=o.kind==='res'&&!MV?priorityMembers(o.court).length:null;const ds=ymd(o.date);return `<div class="li click" data-act="court-go" data-id="${h(o.court.id)}" role="button" tabindex="0"><div class="grow"><div class="ttl">${h(o.court.name)}</div><div class="sub">${o.date.getMonth()+1}/${o.date.getDate()} (${WD[o.date.getDay()]}) ${pad(o.date.getHours())}:${pad(o.date.getMinutes())} · ${o.kind==='res'?`<span class="chip warn">주민 우선</span>${pm===null?'':` 가능 회원 ${pm}명`}`:'일반 오픈'}</div></div><span class="dday${o.kind==='res'?' res':''}">${ddayLabel(ds)}</span><span class="li-go" aria-hidden="true">›</span></div>`}).join(''):`<div class="empty"><b>등록된 코트 없음</b>공공 코트 등록 시 오픈일 자동 계산<div class="row"><a class="btn sm" href="#courts">코트 등록</a></div></div>`;
  // member overview
  let mo='';
  if(act.length){
    const lv={};act.forEach(m=>{const k=Math.floor(Number(m.level)||0);lv[k]=(lv[k]||0)+1});
    const maxL=Math.max(...Object.values(lv));
    const ar={};act.forEach(m=>{const k=m.district||'미입력';ar[k]=(ar[k]||0)+1});
    const topA=Object.entries(ar).sort((a,b)=>b[1]-a[1]).slice(0,5);
    const yrs={'1년 미만':0,'1–3년':0,'3–5년':0,'5년+':0};act.forEach(m=>{if(!m.since)return;const [y,mm]=m.since.split('-').map(Number);const mo2=(t.getFullYear()-y)*12+(t.getMonth()+1-mm);const k=mo2<12?'1년 미만':mo2<36?'1–3년':mo2<60?'3–5년':'5년+';yrs[k]++});
    mo=`<div class="small muted">성비</div><div class="split"><div style="width:${M/act.length*100}%;background:var(--male)"></div><div style="width:${F/act.length*100}%;background:var(--female)"></div></div><div class="small"><span class="g-M">● 남 ${M}</span> &nbsp; <span class="g-F">● 여 ${F}</span></div>
    <div class="small muted" style="margin-top:12px;margin-bottom:6px">레벨 분포</div><div class="bars">${[5,4,3,2,1].map(k=>`<div class="bar"><span>${'★'.repeat(k)}</span><div class="tr"><div class="fl" style="width:${(lv[k]||0)/maxL*100}%"></div></div><span class="num">${lv[k]||0}</span></div>`).join('')}</div>
    <div class="small muted" style="margin-top:12px;margin-bottom:6px">구력</div><div class="chips">${Object.entries(yrs).map(([k,v])=>`<span class="chip">${k} <b class="num">${v}</b></span>`).join('')}</div>
    <div class="small muted" style="margin-top:12px;margin-bottom:6px">거주지 상위</div><div class="chips">${topA.map(([k,v])=>`<span class="chip court">${h(k)} ${v}</span>`).join('')}</div>
    ${(()=>{const ub=act.filter(m=>m.birth).map(m=>({m,d:nextBday(m.birth)})).filter(x=>diffDays(x.d)<=30).sort((a,b)=>a.d.localeCompare(b.d));return ub.length?`<div class="small muted" style="margin-top:12px;margin-bottom:6px">30일 내 생일</div><div class="list">${ub.map(x=>`<div class="li"><span class="dot" style="background:var(--t-bd)"></span><div class="grow"><div class="ttl bd-row">${h(x.m.name)}<span class="bd-date">${fmtD(x.d)}</span></div></div><span class="dday">${ddayLabel(x.d)}</span></div>`).join('')}</div>`:''})()}`;
  }else mo=`<div class="empty"><b>등록된 회원 없음</b>회원 등록 시 성별·레벨·구력·거주지 분포 표시<div class="row"><a class="btn sm" href="#members">회원 관리</a></div></div>`;
  /* 취소된 토요일에 행사가 있으면 그날 하루 동안 행사 카드 · 대체일은 정기모임으로 */
  const td0=ymd(today0()),liveEv=ds=>S.events.find(e=>e.date===ds&&e.status!=='취소'&&e.type!=='개인대회');const trs=regStat(td0);
  let nr=nextRegNow();if(trs&&trs.status==='취소'&&liveEv(td0))nr=td0;
  const nrs=regStat(nr),nrx=nrs&&nrs.status==='취소',dd=diffDays(nr);const nrEv=nrx?liveEv(nr):null;const nrMk=mkDates().find(x=>x.d===nr);
  return `<div class="page-head dash-head${MV||RO?' noacts':''}"><div class="dh-main"><div class="dh-today"><span>${t.getFullYear()}년 ${t.getMonth()+1}월 ${t.getDate()}일 ${WD[t.getDay()]}요일</span><b class="num" id="clock">${clockText()}</b></div>
    ${nrEv?`<div class="dh-next rep t-${h(nrEv.type||'기타')}" data-act="ev-open" data-id="${nrEv.id}" role="button" tabindex="0"><span class="dh-l">다음 모임 · ${nrs.reason==='행사 대체'?'행사 대체':'행사'}</span><div class="dh-v"><b>${fmtD(nr)}</b><span>${h(nrEv.title)}</span>${evTime(nrEv)?`<span class="dh-tm">${evTime(nrEv)}</span>`:''}<span class="dh-dd">${dd===0?'오늘':'D-'+dd}</span></div><span class="dh-s">${h(nrEv.place||'')}${nrEv.place?' · ':''}${nrs.reason==='행사 대체'?'정기모임 대신 행사 진행':`정기모임은 ${h(nrs.reason)}${isCourtCx(nrs)&&nrs.mkDate&&!nrs.mkUnused?` · 대체일 ${fmtD(nrs.mkDate)}`:''}`}</span></div>`:`<div class="dh-next${nrx?' cx':''}"><span class="dh-l">다음 정기모임</span><div class="dh-v"><b>${fmtD(nr)}</b><span class="num">${REG.start}–${REG.end}</span><span class="dh-dd">${dd===0?'오늘':'D-'+dd}</span></div><span class="dh-s">${REG.place}${nrMk?` · 대체일 (${fmtD(nrMk.rs.id)} 코트 측 취소분)`:''}${nrx?` · <b>${h(nrs.reason)}</b>${isCourtCx(nrs)&&nrs.mkDate?` · 대체일 ${fmtD(nrs.mkDate)}`:''}`:''}</span></div>`}</div><div class="row">${WEB&&mode==='ro'?`<button class="btn" data-act="web-login">운영진 로그인</button>`:''}<button class="btn" data-act="reg-draw" data-d="${nextRegNow()}">이번 주 대진표 만들기</button><button class="btn pri" data-act="ev-new">행사 추가</button>${WEB&&mode==='db'?'<button class="btn danger" data-act="web-logout">로그아웃</button>':''}</div></div>
  ${kp}${boardHtml('m')}<div class="dash${MV||RO?' solo':''}">${cal}${boardHtml('pc')}</div>${noticeHtml()}<div class="side dash-row">
  <section class="panel" id="dash-ev"><div class="panel-h"><h2>다가오는 행사</h2><a href="#events">전체 보기</a></div><div class="list">${upHtml}</div></section>
  ${(()=>{const ts=S.events.filter(e=>e.type==='개인대회'&&e.date);if(!ts.length)return '';const up2=ts.filter(e=>diffDays(e.date)>=0).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,3);const past=ts.filter(e=>diffDays(e.date)<0&&e.result&&e.result!=='대기').sort((a,b)=>b.date.localeCompare(a.date)).slice(0,3);
    const li=e=>`<div class="li click" data-act="ev-open" data-id="${e.id}"><div class="grow"><div class="ttl">${entLine(e)||'출전 멤버 미입력'}</div><div class="sub">${fmtD(e.date)} · ${h(e.title)}${e.division?' · '+h(e.division):''}${(e.cheer||[]).length?` · 응원 ${(e.cheer||[]).length}명`:''}</div></div>${diffDays(e.date)>=0?`<span class="dday">${ddayLabel(e.date)}</span>`:`<span class="result ${resultCls(e.result)}" style="font-size:12px">${h(e.result)}</span>`}</div>`;
    return `<section class="panel"><div class="panel-h"><h2>멤버 대회 소식</h2><a href="#events" data-act="ev-filter" data-v="all">전체 보기</a></div><div class="list">${up2.map(li).join('')}${past.map(li).join('')}</div></section>`})()}
  <section class="panel" id="dash-open"><div class="panel-h"><h2>예약 오픈 임박</h2><a href="#courts">코트 보기</a></div><div class="list">${opHtml}</div></section>
  ${MV?mvBdays():`<section class="panel" id="dash-mem"><div class="panel-h"><h2>회원 개요</h2><a href="#members">회원 보기</a></div>${mo}</section>`}
  </div>`;
}
/* 회원 화면 대시보드: 회원 개요 대신 다가오는 생일 (이름 · 생년월일) */
function mvBdays(){const ub=activeMembers().filter(m=>m.birth).map(m=>({m,d:nextBday(m.birth)})).filter(x=>diffDays(x.d)<=30).sort((a,b)=>a.d.localeCompare(b.d));
  return `<section class="panel" id="dash-bd"><div class="panel-h"><h2>다가오는 생일</h2><span class="small muted">30일 이내</span></div><div class="list">${ub.length?ub.map(x=>`<div class="li"><span class="dot" style="background:var(--t-bd)"></span><div class="grow"><div class="ttl">${h(x.m.name)}</div><div class="sub">${x.m.noYear?`${+x.m.birth.slice(5,7)}월 ${+x.m.birth.slice(8,10)}일`:x.m.birth.replace(/-/g,'.')}</div></div><span class="small muted">${ddayLabel(x.d)}</span></div>`).join(''):'<div class="li muted">30일 이내 생일 없음</div>'}</div></section>`}
/* 기능 안내 바: [대상] 눌러 [동작] 형식 · 모든 화면 공통 */
const guide=(t,extra='')=>`<div class="guide"><span class="g-i" aria-hidden="true">i</span><span class="g-t">${t}</span>${extra}</div>`;
let calMon=null;/* [연, 월(0~11)] · 기본 이번 달 */
function monthCal(t){if(!calMon)calMon=[t.getFullYear(),t.getMonth()];const [y,m]=calMon;
  const first=new Date(y,m,1),days=new Date(y,m+1,0).getDate();const lead=first.getDay();const total=Math.ceil((lead+days)/7)*7;
  const lab=it=>it.t.replace(/\s*테니스장 예약 오픈$/,' 오픈').replace(/ 예약 오픈$/,' 오픈').replace(/^대진표 · .*/,'');
  let cells=WD.map((w,i)=>`<span class="mc-wd${i===0?' sun':i===6?' sat':''}">${w}</span>`).join('');
  for(let i=0;i<total;i++){const d=i-lead+1;if(d<1||d>days){cells+='<span class="mc-x"></span>';continue}
    const ds=`${y}-${pad(m+1)}-${pad(d)}`;const wd=(lead+d-1)%7;const its=dayItems(ds).filter(it=>lab(it));const more=its.length-2;
    cells+=`<button type="button" class="mc${ds===ymd(t)?' today':''}${ds===calSel?' sel':''}${wd===0?' sun':wd===6?' sat':''}" data-act="cal-day" data-d="${ds}" aria-label="${m+1}월 ${d}일${its.length?' 일정 '+its.length+'건':''}"><span class="mc-d">${d}</span><span class="mc-its">${its.slice(0,2).map(it=>`<i class="mc-it ${it.cls||''}${it.dim?' dim':''}" style="--c:${it.c}">${h(lab(it))}</i>`).join('')}${more>0?`<i class="mc-more">+${more}</i>`:''}</span></button>`}
  const isNow=y===t.getFullYear()&&m===t.getMonth();
  return `<div class="panel-h"><h2>${y}년 ${m+1}월</h2><div class="row"><button class="btn sm" data-act="mcal" data-v="-1" aria-label="이전 달">‹</button><button class="btn sm${isNow?' on':''}" data-act="mcal" data-v="0">이번 달</button><button class="btn sm" data-act="mcal" data-v="1" aria-label="다음 달">›</button></div></div>
  <div class="mcal" id="mcal">${cells}</div>`}
ACT['mcal']=t=>{const v=+t.dataset.v;const n=new Date();if(!v)calMon=[n.getFullYear(),n.getMonth()];else{let [y,m]=calMon;m+=v;if(m<0){m=11;y--}if(m>11){m=0;y++}calMon=[y,m]}render()};
document.addEventListener('toggle',e=>{if(e.target.id==='yr-box')lsSet('sbpb-yr-box',e.target.open)},true);
/* 이번 달 캘린더 좌우 스와이프로 월 이동 */
document.addEventListener('touchstart',e=>{const g=e.target.closest&&e.target.closest('#mcal');if(!g)return;const t0=e.touches[0];g._sw={x:t0.clientX,y:t0.clientY}},{passive:true});
document.addEventListener('touchend',e=>{const g=e.target.closest&&e.target.closest('#mcal');if(!g||!g._sw)return;const t1=e.changedTouches[0];const dx=t1.clientX-g._sw.x,dy=t1.clientY-g._sw.y;g._sw=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5){ACT['mcal']({dataset:{v:dx<0?1:-1}});closeDayPop()}},{passive:true});
/* ---------- 공유게시판 (칠판): 현장 피드백 · 트러블 · 페어 희망 등 · 운영진 전용 (notes 컬렉션, board:true) ---------- */
let boardAll=false,boardDone=false;
const boardNotes=()=>S.notes.filter(n=>n.board).sort((x,y)=>(y.createdAt||0)-(x.createdAt||0));
function boardHtml(where){if(MV||RO)return '';const all=boardNotes();const open=all.filter(n=>!n.done),done=all.filter(n=>n.done);
  const list=(boardDone?all:open);const shown=boardAll?list:list.slice(0,5);
  const item=n=>`<div class="bd-it${n.done?' done':''}" data-act="board-edit" data-id="${n.id}" role="button" tabindex="0"><div class="bd-tx">${h(n.text||'')}</div>
    <div class="bd-meta">${(n.members||[]).map(id=>`<span class="bd-m">${h(nameOf(id))}</span>`).join('')}<span class="bd-by">${h(n.author||'')}${n.author?' · ':''}${n.createdAt?fmtD(ymd(new Date(n.createdAt))):''}</span></div>
    <button type="button" class="bd-ck" data-act="board-done" data-id="${n.id}" aria-label="${n.done?'처리 완료 취소':'처리 완료'}" aria-pressed="${!!n.done}">${n.done?'완료':'✓'}</button></div>`;
  return `<section class="board board-${where}" aria-label="공유게시판"><div class="bd-h"><h2>공유게시판</h2><button type="button" class="bd-add" data-act="board-new" aria-label="메모 추가">+</button></div>
    <div class="bd-guide"><span class="g-i" aria-hidden="true">i</span>+ 눌러 메모 추가 · 메모 눌러 수정 · ✓ 눌러 처리 완료</div>
    <div class="bd-list">${shown.length?shown.map(item).join(''):`<div class="bd-empty">${boardDone?'메모 없음':'진행 중인 메모 없음'}</div>`}</div>
    <div class="bd-foot">${list.length>5?`<button type="button" data-act="board-all">${boardAll?'접기':`전체 보기 ${list.length}`}</button>`:''}${done.length?`<button type="button" data-act="board-showdone">${boardDone?'완료 숨기기':`완료 보기 ${done.length}`}</button>`:''}</div></section>`}
function boardForm(n={}){const sel=new Set(n.members||[]);/* 작성자: 임기와 상관없이 운영진 이력이 있는 회원 */const staff=byName(S.members.filter(m=>m.staff||Object.keys(staffMap(m)).length));const last=lsGet('sbpb-board-author','');
  const ppl=byName(activeMembers());(n.members||[]).forEach(id=>{if(!ppl.some(m=>m.id===id)){const m=memberById(id);if(m)ppl.push(m)}});
  return `<label class="f">내용<textarea class="in" name="text" rows="5" required placeholder="예: 정기모임 후 ○○님 · △△님 페어 희망 전달받음">${h(n.text||'')}</textarea></label>
  <div class="f"><span>관련 회원 (선택)</span><div class="cbchips">${ppl.map(m=>`<label><input type="checkbox" name="bm_${m.id}"${sel.has(m.id)?' checked':''}>${h(m.name)}</label>`).join('')}</div></div>
  <div class="f"><span>작성자 (선택 · 다시 누르면 해제)</span><div class="cbchips rchips">${(()=>{const cur=n.id?(n.author||''):(n.author||last);const names=staff.map(m=>m.name);if(cur&&!names.includes(cur))names.push(cur);
    return names.map(nm=>`<label><input type="radio" name="author" value="${h(nm)}"${cur===nm?' checked':''}>${h(nm)}</label>`).join('')||'<span class="small muted">운영진 이력 있는 회원 없음</span>'})()}</div></div>`}
/* 단일 선택 칩: 선택된 칩을 다시 누르면 해제 */
document.addEventListener('pointerdown',e=>{const l=e.target.closest&&e.target.closest('.rchips label');if(!l)return;const i=l.querySelector('input');i._was=i.checked},true);
document.addEventListener('click',e=>{const i=e.target.closest&&e.target.closest('.rchips input[type=radio]');if(!i)return;if(i._was){i.checked=false;i._was=false}});
const boardFromFd=(fd,old={})=>{const {id,...rest}=old;if(fd.author)lsSet('sbpb-board-author',fd.author);return {...rest,board:true,text:(fd.text||'').trim(),members:Object.keys(fd).filter(k=>k.startsWith('bm_')&&fd[k]===true).map(k=>k.slice(3)),author:fd.author||'',done:!!old.done,createdAt:old.createdAt||Date.now()}};
ACT['board-new']=()=>openModal('공유게시판 메모 추가',boardForm(),async fd=>{if(!(fd.text||'').trim()){toast('내용 입력 필요');throw new Error('empty')}await put('notes',uid(),boardFromFd(fd));toast('메모 추가')});
ACT['board-edit']=(t,e)=>{if(e&&e.target.closest('.bd-ck'))return;const n=S.notes.find(x=>x.id===t.dataset.id);if(!n)return;
  openModal('공유게시판 메모 수정',boardForm(n),async fd=>{if(!(fd.text||'').trim()){toast('내용 입력 필요');throw new Error('empty')}await put('notes',n.id,boardFromFd(fd,n));toast('메모 수정')},`<button type="button" class="btn danger" data-act="board-del" data-id="${n.id}">삭제</button>`)};
ACT['board-done']=async(t,e)=>{if(e)e.stopPropagation();const n=S.notes.find(x=>x.id===t.dataset.id);if(!n)return;const {id,...rest}=n;await put('notes',n.id,{...rest,done:!n.done});toast(n.done?'처리 완료 취소':'처리 완료')};
ACT['board-del']=async t=>{if(!await askDel('공유게시판 메모'))return;await del('notes',t.dataset.id);closeModal()};
ACT['board-all']=()=>{boardAll=!boardAll;render()};
ACT['board-showdone']=()=>{boardDone=!boardDone;render()};
/* ---------- 공지 히스토리: 주요 공지 기록 (날짜 · 종류 · 작성자 · 내용) · 운영진 전용 (notices 컬렉션, memberReadable 제외) ---------- */
const NT_KIND=['운영','정기모임','행사','회비','코트','기타'];let ntAll=false,ntKind='';
const ntList=()=>S.notices.slice().sort((x,y)=>(y.date||'').localeCompare(x.date||'')||(y.createdAt||0)-(x.createdAt||0));
function noticeHtml(){if(MV||RO)return '';const all=ntList();const list=ntKind?all.filter(n=>n.kind===ntKind):all;const shown=ntAll?list:list.slice(0,5);
  const kinds=NT_KIND.filter(k=>all.some(n=>n.kind===k));
  const item=n=>{const tx=(n.text||'').trim();const first=(n.title||'').trim()||tx.split('\n')[0];return `<div class="li click nt-it" data-act="nt-edit" data-id="${n.id}" role="button" tabindex="0"><div class="grow"><div class="ttl"><span class="nt-k">${h(n.kind||'기타')}</span>${h(first)}</div><div class="sub">${n.date?fmtD(n.date):''}${n.author?' · '+h(n.author):''}</div></div></div>`};
  return `<section class="panel nt-panel"><details class="due-yr nt-fold" id="nt-box"${lsGet('sbpb-nt-box',false)?' open':''}><summary><h2 style="margin:0">공지 히스토리 <span class="small muted" style="font-weight:500">${all.length}건</span></h2><span class="led-tg"><span class="tg-o">펼치기</span><span class="tg-c">접기</span> <i>▾</i></span></summary>
    <div class="row nt-bar">${kinds.length>1?`<div class="seg">${['',...kinds].map(k=>`<button type="button" class="${ntKind===k?'on':''}" data-act="nt-kind" data-k="${h(k)}" aria-pressed="${ntKind===k}">${k||'전체'}</button>`).join('')}</div>`:''}<button type="button" class="btn sm pri" data-act="nt-new">+ 공지 추가</button></div>
    ${guide('+ 공지 추가 눌러 기록 · 개요 눌러 전체 내용 확인 · 수정 · 복사')}
    <div class="list">${shown.length?shown.map(item).join(''):'<div class="empty small muted">기록된 공지 없음</div>'}</div>
    ${list.length>5?`<div class="nt-foot"><button type="button" class="btn sm" data-act="nt-all">${ntAll?'접기':`전체 보기 ${list.length}`}</button></div>`:''}</details></section>`}
function noticeForm(n={}){const staff=byName(S.members.filter(m=>m.staff||Object.keys(staffMap(m)).length));const last=lsGet('sbpb-board-author','');const kind=n.kind||'운영';
  const cur=n.id?(n.author||''):(n.author||last);const names=staff.map(m=>m.name);if(cur&&!names.includes(cur))names.push(cur);
  return `<label class="f">공지 날짜<input class="in" type="date" name="date" required value="${h(n.date||ymd(new Date()))}"></label>
  <div class="f"><span>종류</span><div class="cbchips">${NT_KIND.map(k=>`<label><input type="radio" name="kind" value="${k}"${kind===k?' checked':''}>${k}</label>`).join('')}</div></div>
  <label class="f">개요<input class="in" name="title" required maxlength="40" placeholder="예: 2027 정기모임 일정 안내" value="${h(n.title||'')}"></label>
  <label class="f">내용 (카톡 공지 붙여 넣기)<textarea class="in" name="text" rows="8" required placeholder="카톡에 올린 공지 전체">${h(n.text||'')}</textarea></label>
  <div class="f"><span>작성자 (선택 · 다시 누르면 해제)</span><div class="cbchips rchips">${names.map(nm=>`<label><input type="radio" name="author" value="${h(nm)}"${cur===nm?' checked':''}>${h(nm)}</label>`).join('')||'<span class="small muted">운영진 이력 있는 회원 없음</span>'}</div></div>`}
const ntFromFd=(fd,old={})=>{const {id,...rest}=old;if(fd.author)lsSet('sbpb-board-author',fd.author);const text=(fd.text||'').trim(),title=(fd.title||'').trim();if(!title){toast('개요 입력 필요');throw new Error('empty')}if(!text){toast('내용 입력 필요');throw new Error('empty')}
  return {...rest,date:fd.date||ymd(new Date()),kind:NT_KIND.includes(fd.kind)?fd.kind:'기타',title,text,author:fd.author||'',createdAt:old.createdAt||Date.now()}};
ACT['nt-new']=()=>openModal('공지 추가',noticeForm(),async fd=>{await put('notices',uid(),ntFromFd(fd));toast('공지 기록 추가')});
ACT['nt-edit']=t=>{const n=S.notices.find(x=>x.id===t.dataset.id);if(!n)return;
  openModal('공지 수정',noticeForm(n),async fd=>{await put('notices',n.id,ntFromFd(fd,n));toast('공지 기록 수정')},`<button type="button" class="btn danger" data-act="nt-del" data-id="${n.id}">삭제</button><button type="button" class="btn" data-act="nt-copy" data-id="${n.id}">내용 복사</button>`)};
ACT['nt-copy']=async t=>{const n=S.notices.find(x=>x.id===t.dataset.id);if(!n)return;try{await navigator.clipboard.writeText(n.text||'');toast('공지 내용 복사 완료')}catch(e){toast('복사 실패 · 내용 칸에서 직접 선택 필요')}};
ACT['nt-del']=async t=>{if(!await askDel('공지 기록'))return;await del('notices',t.dataset.id);closeModal()};
ACT['nt-all']=()=>{ntAll=!ntAll;render()};
ACT['nt-kind']=t=>{ntKind=t.dataset.k||'';ntAll=false;render()};
document.addEventListener('toggle',e=>{if(e.target.id==='nt-box')lsSet('sbpb-nt-box',e.target.open)},true);
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('nt-it')){e.preventDefault();ACT['nt-edit'](e.target)}});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('bd-it')){e.preventDefault();ACT['board-edit'](e.target)}});
ACT['cal-y']=t=>{const v=Number(t.dataset.v);calYear=v?calYear+v:new Date().getFullYear();render()};
ACT['cal-day']=t=>{const d=t.dataset.d;if(calSel===d&&$('#daypop')){closeDayPop();return}calSel=d;render();openDayPop(d)};
function dayItems(ds){
  const out=[];const dt=parseYmd(ds);const future=diffDays(ds)>=0;
  if(dt.getDay()===REG.weekday){const rs=regStat(ds);
    if(rs&&rs.status==='취소')out.push({c:'var(--muted)',dim:1,t:'정기모임',s:`${rs.reason}${rs.note?' · '+rs.note:''}${isCourtCx(rs)?` · 대체일 ${rs.mkDate?fmtD(rs.mkDate):'미정'}`:''}`,btns:RO?[]:(isCourtCx(rs)?[['reg-makeup','대체일']]:[]).concat([['reg-restore','복구']]),d:ds});
    else if(rs&&rs.status==='삭제')out.push({c:'var(--muted)',dim:1,t:'정기모임 미진행',s:rs.note||'다른 일정과 겹침',btns:RO?[]:[['reg-restore','복구']],d:ds});
    else out.push({c:'var(--t-reg)',t:'정기모임',s:`${REG.start}–${REG.end} · ${REG.place}`,act:!RO&&future?'reg-draw':null,d:ds,btns:RO?[]:[['reg-cancel','취소'],['reg-del','삭제','del']]});}
  {const mk=mkOn(ds);if(mk)out.push({c:'var(--t-reg)',t:'정기모임 (대체일)',s:`${mk.mkStart||REG.start}–${mk.mkEnd||REG.end} · ${fmtD(mk.id)} 코트 측 취소분`,act:!RO&&future?'reg-draw':null,d:ds,btns:RO?[]:[['reg-mk-at','변경']]})}
  S.brackets.filter(b=>b.cfg&&b.cfg.date===ds).forEach(b=>out.push({c:'var(--court)',t:`대진표 · ${b.status}`,s:`${Object.keys(b.players||{}).length}명 참석`,act:'bv-open',id:b.id}));
  eventsOn(ds).forEach(ev=>{const cx=ev.status==='취소';out.push({c:cx?'var(--muted)':'var(--tc)',cls:'t-'+ev.type,dim:cx,t:ev.title,s:cx?`${ev.cancelReason||'취소'}${ev.cancelNote?' · '+ev.cancelNote:''}`:(ev.type==='개인대회'?'개인 대회':ev.type)+(evTime(ev)?' · '+evTime(ev):''),act:'ev-open',id:ev.id,btns:RO?[]:cx?[['ev-restore','복구']]:[['ev-cancel','취소'],['dp-del','삭제','del']]})});
  S.members.filter(m=>m.birth&&ST(m)==='활동'&&bdayIn(m.birth,dt.getFullYear())===ds).forEach(m=>out.push({c:'var(--t-bd)',t:`${m.name} 생일`,s:m.noYear?`${+m.birth.slice(5,7)}월 ${+m.birth.slice(8,10)}일`:`만 ${dt.getFullYear()-parseYmd(m.birth).getFullYear()}세`,act:RO?null:'m-edit',id:m.id}));
  openings(400).filter(o=>ymd(o.date)===ds).forEach(o=>out.push({c:'var(--ball)',t:`${o.court.name} 예약 오픈`,s:`${pad(o.date.getHours())}:${pad(o.date.getMinutes())} · ${o.kind==='res'?'주민 우선':'일반'}`,act:'court-go',id:o.court.id}));
  return out;
}
function closeDayPop(){const p=$('#daypop');if(p)p.remove();const b=$('#dp-back');if(b){b.remove();if(!$('#modal-root').innerHTML)unlockPage()}}
function openDayPop(ds){
  closeDayPop();
  const anchor=document.querySelector(`#mcal [data-d="${ds}"]`)||document.querySelector(`.mgrid [data-d="${ds}"]`);const items=dayItems(ds);const phone=window.innerWidth<=640;
  const p=document.createElement('div');p.id='daypop';p.className='daypop'+(phone?' sheet center':'');p.setAttribute('role','dialog');p.setAttribute('aria-label',fmtFull(ds)+' 일정');
  p.innerHTML=`<div class="dp-h"><b>${fmtFull(ds)}</b><button class="dp-x" data-act="dp-close" aria-label="닫기">닫기</button></div>
  <div class="dp-list">${items.length?items.map(it=>`<div class="dp-it${it.act?' click':''}${it.dim?' dim':''} ${it.cls||''}"${it.act?` data-act="${it.act}" data-id="${it.id||''}" data-d="${it.d||''}" role="button" tabindex="0"`:''}><span class="dot" style="background:${it.c}"></span><div class="grow"><div class="dp-t">${h(it.t)}</div><div class="dp-s">${h(it.s)}</div></div>${(it.btns||[]).length?'<div class="dp-btns" data-act="noop">':''}${(it.btns||[]).map(([act,l,k])=>`<button class="dp-x${k?' '+k:''}" data-act="${act}" data-id="${it.id||''}" data-d="${ds}" aria-label="${h(it.t)} ${l}">${l}</button>`).join('')}${(it.btns||[]).length?'</div>':''}</div>`).join(''):'<div class="dp-empty">일정 없음</div>'}</div>
  ${RO?'':`<button class="btn pri dp-add" data-act="ev-new" data-d="${ds}" data-stay="1">+ 일정 추가</button>`}`;
  if(phone){const bk=document.createElement('div');bk.id='dp-back';bk.className='dp-back';bk.addEventListener('click',closeDayPop);document.body.appendChild(bk);lockPage()}
  document.body.appendChild(p);
  if(!phone&&anchor){const rc=anchor.getBoundingClientRect(),w=p.offsetWidth,hh=p.offsetHeight;let x=rc.left+rc.width/2-w/2+scrollX,y=rc.bottom+8+scrollY;x=Math.max(8+scrollX,Math.min(x,scrollX+innerWidth-w-8));if(rc.bottom+8+hh>innerHeight&&rc.top-hh-8>0)y=rc.top-hh-8+scrollY;p.style.left=x+'px';p.style.top=y+'px'}
}
function reopenPop(){closeDayPop();calSel=null;render()}
function cancelForm(withMk){return `<div class="f">취소 사유<div class="cbchips">${CANCEL_REASONS.map((r,i)=>`<label><input type="radio" name="reason" value="${r}"${i===0?' checked':''}>${r}</label>`).join('')}</div></div><label class="f">메모 (선택)<input class="in" name="note" placeholder="예: 오전 강수량 많음, 코트 보수 공사"></label><p class="small muted" style="margin:0">취소 사유는 코트 탭의 정기대관 사용 현황에 기록</p>${withMk?`<fieldset class="fs" id="mk-fields" hidden><legend>대체일 (선택 · 추후 입력 가능)</legend>${mkFields({})}<p class="small muted" style="margin:0">정기모임과 같은 시간만큼 다른 날 이용. 대체일 사용 시 정상 청구, 대체일을 쓰지 못하면 해당 회차 비용 없음</p></fieldset>`:''}`}
document.addEventListener('change',e=>{if(e.target.name==='reason'&&e.target.closest('#mform')){const f=$('#mk-fields');if(f)f.hidden=e.target.value!==COURT_CX}});
ACT['reg-cancel']=(t,e)=>{e.stopPropagation();const ds=t.dataset.d;closeDayPop();openModal(`${fmtFull(ds)} 정기모임 취소`,cancelForm(true),async fd=>{const ct=fd.reason===COURT_CX;await put('regstat',ds,{date:ds,status:'취소',reason:fd.reason||'기타',note:(fd.note||'').trim(),mkDate:ct?(fd.mkDate||''):'',mkStart:ct?(fd.mkStart||REG.start):'',mkEnd:ct?(fd.mkEnd||REG.end):'',mkUnused:false,createdAt:Date.now()});toast('정기모임 취소 처리 완료');reopenPop(ds)},'','sm');const b=$('#mform button[type=submit]');if(b)b.textContent='취소 처리'};
ACT['reg-del']=async(t,e)=>{e.stopPropagation();const ds=t.dataset.d;if(!await askDel(ds.slice(5).replace('-','.')+' 정기모임','해당 날짜 정기모임 미진행 처리'))return;try{await put('regstat',ds,{date:ds,status:'삭제',reason:'일정 삭제',note:'다른 일정과 겹침',createdAt:Date.now()});toast('해당 날짜 정기모임 삭제 완료')}catch(err){return}reopenPop(ds)};
ACT['reg-restore']=async(t,e)=>{e.stopPropagation();const ds=t.dataset.d;try{await del('regstat',ds);toast('정기모임 복구 완료')}catch(err){return}reopenPop()};
ACT['reg-makeup']=(t,e)=>{e&&e.stopPropagation&&e.stopPropagation();const ds=t.dataset.d;const rs=regStat(ds);if(!rs)return;closeDayPop();
  openModal(`${fmtFull(ds)} 취소분 대체일`,`<p class="small muted" style="margin:0">코트 측 사정으로 취소된 정기모임을 같은 시간만큼 다른 날 이용</p>${mkFields(rs)}<label class="check"><input type="checkbox" name="mkUnused"${rs.mkUnused?' checked':''}> 대체일 미사용 (해당 회차 비용 없음)</label><p class="small muted" style="margin:0">대체일 사용 시 정상 청구, 미사용 시 분기 정산에서 차감</p>`,
    async fd=>{await put('regstat',ds,{...rs,mkDate:fd.mkDate||'',mkStart:fd.mkStart||REG.start,mkEnd:fd.mkEnd||REG.end,mkUnused:!!fd.mkUnused});toast(fd.mkDate?'대체일 저장 완료':'저장 완료');reopenPop()},
    rs.mkDate?`<button type="button" class="btn danger" data-act="mk-clear" data-d="${ds}">대체일 삭제</button>`:'')};
ACT['mk-clear']=async t=>{const rs=regStat(t.dataset.d);if(!rs)return;if(!await askDel('대체일'))return;try{await put('regstat',rs.id,{...rs,mkDate:'',mkUnused:false})}catch(e){return}closeModal();toast('대체일 삭제 완료');render()};
ACT['reg-mk-at']=(t,e)=>{const r=mkOn(t.dataset.d);if(r)ACT['reg-makeup']({dataset:{d:r.id}},e)};
ACT['ev-cancel']=(t,e)=>{e.stopPropagation();const ev=S.events.find(x=>x.id===t.dataset.id);if(!ev)return;const ds=t.dataset.d;closeDayPop();openModal(`${ev.title} 취소`,cancelForm(),async fd=>{await put('events',ev.id,{...ev,status:'취소',cancelReason:fd.reason||'기타',cancelNote:(fd.note||'').trim(),cancelledAt:Date.now()});toast('행사 취소 처리 완료');reopenPop(ds)});const b=$('#mform button[type=submit]');if(b)b.textContent='취소 처리'};
ACT['ev-restore']=async(t,e)=>{e.stopPropagation();const ev=S.events.find(x=>x.id===t.dataset.id);if(!ev)return;const ds=t.dataset.d;const o={...ev,status:'확정'};delete o.cancelReason;delete o.cancelNote;delete o.cancelledAt;try{await put('events',ev.id,o);toast('행사 복구 완료')}catch(err){return}reopenPop(ds)};
ACT['dp-close']=()=>{closeDayPop();calSel=null;render()};
ACT['dp-del']=async(t,e)=>{e.stopPropagation();{const ev=S.events.find(x=>x.id===t.dataset.id);const nn=S.notes.filter(n=>n.eventId===t.dataset.id).length;if(!await askDel(ev?ev.title:'일정',nn?`메모 ${nn}개 포함 삭제`:''))return}
  const id=t.dataset.id;const ds=calSel;try{for(const n of S.notes.filter(n=>n.eventId===id))await del('notes',n.id);await del('events',id);toast('일정 삭제 완료')}catch(err){return}
  reopenPop()};
document.addEventListener('click',e=>{const p=$('#daypop');if(p&&!p.classList.contains('sheet')&&!e.target.closest('#daypop')&&!e.target.closest('[data-act="cal-day"]'))closeDayPop()},true);
window.addEventListener('hashchange',closeDayPop);

/* =========================================================
   MEMBERS
   ========================================================= */
let mf={q:'',g:'',lv:'',area:'',st:'',yr:'',sort:'name',dir:1};
const LEVELS=[1,1.5,2,2.5,3,3.5,4,4.5,5];
const ROLES=['회장','부회장','총무','홍보부장','운영팀장'];
const LEVEL_DESC={1:'입문 (랠리 연습 중)',1.5:'입문+',2:'초급 (게임 가능)',2.5:'초급+',3:'중급 (안정적 랠리·서브)',3.5:'중급+',4:'중상급 (전략 플레이)',4.5:'상급',5:'최상급 (대회 입상권)'};
function viewMembers(){
  let list=S.members.slice();
  const q=mf.q.trim();
  if(q)list=list.filter(m=>(m.name||'').includes(q)||(m.district||'').includes(q)||(m.memo||'').includes(q));
  if(mf.g)list=list.filter(m=>m.gender===mf.g);
  if(mf.lv)list=list.filter(m=>Math.floor(Number(m.level)||0)===Number(mf.lv));
  if(mf.area)list=list.filter(m=>m.district===mf.area);
  if(mf.st==='운영진')list=list.filter(m=>(isStaff(m)||nextStaff(m))&&isCur(m));else if(mf.st==='all'){}else if(mf.st)list=list.filter(m=>ST(m)===mf.st);else list=list.filter(isCur);
  if(mf.yr)list=list.filter(m=>yearsOf(m).includes(Number(mf.yr)));
  const key={name:m=>m.name||'',gender:m=>m.gender||'',level:m=>Number(m.level)||0,since:m=>m.since||'9999',district:m=>m.district||'',work:m=>m.work||'',status:m=>m.status||'활동',staff:m=>isStaff(m)?0:nextStaff(m)?1:2}[mf.sort];
  list.sort((a,b)=>{const x=key(a),y=key(b);return (x>y?1:x<y?-1:0)*mf.dir});
  const areas=[...new Set(S.members.map(m=>m.district).filter(Boolean))].sort();
  const samples=S.members.filter(m=>m.sample).length;
  const th=(k,l)=>`<th data-act="m-sort" data-k="${k}">${l}${mf.sort===k?(mf.dir>0?' ↑':' ↓'):''}</th>`;
  const body=!S.members.length?`<div class="empty"><b>등록된 회원 없음</b>이름·성별·테니스 시작 연월·레벨·거주 구 등록 시 대진표 편성과 코트 우선예약 안내에 활용<div class="row"><button class="btn pri" data-act="m-new">회원 추가</button><button class="btn" data-act="m-sample">예시 회원 12명으로 둘러보기</button></div></div>`:
  `<div class="toolbar"><input class="in search" id="m-q" placeholder="이름·지역·메모 검색" value="${h(mf.q)}" data-mf="q">
  <select class="in" id="m-g" data-mf="g"><option value="">성별 전체</option><option value="M"${mf.g==='M'?' selected':''}>남</option><option value="F"${mf.g==='F'?' selected':''}>여</option></select>
  <select class="in" id="m-lv" data-mf="lv"><option value="">레벨 전체</option>${[5,4,3,2,1].map(k=>`<option value="${k}"${String(mf.lv)===String(k)?' selected':''}>${'★'.repeat(k)} (${k}.0–${k}.5)</option>`).join('')}</select>
  <select class="in" id="m-a" data-mf="area"><option value="">거주지 전체</option>${areas.map(a=>`<option${mf.area===a?' selected':''}>${h(a)}</option>`).join('')}</select>
  <select class="in" id="m-s" data-mf="st">${[['','현 회원'],['활동','활동'],['휴면','휴면'],['운영진','운영진'],['게스트','게스트 전환'],['탈퇴','탈퇴'],['all','전체 (전환·탈퇴 포함)']].map(([v,l])=>`<option value="${v}"${mf.st===v?' selected':''}>${l}</option>`).join('')}</select>
  <select class="in" id="m-y" data-mf="yr"><option value="">등록 연도 전체</option>${regYears().map(y=>`<option value="${y}"${String(mf.yr)===String(y)?' selected':''}>${y}년 등록</option>`).join('')}</select>
  <span class="muted small">${list.length}명 표시</span></div>
  <div class="mcards">${list.map((m,i)=>`<div class="mcard${ST(m)!=='활동'?' dim':''}" data-act="m-edit" data-id="${m.id}"><div class="top1"><div><span class="num muted small" style="margin-right:6px">${i+1}</span><b>${h(m.name)}</b> <span class="g-${m.gender} small">${m.gender==='M'?'남':'여'}</span>${staffChip(m)}${m.sample?' <span class="chip">예시</span>':''}</div>${stars(m.level)}</div><div class="meta">${m.birth?`<span>만 ${ageOf(m.birth)}세</span>`:''}<span>구력 ${h(career(m.since)||'–')}</span><span>${ST_LABEL[ST(m)]} ${yrsHtml(m)}</span></div><div class="meta">${`<span>${h(areaLabel(m.district)||'거주지 미입력')}</span>`}${m.work?`<span>직장 ${h(areaLabel(m.work))}</span>`:''}${m.phone?`<span>${telLink(m.phone)}</span>`:''}</div></div>`).join('')||'<div class="empty">조건에 맞는 회원 없음</div>'}</div>
  <div class="tbl-wrap"><table class="tbl mt">${MEM_COLS}<thead><tr><th style="cursor:default">No.</th>${th('name','이름')}${th('gender','성별·나이')}${th('level','레벨')}${th('since','구력')}${th('district','거주')}${th('work','직장')}<th style="cursor:default">전화번호</th>${th('status','상태')}<th>메모</th></tr></thead><tbody>
  ${list.map((m,i)=>`<tr class="${ST(m)!=='활동'?'dim':''}" data-act="m-edit" data-id="${m.id}" style="cursor:pointer"><td class="num muted">${i+1}</td><td><b>${h(m.name)}</b>${staffChip(m)}${m.sample?' <span class="chip">예시</span>':''}</td><td class="g-${m.gender}">${m.gender==='M'?'남':m.gender==='F'?'여':''}${m.birth?` <span class="muted small">만 ${ageOf(m.birth)}세</span>`:''}</td><td>${stars(m.level)}</td><td><span class="num">${h(career(m.since))}</span> <span class="muted small">${m.since?h(m.since.replace('-','.')):''}</span></td><td>${h(areaLabel(m.district))}</td><td class="muted">${h(areaLabel(m.work))}</td><td class="small">${m.phone?telLink(m.phone):''}</td><td>${stChip(m)}${yrsHtml(m)}</td><td class="muted small" style="max-width:220px;overflow:hidden;text-overflow:ellipsis">${h(m.memo)}</td></tr>`).join('')}
  ${!list.length?'<tr><td colspan="10" class="muted" style="text-align:center;padding:24px">조건에 맞는 회원 없음</td></tr>':''}</tbody></table></div>`;
  return `<div class="page-head"><div><h1>회원 관리</h1><p>현 회원 ${S.members.filter(isCur).length}명 · 활동 ${activeMembers().length}명 · 운영진 ${S.members.filter(m=>isStaff(m)&&isCur(m)).length}명 · ${regYears().map(y=>`${y}년 등록 ${S.members.filter(m=>yearsOf(m).includes(y)).length}명`).join(' · ')}. 항목 선택 시 수정 가능</p></div><div class="row"><button class="btn" data-act="renew-open">연장 관리</button>${samples?`<button class="btn danger" data-act="m-clear-sample">예시 회원 ${samples}명 삭제</button>`:''}<button class="btn pri" data-act="m-new">회원 추가</button></div></div>${body}
  ${tierSection()}
  ${guestSection()}
  <datalist id="areas">${SEOUL.concat(NEAR).map(a=>`<option value="${a}">`).join('')}</datalist>`;
}
/* ---------- 티어리스트: 활동 회원 실력 순위 (운영진 전용 · dues/tier) ---------- */
const tierDoc=()=>S.dues.find(d=>d.id==='tier');
const lvOfM=m=>Number(m&&m.level)||3;
/* 성별별 순서: 저장된 순서 + 새 활동 회원은 자기 레벨 구간 맨 아래에 끼움 */
const TIER_G=[['M','남자'],['F','여자']];
function tierOrder(g){const act=activeMembers().filter(m=>(m.gender==='F'?'F':'M')===g);const ids=new Set(act.map(m=>m.id));const t=tierDoc();
  let order=t&&t.order?t.order.filter(id=>ids.has(id)):[];
  const base=byName(act).sort((x,y)=>lvOfM(y)-lvOfM(x));
  if(!order.length)return base.map(m=>m.id);
  base.filter(m=>!order.includes(m.id)).forEach(m=>{const lv=lvOfM(m);let at=order.length;for(let i=0;i<order.length;i++){if(lvOfM(memberById(order[i]))<lv){at=i;break}}
    let last=-1;order.forEach((id,i)=>{if(lvOfM(memberById(id))===lv)last=i});if(last>=0)at=last+1;order.splice(at,0,m.id)});
  return order}
/* 대진 실력 점수: 성별마다 순위대로 줄 세워 레벨을 다시 매기고, 같은 레벨 안은 순위로 ±0.2 미만 보정 (남녀 사이 보정 없음) */
function tierScores(){const t=tierDoc();if(!t||!(t.order||[]).length)return null;const out={};
  /* 별표 레벨이 우선: 각자 자기 별표 레벨 유지 · 티어리스트는 같은 성별 · 같은 별표 레벨 안에서만 소수점 보정 (±0.19 이내 · 다른 레벨을 넘지 않음) */
  TIER_G.forEach(([g])=>{const order=tierOrder(g);const by={};order.forEach(id=>{const lv=lvOfM(memberById(id));(by[lv]=by[lv]||[]).push(id)});
    Object.entries(by).forEach(([lv,ids])=>{const n=ids.length;const step=Math.min(0.1,0.38/n);ids.forEach((id,k)=>out[id]=+(+lv+step*((n-1)/2-k)).toFixed(3))})});
  return out}
/* 별표 레벨: 저장된 대진의 star 값 → 회원 정보 → 저장 레벨 순 */
const starOf=(k,p)=>p&&p.star!=null?+p.star:(memberById(k)&&!(p&&p.guest)?lvOfM(memberById(k)):Number(p&&p.level)||3);
const tierLv=(key,lv)=>{const ts=tierScores();return ts&&ts[key]!=null?ts[key]:lv};
let tierTab=lsGet('sbpb-tier-g','M');
/* 편집 상태: 끌어 놓아도 저장 전까지는 초안(tierDraft)만 바뀜 · 저장 시 히스토리 기록 */
let tierEdit=false,tierDraft=null,tierDirty=false;
const tierCur=g=>tierEdit&&tierDraft?tierDraft[g]:tierOrder(g);
const tierHist=()=>{const t=tierDoc();if(!t)return [];if(t.hist&&t.hist.length)return t.hist;return t.order&&t.order.length&&t.at?[{at:t.at,order:t.order}]:[]};
const fmtAt=at=>{const d=new Date(at);return `${fmtD(ymd(d))} ${pad(d.getHours())}:${pad(d.getMinutes())}`};
function tierListHtml(g){const order=tierCur(g);
  return `<div class="tier-col${tierTab===g?' on':''}" data-g="${g}"><h3 class="tier-h">${g==='M'?'남자':'여자'} <span class="muted small">${order.length}명</span></h3><div class="tier-list" data-g="${g}">${order.map((id,i)=>{const m=memberById(id);if(!m)return '';const lv=lvOfM(m);
    return `<div class="tier-row" data-id="${h(id)}">${tierEdit?'<span class="tier-grip" aria-label="끌어 순위 변경">⋮⋮</span>':''}<span class="num tier-n">${i+1}</span><b class="tier-nm">${h(m.name)}</b><span class="tier-lv">${stars(lv)}</span></div>`}).join('')||'<div class="muted small" style="padding:8px">활동 회원 없음</div>'}</div></div>`}
function tierSection(){if(MV||RO)return '';const t=tierDoc();const nM=tierCur('M').length,nF=tierCur('F').length;const hs=tierHist();
  const acts=tierEdit?`<button type="button" class="btn sm ghost" data-act="tier-reset">레벨 순으로 초기화</button><button type="button" class="btn sm" data-act="tier-cancel">취소</button><button type="button" class="btn sm pri" data-act="tier-save">저장${tierDirty?' •':''}</button>`
    :`<button type="button" class="btn sm" data-act="tier-hist"${hs.length?'':' disabled'}>히스토리 ${hs.length}</button><button type="button" class="btn sm pri" data-act="tier-edit">편집</button>`;
  return `<section class="panel tier${tierEdit?' editing':''}" style="margin-top:16px"><details class="due-yr st-fold" id="tier-box"${tierEdit||lsGet('sbpb-tier-box',false)?' open':''}><summary><h2 style="margin:0">티어리스트 <span class="small muted" style="font-weight:500">활동 회원 ${nM+nF}명 · 대진 실력 균형에 반영</span></h2><span class="led-tg"><span class="tg-o">펼치기</span><span class="tg-c">접기</span> <i>▾</i></span></summary>
    ${tierEdit?guide('⋮⋮ 끌어 순위 변경 · 저장 눌러 반영 · 성별마다 따로 순위'):guide('편집 눌러 순위 변경 · 히스토리 눌러 날짜별 순위 확인')}
    <div class="tier-bar"><span class="small muted">${tierEdit?(tierDirty?'저장하지 않은 변경 있음':'편집 중 · 변경 없음'):t&&t.at?`마지막 저장 ${fmtAt(t.at)} · 같은 성별 · 같은 레벨 안 순위로 실력 차이 반영`:'저장 전 · 대진은 레벨만 사용'}</span><div class="row">${acts}</div></div>
    <div class="seg tier-tabs">${TIER_G.map(([g,l])=>`<button type="button" class="${tierTab===g?'on':''}" data-act="tier-tab" data-g="${g}" aria-pressed="${tierTab===g}">${l} ${g==='M'?nM:nF}</button>`).join('')}</div>
    <div class="tier-cols">${TIER_G.map(([g])=>tierListHtml(g)).join('')}</div>
  </details></section>`}
ACT['tier-tab']=t=>{tierTab=t.dataset.g;lsSet('sbpb-tier-g',tierTab);render()};
document.addEventListener('toggle',e=>{if(e.target.id==='tier-box')lsSet('sbpb-tier-box',e.target.open)},true);
document.addEventListener('toggle',e=>{if(e.target.id==='rent-yr'||e.target.id==='rent-arch')lsSet('sbpb-'+e.target.id,e.target.open)},true);
ACT['tier-edit']=()=>{tierEdit=true;tierDirty=false;tierDraft={M:tierOrder('M'),F:tierOrder('F')};render()};
ACT['tier-cancel']=async()=>{if(tierDirty){const ch=await choiceDialog({title:'편집 취소',msg:'저장하지 않은 순위 변경을 버리고 마지막 저장 상태로 되돌림',choices:[{key:'go',label:'변경 버리기',cls:'danger'},{key:'no',label:'계속 편집'}]});if(ch!=='go')return}
  tierEdit=false;tierDraft=null;tierDirty=false;render()};
/* 저장: 현재 순위 + 히스토리 한 줄 (이전 저장분이 히스토리에 없으면 함께 옮김) */
async function tierSaveOrder(order,label){const t=tierDoc()||{};let hist=(t.hist||[]).slice();if(!hist.length&&t.order&&t.order.length&&t.at)hist.push({at:t.at,order:t.order});
  const at=Date.now();hist.push({at,order,...(label?{note:label}:{})});if(hist.length>200)hist=hist.slice(-200);await put('dues','tier',{order,at,hist})}
ACT['tier-save']=async()=>{if(!tierDraft)return;const order=TIER_G.flatMap(([g])=>tierDraft[g]);
  /* 저장된 순위와 같으면 히스토리를 남기지 않고 편집만 종료 */
  const cur=TIER_G.flatMap(([g])=>tierOrder(g));const t=tierDoc();if(t&&t.order&&t.order.length&&order.join()===cur.join()){tierEdit=false;tierDraft=null;tierDirty=false;toast('변경 없음 · 저장 생략');render();return}
  try{await tierSaveOrder(order)}catch(e){return}tierEdit=false;tierDraft=null;tierDirty=false;toast('티어리스트 저장');render()};
ACT['tier-reset']=async()=>{const ch=await choiceDialog({title:'레벨 순으로 초기화',msg:'편집 중인 순위를 레벨 높은 순 · 가나다순으로 되돌림 (저장 눌러 반영)',choices:[{key:'go',label:'초기화',cls:'danger'},{key:'no',label:'취소'}]});if(ch!=='go')return;
  const base=g=>byName(activeMembers().filter(m=>(m.gender==='F'?'F':'M')===g)).sort((x,y)=>lvOfM(y)-lvOfM(x)).map(m=>m.id);tierDraft={M:base('M'),F:base('F')};tierDirty=true;render()};
/* 히스토리: 날짜별 저장 목록 → 그때 순위 보기 (지금과 비교 ▲▼) · 되돌리기 */
const tierSplit=order=>{const out={M:[],F:[]};(order||[]).forEach(id=>{const m=memberById(id);if(m)out[m.gender==='F'?'F':'M'].push(id)});return out};
function tierDiff(a,b){let n=0;['M','F'].forEach(g=>{const pb={};b[g].forEach((id,i)=>pb[id]=i);a[g].forEach((id,i)=>{if(pb[id]!==undefined&&pb[id]!==i)n++})});return n}
ACT['tier-hist']=()=>{const hs=tierHist().slice().reverse();
  openModal('티어리스트 히스토리',`${guide('날짜 눌러 그때 순위 보기')}<div class="list th-list">${hs.map((x,i)=>{const prev=hs[i+1];const n=prev?tierDiff(tierSplit(x.order),tierSplit(prev.order)):null;
    return `<div class="li click" data-act="tier-hview" data-at="${x.at}" role="button" tabindex="0"><div class="grow"><div class="ttl">${fmtAt(x.at)}${i===0?' <span class="chip court">현재</span>':''}</div><div class="sub">${prev?(n?`이전 저장 대비 ${n}명 순위 변경`:'이전 저장과 같음'):'첫 저장'}${x.note?' · '+h(x.note):''}</div></div><span class="li-go" aria-hidden="true">›</span></div>`}).join('')}</div>`,null)};
ACT['tier-hview']=t=>{const at=+t.dataset.at;const x=tierHist().find(y=>y.at===at);if(!x)return;const then=tierSplit(x.order),now={M:tierOrder('M'),F:tierOrder('F')};const isCur=tierDoc()&&tierDoc().at===at;
  const col=g=>{const pn={};now[g].forEach((id,i)=>pn[id]=i);return `<div class="th-col"><h3 class="tier-h" style="display:block">${g==='M'?'남자':'여자'}</h3>${then[g].map((id,i)=>{const m=memberById(id);const d=pn[id]===undefined?null:pn[id]-i;
    return `<div class="tier-row"><span class="num tier-n">${i+1}</span><b class="tier-nm">${h(m.name)}</b><span class="th-d${d>0?' down':d<0?' up':''}" title="지금 순위와 비교">${d===null?'':d>0?`지금 ▼${d}`:d<0?`지금 ▲${-d}`:''}</span></div>`}).join('')}</div>`};
  openModal(`${fmtAt(at)} 티어리스트`,`<p class="small muted" style="margin:0 0 12px">${isCur?'현재 저장된 순위':'▲▼ = 이 날짜 이후 지금까지 순위 변화'}</p><div class="th-cols">${col('M')}${col('F')}</div>`,null,isCur?'':`<button type="button" class="btn" data-act="tier-restore" data-at="${at}">이 순위로 되돌리기</button>`)};
ACT['tier-restore']=async t=>{const at=+t.dataset.at;const x=tierHist().find(y=>y.at===at);if(!x)return;
  if(x.order.join()===TIER_G.flatMap(([g])=>tierOrder(g)).join()){toast('현재 순위와 같음 · 저장 생략');return}
  const ch=await choiceDialog({title:'이 순위로 되돌리기',msg:`${fmtAt(at)} 순위를 현재 순위로 저장 · 새 히스토리로 기록`,choices:[{key:'go',label:'되돌리기',cls:'pri'},{key:'no',label:'취소'}]});if(ch!=='go')return;
  try{await tierSaveOrder(x.order,`${fmtAt(at)} 순위로 되돌림`)}catch(e){return}closeModal();tierEdit=false;tierDraft=null;tierDirty=false;toast('티어리스트 되돌리기 완료');render()};
/* 편집 중 다른 화면으로 나가면 저장 여부 확인 */
window.addEventListener('hashchange',async()=>{if(!tierEdit||!tierDirty||(location.hash||'').startsWith('#members'))return;
  const ch=await choiceDialog({title:'티어리스트 저장하지 않은 변경 있음',msg:'편집한 순위를 저장할지 선택',choices:[{key:'save',label:'저장',cls:'pri'},{key:'drop',label:'버리기'}]});
  if(ch==='save')await ACT['tier-save']();else{tierEdit=false;tierDraft=null;tierDirty=false;render()}});
/* 끌어 놓기 (편집 상태만 · 터치 · 마우스) + 화면 끝 자동 스크롤 */
document.addEventListener('pointerdown',e=>{const gp=e.target.closest('.tier-grip');if(!gp||RO||!tierEdit)return;e.preventDefault();const row=gp.closest('.tier-row'),list=row.parentElement;row.classList.add('drag');
  try{gp.setPointerCapture(e.pointerId)}catch(_){}
  let lastY=e.clientY,raf=0;const auto=()=>{const H=(document.querySelector('.top')||{getBoundingClientRect:()=>({bottom:0})}).getBoundingClientRect().bottom;const edge=64;let d=0;if(lastY<H+edge)d=-8;else if(lastY>innerHeight-edge)d=8;if(d){window.scrollBy(0,d);place(lastY)}raf=requestAnimationFrame(auto)};
  const place=y=>{const rows=[...list.querySelectorAll('.tier-row:not(.drag)')];let before=null;for(const r of rows){const b=r.getBoundingClientRect();if(y<b.top+b.height/2){before=r;break}}if(before!==row.nextSibling)list.insertBefore(row,before)};
  const move=ev=>{lastY=ev.clientY;place(lastY)};raf=requestAnimationFrame(auto);
  /* 행을 옮기면 포인터 캡처가 풀리므로 문서 전체에서 이동 · 놓기 감지 */
  const up=()=>{cancelAnimationFrame(raf);document.removeEventListener('pointermove',move);document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',up);row.classList.remove('drag');
    const g=list.dataset.g;const mine=[...list.querySelectorAll('.tier-row')].map(r=>r.dataset.id);if(tierDraft&&mine.join()!==tierDraft[g].join()){tierDraft[g]=mine;tierDirty=true}render()};
  document.addEventListener('pointermove',move);document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up)});
document.addEventListener('input',e=>{
  const t=e.target;
  if(t.dataset.mf){mf[t.dataset.mf]=t.value;render()}
});
document.addEventListener('change',e=>{
  const t=e.target;if(!t.closest||!t.closest('#mform'))return;
  if(t.name==='staff'){const r=t.form.elements.role;if(r){r.disabled=!t.checked}const st=t.form.querySelector('.staff-term');if(st){st.hidden=!t.checked;if(t.checked){const cy=new Date().getFullYear();const fut=[...st.querySelectorAll('input')].filter(i=>+i.name.slice(3)>=cy);if(!fut.some(i=>i.checked)){const c=st.querySelector(`[name=sy_${cy}]`);if(c)c.checked=true}}}}
  if(t.name==='birth'){const o=$('#age-out');if(o)o.value=t.value?'만 '+ageOf(t.value)+'세':''}
});
ACT['m-sort']=t=>{const k=t.dataset.k;if(mf.sort===k)mf.dir*=-1;else{mf.sort=k;mf.dir=1}render()};
function memberForm(m={}){
  return `<div class="grid2"><label class="f">이름<input class="in" name="name" required value="${h(m.name)}"></label>
  <label class="f">성별<select class="in" name="gender"><option value="M"${m.gender==='M'?' selected':''}>남</option><option value="F"${m.gender==='F'?' selected':''}>여</option></select></label></div>
  <div class="grid2"><div class="f">생년월일<div class="pickrow"><input class="in" id="birth-txt" inputmode="numeric" autocomplete="bday" placeholder="예: 1990.01.15" value="${h(fmtBirth(m.birth))}" aria-label="생년월일 숫자 입력"><button type="button" class="btn" data-act="birth-wheel">선택</button></div><input type="hidden" name="birth" id="birth-val" value="${h(m.birth)}"></div><label class="f">나이 (자동 계산)<input class="in" id="age-out" value="${m.birth?'만 '+ageOf(m.birth)+'세':''}" readonly tabindex="-1" placeholder="생년월일 입력 시 표시"></label></div>
  <div class="grid2"><label class="f">테니스 시작 연월${wheelField(m.since,'since','ym','테니스 시작 연월')}</label>
  <div class="f">실력 레벨${levelSelect('level',m.level??3,false)}</div></div>
  <div class="grid2"><div class="f">거주지 (구·시)${areaField('district',m.district,'선택')}</div>
  <div class="f">직장 소재지 (선택)${areaField('work',m.work,'선택 안 함')}</div></div>
  <label class="f">전화번호 (선택)<input class="in" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="010-0000-0000" value="${h(fmtPhone(m.phone))}"></label>
  <div class="grid2"><label class="f">상태<select class="in" name="status">${['활동','휴면','탈퇴'].concat(ST(m)==='게스트'?['게스트']:[]).map(s=>`<option value="${s}"${ST(m)===s?' selected':''}>${ST_LABEL[s]}</option>`).join('')}</select></label>
  <label class="f">가입일 (선택)${wheelField(m.joined,'joined','ymd','가입일')}</label></div>
  <div class="grid2"><label class="check" style="align-self:end;padding-bottom:8px"><input type="checkbox" name="staff"${(isStaff(m)||isStaff(m,curY()+1))?' checked':''}> 운영진</label>
  <label class="f">직책 (운영진 체크 시 선택)<select class="in" name="role"${(isStaff(m)||isStaff(m,curY()+1))?'':' disabled'}><option value="">선택</option>${ROLES.map(r=>`<option${(staffRole(m)||staffRole(m,curY()+1)||m.role)===r?' selected':''}>${r}</option>`).join('')}</select></label></div>
  <div class="f staff-term"${(isStaff(m)||isStaff(m,curY()+1))?'':' hidden'}><span>임기 (중복 선택 가능)</span><div class="iopick">${staffYearList(m).map(y=>`<label><input type="checkbox" name="sy_${y}"${isStaff(m,y)?' checked':''}><span>${y}년</span></label>`).join('')}</div></div>
  <div class="f">등록 연도 <span style="font-weight:500">(매년 연장 시 체크 · 탈퇴·게스트 전환 후에도 기록 유지)</span><div class="cbchips">${(()=>{const ys=yearsOf(m);const mx=Math.max(new Date().getFullYear()+1,...ys);const o=[];for(let y=CLUB_Y;y<=mx;y++)o.push(y);return o.map(y=>`<label><input type="checkbox" name="yr_${y}"${ys.includes(y)?' checked':''}>${y}년</label>`).join('')})()}</div></div>
  <label class="f">메모<textarea class="in" name="memo" placeholder="선호 포지션, 참고사항 등">${h(m.memo)}</textarea></label>
  ${m.id&&isCur(m)?`<div class="convbox"><div><b>게스트로 전환</b><span>가끔 참석하는 경우. 게스트 명단으로 이동, 등록 연도 기록 유지</span></div><button type="button" class="btn" data-act="m-to-guest" data-id="${m.id}">게스트 전환</button></div>`:''}
  <datalist id="areas-m">${SEOUL.concat(NEAR).map(a=>`<option value="${a}">`).join('')}</datalist>`;
}
/* 임기 버튼: 기록이 있는 첫 해부터 올해까지, 8월부터는 다음 해도 */
function staffYearList(m){const t=new Date(),y0=t.getFullYear(),last=t.getMonth()>=7?y0+1:y0;const ys=Object.keys(staffMap(m)).map(Number).filter(Boolean);const first=Math.min(y0,...ys),end=Math.max(last,...ys);const out=[];for(let y=first;y<=end;y++)out.push(y);return out}
function staffFromFd(fd,old){const sy={...staffMap(old)};const role=(fd.role||'').trim();
  Object.keys(fd).filter(k=>/^sy_\d{4}$/.test(k)).forEach(k=>{const y=k.slice(3);if(!fd.staff){if(y>=String(curY()))delete sy[y];return}if(fd[k]===true){if(!(y in sy)||y>=String(curY()))sy[y]=role}else delete sy[y]});/* 화면에 없는 연도는 그대로 보존 · 지난 해 직책은 유지 */
  return {staffYears:sy,staff:isStaff({staffYears:sy}),role:isStaff({staffYears:sy})?role:''}}
const memberFromFd=(fd,old={})=>({...old,name:fd.name.trim(),gender:fd.gender,since:fd.since,level:Number(fd.level),district:(fd.district||'').trim(),phone:fmtPhone(fd.phone||''),work:(fd.work||'').trim(),status:fd.status,joined:fd.joined,memo:fd.memo.trim(),...staffFromFd(fd,old),birth:fd.birth||'',years:Object.keys(fd).filter(k=>k.startsWith('yr_')&&fd[k]===true).map(k=>Number(k.slice(3))).sort(),...(fd.status!==ST(old)&&['탈퇴','게스트'].includes(fd.status)?{changedYear:new Date().getFullYear(),changedAt:Date.now()}:{})});
ACT['m-new']=()=>openModal('회원 추가',memberForm(),fd=>{const id=uid();return put('members',id,{...memberFromFd(fd),createdAt:Date.now()})});
ACT['m-edit']=t=>{closeDayPop();const m=memberById(t.dataset.id);if(!m)return;openModal(`${m.name} 정보 수정`,memberForm(m),fd=>put('members',m.id,memberFromFd(fd,m)),`<button type="button" class="btn danger" data-act="m-del" data-id="${m.id}">삭제</button>`)};
ACT['m-del']=async t=>{const m=memberById(t.dataset.id);if(!await askDel(m?m.name+' 회원':'회원'))return;del('members',t.dataset.id);closeModal()};
async function memberToGuest(m,y){
  const gid=uid();
  await put('guests',gid,{name:m.name,nick:'',gender:m.gender,level:m.level??null,career:career(m.since),contact:'',inviter:'',memo:m.memo||'',memberId:m.id,visits:0,createdAt:Date.now()});
  await put('members',m.id,{...m,years:yearsOf(m),status:'게스트',staff:false,role:'',changedYear:y||new Date().getFullYear(),changedAt:Date.now()});
  cfg.picked=cfg.picked.map(x=>x===m.id?gid:x);saveCfg();
}
ACT['m-to-guest']=async t=>{if(!t.dataset.confirm){t.dataset.confirm='1';t.textContent='한 번 더 누르면 전환';return}
  const m=memberById(t.dataset.id);if(!m)return;try{await memberToGuest(m)}catch(e){return}closeModal();toast(`${m.name} 님 게스트 전환 완료. 등록 연도 기록 유지`);render()};
ACT['g-clear-member']=async t=>{if(!await askDel('전 회원 기록'))return;
  const g=S.guests.find(x=>x.id===t.dataset.id);if(!g)return;const old=g.memberId&&memberById(g.memberId);
  try{const ng={...g};delete ng.memberId;delete ng.id;await put('guests',g.id,ng);
    if(old&&old.status==='게스트')await del('members',old.id)}catch(e){return}
  closeModal();toast(`${g.name} 님 전 회원 기록 초기화 완료`);render()};
ACT['g-to-member']=async t=>{if(!t.dataset.confirm){t.dataset.confirm='1';t.textContent='한 번 더 누르면 등록';return}
  const g=S.guests.find(x=>x.id===t.dataset.id);if(!g)return;const Y=new Date().getFullYear();const old=g.memberId&&memberById(g.memberId);let mid;
  try{
    if(old){mid=old.id;await put('members',old.id,{...old,status:'활동',years:[...new Set([...yearsOf(old),Y])].sort(),guestVisits:(old.guestVisits||0)+(g.visits||0),changedYear:null,changedAt:Date.now()})}
    else{mid=uid();await put('members',mid,{name:g.name,gender:g.gender,level:g.level===null||g.level===undefined||g.level===''?3:Number(g.level),since:'',district:'',work:'',status:'활동',joined:ymd(today0()),memo:[g.nick?'닉네임 '+g.nick:'',g.memo||''].filter(Boolean).join(' · '),staff:false,role:'',birth:'',years:[Y],fromGuest:true,guestVisits:g.visits||0,createdAt:Date.now()})}
    await del('guests',g.id);
  }catch(e){return}
  cfg.picked=cfg.picked.map(x=>x===g.id?mid:x);saveCfg();closeModal();toast(`${g.name} 님 정회원 등록 완료${old?' · 기존 회원 기록 복원':' · 회원 정보 보완 필요'}`);render()};

/* ---------- yearly renewal ---------- */
let renewY=null;
function renewBody(){
  const t=new Date().getFullYear();const Y=renewY;
  const pool=S.members.filter(m=>!m.sample&&(isCur(m)||Number(m.changedYear)===Y)).sort((x,y)=>(x.name||'').localeCompare(y.name||'','ko'));
  const done=pool.filter(m=>isCur(m)&&yearsOf(m).includes(Y)),todo=pool.filter(m=>isCur(m)&&!yearsOf(m).includes(Y)),out=pool.filter(m=>!isCur(m));
  const nm=m=>`<div class="grow"><b>${h(m.name)}</b> <span class="g-${m.gender} small">${m.gender==='M'?'남':'여'}</span>${yrsHtml(m)}</div>`;
  const row=(m,btns)=>`<div class="rn-row">${nm(m)}<div class="rn-btns" data-act="noop">${btns}</div></div>`;
  const b=(act,id,l,cls='')=>`<button type="button" class="btn sm ${cls}" data-act="${act}" data-id="${id}">${l}</button>`;
  return `<div class="row" style="justify-content:space-between;margin-bottom:8px"><div class="seg">${[t,t+1].map(y=>`<button class="${y===Y?'on':''}" data-act="rn-y" data-v="${y}">${y}년</button>`).join('')}</div>
    <div class="chips"><span class="chip ok">연장 ${done.length}</span><span class="chip warn">미정 ${todo.length}</span><span class="chip">전환·탈퇴 ${out.length}</span></div></div>
    <p class="small muted" style="margin:0 0 6px">${Y}년 회원 연장 조사 결과 기록. 연장 시 ${Y}년 등록, 게스트 전환 시 게스트 명단으로 이동, 탈퇴 시 명단에서 제외. 지난 등록 연도 기록은 모두 유지</p>
    ${todo.length?`<div class="rn-h">미정 ${todo.length}</div>${todo.map(m=>row(m,b('rn-yes',m.id,'연장','pri')+b('rn-guest',m.id,'게스트')+b('rn-out',m.id,'탈퇴','danger'))).join('')}`:''}
    ${done.length?`<div class="rn-h">${Y}년 연장 ${done.length}</div>${done.map(m=>row(m,b('rn-undo',m.id,'연장 취소','ghost'))).join('')}`:''}
    ${out.length?`<div class="rn-h">${Y}년 전환·탈퇴 ${out.length}</div>${out.map(m=>row(m,`<span class="chip${ST(m)==='탈퇴'?' out':''}">${ST_LABEL[ST(m)]}</span>`+b('rn-back',m.id,'되돌리기','ghost'))).join('')}`:''}
    ${!pool.length?'<div class="muted small" style="padding:16px 0">등록된 회원 없음</div>':''}`;
}
ACT['renew-open']=()=>{const d=new Date();if(!renewY)renewY=d.getFullYear()+(d.getMonth()>=9?1:0);
  $('#modal-root').innerHTML=`<div class="ov" data-act="ov-close"><div class="modal" role="dialog" aria-modal="true" aria-label="회원 연장 관리"><div class="m-head"><h2>회원 연장 관리</h2><button type="button" class="modal-x" data-act="close-modal" aria-label="닫기">×</button></div><div id="renew-body">${renewBody()}</div></div></div>`;lockPage()};
ACT['rn-y']=t=>{renewY=+t.dataset.v;const rb=$('#renew-body');if(rb)rb.innerHTML=renewBody()};
const rnM=t=>memberById(t.dataset.id);
ACT['rn-yes']=async t=>{const m=rnM(t);if(!m)return;t.disabled=true;try{await put('members',m.id,{...m,years:[...new Set([...yearsOf(m),renewY])].sort()})}catch(e){t.disabled=false}};
ACT['rn-undo']=async t=>{const m=rnM(t);if(!m)return;t.disabled=true;try{await put('members',m.id,{...m,years:yearsOf(m).filter(y=>y!==renewY)})}catch(e){t.disabled=false}};
ACT['rn-out']=async t=>{const m=rnM(t);if(!m)return;t.disabled=true;try{await put('members',m.id,{...m,years:yearsOf(m),status:'탈퇴',staff:false,role:'',changedYear:renewY,changedAt:Date.now()});toast(`${m.name} 님 탈퇴 처리. 활동 연도 기록 유지`)}catch(e){t.disabled=false}};
ACT['rn-guest']=async t=>{const m=rnM(t);if(!m)return;t.disabled=true;try{await memberToGuest(m,renewY);toast(`${m.name} 님 게스트 전환 완료`)}catch(e){t.disabled=false}};
ACT['rn-back']=async t=>{const m=rnM(t);if(!m)return;t.disabled=true;
  try{if(ST(m)==='게스트'){for(const g of S.guests.filter(g=>g.memberId===m.id)){cfg.picked=cfg.picked.map(x=>x===g.id?m.id:x);await del('guests',g.id)}saveCfg()}
    await put('members',m.id,{...m,years:yearsOf(m),status:'활동',changedYear:null})}catch(e){t.disabled=false}};
ACT['m-sample']=async()=>{
  const smp=[['김도윤','M',4,'2018-03','송파구'],['이서연','F',3.5,'2020-05','강동구'],['박지훈','M',3,'2021-09','송파구'],['최유나','F',2.5,'2022-04','광진구'],['정민재','M',3.5,'2019-07','강남구'],['한지민','F',3,'2021-02','송파구'],['오준서','M',2,'2023-06','성동구'],['윤하은','F',2,'2023-10','강동구'],['장현우','M',4.5,'2015-04','서초구'],['임수아','F',4,'2017-08','송파구'],['강태민','M',2.5,'2022-11','광진구'],['신예린','F',1.5,'2024-08','강남구']];
  for(const [n,g,l,s,d] of smp){await put('members',uid(),{name:'(예시) '+n,gender:g,level:l,since:s,district:d,work:'',status:'활동',memo:'',sample:true,createdAt:Date.now()})}
  toast('예시 회원 12명 추가 완료. 회원 관리의 예시 회원 삭제 버튼으로 일괄 삭제 가능');
};
ACT['m-clear-sample']=async t=>{if(!await askDel('예시 회원',`예시 회원 ${S.members.filter(m=>m.sample).length}명 일괄 삭제`))return;for(const m of S.members.filter(m=>m.sample))await del('members',m.id);toast('예시 회원 삭제 완료')};

/* =========================================================
   BRACKET
   ========================================================= */
const MODES={balance:'레벨 균형 (기본)',mixed:'혼복 많이',same:'남복·여복 많이',tier:'비슷한 실력끼리'};
const MODE_DESC={balance:'인원 구성에 따른 경기 종류 혼합, 팀 레벨 합 균형 중심',mixed:'혼복 비중 확대',same:'남복·여복 위주 편성',tier:'레벨이 비슷한 4인 단위 코트 편성'};
const PREF={M:'남복 우선',F:'여복 우선',X:'혼복 우선','':'자유'};
const TYPE_BG={'남복':'#DCE8F5','여복':'#FBDDD0','혼복':'#E1EED8'};
const defCourts=()=>[{name:'코트 A',pref:'M'},{name:'코트 B',pref:'F'},{name:'코트 C',pref:''}];
/* 정기모임 코트 이름: 번호 대신 알파벳 (코트 1 → 코트 A) */
const cLetter=i=>'코트 '+String.fromCharCode(65+i);
/* 화면 표시용: 정기모임 대진표는 저장값과 관계없이 A · B · C로 (행사 대진표는 그대로) */
const bCourts=c=>{const cl=(c&&c.courtList)||defCourts();return c&&c.eventId?cl:(letterCourts(cl)||cl)};
const letterCourts=cl=>{let ch=false;const out=(cl||[]).map(c=>{const x=String(c&&c.name||'').trim();const m=/^코트\s*([1-9])$/.exec(x)||/^([1-9])\s*(?:번\s*)?코트$/.exec(x);if(!m)return c;ch=true;return {...c,name:cLetter(+m[1]-1)}});return ch?out:null};
let cfg=lsGet('sbpb-drawcfg3',null)||{title:REG.title,date:nextRegNow(),place:REG.place,start:REG.gameStart,end:REG.end,mins:30,rounds:5,brk:0,courtList:defCourts(),mode:'balance',picked:[]};/* 예전 설정(타임 수 없음)은 종료 시각으로 타임 수 계산 (roundsOf) */
if(!Array.isArray(cfg.courtList)||!cfg.courtList.length)cfg.courtList=defCourts();
const toMin=t=>{const [a,b]=(t||'00:00').split(':').map(Number);return a*60+b};
const fromMin=t=>`${pad(Math.floor(t/60)%24)}:${pad(t%60)}`;
/* 타임 수 · 쉬는 시간: 타임 수(rounds)를 직접 입력, 종료 시각은 계산 (예전 기록은 종료 시각으로 계산) */
const brkOf=c=>Number(c&&c.brk)||0;
/* 참석 시간: cfg.avail = {key:{from,to}} (0부터 타임 번호 · 포함) */
function avOf(c,R){const out={};Object.entries((c&&c.avail)||{}).forEach(([k,a])=>{if(!a)return;const f=Math.max(0,Math.min(R-1,+a.from||0)),t=Math.max(f,Math.min(R-1,a.to==null?R-1:+a.to));if(f>0||t<R-1)out[k]={from:f,to:t}});return out}
const avIn=(a,r)=>!a||(r>=a.from&&r<=a.to);
const avCount=(a,R)=>a?Math.max(1,Math.min(R-1,a.to)-a.from+1):R;
function roundsOf(c){if(c&&c.rounds)return Math.max(1,Math.min(20,Number(c.rounds)||1));const n=Math.floor((toMin(c.end||'12:00')-toMin(c.start))/(Number(c.mins)||30));return Math.max(1,Math.min(20,n||1))}
const endOf=(c,n=roundsOf(c))=>(c=effCfg(c),fromMin(toMin(c.start)+n*(Number(c.mins)||30)+(n-1)*brkOf(c)));
/* 2027-01-01부터 정기모임 경기 시작 09:25 (저장값이 09:30이어도 표시 · 생성 모두 09:25 기준) */
const NEW_T='2027-01-01';const is930=x=>/^0?9:30$/.test(String(x||'').trim());
const effCfg=c=>c&&!c.eventId&&String(c.date||'')>=NEW_T&&is930(c.start)?{...c,start:REG.gameStart}:c;
const rTime=(c,r)=>{c=effCfg(c);const st=toMin(c.start),m=Number(c.mins)||30,s=st+r*(m+brkOf(c));return `${fromMin(s)}–${fromMin(s+m)}`};
const rinfo=c=>`종료 ${endOf(c)} · 총 ${roundsOf(c)}타임 · ${brkOf(c)?`쉬는 시간 ${brkOf(c)}분`:'쉬는 시간 없음'}`;
if(!cfg.date||diffDays(cfg.date)<0||(cfg.date===nextReg()&&cfg.date!==nextRegNow()))cfg.date=nextRegNow();
let draft=lsGet('sbpb-draft3',null);
{const t925=c=>c&&!c.eventId&&c.date>='2027-01-01'&&is930(c.start)?(c.start='09:25',c.end==='12:00'&&(c.end='11:55'),true):false;if(t925(cfg))lsSet('sbpb-drawcfg3',cfg);if(draft&&t925(draft.cfg))lsSet('sbpb-draft3',draft);const a=letterCourts(cfg.courtList);if(a){cfg.courtList=a;lsSet('sbpb-drawcfg3',cfg)}if(draft&&draft.cfg&&!draft.cfg.eventId){const b=letterCourts(draft.cfg.courtList);if(b){draft.cfg.courtList=b;lsSet('sbpb-draft3',draft)}}}
if(draft&&draft.cfg&&diffDays(draft.cfg.date)<0)draft=null; // {id,cfg,players,rounds:[{matches:[{a:[k,k],b:[k,k]}|null per court],rest:[k]}],status}
let sel=null,plq='',plf='',imgArm=0;
ACT['pl-f']=t=>{plf=t.dataset.v;render()};
function saveCfg(){lsSet('sbpb-drawcfg3',cfg)}
function saveDraft(){lsSet('sbpb-draft3',draft)}
const dn=n=>String(n||'').replace(/^\(예시\) /,'');
function rosterAll(){
  const ms=activeMembers().map(m=>({key:m.id,name:m.name,gender:m.gender,level:Number(m.level)||3,guest:false}));
  const gs=S.guests.map(g=>({key:g.id,name:g.name,nick:g.nick||'',gender:g.gender,level:g.level===null||g.level===undefined||g.level===''?3:Number(g.level),lvUnknown:g.level===null||g.level===undefined||g.level==='',guest:true,inviter:g.inviter,lastDate:g.lastDate,visits:g.visits||0}));
  return ms.concat(gs);
}
function mtype(P,m){
  if(!m)return null;
  /* 기록에 적힌 종류(m.t)가 있어도 모든 선수 성별을 알면 성별로 다시 판단: 남남 대 여여 · 남남 대 남여 등은 잡복 */
  if(m.t){const ks=[...m.a,...m.b].filter(Boolean),gs=ks.map(k=>P[k]&&P[k].gender);const known=gs.every(x=>x==='M'||x==='F');
    if(known&&m.a.length===1&&m.b.length===1&&ks.length===2)return gs[0]!==gs[1]?'혼단':gs[0]==='M'?'남단':'여단';
    if(!(known&&ks.length===4&&m.a.length===2&&m.b.length===2))return m.t}if([...m.a,...m.b].every(k=>!k))return '미정';const ks=[...m.a,...m.b];if(ks.some(k=>!k||!P[k]))return '미완성';
  const g=ks.map(k=>P[k].gender);
  if(g.every(x=>x==='M'))return '남복';if(g.every(x=>x==='F'))return '여복';
  if(P[m.a[0]].gender!==P[m.a[1]].gender&&P[m.b[0]].gender!==P[m.b[1]].gender)return '혼복';
  return '잡복';
}
function permutations(n){const out=[];const a=[...Array(n).keys()];const go=(i)=>{if(i===n){out.push(a.slice());return}for(let j=i;j<n;j++){[a[i],a[j]]=[a[j],a[i]];go(i+1);[a[i],a[j]]=[a[j],a[i]]}};go(0);return out}
function courtCost(type,pref){
  if(type===null)return 0;
  if(pref==='M')return type==='남복'?0:type==='혼복'?2.5:3;
  if(pref==='F')return type==='여복'?0:type==='혼복'?1.2:2;
  if(pref==='X')return type==='혼복'?0:1.2;
  return type==='여복'?0.3:0.5;
}
function assignCourts(ms,types,courts){
  const C=courts.length;const items=ms.map((m,i)=>({m,t:types[i]}));while(items.length<C)items.push({m:null,t:null});
  let best=null,bc=Infinity;
  const perms=C<=6?permutations(C):[[...Array(C).keys()]];
  for(const p of perms){let c=0;p.forEach((ii,ci)=>{const it=items[ii];c+=it.m?courtCost(it.t,courts[ci].pref):(C-ci)*0.01});if(c<bc){bc=c;best=p}}
  return best.map(ii=>items[ii].m);
}

/* ---------- 대진 통계: 전체 기록 기준 페어 · 맞대결 · 정기모임 출석률 ---------- */
/* 지난 정기모임 대진(확정 · 이전 기록)만, 같은 날짜가 여럿이면 직접 만든 대진 우선 */
function pastBrackets(){const today=ymd(today0());const by={};
  S.brackets.filter(b=>b.cfg&&b.cfg.date&&!b.cfg.eventId&&b.cfg.date<=today&&(b.archive||b.status==='확정')).forEach(b=>{const o=by[b.cfg.date];if(!o||(o.archive&&!b.archive))by[b.cfg.date]=b});
  return Object.values(by).sort((x,y)=>x.cfg.date.localeCompare(y.cfg.date))}
const keyName=(k,b)=>{const m=S.members.find(x=>x.id===k),g=S.guests.find(x=>x.id===k);return (m||g||{}).name||(b&&b.players&&b.players[k]&&b.players[k].name)||String(k).replace(/^n:/,'')};
/* 실제 모임이 열린 날: CLUB_Y 1월부터 지난 토요일 중 취소 · 삭제가 아닌 날 + 대진 기록이 있는 날 */
function meetDates(){const out=new Set();const n=new Date();const endMin=REG.end.split(':').reduce((h,m)=>h*60+ +m,0);
  const d=new Date(CLUB_Y,0,1);while(d.getDay()!==REG.weekday)d.setDate(d.getDate()+1);
  for(;;d.setDate(d.getDate()+7)){const ds=ymd(d);const past=d<today0()||(ds===ymd(today0())&&n.getHours()*60+n.getMinutes()>=endMin);if(!past)break;
    const rs=regStat(ds);if(rs&&(rs.status==='취소'||rs.status==='삭제'))continue;out.add(ds)}
  pastBrackets().forEach(b=>out.add(b.cfg.date));
  mkDates().forEach(({d})=>{if(d<ymd(today0()))out.add(d)});
  (S.attend||[]).forEach(x=>{const rs=regStat(x.id);if(x.id<=ymd(today0())&&!(rs&&(rs.status==='취소'||rs.status==='삭제')))out.add(x.id)});return [...out].sort()}
function drawStats(){const B=pastBrackets();const pair={},opp={},att={},games={},last={};const add=(o,k,j,ds)=>{(o[k]=o[k]||{})[j]=(o[k][j]||0)+1};
  B.forEach(b=>{const ds=b.cfg.date;const seen=new Set();
    (b.rounds||[]).forEach(R=>{(R.matches||[]).forEach(m=>{if(!m)return;const A=(m.a||[]).filter(Boolean),Bb=(m.b||[]).filter(Boolean);
      [A,Bb].forEach(t=>{t.forEach(k=>{games[k]=(games[k]||0)+1;seen.add(k)});if(t.length===2){add(pair,t[0],t[1]);add(pair,t[1],t[0]);(last[t[0]]=last[t[0]]||{})[t[1]]=ds;(last[t[1]]=last[t[1]]||{})[t[0]]=ds}});
      A.forEach(x=>Bb.forEach(y=>{add(opp,x,y);add(opp,y,x)}))});(R.rest||[]).forEach(k=>k&&seen.add(k))});
    seen.forEach(k=>(att[k]=att[k]||new Set()).add(ds))});
  const bd=new Set(B.map(b=>b.cfg.date));(S.attend||[]).forEach(x=>{if(bd.has(x.id))return;(x.keys||[]).forEach(k=>(att[k]=att[k]||new Set()).add(x.id))});
  return {B,pair,opp,att,games,last}}
const memStart=m=>m.joined||`${Math.min(...yearsOf(m))}-01-01`;
let statP=lsGet('sbpb-stat-p','');let attOpen='';
ACT['st-att-row']=t=>{attOpen=attOpen===t.dataset.id?'':t.dataset.id;render()};
function statsPanel(){const st=drawStats();const MD=meetDates();const recD=new Set(st.B.map(b=>b.cfg.date).concat((S.attend||[]).map(x=>x.id)));const noRec=MD.filter(d=>!recD.has(d));
  const mem=S.members.filter(isCur);
  const rows=mem.map(m=>{const ds=MD.filter(d=>d>=memStart(m));const on=ds.filter(d=>st.att[m.id]&&st.att[m.id].has(d));const n=on.length;return {m,n,d:ds.length,r:ds.length?n/ds.length:0,on,off:ds.filter(d=>!on.includes(d))}}).sort((x,y)=>y.r-x.r||y.n-x.n||x.m.name.localeCompare(y.m.name,'ko'));
  const attHtml=`<div class="st-att">${rows.map(o=>{const op=attOpen===o.m.id;const dl=a=>a.map(d=>fmtD(d).replace(/ \((.)\)$/,'($1)')).join(', ');return `<div class="st-row${op?' on':''}" data-act="st-att-row" data-id="${o.m.id}" role="button" tabindex="0" aria-expanded="${op}"><b>${h(o.m.name)}</b><span class="st-bar"><i style="width:${Math.round(o.r*100)}%"></i></span><span class="num">${o.d?Math.round(o.r*100)+'%':'–'}</span><span class="muted small num">${o.n}/${o.d}</span></div>${op?`<div class="st-days"><div><b>출석 ${o.n}회</b> ${o.on.length?dl(o.on):'<span class="muted">없음</span>'}</div><div class="muted"><b>결석 ${o.off.length}회</b> ${o.off.length?dl(o.off):'없음'}</div></div>`:''}`}).join('')}</div>
    <p class="small muted" style="margin:8px 0 0">분모: ${CLUB_Y}년 정기모임 중 취소되지 않은 날 ${MD.length}회 (회원별 가입일 이후)${noRec.length?` · 대진 기록 없는 모임 ${noRec.length}회(모두 결석으로 계산): ${noRec.map(fmtD).join(', ')}`:''}${(S.attend||[]).length?` · 출석 투표로 대신한 날 ${S.attend.filter(x=>!st.B.some(b=>b.cfg.date===x.id)).length}회`:''}</p>`;
  const people=byName(mem.map(m=>({key:m.id,name:m.name})));
  if(!statP||!people.some(p=>p.key===statP))statP=(people.find(p=>!p.g)||people[0]||{}).key||'';
  const me=statP;const pr=st.pair[me]||{},op=st.opp[me]||{};const gm=k=>S.members.some(m=>m.id===k)?'':' <span class="gmark">G</span>';
  const list=(o,withLast)=>Object.entries(o).sort((x,y)=>y[1]-x[1]||keyName(x[0]).localeCompare(keyName(y[0]),'ko')).map(([k,n])=>`<span class="st-chip">${h(keyName(k))}${gm(k)} <b class="num">${n}</b>${withLast&&st.last[me]&&st.last[me][k]?` <span class="muted">${fmtD(st.last[me][k]).replace(/ \(.\)$/,'')}</span>`:''}</span>`).join('')||'<span class="muted small">기록 없음</span>';
  const zero=byName(mem.filter(m=>m.id!==me&&!pr[m.id]));const one=byName(mem.filter(m=>m.id!==me&&pr[m.id]===1));
  const myAtt=st.att[me]?st.att[me].size:0;
  const pairHtml=people.length?`<label class="f" style="max-width:280px">사람 선택<select class="in" data-statp="1">${people.map(p=>`<option value="${h(p.key)}"${p.key===me?' selected':''}>${h(p.name)}</option>`).join('')}</select></label>
    <p class="small muted" style="margin:8px 0 12px">참석 ${myAtt}회 · 경기 ${st.games[me]||0}회</p>
    <h4 class="st-h">페어 많이 한 순 <span class="muted small">횟수 · 마지막 날짜</span></h4><div class="st-chips">${list(pr,true)}</div>
    <h4 class="st-h">아직 페어 못 한 회원 ${zero.length}</h4><div class="st-chips">${zero.map(m=>`<span class="st-chip">${h(m.name)}</span>`).join('')||'<span class="muted small">없음</span>'}</div>
    ${one.length?`<h4 class="st-h">1회만 한 회원 ${one.length}</h4><div class="st-chips">${one.map(m=>`<span class="st-chip">${h(m.name)}</span>`).join('')}</div>`:''}
    <h4 class="st-h">맞대결 많이 한 순</h4><div class="st-chips">${list(op,false)}</div>`:'<p class="muted small">대진 기록 없음</p>';
  /* 탭으로 출석률 · 페어 통계 중 하나만 표시 · 통계 상자 전체는 접기 · 펼치기 */
  const tab=lsGet('sbpb-st-tab','att')==='pair'?'pair':'att';
  return `<section class="panel stats"><details class="due-yr st-fold" id="st-box"${lsGet('sbpb-st-box',true)?' open':''}><summary><h2 style="margin:0">대진 통계 <span class="small muted" style="font-weight:500">전체 기록 ${st.B.length}회</span></h2><span class="led-tg"><span class="tg-o">펼치기</span><span class="tg-c">접기</span> <i>▾</i></span></summary>
    <div class="seg st-tabs" role="tablist">${[['att','정기모임 출석률'],['pair','페어 통계']].map(([k,l])=>`<button type="button" role="tab" aria-selected="${tab===k}" class="${tab===k?'on':''}" data-act="st-tab" data-v="${k}">${l}</button>`).join('')}</div>
    <div class="st-pane">${tab==='att'?attHtml:pairHtml}</div></details></section>`}
ACT['st-tab']=t=>{lsSet('sbpb-st-tab',t.dataset.v);render()};
document.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.statp){statP=e.target.value;lsSet('sbpb-stat-p',statP);render()}});
document.addEventListener('toggle',e=>{if(e.target.id==='st-box')lsSet('sbpb-st-box',e.target.open)},true);
/* 대진 생성용: 최근 정기모임에서 함께 페어한 정도 (최근일수록 크게, 최근 10회) */
function recentPairWeight(before){const B=pastBrackets().filter(b=>b.cfg.date<before).slice(-10).reverse();const w={};const pk=(a,b)=>a<b?a+'|'+b:b+'|'+a;
  B.forEach((b,i)=>{const d=Math.pow(.8,i);(b.rounds||[]).forEach(R=>(R.matches||[]).forEach(m=>{if(!m)return;[m.a,m.b].forEach(t=>{if(t&&t.length===2&&t[0]&&t[1]){const k=pk(t[0],t[1]);w[k]=(w[k]||0)+d}})}))});return w}
/* 직전 n회 정기모임에서 같은 팀이었던 두 사람 (필수 조건: 최근 페어 분산) */
function recentPairSet(before,must,n=2){const S2=new Set();const pk=(a,b)=>a<b?a+'|'+b:b+'|'+a;
  pastBrackets().filter(b=>b.cfg.date<before).slice(-n).forEach(b=>(b.rounds||[]).forEach(R=>(R.matches||[]).forEach(m=>{if(!m)return;[m.a,m.b].forEach(t=>{if(t&&t.length===2&&t[0]&&t[1])S2.add(pk(t[0],t[1]))})})));
  (must||[]).forEach(x=>{if(x&&x.a&&x.b)S2.delete(pk(x.a,x.b))});/* 등록한 필수 페어는 제외 */return S2}
/* 한 팀이 상위끼리 · 하위끼리 모두 앞서면 우위 */
const dominates=(x,y)=>{const A=x.slice().sort((p,q)=>q-p),B=y.slice().sort((p,q)=>q-p);return (A[0]>B[0]+1e-9&&A[1]>B[1]+1e-9)||(B[0]>A[0]+1e-9&&B[1]>A[1]+1e-9)};
/* 대진 조건 검증: 번호 = 우선순위 (모두 지킬 수 없으면 앞 번호 우선) */
const DC_ITEMS=[['경기 수 균등','전원 경기 수 차이 최대 1경기'],['팀 실력 균형','양 팀 평균 별표 레벨 차 0.5 이하 (티어리스트 미반영)'],['연속 휴식 지양','2타임 연속 휴식 없음 (휴식 인원이 많으면 최소화)'],['여자 휴식 1회 이상','여자 참석자 전 타임 연속 출전 없음 · 휴식은 2–4타임 우선 (다른 필수 조건이 같을 때)'],['여복 1회 이상','여자 참석자 4명 이상이면 여복 최소 1경기 (행사 팀전 제외)'],['전원 혼복 1회 이상','남녀 모두 참석 시 모든 참여자 혼복 최소 1회'],['같은 페어 최대 2회','같은 두 사람 페어 2회 이하'],['최근 페어 분산','직전 2회 정기모임 파트너와 같은 팀 편성 지양 (필수 페어 제외) · 직전 10회 기준 동일 파트너 편성 빈도가 낮은 조합 우선'],['필수 페어','등록한 두 사람 같은 팀으로 최소 1타임 · 상대편 지정 시 그 상대와 대결 (등록 없으면 해당 없음)']];
/* 추가 조건 (필수 조건 다음 순위): 상하위 우위 금지 · 같은 레벨은 티어리스트 순위로 판단 */
const DC_EXTRA=['상하위 우위 금지','한 팀이 상위 멤버끼리 · 하위 멤버끼리 모두 앞서는 편성 지양 (같은 레벨은 티어리스트 순위로 판단)'];
/* 여복 필요 여부: 여자 4명 이상이 함께 참석하는 타임이 있고 행사 팀전이 아닐 때 */
function wdNeed(P,R,c){const ev=c&&c.eventId&&S.events.find(e=>e.id===c.eventId);if(ev&&(ev.teams||[]).length>=2)return false;const F=Object.keys(P).filter(k=>P[k]&&P[k].gender==='F');
  for(let r=0;r<R;r++)if(F.filter(k=>avIn(P[k].av,r)).length>=4)return true;return false}
function drawCheck(d,P){const nm=k=>(P[k]&&P[k].name)||'';const lv=k=>P[k]?P[k].level:3;const sv=k=>P[k]?(P[k].star!=null?P[k].star:P[k].level):3;const rounds=d.rounds||[];
  const keys=Object.keys(P);const games={},mix={},pairs={};keys.forEach(k=>{games[k]=0;mix[k]=0});
  const consec=[],avgBad=[],dom=[],rec=[];let wdN=0;const pk=(x,y)=>x<y?x+'|'+y:y+'|'+x;const RP=d.recentP||recentPairSet((d.cfg&&d.cfg.date)||ymd(today0()),d.must);
  rounds.forEach((R,ri)=>{(R.matches||[]).forEach((m,ci)=>{if(!m||!m.a||!m.b)return;const all=[...m.a,...m.b].filter(Boolean);all.forEach(k=>{if(k in games)games[k]++});
      if(m.a.some(k=>!k)||m.b.some(k=>!k))return;
      const gx=t=>t.map(k=>P[k]&&P[k].gender).sort().join('');if(gx(m.a)==='FM'&&gx(m.b)==='FM')all.forEach(k=>mix[k]++);if(gx(m.a)==='FF'&&gx(m.b)==='FF')wdN++;
      [m.a,m.b].forEach(t=>{const q=pk(t[0],t[1]);pairs[q]=(pairs[q]||0)+1;if(RP.has(q))rec.push(`${nm(t[0])}·${nm(t[1])} ${ri+1}타임`)});
      const tag=`${ri+1}타임 ${(((d.cfg||{}).courtList||[])[ci]||{}).name||cLetter(ci)}`;if(Math.abs((sv(m.a[0])+sv(m.a[1]))/2-(sv(m.b[0])+sv(m.b[1]))/2)>0.5+1e-9)avgBad.push(tag);
      if(dominates(m.a.map(lv),m.b.map(lv)))dom.push(tag)});
    if(ri>0)(R.rest||[]).forEach(k=>{if((rounds[ri-1].rest||[]).includes(k))consec.push(`${nm(k)} ${ri}–${ri+1}타임`)})});
  const RN=rounds.length||1;const lim=keys.some(k=>P[k]&&P[k].av);
  /* 참석 시간 제한이 있으면: 사람마다 (참석 타임 × 평균 비율) 기대 경기 수와 비교 · 1경기 넘게 차이 나면 미충족 */
  const avc=k=>avCount(P[k]&&P[k].av,RN);const rate=keys.reduce((a,k)=>a+games[k],0)/Math.max(1,keys.reduce((a,k)=>a+avc(k),0));const dev=k=>games[k]-rate*avc(k);
  const gv=keys.map(k=>games[k]);const devBad=lim?keys.filter(k=>Math.abs(dev(k))>1+1e-9):[];
  const spread=lim?(devBad.length?2:0):(gv.length?Math.max(...gv)-Math.min(...gv):0);
  const both=keys.some(k=>P[k].gender==='F')&&keys.some(k=>P[k].gender!=='F');const noMix=both?keys.filter(k=>!mix[k]).map(nm):[];
  /* 여자 휴식: 참석 타임 전부 출전한 여자 (2타임 이상 모임) */
  const fullF=RN>1?keys.filter(k=>P[k]&&P[k].gender==='F'&&games[k]>=avc(k)).map(nm):[];
  const over=Object.entries(pairs).filter(([,v])=>v>2).map(([q,v])=>q.split('|').map(nm).join('·')+` ${v}회`);
  /* 0. 필수 페어: 같은 팀으로 1타임 이상 */
  const mp={},mv={};rounds.forEach(R=>(R.matches||[]).forEach(m=>{if(!m)return;const tk=t=>t&&t[0]&&t[1]?pk(t[0],t[1]):'';const A=tk(m.a),B=tk(m.b);if(A)mp[A]=1;if(B)mp[B]=1;if(A&&B){mv[A+'#'+B]=1;mv[B+'#'+A]=1}}));
  const mustMiss=(d.must||[]).filter(x=>x&&P[x.a]&&P[x.b]&&(x.oa&&P[x.oa]&&P[x.ob]?!mv[pk(x.a,x.b)+'#'+pk(x.oa,x.ob)]:!mp[pk(x.a,x.b)])).map(x=>`${nm(x.a)} & ${nm(x.b)}${x.oa?` vs ${nm(x.oa)} & ${nm(x.ob)}`:''}`);
  const res=[[lim?devBad.length:(spread>1?spread-1:0),lim?(devBad.length?'참석 시간 기준 편차: '+devBad.map(k=>`${nm(k)} ${games[k]}경기 (기대 ${(rate*avc(k)).toFixed(1)})`).join(', '):''):(spread>1?`최대 ${Math.max(...gv)}경기 · 최소 ${Math.min(...gv)}경기`:'')],[avgBad.length,avgBad.join(', ')],[consec.length,consec.join(', ')],[fullF.length,fullF.length?'휴식 없음: '+fullF.join(', '):''],[wdNeed(P,rounds.length,d.cfg)&&!wdN?1:0,wdNeed(P,rounds.length,d.cfg)&&!wdN?'여복 0경기':''],[noMix.length,noMix.length?'혼복 미참여: '+noMix.join(', '):''],[over.length,over.join(', ')],[rec.length,rec.length?'직전 2회 정기모임 파트너: '+rec.join(', '):''],[mustMiss.length,mustMiss.length?'미배정: '+mustMiss.join(', '):''],[dom.length,dom.join(', ')]];
  return {key:res.map(r=>r[0]),items:res}}
/* 조건 검증 미충족 위치: 경기 칸 · 이름 (화면 전용, 이미지 다운로드에는 미반영) */
function posterMarks(d){const P={};Object.entries(d.players||{}).forEach(([k,p])=>{const sr=starOf(k,p);P[k]={...p,star:sr,level:p.guest?sr:tierLv(k,sr)}});
  const lv=k=>P[k]?P[k].level:3;const sv=k=>P[k]?P[k].star:3;const nm=k=>(P[k]&&P[k].name)||'';const M={cell:{},name:{}};const add=(o,k,msg)=>{(o[k]=o[k]||[]).push(msg)};
  const games={},mix={},pairs={},first={};Object.keys(P).forEach(k=>{games[k]=0;mix[k]=0});const pk=(x,y)=>x<y?x+'|'+y:y+'|'+x;const RP=recentPairSet((d.cfg&&d.cfg.date)||ymd(today0()),d.must);
  (d.rounds||[]).forEach((R,r)=>{(R.matches||[]).forEach((m,ci)=>{if(!m||!m.a||!m.b)return;
      ['a','b'].forEach(s=>(m[s]||[]).forEach((k,i)=>{if(!k)return;if(k in games)games[k]++;if(!(k in first))first[k]=`${r}|m${ci}${s}${i}`}));
      if(m.a.some(k=>!k)||m.b.some(k=>!k))return;
      const gx=t=>t.map(k=>P[k]&&P[k].gender).sort().join('');if(gx(m.a)==='FM'&&gx(m.b)==='FM')[...m.a,...m.b].forEach(k=>mix[k]++);
      const diff=Math.abs((sv(m.a[0])+sv(m.a[1]))/2-(sv(m.b[0])+sv(m.b[1]))/2);if(diff>0.5+1e-9)add(M.cell,`${r}|${ci}`,`팀 실력 균형: 평균 차 ${+diff.toFixed(2)}`);
      if(dominates(m.a.map(lv),m.b.map(lv)))add(M.cell,`${r}|${ci}`,'상하위 우위: 한 팀이 상위 · 하위 모두 앞섬');
      ['a','b'].forEach(s=>{const q=pk(m[s][0],m[s][1]);pairs[q]=(pairs[q]||0)+1;if(pairs[q]>2)[0,1].forEach(i=>add(M.name,`${r}|m${ci}${s}${i}`,`같은 페어 ${pairs[q]}회째: ${nm(m[s][0])}·${nm(m[s][1])}`));if(RP.has(q))[0,1].forEach(i=>add(M.name,`${r}|m${ci}${s}${i}`,`최근 페어: ${nm(m[s][0])}·${nm(m[s][1])} 직전 2회 정기모임 파트너`))})});
    if(r>0)(R.rest||[]).forEach((k,i)=>{if(k&&(d.rounds[r-1].rest||[]).includes(k))add(M.name,`${r}|r${i}`,`연속 휴식: ${r}–${r+1}타임`)})});
  const keys=Object.keys(P);const RN=(d.rounds||[]).length||1;const lim=keys.some(k=>P[k].av);const avc=k=>avCount(P[k].av,RN);
  if(lim){const rate=keys.reduce((a,k)=>a+games[k],0)/Math.max(1,keys.reduce((a,k)=>a+avc(k),0));keys.forEach(k=>{const e=rate*avc(k);if(Math.abs(games[k]-e)>1+1e-9&&first[k])add(M.name,first[k],`경기 수 차이: ${nm(k)} ${games[k]}경기 (참석 ${avc(k)}타임 기준 기대 ${e.toFixed(1)})`)})}
  else{const gv=keys.map(k=>games[k]);if(gv.length&&Math.max(...gv)-Math.min(...gv)>1){const mx=Math.max(...gv),mn=Math.min(...gv);keys.forEach(k=>{if((games[k]===mx||games[k]===mn)&&first[k])add(M.name,first[k],`경기 수 차이: ${nm(k)} ${games[k]}경기 (최대 ${mx} · 최소 ${mn})`)})}}
  const both=keys.some(k=>P[k].gender==='F')&&keys.some(k=>P[k].gender!=='F');if(both)keys.forEach(k=>{if(!mix[k]&&first[k])add(M.name,first[k],`혼복 미참여: ${nm(k)}`)});
  return M}
let POSTER_MARKS=null;
ACT['err-tip']=(t,e)=>{if(e)e.stopPropagation();toast(t.dataset.tip)};
function drawCheckHtml(){if(!draft||!draft.rounds)return '';const P={};Object.entries(draft.players||{}).forEach(([k,p])=>{const sr=starOf(k,p);P[k]={...p,star:sr,level:p.guest?sr:tierLv(k,sr)}});
  const c=drawCheck(draft,P);const bad=c.key.slice(0,DC_ITEMS.length).filter(v=>v).length;
  return `<section class="dcheck"><div class="dc-h"><b>조건 검증 ${bad?`<span class="dc-cnt bad">필수 ${bad}개 미충족</span>`:'<span class="dc-cnt ok">필수 조건 모두 충족</span>'}</b><span class="small muted">번호 = 우선순위 · 모두 지킬 수 없으면 앞 번호 우선 · 추가 조건은 그다음</span></div>
    <ol class="dc-list">${DC_ITEMS.concat([DC_EXTRA]).map(([t,d],i)=>{const [n,det]=c.items[i];const ex=i>=DC_ITEMS.length;return `<li class="${n?'bad':'ok'}${ex?' ex':''}"><span class="dc-n">${ex?'추가':i+1}</span><div class="dc-b"><div class="dc-t"><b>${t}</b><span class="dc-r">${n?`✗ ${n}건`:'✓'}</span></div><div class="dc-d">${n?h(det):h(d)}</div></div></li>`}).join('')}</ol></section>`}
function generate(){
  const pool=rosterAll().filter(p=>cfg.picked.includes(p.key));
  if(pool.length<4){toast('참석자 4명 이상 선택 필요');return}
  const P={};pool.forEach(p=>P[p.key]={name:p.name,gender:p.gender,star:Number(p.level)||3,level:p.guest?p.level:tierLv(p.key,p.level),guest:p.guest});
  const courts=cfg.courtList,C=courts.length,R=roundsOf(cfg);
  /* 참석 시간 제한 (늦참 · 조퇴): 시간 밖 타임은 배정 안 함 · 경기 수는 참석 타임에 비례 */
  const AV=avOf(cfg,R);pool.forEach(p=>{if(AV[p.key])P[p.key].av=AV[p.key]});const av=(k,r)=>avIn(AV[k],r);const avN=k=>avCount(AV[k],R);
  const MUST=mustList().filter(([a,b])=>P[a]&&P[b]);const wdOn=wdNeed(P,R,cfg);
  const RP2=recentPairSet(cfg.date||ymd(today0()),MUST.map(q=>({a:q[0],b:q[1]})));
  /* 필수 페어는 9번 (마지막 필수 조건): 강제 배정 실행과 미강제 실행을 섞어 만들고, 조건 검증 우선순위로 비교해 선택 */
  const once=(TRIES,soft,rf)=>{
  const st={};pool.forEach(p=>st[p.key]={games:0,bench:0,last:null});
  /* 필수 페어: 두 사람 모두 참석하는 타임 중 하나를 무작위로 정해 그 타임에 같은 팀으로 (한 사람이 같은 타임 두 페어에 겹치지 않게) */
  /* 여복 1회 이상 (필수 5번): 여자 4명 이상 참석 타임 중 하나를 정해 여자 4명을 경기에 넣고 여복 구성 우선 */
  const WDR=wdOn?shuffle([...Array(R).keys()].filter(r=>pool.filter(p=>p.gender==='F'&&av(p.key,r)).length>=4)).sort((a,b)=>((R>4&&a>=1&&a<=3)-(R>4&&b>=1&&b<=3)))[0]:undefined;
  const forced={};if(!soft)MUST.forEach(q0=>{const ok=shuffle([...Array(R).keys()].filter(r=>q0.every(k=>av(k,r))&&!(forced[r]||[]).some(q=>q.some(k=>q0.includes(k)))));if(ok.length)(forced[ok[0]]=forced[ok[0]]||[]).push(q0)});
  /* 여자 휴식 (필수 4번): 여자마다 쉴 타임 1개를 2–4타임에서 돌아가며 지정 (참석 타임 · 필수 페어 · 여복 타임 피함) */
  const restF={};if(rf&&R>1){const mid=[1,2,3].filter(r=>r<R);let rot=Math.floor(Math.random()*3);shuffle(pool.filter(p=>p.gender==='F').map(p=>p.key)).forEach(k=>{if(avN(k)<R)return;
    const can=r=>av(k,r)&&r!==WDR&&!(forced[r]||[]).some(q=>q.includes(k));const c=mid.length?[...mid.slice(rot%mid.length),...mid.slice(0,rot%mid.length)].filter(can):[];rot++;
    const any=[...Array(R).keys()].filter(can);const r0=c[0]!=null?c[0]:any[Math.floor(any.length/2)];if(r0!=null)restF[k]=r0})}
  /* 휴식이 더 필요한 경우 운영진 우선 휴식: 같은 경기 수면 일반 회원 먼저 출전 (직전 타임에 쉰 운영진은 예외) */
  const STF={};pool.forEach(p=>{const m=memberById(p.key);if(m&&!p.guest&&isStaff(m))STF[p.key]=1});
  const pk2=(x,y)=>x<y?x+'|'+y:y+'|'+x;
  const mixN={};pool.forEach(p=>mixN[p.key]=0);
  const partner={},opp={};const pk=(a,b)=>a<b?a+'|'+b:b+'|'+a;
  /* 최근에 많이 붙은 페어는 약하게 피함: 팀당 최대 0.9점 (실력 차 0.5 = 2점보다 작게 → 실력 밸런스가 항상 우선) */
  const RW=recentPairWeight(cfg.date||ymd(today0()));
  /* 행사 팀전: 같은 팀끼리 페어, 다른 팀과 대결 */
  const EVT=cfg.eventId&&S.events.find(e=>e.id===cfg.eventId);const TM=EVT&&(EVT.teams||[]).length>=2?teamMap(EVT):null;const hist=t=>Math.min(1,(RW[pk(t[0],t[1])]||0)/3)*0.9;
  const rounds=[];
  for(let r=0;r<R;r++){
    const poolR=pool.filter(p=>av(p.key,r)),away=pool.filter(p=>!av(p.key,r)).map(p=>p.key);
    const nC=Math.min(C,Math.floor(poolR.length/4)),N=nC*4;
    const FR=forced[r]||[];const fk=new Set(FR.flat());const FP=new Set(FR.map(([a,b])=>pk2(a,b)));const FO={};FR.forEach(q=>{if(q.length===4){FO[pk2(q[0],q[1])]=pk2(q[2],q[3]);FO[pk2(q[2],q[3])]=pk2(q[0],q[1])}});
    const dr=p=>restF[p.key]===r&&!fk.has(p.key)?1:0;const gk=p=>(st[p.key].games+(STF[p.key]&&!st[p.key].bench?0.5:0))/avN(p.key);
    const order=shuffle(poolR.slice()).sort((a,b)=>(fk.has(b.key)-fk.has(a.key))||(dr(a)-dr(b))||(gk(a)-gk(b))||(st[b.key].bench-st[a.key].bench));
    let play=order.slice(0,N),rest=order.slice(N);
    if(TM){const t0=order.filter(p=>TM[p.key]===0),t1=order.filter(p=>TM[p.key]===1);if(t0.length>=N/2&&t1.length>=N/2){play=t0.slice(0,N/2).concat(t1.slice(0,N/2));rest=order.filter(p=>!play.includes(p))}}
    if(r===WDR){const need=4-play.filter(p=>p.gender==='F').length;for(let i=0;i<need;i++){const fi=rest.findIndex(p=>p.gender==='F'&&!dr(p));let mi=-1;for(let j=play.length-1;j>=0;j--)if(play[j].gender!=='F'&&!fk.has(play[j].key)){mi=j;break}if(fi<0||mi<0)break;const out=play[mi];play[mi]=rest[fi];rest[fi]=out}}
    // keep women count even so every court is 남복/여복/혼복
    if(!TM&&play.filter(p=>p.gender==='F').length%2){
      const lastIdx=g=>{for(let i=play.length-1;i>=0;i--)if(play[i].gender===g&&!fk.has(play[i].key))return i;return -1};
      const firstIdx=g=>rest.findIndex(p=>p.gender===g&&!dr(p));
      const optA=[lastIdx('F'),firstIdx('M')],optB=[lastIdx('M'),firstIdx('F')];
      const ok=o=>o[0]>=0&&o[1]>=0;
      let o=null;if(ok(optA)&&ok(optB))o=optA[1]<=optB[1]?optA:optB;else if(ok(optA))o=optA;else if(ok(optB))o=optB;
      if(o){const out=play[o[0]],inn=rest[o[1]];play[o[0]]=inn;rest[o[1]]=out}
    }
    const Ms=play.filter(p=>p.gender==='M'),Fs=play.filter(p=>p.gender==='F');
    const comps=[];
    for(let x=0;x<=nC;x++)for(let w=0;w+x<=nC;w++){const m=nC-w-x;if(4*m+2*x===Ms.length&&4*w+2*x===Fs.length)comps.push({m,w,x})}
    const generic=!comps.length;if(generic)comps.push({generic:true});
    const scoreMatch=(a,b,type,g4)=>{
      let s=(partner[pk(a[0],a[1])]||0)*12+(partner[pk(b[0],b[1])]||0)*12+hist(a)+hist(b);
      /* 최근 페어 분산 (필수 8번): 직전 2회 정기모임 파트너는 같은 팀 지양 · 실력 균형 · 혼복보다 약하게 */
      if(RP2.has(pk(a[0],a[1])))s+=20;if(RP2.has(pk(b[0],b[1])))s+=20;
      if(FP.size){const ta=pk2(a[0],a[1]),tb=pk2(b[0],b[1]);if(FP.has(ta))s-=1000;if(FP.has(tb))s-=1000;if(FO[ta]===tb)s-=1000}/* 강제 배정 실행에서 필수 페어 · 지정 상대편 우선 */
      for(const x of a)for(const y of b)s+=(opp[pk(x,y)]||0)*2;
      /* 필수: 팀 실력 균형은 별표 레벨만 · 티어리스트 소수점은 동점 구분용 작은 가중치 */
      const st=k=>P[k].star;s+=Math.abs(st(a[0])+st(a[1])-st(b[0])-st(b[1]))*4+Math.abs(P[a[0]].level+P[a[1]].level-P[b[0]].level-P[b[1]].level)*0.5;
      {const sa=st(a[0])+st(a[1]),sb=st(b[0])+st(b[1]);if(Math.abs(sa-sb)>1+1e-9)s+=30;if(dominates(a.map(k=>P[k].level),b.map(k=>P[k].level)))s+=6}
      if((partner[pk(a[0],a[1])]||0)>=2||(partner[pk(b[0],b[1])]||0)>=2)s+=60;
      if(type==='혼복')for(const k of [...a,...b])if(!mixN[k])s-=4;
      if(cfg.mode==='tier'){const ls=g4.map(k=>P[k].level);s+=(Math.max(...ls)-Math.min(...ls))*3}
      if(type==='잡복')s+=8;
      if(TM){if(TM[a[0]]!==TM[a[1]]||TM[b[0]]!==TM[b[1]])s+=500;else if(TM[a[0]]===TM[b[0]])s+=500}
      return s;
    };
    const bestPair=(g4,kind)=>{
      let opts;
      if(kind==='혼복'){const [m1,m2,f1,f2]=g4;opts=[[[m1,f1],[m2,f2]],[[m1,f2],[m2,f1]]]}
      else opts=[[[g4[0],g4[1]],[g4[2],g4[3]]],[[g4[0],g4[2]],[g4[1],g4[3]]],[[g4[0],g4[3]],[g4[1],g4[2]]]];
      let bm=null,bs=Infinity;
      for(const [a,b] of opts){const ty=kind||mtype(P,{a,b});const s=scoreMatch(a,b,ty,g4);if(s<bs){bs=s;bm={a,b}}}
      return [bm,bs];
    };
    const prefM=courts.some(c=>c.pref==='M'),prefF=courts.some(c=>c.pref==='F');
    let best=null,bestS=Infinity;
    for(const comp of comps){
      let cp=0;
      if(!comp.generic){
        if(cfg.mode==='mixed')cp+=(nC-comp.x)*3;
        if(cfg.mode==='same')cp+=comp.x*3;
        if(prefM&&comp.m===0&&Ms.length>=4)cp+=4;
        if(prefF&&comp.w===0&&Fs.length>=4)cp+=1.5;
        if(r===WDR&&comp.w===0&&Fs.length>=4)cp+=1000;
      }
      for(let t=0;t<TRIES;t++){
        const jit0=arr=>cfg.mode==='tier'?arr.map(p=>[p,p.level+Math.random()*1.2]).sort((a,b)=>b[1]-a[1]).map(x=>x[0].key):shuffle(arr.map(p=>p.key));
        /* 필수 페어 두 사람을 같은 4명 묶음 앞쪽에 붙임 (남남 · 여여는 같은 성별 묶음, 남녀는 혼복 묶음 위치) */
        const jit=(arr,kind)=>{let o=jit0(arr);FR.forEach(q=>{const [a,b]=q;const ga=P[a].gender,gb=P[b].gender;
          if(kind==='all'||(kind===ga&&ga===gb)){const grp=q.length===4&&kind!=='all'?q:q.length===4?q:[a,b];if(grp.every(k=>o.includes(k))){o=o.filter(x=>!grp.includes(x));o.unshift(...grp)}}
          else if(ga!==gb&&(kind==='M'||kind==='F')&&!comp.generic&&comp.x>0){/* 남녀 페어: 혼복 묶음 위치에 (상대편 있으면 상대편 같은 성별도 바로 뒤에) */
            const pick=t=>t.filter(k=>P[k].gender===kind);const mine=pick([a,b]).concat(q.length===4?pick([q[2],q[3]]):[]);const pos=kind==='M'?comp.m*4:comp.w*4;
            if(mine.every(k=>o.includes(k))){o=o.filter(x=>!mine.includes(x));o.splice(pos,0,...mine)}}});return o};
        let score=cp;const ms=[];
        if(comp.generic){const all=jit(play,'all');for(let c=0;c<nC;c++){const [m,s]=bestPair(all.slice(c*4,c*4+4),null);ms.push(m);score+=s}}
        else{
          const men=jit(Ms,'M'),wom=jit(Fs,'F');let mi=0,wi=0;
          for(let i=0;i<comp.m;i++){const [m,s]=bestPair(men.slice(mi,mi+4),'남복');mi+=4;ms.push(m);score+=s}
          for(let i=0;i<comp.w;i++){const [m,s]=bestPair(wom.slice(wi,wi+4),'여복');wi+=4;ms.push(m);score+=s}
          for(let i=0;i<comp.x;i++){const [m,s]=bestPair([men[mi],men[mi+1],wom[wi],wom[wi+1]],'혼복');mi+=2;wi+=2;ms.push(m);score+=s}
        }
        if(score<bestS){bestS=score;best=ms}
      }
    }
    const types=best.map(m=>mtype(P,m));
    const placed=assignCourts(best,types,courts);
    best.forEach((m,i)=>{partner[pk(...m.a)]=(partner[pk(...m.a)]||0)+1;partner[pk(...m.b)]=(partner[pk(...m.b)]||0)+1;for(const x of m.a)for(const y of m.b)opp[pk(x,y)]=(opp[pk(x,y)]||0)+1;[...m.a,...m.b].forEach(k=>{st[k].games++;st[k].bench=0;st[k].last=types[i];if(types[i]==='혼복')mixN[k]++})});
    rest.forEach(p=>st[p.key].bench++);
    rounds.push({matches:placed,rest:rest.map(p=>p.key),...(away.length?{away}:{})});
  }
  return rounds};
  /* 대진표 전체를 여러 번 만들어 조건 검증이 가장 좋은 것 선택 (우선순위 순 비교 · 최대 약 1초) */
  const T0=performance.now();let rounds=null,bestK=null;
  /* 여자 휴식 2–4타임 지정 실행과 미지정 실행을 섞고, 필수 조건이 같으면 2–4타임에 쉰 여자가 많은 대진 선택 */
  const midF=rr=>{const F=pool.filter(p=>p.gender==='F').map(p=>p.key);return F.filter(k=>rr.some((R,ri)=>ri>=1&&ri<=3&&(R.rest||[]).includes(k))).length};let bestM=-1;
  for(let run=0;run<60;run++){const rr=once(run===0?260:80,MUST.length&&run%3===2,run%2===1);const mf=midF(rr);const k=drawCheck({rounds:rr,cfg,recentP:RP2,must:MUST.map(q=>({a:q[0],b:q[1],...(q.length===4?{oa:q[2],ob:q[3]}:{})}))},P).key;
    const j=bestK?k.findIndex((v,i)=>v!==bestK[i]):-1;if(!bestK||(j>=0&&k[j]<bestK[j])||(j<0&&mf>bestM)){bestK=k;rounds=rr;bestM=mf}
    if((bestK.every(v=>v===0)&&bestM>=pool.filter(p=>p.gender==='F').length&&run>=1)||performance.now()-T0>900)break}
  const {picked:_p,...cfgRest}=cfg;
  draft={id:draft&&draft.status!=='확정'?draft.id:null,cfg:JSON.parse(JSON.stringify(cfgRest)),players:P,rounds,status:'초안',...(MUST.length?{must:MUST.map(q=>({a:q[0],b:q[1],...(q.length===4?{oa:q[2],ob:q[3]}:{})}))}:{})};
  sel=null;saveDraft();render();
}
/* ---- slots ---- */
const SLOT_RE=/^m(\d+)([ab])(\d)$/;
function getSlot(r,slot){const R=draft.rounds[r];if(slot[0]==='r')return R.rest[+slot.slice(1)]||null;const x=slot.match(SLOT_RE);const m=R.matches[+x[1]];return m?m[x[2]][+x[3]]||null:null}
function setSlot(r,slot,k){const R=draft.rounds[r];if(slot[0]==='r'){R.rest[+slot.slice(1)]=k;return}const x=slot.match(SLOT_RE);const m=R.matches[+x[1]];m[x[2]][+x[3]]=k;if(m.t&&[...m.a,...m.b].every(q=>q&&draft.players[q]&&draft.players[q].gender))delete m.t/* 기록 대진을 고치면 경기 종류는 다시 계산 */}
function cleanBench(r){draft.rounds[r].rest=draft.rounds[r].rest.filter(Boolean)}
function slotOf(r,k){const R=draft.rounds[r];for(let c=0;c<R.matches.length;c++){const m=R.matches[c];if(!m)continue;for(const s of ['a','b'])for(let i=0;i<2;i++)if(m[s][i]===k)return `m${c}${s}${i}`}const i=R.rest.indexOf(k);return i>=0?'r'+i:null}
const emptyCount=()=>draft?draft.rounds.reduce((n,R)=>n+R.matches.reduce((a,m)=>a+(m?[...m.a,...m.b].filter(k=>!k).length:0),0),0):0;
let autoT;
function commit(){saveDraft();render();if(draft&&draft.id&&mode==='db'){clearTimeout(autoT);autoT=setTimeout(()=>{saveBracket().catch(()=>{})},1500)}}
function nm(r,slot){
  const k=getSlot(r,slot);
  if(!k)return `<span class="nm empty" role="button" tabindex="0" data-act="slot" data-r="${r}" data-slot="${slot}" title="눌러서 사람 넣기">${draft&&draft.allowBlank?'–':'빈자리'}</span>`;
  const p=draft.players[k]||{name:'?'};
  const em=POSTER_MARKS&&POSTER_MARKS.name[`${r}|${slot}`];
  return `<span class="nm${em?' err':''}" role="button" tabindex="0" data-act="slot" data-r="${r}" data-slot="${slot}"${em?` title="${h(em.join(' · '))}"`:''}>${h(dn(p.name))}${p.guest?'<span class="gbadge" title="게스트">G</span>':''}</span>`;
}
let menuCtx=null;
function closeMenu(){const m=$('#slotmenu');if(m)m.remove();menuCtx=null;document.querySelectorAll('.nm.on').forEach(x=>x.classList.remove('on'))}
function openMenu(t){
  if(menuCtx&&menuCtx.r===+t.dataset.r&&menuCtx.slot===t.dataset.slot){closeMenu();return}/* same name again: close */
  closeMenu();
  if(draft.status==='확정'){toast('확정 해제 후 수정 가능');return}
  const r=+t.dataset.r,slot=t.dataset.slot;const k=getSlot(r,slot);
  if(!k){openPicker(r,slot);return}
  menuCtx={r,slot};t.classList.add('on');
  const inMatch=slot[0]==='m';
  const m=document.createElement('div');m.id='slotmenu';m.className='slotmenu';m.setAttribute('role','menu');
  m.innerHTML=`<div class="sm-h">${h(dn(draft.players[k]?.name))}<span>${r+1}타임 · ${inMatch?'경기':'벤치'}</span></div>${(()=>{const em=POSTER_MARKS&&POSTER_MARKS.name[`${r}|${slot}`];return em?`<div class="sm-err">${em.map(h).join('<br>')}</div>`:''})()}<button role="menuitem" data-act="sm-change">${inMatch?'변경':'경기 중인 사람과 교체'}</button>${inMatch?'<button role="menuitem" data-act="sm-delete">삭제 (빈자리로 두기)</button>':''}<button role="menuitem" class="danger" data-act="sm-out">모든 타임에서 제외</button>`;
  document.body.appendChild(m);
  const rc=t.getBoundingClientRect(),mw=m.offsetWidth,mh=m.offsetHeight;
  let x=rc.left+rc.width/2-mw/2+scrollX,y=rc.bottom+6+scrollY;
  x=Math.max(8+scrollX,Math.min(x,scrollX+innerWidth-mw-8));
  if(rc.bottom+6+mh>innerHeight&&rc.top-mh-6>0)y=rc.top-mh-6+scrollY;
  m.style.left=x+'px';m.style.top=y+'px';m.querySelector('button').focus({preventScroll:true});
}
document.addEventListener('click',e=>{if(menuCtx&&!e.target.closest('#slotmenu')&&!e.target.closest('.nm'))closeMenu()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menuCtx)closeMenu();if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('nm')){e.preventDefault();openMenu(e.target)}});
ACT['slot']=t=>{if(slotDrag.just)return;openMenu(t)};
/* 대진표 이름 끌어 놓기: 같은 타임 · 동성끼리 자리 교체 (휴대폰은 길게 눌러 시작) */
const slotDrag={just:false};
(function(){let st=null;
  const gender=k=>draft&&draft.players[k]?draft.players[k].gender:'';
  const begin=()=>{if(!st)return;st.on=true;const k=getSlot(st.r,st.slot);st.k=k;st.name=dn(draft.players[k].name);const g=gender(k);
    const gh=document.createElement('div');gh.className='nm-ghost';gh.textContent=dn(draft.players[k].name);document.body.appendChild(gh);st.gh=gh;move(st.x,st.y);
    document.body.classList.add('slot-dragging');st.el.classList.add('dz-src');
    document.querySelectorAll(`#stage .nm[data-r="${st.r}"]`).forEach(n=>{if(n===st.el)return;const k2=getSlot(st.r,n.dataset.slot);n.classList.add(!k2||gender(k2)===g?'dz-ok':'dz-no')});
    document.querySelectorAll('#stage .nm[data-slot]').forEach(n=>{if(n.dataset.r!==String(st.r))n.classList.add('dz-no')});
    if(navigator.vibrate)try{navigator.vibrate(10)}catch(e){}};
  /* 손가락 아래 · 근처(36px)에서 가장 가까운 교체 가능 자리를 대상으로 선택 */
  const pick=(x,y)=>{const u=document.elementFromPoint(x,y);const on=u&&u.closest&&u.closest('#stage .nm[data-slot]');if(on)return on.classList.contains('dz-ok')?on:null;/* 이름 위가 아닐 때만 근처 자리 */let best=null,bd=1e9;document.querySelectorAll('#stage .nm.dz-ok').forEach(n=>{const b=n.getBoundingClientRect();const dx=x<b.left?b.left-x:x>b.right?x-b.right:0,dy=y<b.top?b.top-y:y>b.bottom?y-b.bottom:0;const d=Math.hypot(dx,dy);if(d<bd){bd=d;best=n}});return bd<=36?best:null};
  const move=(x,y)=>{if(!st)return;st.x=x;st.y=y;if(!st.gh)return;st.gh.style.left=x+'px';st.gh.style.top=y+'px';
    const tg=pick(x,y);if(tg!==st.tg){if(st.tg)st.tg.classList.remove('dz-hover');st.tg=tg;if(tg){tg.classList.add('dz-hover');if(navigator.vibrate)try{navigator.vibrate(5)}catch(e){}}
      const k2=tg?getSlot(st.r,tg.dataset.slot):null;st.gh.innerHTML=tg?`${h(st.name)} <b>⇄</b> ${k2?h(dn(draft.players[k2].name)):'빈자리'}`:h(st.name);st.gh.classList.toggle('on',!!tg)}
    const H=(document.querySelector('.top')||{getBoundingClientRect:()=>({bottom:0})}).getBoundingClientRect().bottom;cancelAnimationFrame(st.raf);
    const edge=56,d=y<H+edge?-10:y>innerHeight-edge?10:0;if(d){const go=()=>{if(!st)return;window.scrollBy(0,d);move(st.x,st.y)};st.raf=requestAnimationFrame(go)}};
  const clear=()=>{if(!st)return;clearTimeout(st.timer);cancelAnimationFrame(st.raf);if(st.gh)st.gh.remove();document.body.classList.remove('slot-dragging');document.querySelectorAll('#stage .nm').forEach(n=>n.classList.remove('dz-ok','dz-no','dz-src','dz-hover'))};
  const drop=()=>{if(!st)return;const s=st;clear();st=null;if(!s.on)return;slotDrag.just=true;setTimeout(()=>slotDrag.just=false,350);
    let tg=s.tg;if(!tg){const t=document.elementFromPoint(s.x,s.y);tg=t&&t.closest&&t.closest('#stage .nm[data-slot]')}if(!tg||tg===s.el)return;
    const r=+tg.dataset.r,sb=tg.dataset.slot;if(r!==s.r){toast('같은 타임 안에서만 교체 가능');return}
    const kb=getSlot(r,sb);if(kb&&gender(kb)!==gender(s.k)){toast('동성끼리만 교체 가능');return}
    if(kb){setSlot(r,s.slot,kb);setSlot(r,sb,s.k)}else{setSlot(r,sb,s.k);setSlot(r,s.slot,null);if(s.slot[0]==='r')cleanBench(r)}
    commit();toast(kb?'자리 교체':'빈자리로 이동')};
  const start=(e,x,y,touch)=>{if(RO||!draft)return;const el=e.target.closest&&e.target.closest('#stage .nm[data-slot]');if(!el||el.classList.contains('empty'))return;
    st={el,r:+el.dataset.r,slot:el.dataset.slot,x,y,x0:x,y0:y,on:false,touch};if(touch)st.timer=setTimeout(begin,300)};
  document.addEventListener('mousedown',e=>{if(e.button===0)start(e,e.clientX,e.clientY,false)});
  document.addEventListener('mousemove',e=>{if(!st||st.touch)return;if(!st.on&&Math.hypot(e.clientX-st.x0,e.clientY-st.y0)>6)begin();if(st&&st.on){e.preventDefault();move(e.clientX,e.clientY)}});
  document.addEventListener('mouseup',()=>{if(st&&!st.touch)drop()});
  document.addEventListener('touchstart',e=>{if(e.touches.length===1)start(e,e.touches[0].clientX,e.touches[0].clientY,true)},{passive:true});
  document.addEventListener('touchmove',e=>{if(!st||!st.touch)return;const p=e.touches[0];if(!st.on){if(Math.hypot(p.clientX-st.x0,p.clientY-st.y0)>8){clear();st=null}return}e.preventDefault();move(p.clientX,p.clientY)},{passive:false});
  document.addEventListener('touchend',()=>{if(st&&st.touch){if(st.on)drop();else{clearTimeout(st.timer);st=null}}});
  document.addEventListener('touchcancel',()=>{if(st){clear();st=null}});
})();
ACT['sm-change']=()=>{const {r,slot}=menuCtx;closeMenu();openPicker(r,slot)};
ACT['sm-delete']=()=>{const {r,slot}=menuCtx;const k=getSlot(r,slot);setSlot(r,slot,null);draft.rounds[r].rest.push(k);closeMenu();commit()};
ACT['sm-out']=()=>{const {r,slot}=menuCtx;const k=getSlot(r,slot);closeMenu();draft.rounds.forEach((R,i)=>{const s=slotOf(i,k);if(s){setSlot(i,s,null);cleanBench(i)}});commit();toast(`${dn(draft.players[k]?.name)} 님 전체 타임 제외 완료. 빈자리 선택 후 대체 인원 지정 가능`)};
/* picker: search + gender filter */
let pickCtx=null,pickF={q:'',g:''};
function pickCandidates(){
  const {r,slot}=pickCtx;const R=draft.rounds[r];const cur=getSlot(r,slot);const toBench=slot[0]==='r';
  const courts=draft.cfg.courtList||defCourts();
  const people=[];const seen=new Set();
  Object.keys(draft.players).forEach(k=>{const s=slotOf(r,k);if(k===cur)return;seen.add(k);
    const p=draft.players[k];let st,cls;
    if(s&&s[0]==='m'){st=`${courts[+s.match(SLOT_RE)[1]]?.name||'경기'} 경기 중`;cls=''}else if(s){st='이번 타임 벤치';cls='bench'}else{st='이번 타임 제외';cls=''}
    if(toBench&&!(s&&s[0]==='m'))return;
    people.push({k,name:p.name,gender:p.gender,level:p.level,guest:p.guest,st,cls,ord:s&&s[0]==='r'?0:s?1:2});
  });
  // 이번 대진표 참석자만 후보로 표시 (미참석 회원·게스트는 제외)
  const q=pickF.q.trim();
  return people.filter(x=>(!q||x.name.includes(q)||(x.nick||'').includes(q))&&(!pickF.g||(pickF.g==='G'?x.guest:x.gender===pickF.g))).sort((a,b)=>a.ord-b.ord||a.name.localeCompare(b.name,'ko'));
}
function pickListHtml(){const list=pickCandidates();return list.length?list.map(x=>`<button class="pk-item" data-act="pick-person" data-k="${h(x.k)}"><span class="grow"><b>${h(dn(x.name))}</b> <span class="g-${x.gender} small">${x.gender==='M'?'남':'여'}</span>${x.guest?' <span class="chip">게스트</span>':''}</span>${stars(x.level)}<span class="pk-st ${x.cls}">${h(x.st)}</span></button>`).join(''):'<div class="muted small" style="padding:16px;text-align:center">조건에 맞는 인원 없음</div>'}
function openPicker(r,slot){
  pickCtx={r,slot};pickF={q:'',g:''};
  const cur=getSlot(r,slot);const toBench=slot[0]==='r';
  const title=cur?`${r+1}타임 · ${dn(draft.players[cur]?.name)} 님 자리 변경`:`${r+1}타임 빈자리 채우기`;
  const filt=[['','전체'],['M','남'],['F','여'],['G','게스트']];
  $('#modal-root').innerHTML=`<div class="ov" data-act="ov-close"><div class="modal pick" role="dialog" aria-modal="true" aria-label="${h(title)}"><div class="m-head"><h2>${h(title)}</h2><button type="button" class="modal-x" data-act="close-modal" aria-label="닫기">×</button></div>
  <p class="small muted" style="margin:-6px 0 12px">${toBench?'경기 중인 인원 선택 시 서로 자리 교체':'벤치 인원은 바로 투입, 다른 코트 경기 중인 인원은 서로 자리 교체'}</p>
  <div class="pk-tools"><input class="in" id="pk-q" placeholder="이름 검색" autocomplete="off"><div class="pk-filters">${filt.map(([v,l])=>`<button class="btn sm ${v===''?'pri':''}" data-act="pk-f" data-v="${v}">${l}</button>`).join('')}</div></div>
  <div class="pk-list" id="pk-list">${pickListHtml()}</div>
  <div class="row" style="justify-content:space-between;margin-top:14px">${toBench?'<span></span>':'<button class="btn" data-act="guest-new" data-fill="1">신규 게스트 추가</button>'}<button class="btn" data-act="close-modal">닫기</button></div></div></div>`;
  lockPage();if(window.matchMedia&&matchMedia('(pointer:fine)').matches)setTimeout(()=>{const q=$('#pk-q');q&&q.focus()},30);
}
document.addEventListener('input',e=>{if(e.target.id==='pk-q'){pickF.q=e.target.value;const l=$('#pk-list');if(l)l.innerHTML=pickListHtml()}});
ACT['pk-f']=t=>{pickF.g=t.dataset.v;document.querySelectorAll('[data-act="pk-f"]').forEach(b=>b.classList.toggle('pri',b.dataset.v===pickF.g));const l=$('#pk-list');if(l)l.innerHTML=pickListHtml()};
function placeInto(k2){
  const {r,slot}=pickCtx;const cur=getSlot(r,slot);
  if(!draft.players[k2]){const p=rosterAll().find(x=>x.key===k2);if(!p)return;draft.players[k2]={name:p.name,gender:p.gender,level:p.level,guest:p.guest};if(!cfg.picked.includes(k2)){cfg.picked.push(k2);saveCfg()}draft.rounds.forEach((R,i)=>{if(i!==r)R.rest.push(k2)})}
  const s2=slotOf(r,k2);
  if(s2&&s2[0]==='m'){setSlot(r,s2,cur);setSlot(r,slot,k2)}           // swap with a player on another court
  else{if(s2){setSlot(r,s2,null);cleanBench(r)}const ns=slotOf(r,cur)===slot?slot:slot;setSlot(r,ns,k2);if(cur&&slot[0]==='m')draft.rounds[r].rest.push(cur)}
  cleanBench(r);pickCtx=null;closeModal();commit();
}
ACT['pick-person']=t=>placeInto(t.dataset.k);
/* ---- poster ---- */
function slotIn(d,r,slot){const R=d.rounds[r];if(slot[0]==='r')return R.rest[+slot.slice(1)]||null;const x=slot.match(SLOT_RE);const m=R.matches[+x[1]];return m?m[x[2]][+x[3]]||null:null}
function nmS(d,r,slot){const k=slotIn(d,r,slot);if(!k)return `<span class="nm-s empty">${d.allowBlank?'–':'빈자리'}</span>`;const p=d.players[k]||{name:'?'};return `<span class="nm-s">${h(dn(p.name))}${p.guest?'<span class="gbadge" title="게스트">G</span>':''}</span>`}
function normB(b){const bc={...b.cfg};if(!bc.courtList){const n=Math.max(...b.rounds.map(R=>R.matches.length));bc.courtList=Array.from({length:n},(_,i)=>({name:cLetter(i),pref:''}))}return {...b,cfg:bc}}
// bench: 4명 이상이면 두 줄. 짝수는 반반, 홀수는 윗줄이 한 명 적게
function benchHtml(names){const n=names.length;const J='<span class="sep">, </span>';if(!n)return '<span>–</span>';if(n<4)return names.join(J);const top=Math.floor(n/2);return `<span class="bl">${names.slice(0,top).join(J)}</span><span class="bl">${names.slice(top).join(J)}</span>`}
/* 대진표 시간: 시작 · 종료를 두 줄로 고정 (기기 · 확대 배율과 관계없이 숫자 중간 줄바꿈 없음) */
const tLines=t=>{const [a,b]=String(t||'').split(/\s*[–~]\s*/);return `<span class="p-tl">${h(a)}${b!=null?' ~ '+h(b):''}</span>`};
function posterHtml(d=draft,inter=true){
  const c=d.cfg;const courts=bCourts(c);const PEV=evOfB(d);const PTL=PEV?teamTally(PEV):null;const N=(r,slot)=>inter?nm(r,slot):nmS(d,r,slot);
  const lastT=(d.rounds[d.rounds.length-1]||{}).time;const end=lastT?lastT.split('–')[1]:endOf(c,d.rounds.length);const PM=inter&&d===draft?posterMarks(d):null;POSTER_MARKS=PM;
  return `<div class="poster${d.allowBlank?' blank-ok':''}"${inter?' id="poster"':''}>
   <div class="p-head"><img class="p-logo" src="logo-g-lg.png" alt="SBPB Tennis Club"><div><div class="p-title">${h(c.title||'SBPB 정기모임')}</div><div class="p-meta">${fmtFull(c.date)} · ${h(c.meet||(REG.gameStarts.includes(c.start)||is930(c.start)?REG.start:c.start))}–${!c.meet&&!c.eventId&&(REG.gameStarts.includes(c.start)||is930(c.start))&&end<=REG.end?REG.end:end}${c.place?' · '+h(c.place):''}</div></div><span class="p-status${d.status==='확정'?'':' draft'}">${d.status==='확정'?'확정':'초안'}</span></div>${PEV&&(PEV.teams||[]).length?`<div class="p-teams">${PEV.teams.map((t,i)=>{const x=PTL&&PTL.rows[i];return `<span><i class="tdot" style="background:${tcol(PEV,i)}"></i><b>${h(t.name)}</b>${x&&PTL.played?` <b class="num">${x.w}승</b> <span class="p-gd">득실 ${x.gf-x.ga>0?'+':''}${x.gf-x.ga}</span>`:''}</span>`}).join('')}</div>`:''}
   <table class="p-table"><thead><tr><th style="width:96px">타임</th>${courts.map(x=>`<th>${h(x.name)}</th>`).join('')}<th style="width:180px">벤치</th></tr></thead><tbody>
   ${d.rounds.map((R,r)=>`<tr><td class="t"><b>${r+1}</b>${tLines((effCfg(c)!==c?'':R.time)||rTime(c,r))}</td>${courts.map((_,ci)=>{const m=R.matches[ci];if(!m)return '<td class="c-none">코트 미사용</td>';const ty=mtype(d.players,m);const ce=PM&&PM.cell[`${r}|${ci}`];return `<td class="c-${ty}${ce?' cell-err':''}"><div class="m">${ce?`<button type="button" class="err-dot" data-act="err-tip" data-tip="${h(ce.join(' · '))}" aria-label="${h(ce.join(' · '))}">!</button>`:''}<span class="tag ${ty}">${ty}</span>${['a','b'].map(s=>`<div class="tm">${tdot(PEV,(m[s]||[])[0])}${(m[s]||[]).length===1?N(r,`m${ci}${s}0`):`${N(r,`m${ci}${s}0`)}<span class="amp">&amp;</span>${N(r,`m${ci}${s}1`)}`}</div>`).join(m.sc&&m.sc[0]!==''&&m.sc[1]!==''&&m.sc[0]!=null?`<div class="vs sc"><b${+m.sc[0]>+m.sc[1]?' class="w"':''}>${m.sc[0]}</b> : <b${+m.sc[1]>+m.sc[0]?' class="w"':''}>${m.sc[1]}</b></div>`:'<div class="vs">VS</div>')}</div></td>`}).join('')}<td class="bench">${benchHtml(R.rest.map((k,i)=>N(r,'r'+i)).concat((R.away||[]).map(k=>{const p=d.players[k]||{};const late=p.av&&r<p.av.from;return `<span class="nm away">${h(dn(p.name||''))}<em>${late?'늦참':'조퇴'}</em></span>`})))}</td></tr>`).join('')}
   </tbody></table>
   <div class="p-foot"><div class="p-sign">사방팔방 SBPB</div></div>
  </div>`;
}
function logicHtml(){
  const courts=cfg.courtList;const R=roundsOf(cfg),st=toMin(cfg.start),mins=Number(cfg.mins)||30;
  const courtTxt=courts.map(c=>`${h(c.name)} ${PREF[c.pref]||'자유'}`).join(', ');
  const open=lsGet('sbpb-logic-open',window.innerWidth>640);
  /* 추가 기준: 번호 = 우선순위 (1 상하위 우위 금지는 DC_EXTRA로 앞에 붙음) */
  const items=[
    ['티어리스트 반영','같은 성별 · 같은 별표 레벨 안에서만 순위대로 0.1 단위 이하 보정 · 별표 레벨을 넘지 않음 · 필수 조건이 같을 때만 참고'],
    ['파트너·상대 다양화','같은 파트너 재편성 회피, 같은 상대와의 반복 대결 최소화'],
    ['레벨 균형','필수 조건 외에도 양 팀 별표 레벨 합 차이가 가장 작은 조합 선택 (같으면 티어리스트 보정값 참고), 레벨 모름 게스트는 중간 레벨 적용'],
    ['운영진 우선 휴식','경기 수가 같으면 일반 회원 먼저 출전 · 휴식이 더 필요한 경우 운영진 우선 배정'],
    ['남복·여복·혼복만 편성','타임별 출전 인원의 남녀 수를 짝수로 조정, 성비가 맞지 않는 경기 배제'],
    // 운영 메모: 1번 코트는 공이 밖으로 나가기 쉬워(공 유실 우려) 남복 우선 배정. 화면에는 표시하지 않음.
    ['코트 배정','코트별 우선 종류(모임 설정 › 코트) 설정에 맞춰 경기 배정, 맞는 경기가 없으면 남은 경기 배정'],
    ['전체 비교 선택','대진표 전체를 여러 번 생성해 필수 조건 검증 결과가 가장 좋은 대진 선택 (약 1초 이내)'],
    ['편성 방식',`${MODES[cfg.mode]} · ${MODE_DESC[cfg.mode]}`]
  ];
  return `<details class="logic" id="logic"${open?' open':''}><summary>대진표 생성 로직 <span>${open?'접기':'펼치기'}</span></summary>
  <div class="logic-sec"><b>필수 조건</b><span>번호 = 우선순위 · 모두 지킬 수 없으면 앞 번호 우선</span></div>
  <ol class="logic-pri">${DC_ITEMS.map(([t,d],i)=>`<li><b>${t}</b><span>${d}</span></li>`).join('')}</ol>
  <div class="logic-sec"><b>추가 기준</b><span>번호 = 우선순위 · 필수 조건 다음으로 반영</span></div>
  <ol class="logic-ex">${[DC_EXTRA].concat(items).map(([t,d])=>`<li><b>${t}</b><span>${d}</span></li>`).join('')}</ol>
  <div class="edit"><b>수동 수정 방법</b><span>이름 눌러 변경·삭제 · 길게 눌러 끌어 동성끼리 교체 · 빈자리 남으면 확정 불가</span></div>
  </details>`;
}
document.addEventListener('toggle',e=>{if(e.target.id==='logic'){lsSet('sbpb-logic-open',e.target.open);const s=e.target.querySelector('summary span');if(s)s.textContent=e.target.open?'접기':'펼치기'}},true);
function historyPanel(list){
  /* 끝난 행사의 리그 · 토너먼트 · 순위 기록 매치 (로테이션 매치는 대진표로 이미 목록에 있음) */
  const evT=[];S.events.filter(e=>e.date).forEach(e=>{const ms=evMatches(e);const has=ms.filter(m=>m.fmt==='rot'?mBracket(m):m.tr||(m.entries||[]).some(x=>x.rank));
    ms.forEach(m=>{if(m.fmt!=='rot'&&has.includes(m))evT.push({e,m})});if(has.length>=2)evT.push({e,m:null,n:has.length})});
  const evRow=({e,m,n})=>{if(!m)return `<div class="li click" data-act="mv-open" data-ev="${e.id}" data-mid="">${dateBox(e.date)}<div class="grow"><div class="ttl">${h(e.title)} · 통합본</div><div class="sub">${fmtFull(e.date)} · 매치 ${n}개 한 장에</div></div><span class="chip">행사</span><span class="chip ball">통합</span></div>`;
    const p=mPodium(e,m);return `<div class="li click" data-act="mv-open" data-ev="${e.id}" data-mid="${h(m.id)}">${dateBox(e.date)}<div class="grow"><div class="ttl">${h(e.title)} · ${h(m.name)}</div><div class="sub">${fmtFull(e.date)} · ${h(MF_L[m.fmt]||'')}${p[0]?` · 1위 ${h(p[0])}`:''}</div></div><span class="chip">행사</span><span class="chip${p[0]?' ball':''}">${p[0]?'완료':'기록'}</span></div>`};
  const merged=list.map(b=>({d:b.cfg?.date||'',b})).concat(evT.map(x=>({d:x.e.date,em:x}))).sort((x,y)=>y.d.localeCompare(x.d));
  return `<section class="panel"><div class="panel-h"><h2>대진 히스토리</h2><span class="small muted">${merged.length}건</span></div><div class="list hist" data-ks="hist">${merged.length?merged.map(x=>x.em?evRow(x.em):[x.b].map(b=>`<div class="li click" data-act="bv-open" data-id="${b.id}">${dateBox(b.cfg?.date)}<div class="grow"><div class="ttl">${h(b.cfg?.title)}</div><div class="sub">${fmtFull(b.cfg?.date)} · ${Object.keys(b.players||{}).length}명</div></div>${b.archive?'<span class="chip">이전 기록</span>':''}${b.cfg&&b.cfg.eventId?'<span class="chip">행사</span>':''}<span class="chip ${b.status==='확정'?'ball':''}">${h(b.status)}</span></div>`).join('')).join(''):'<div class="muted small">저장된 대진표 없음. 저장 · 확정 시 대진 히스토리에 기록</div>'}</div>${unregHtml()}</section>`;
}
async function relinkArchive(){if(RO||!db)return;const ix=nameIndex();
  for(const b of S.brackets){if(!b.archive)continue;const map={};Object.keys(b.players||{}).forEach(k=>{if(k.startsWith('n:')){const p=ix[b.players[k].name];if(p&&!b.players[p.key])map[k]=p}});
    if(!Object.keys(map).length)continue;const players={...b.players};Object.entries(map).forEach(([k,p])=>{delete players[k];players[p.key]={name:p.name,gender:p.gender,level:p.level,guest:p.guest}});
    const f=k=>map[k]?map[k].key:k;const rounds=b.rounds.map(R=>({...R,matches:R.matches.map(m=>m&&{...m,a:m.a.map(f),b:m.b.map(f)}),rest:R.rest.map(f)}));
    const {id,...rest}=b;try{await put('brackets',b.id,{...rest,players,rounds})}catch(e){}}}
/* 대진표 기록 속 미등록 이름: 회원·게스트 목록에 아직 없는 이름 (몇 번 · 언제 · 누구와 페어) */
function unregList(){const ix=nameIndex();const map={};
  S.brackets.slice().sort((x,y)=>(x.cfg?.date||'').localeCompare(y.cfg?.date||'')).forEach(b=>{const P=b.players||{};const nm=k=>P[k]&&P[k].name;const isU=k=>k&&String(k).startsWith('n:')&&!ix[nm(k)];
    const touch=n=>{const o=map[n]||(map[n]={name:n,dates:[],pairs:{}});if(!o.dates.includes(b.cfg.date))o.dates.push(b.cfg.date);return o};
    (b.rounds||[]).forEach(R=>{(R.matches||[]).forEach(m=>{if(!m)return;['a','b'].forEach(s=>{const [x,y]=m[s]||[];[[x,y],[y,x]].forEach(([p,q])=>{if(isU(p)){const o=touch(nm(p));if(q){const qn=nm(q);o.pairs[qn]=(o.pairs[qn]||0)+1}}})})});(R.rest||[]).forEach(k=>{if(isU(k))touch(nm(k))})})});
  return Object.values(map).sort((x,y)=>x.name.localeCompare(y.name,'ko'))}
const nameMark=n=>(S.names||[]).find(x=>x.name===n);
const mergeLogs=()=>(S.names||[]).filter(x=>x.type==='merge').sort((x,y)=>(y.at||0)-(x.at||0));
function unregHtml(){const L=unregList();const MG=mergeLogs();if(!L.length&&!MG.length)return '';
  const one=[],pend=[];L.forEach(o=>{const mk=nameMark(o.name);if(mk&&mk.status==='oneoff'&&o.dates.length<=(mk.n||1))one.push(o);else{o.again=mk&&mk.status==='oneoff'?o.dates.length:0;pend.push(o)}});
  const row=(o,isOne)=>`<div class="ur"><div class="ur-h"><b>${h(o.name)}</b>${o.again?`<span class="chip warn">${o.again}회째 방문</span>`:''}<span>${o.dates.length}회</span></div><div class="ur-d">${o.dates.map(d=>fmtD(d)).join(', ')}</div>${Object.keys(o.pairs).length?`<div class="ur-p">페어 ${Object.entries(o.pairs).sort((x,y)=>y[1]-x[1]).map(([n,c])=>h(n)+(c>1?` ×${c}`:'')).join(', ')}</div>`:''}
    ${RO?'':`<div class="ur-acts">${isOne?`<button type="button" class="btn sm ghost" data-act="nm-undo" data-n="${h(o.name)}">임시 게스트 해제</button>`:`<button type="button" class="btn sm" data-act="nm-reg" data-n="${h(o.name)}">게스트로 등록</button><button type="button" class="btn sm" data-act="nm-merge" data-n="${h(o.name)}">다른 이름과 합치기</button><button type="button" class="btn sm ghost" data-act="nm-one" data-n="${h(o.name)}">임시 게스트로 표시</button>`}</div>`}</div>`;
  return `<details class="due-yr unreg" id="unreg"${lsGet('sbpb-unreg-open',false)?' open':''}><summary><h3>미등록 이름 <span class="num muted" style="font-size:14px">${pend.length}</span></h3><span class="led-tg"><span class="tg-o">펼치기</span><span class="tg-c">접기</span> <i>▾</i></span></summary>
    <p class="small muted" style="margin:0 0 8px">회원 · 게스트 목록에 없는 이름 · 게스트로 등록 / 같은 사람이면 합치기 / 정규 게스트가 아니면 임시 게스트로 표시</p>
    ${pend.length?`<div class="unreg-list">${pend.map(o=>row(o,false)).join('')}</div>`:'<p class="small muted">검수할 이름 없음</p>'}
    ${one.length?`<details class="oneoff" id="oneoff"${lsGet('sbpb-oneoff-open',false)?' open':''}><summary>임시 게스트 ${one.length} <span class="led-tg"><span class="tg-o">펼치기</span><span class="tg-c">접기</span> <i>▾</i></span></summary><div class="unreg-list">${one.map(o=>row(o,true)).join('')}</div></details>`:''}
    ${MG.length?`<details class="oneoff" id="merged"${lsGet('sbpb-merged-open',false)?' open':''}><summary>합친 이름 ${MG.length} <span class="led-tg"><span class="tg-o">펼치기</span><span class="tg-c">접기</span> <i>▾</i></span></summary><div class="unreg-list">${MG.map(L=>`<div class="ur"><div class="ur-h"><b>${h(L.from)} + ${h(L.with||L.toName)}</b><span>${fmtD(new Date(L.at||0).toISOString().slice(0,10))}</span></div><div class="ur-d">본명 ${h(L.toName)} · 대진 기록 ${Object.values(L.slots||{}).filter(x=>x.length).length}회 합침</div>${RO?'':`<div class="ur-acts"><button type="button" class="btn sm ghost" data-act="mg-undo" data-id="${h(L.id)}">되돌리기</button></div>`}</div>`).join('')}</div></details>`:''}</details>`}
/* 이름 바꾸기 · 합치기: 모든 대진 기록에서 from 키를 to 키로 · 바뀐 자리(라운드.m.경기.편.순번 / 라운드.r.순번)를 돌려줌 → 되돌리기에 사용 */
async function rekeyBrackets(fromKey,toKey,pl){const slots={};for(const b of S.brackets){if(!b.players||!b.players[fromKey])continue;const players={...b.players};delete players[fromKey];if(!players[toKey])players[toKey]=pl;
  const pos=[];const sw=(k,p)=>k===fromKey?(pos.push(p),toKey):k;
  const rounds=b.rounds.map((R,ri)=>({...R,matches:R.matches.map((m,mi)=>m&&{...m,a:m.a.map((k,j)=>sw(k,`${ri}.m.${mi}.a.${j}`)),b:m.b.map((k,j)=>sw(k,`${ri}.m.${mi}.b.${j}`))}),rest:R.rest.map((k,j)=>sw(k,`${ri}.r.${j}`))}));
  slots[b.id]=pos;const {id,...rest}=b;try{await put('brackets',b.id,{...rest,players,rounds})}catch(e){}}return slots}
async function renameInBrackets(key,name){for(const b of S.brackets){const p=b.players&&b.players[key];if(!p||p.name===name)continue;const {id,...rest}=b;try{await put('brackets',b.id,{...rest,players:{...b.players,[key]:{...p,name}}})}catch(e){}}}
const nickList=s=>String(s||'').split(/\s*,\s*/).filter(Boolean);
/* from(미등록)을 key로 합침 · rename이면 게스트 이름을 from으로 바꾸고 기존 이름은 닉네임으로 */
async function doMerge(from,key,to,rename){const fk='n:'+from;const fromPl=nmPlayer(from)||{name:from,gender:'',level:3,guest:true,unreg:true};
  const m=S.members.find(x=>x.id===key),g=S.guests.find(x=>x.id===key);const fin=rename?from:to;
  const ds=[...new Set(S.brackets.filter(b=>b.players&&(b.players[key]||b.players[fk])&&b.cfg).map(b=>b.cfg.date))].sort();
  let pl;if(key.startsWith('n:'))pl=nmPlayer(to)||{name:to,gender:fromPl.gender||'',level:3,guest:true,unreg:true};else{const p=m||g;pl={name:fin,gender:p.gender,level:Number(p.level)||3,guest:!m}}
  const slots=await rekeyBrackets(fk,key,pl);
  let gb=null;if(g){gb={name:g.name,nick:g.nick||'',visits:g.visits||0,lastDate:g.lastDate||''};const add=rename?g.name:from;const nk=nickList(g.nick).filter(x=>x!==fin);if(add!==fin&&!nk.includes(add))nk.push(add);
    const {id,...rest}=g;try{await put('guests',id,{...rest,name:fin,nick:nk.join(', '),visits:Math.max(g.visits||0,ds.length),lastDate:[g.lastDate||'',ds[ds.length-1]||''].sort().pop()})}catch(e){}
    if(rename)await renameInBrackets(key,fin)}
  const lid=uid();for(const M of mergeLogs().filter(x=>x.toKey===fk)){const {id,...rest}=M;try{await put('names',id,{...rest,toKey:key,toName:fin,repointedBy:lid})}catch(e){}}
  const prev=mergeLogs().filter(x=>x.toKey===key&&x.base).pop();const base=prev?prev.base:gb&&{visits:gb.visits,lastDate:gb.lastDate};
  try{await put('names',lid,{type:'merge',from,with:to,toKey:key,toName:fin,at:Date.now(),slots,fromPl,guest:gb,base:base||null,renamed:!!rename})}catch(e){}
  const mk=nameMark(from);if(mk){try{await del('names',mk.id)}catch(e){}}return fin}
ACT['mg-undo']=async t=>{const L=mergeLogs().find(x=>x.id===t.dataset.id);if(!L)return;
  const ch=await choiceDialog({title:`${L.from} + ${L.with||L.toName} 되돌리기`,msg:'합치기 전 상태로 복원',choices:[{key:'go',label:'되돌리기',sub:`${L.from} 기록을 다시 미등록 이름으로 분리${L.guest?` · ${L.guest.name} 게스트 정보(이름 · 닉네임 · 방문 횟수) 복원`:''}`,cls:'pri'}]});if(ch!=='go')return;
  const fk='n:'+L.from,key=L.toKey;
  const gone=new Set();
  for(const [bid,pos] of Object.entries(L.slots||{})){const b=S.brackets.find(x=>x.id===bid);if(!b||!pos.length)continue;const rounds=JSON.parse(JSON.stringify(b.rounds));let n=0;
    pos.forEach(p=>{const q=p.split('.');const Rd=rounds[+q[0]];if(!Rd)return;if(q[1]==='r'){if(Rd.rest[+q[2]]===key){Rd.rest[+q[2]]=fk;n++}}else{const mm=Rd.matches[+q[2]];const side=mm&&mm[q[3]];if(side&&side[+q[4]]===key){side[+q[4]]=fk;n++}}});
    if(!n)continue;const players={...b.players,[fk]:L.fromPl||{name:L.from,gender:'',level:3,guest:true,unreg:true}};
    if(!rounds.some(Rd=>Rd.rest.includes(key)||Rd.matches.some(mm=>mm&&(mm.a.includes(key)||mm.b.includes(key))))){delete players[key];gone.add(bid)}
    const {id,...rest}=b;try{await put('brackets',bid,{...rest,players,rounds})}catch(e){}}
  const g=S.guests.find(x=>x.id===key);
  /* 게스트 정보는 이 합치기로 바뀐 부분만 되돌림 (다른 합치기 결과는 유지) */
  if(g){const {id,...rest}=g;let name=g.name,nk=nickList(g.nick).filter(x=>x!==L.from);
    if(L.renamed&&L.guest&&g.name===L.from){name=L.guest.name;nk=nk.filter(x=>x!==name)}
    const ds=[...new Set(S.brackets.filter(b=>!gone.has(b.id)&&b.players&&b.players[key]&&b.cfg).map(b=>b.cfg.date))].sort();const g0=L.base||L.guest||{};
    try{await put('guests',id,{...rest,name,nick:nk.join(', '),visits:Math.max(g0.visits||0,ds.length),lastDate:[g0.lastDate||'',ds[ds.length-1]||''].sort().pop()})}catch(e){}
    if(name!==g.name)await renameInBrackets(key,name)}
  for(const M of mergeLogs().filter(x=>x.repointedBy===L.id)){const {id,...rest}=M;try{await put('names',id,{...rest,toKey:fk,toName:L.from,repointedBy:''})}catch(e){}}
  try{await del('names',L.id)}catch(e){}toast(`${L.from} 합치기 되돌림 · 미등록 이름으로 복원`);render()};
const nmPlayer=n=>{for(const b of S.brackets){const p=b.players&&b.players['n:'+n];if(p)return p}return null};
ACT['nm-one']=async t=>{const n=t.dataset.n;const o=unregList().find(x=>x.name===n);const mk=nameMark(n);try{await put('names',mk?mk.id:uid(),{name:n,status:'oneoff',n:o?o.dates.length:1,at:Date.now()})}catch(e){return}toast(`${n} 임시 게스트로 표시`);render()};
ACT['nm-undo']=async t=>{const mk=nameMark(t.dataset.n);if(mk){try{await del('names',mk.id)}catch(e){return}}toast('임시 게스트 해제 · 미등록 이름으로 이동');render()};
ACT['nm-reg']=t=>{const n=t.dataset.n;const p=nmPlayer(n)||{};const o=unregList().find(x=>x.name===n);
  const fromNk=mergeLogs().filter(x=>x.toKey==='n:'+n).map(x=>x.from);
  openModal('게스트로 등록',guestForm({name:n,gender:p.gender||'M',nick:fromNk.join(', ')},'members')+`<p class="small muted" style="margin:0">지난 대진 기록 ${o?o.dates.length:0}회가 이 게스트로 연결됨</p>`,async fd=>{const id=uid();
    const dates=o?o.dates:[];await put('guests',id,{...guestFromFd(fd),createdAt:Date.now(),visits:dates.length,lastDate:dates[dates.length-1]||''});
    const g={name:fd.name.trim(),gender:fd.gender,level:fd.level===''?3:Number(fd.level),guest:true};await rekeyBrackets('n:'+n,id,g);
    for(const M of mergeLogs().filter(x=>x.toKey==='n:'+n)){const {id:mid,...rest}=M;try{await put('names',mid,{...rest,toKey:id,toName:g.name})}catch(e){}}
    const mk=nameMark(n);if(mk){try{await del('names',mk.id)}catch(e){}}toast(`${g.name} 게스트 등록 · 대진 기록 ${dates.length}회 연결`);render()})};
ACT['nm-merge']=t=>{const n=t.dataset.n;/* 합칠 대상: 게스트(가나다) → 미등록 이름(가나다). 회원은 합칠 일이 없어 제외 */
  const people=byName(S.guests.map(g=>({key:g.id,name:g.name,sub:'게스트'+(g.nick?` · ${g.nick}`:''),gender:g.gender,level:g.level,guest:true})).concat(S.members.filter(m=>ST(m)==='게스트'&&!S.guests.some(g=>g.name===m.name)).map(m=>({key:m.id,name:m.name,sub:'게스트',gender:m.gender,level:m.level,guest:false}))))
    .concat(byName(unregList().filter(o=>o.name!==n).map(o=>({key:'n:'+o.name,name:o.name,sub:'미등록',unreg:true}))));
  const ov=document.createElement('div');ov.className='me-ov';ov.id='cfxpick';
  ov.innerHTML=`<div class="me-box cfx-box" role="dialog" aria-modal="true" aria-label="합칠 이름 선택"><div class="me-bar"><span></span><b>${h(n)} → 합칠 이름</b><button type="button" class="btn ghost" data-act="cfx-close">닫기</button></div>
    <div class="cfx-new"><input class="in" id="nm-q" placeholder="이름 검색"></div><div class="cfx-list" id="nm-list">${people.map(p=>`<button type="button" data-act="nm-merge-to" data-from="${h(n)}" data-key="${h(p.key)}" data-name="${h(p.name)}"><b>${h(p.name)}</b> <span class="muted small">${h(p.sub)}</span></button>`).join('')}</div></div>`;
  document.body.appendChild(ov);const q=ov.querySelector('#nm-q');q.addEventListener('input',()=>{const v=q.value.trim();ov.querySelectorAll('#nm-list button').forEach(b=>b.hidden=!!v&&!b.dataset.name.includes(v))})};
ACT['nm-merge-to']=t=>{const from=t.dataset.from,key=t.dataset.key,to=t.dataset.name;const tg=S.guests.some(x=>x.id===key),un=key.startsWith('n:');
  const choices=tg||un?[{key:'keep',label:`${to}을(를) 본명으로`,sub:tg?`${from}은(는) ${to}의 닉네임으로 저장`:`${from} 기록을 ${to}(으)로 합침 · 게스트 등록 때 ${from}은(는) 닉네임으로`,cls:'pri'},
      {key:'swap',label:`${from}을(를) 본명으로`,sub:tg?`게스트 이름을 ${from}(으)로 변경 · ${to}은(는) 닉네임으로 이동`:`${to} 기록을 ${from}(으)로 합침 · 게스트 등록 때 ${to}은(는) 닉네임으로`}]
    :[{key:'keep',label:`${to}(으)로 합치기`,sub:`${from} 기록이 모두 ${to} 기록으로 바뀜`,cls:'pri'}];
  choiceDialog({title:`${from} + ${to}`,msg:`같은 사람의 이름을 하나로 합침${tg||un?' · 본명 선택':''} · 잘못 합치면 미등록 이름 › 합친 이름에서 되돌리기`,choices}).then(async ch=>{if(!ch)return;
    const o=$('#cfxpick');if(o)o.remove();
    const fin=un&&ch==='swap'?await doMerge(to,'n:'+from,from,false):await doMerge(from,key,to,ch==='swap');
    toast(`${from} + ${to} 합치기 완료 · 본명 ${fin}`);render()})};
document.addEventListener('toggle',e=>{if(e.target.id==='merged')lsSet('sbpb-merged-open',e.target.open)},true);
document.addEventListener('toggle',e=>{if(e.target.id==='oneoff')lsSet('sbpb-oneoff-open',e.target.open)},true);
document.addEventListener('toggle',e=>{if(e.target.id==='unreg')lsSet('sbpb-unreg-open',e.target.open)},true);
function viewDrawRO(){
  const list=S.brackets.slice().sort((a,b)=>(b.cfg?.date||'').localeCompare(a.cfg?.date||''));
  const latest=list.find(b=>b.status==='확정')||list[0];
  /* 회원 화면: 이번 주 정기모임 대진표(없으면 가장 최근 정기모임)를 맨 위에 크게, 대진 히스토리는 아래 */
  if(MV){const reg=list.filter(b=>b.status==='확정'&&b.cfg&&!b.cfg.eventId);const nx=nextRegNow();const cur=reg.find(b=>b.cfg.date===nx)||reg.find(b=>b.cfg.date<=ymd(today0()))||reg[reg.length-1];
    return `<div class="page-head"><div><h1>대진표</h1><p>${cur?`${fmtFull(cur.cfg.date)} 정기모임 대진표`:'확정된 정기모임 대진표 없음'}</p></div></div>
    ${cur?`<div class="stage-bar"><div class="hint"><b>${fmtFull(cur.cfg.date)}</b> ${h(cur.cfg.title||'정기모임')}</div><button class="btn ball" data-act="bv-img" data-id="${cur.id}" data-inline="1">이미지 다운로드</button></div><div class="stage" id="stage">${posterHtml(normB(cur),false)}</div>`:'<div class="empty" style="padding:60px 16px"><b>확정된 대진표 없음</b>운영진 확정 후 표시</div>'}
    <div class="draw-hist">${historyPanel(list)}</div>`}
  return `<div class="page-head"><div><h1>대진표</h1><p>공개된 대진표 조회 및 이미지 다운로드</p></div></div>
  <div class="draw"><div>${historyPanel(list)}</div><div style="min-width:0">${latest?`<div class="stage-bar"><div class="hint"><b>${fmtFull(latest.cfg.date)}</b> ${h(latest.status)}</div><button class="btn ball" data-act="bv-img" data-id="${latest.id}" data-inline="1">이미지 다운로드</button></div><div class="stage" id="stage">${posterHtml(normB(latest),false)}</div>`:'<div class="empty" style="padding:60px 16px"><b>'+(MV?'확정된 대진표 없음</b>운영진 확정 후 표시':'공개된 대진표 없음</b>대진표 확정 및 공개본 갱신 후 표시')+'</div>'}</div></div>
  ${MV?'':`<div class="draw-hist">${statsPanel()}</div>`}`;
}
let bvCtx=null;
/* 지난 대진을 원본은 그대로 두고 다음 정기모임 날짜의 새 초안으로 복사 */
ACT['br-copy']=t=>{const b=S.brackets.find(x=>x.id===t.dataset.id);if(!b)return;
  if(draft&&!draft.id&&!confirm('작성 중인 초안을 이 복사본으로 바꿉니다. 진행할까요?'))return;
  closeModal();const bc={...normB(b).cfg,date:nextRegNow(),title:REG.title,place:REG.place};const roster=new Set(rosterAll().map(p=>p.key));
  draft={id:null,cfg:bc,players:JSON.parse(JSON.stringify(b.players||{})),rounds:JSON.parse(JSON.stringify(b.rounds)).map(R=>{delete R.time;return R}),status:'초안',allowBlank:!!b.allowBlank};
  Object.assign(cfg,{title:bc.title,date:bc.date,place:bc.place,start:bc.start,end:bc.end||cfg.end,mins:bc.mins,rounds:roundsOf(bc),brk:brkOf(bc),courtList:JSON.parse(JSON.stringify(bc.courtList)),picked:Object.keys(b.players||{}).filter(k=>roster.has(k))});
  saveCfg();saveDraft();sel=null;if(route!=='draw')location.hash='#draw';render();window.scrollTo(0,0);toast(`${fmtD(b.cfg.date)} 대진을 ${fmtD(bc.date)} 새 초안으로 복사`)};
/* 테마에 맞춘 선택 창 (기기 기본 확인 창 대신): 선택한 key, 닫으면 null */
let dateAsk=false;
/* 삭제 확인 창: 저장된 데이터를 지우는 모든 버튼 공통 */
const askDel=async(what,msg='')=>(await choiceDialog({title:what+' 삭제',msg:[msg,'삭제 후 되돌릴 수 없음'].filter(Boolean).join(' · '),choices:[{key:'go',label:'삭제',cls:'danger'},{key:'no',label:'취소'}]}))==='go';
function choiceDialog({title,msg='',choices}){return new Promise(res=>{const ov=document.createElement('div');ov.className='me-ov ch-ov';ov.id='choice';
  ov.innerHTML=`<div class="ch-box" role="dialog" aria-modal="true" aria-label="${h(title)}"><div class="ch-h"><b>${h(title)}</b><button type="button" class="modal-x" data-ch="" aria-label="닫기">×</button></div>${msg?`<p class="ch-msg">${h(msg)}</p>`:''}<div class="ch-btns">${choices.map(c=>`<button type="button" class="btn ${c.cls||''}" data-ch="${h(c.key)}"><b>${h(c.label)}</b>${c.sub?`<span>${h(c.sub)}</span>`:''}</button>`).join('')}</div></div>`;
  const done=k=>{ov.remove();res(k||null)};ov.addEventListener('click',e=>{const b=e.target.closest('[data-ch]');if(b){e.stopPropagation();done(b.dataset.ch)}else if(e.target===ov)done(null)});
  document.body.appendChild(ov)})}
function openBracketView(id){
  const b=S.brackets.find(x=>x.id===id);if(!b)return;const d=normB(b);bvCtx=d;
  $('#modal-root').innerHTML=`<div class="ov" data-act="ov-close"><div class="modal wide" role="dialog" aria-modal="true" aria-label="대진표 보기"><div class="m-head"><h2>${fmtFull(b.cfg.date)} <span class="chip ${b.status==='확정'?'ball':''}">${h(b.status)}</span></h2><button type="button" class="modal-x" data-act="close-modal" aria-label="닫기">×</button></div><div class="stage" id="bv-stage">${posterHtml(d,false)}</div><div class="row" style="justify-content:flex-end;margin-top:12px">${mode!=='ro'?`<button class="btn danger" data-act="bv-del" data-id="${id}">삭제</button><button class="btn" data-act="br-copy" data-id="${id}">새 대진으로 복사</button><button class="btn" data-act="br-load" data-id="${id}">불러와서 수정</button>${b.cfg.eventId?`<button class="btn" data-act="bv-score" data-id="${id}">점수 입력</button>`:''}`:''}<button class="btn ball" data-act="bv-img" data-id="${id}">이미지 다운로드</button></div></div></div>`;
  lockPage();fitIn($('#bv-stage'));
}
ACT['bv-open']=t=>{closeDayPop();openBracketView(t.dataset.id)};
ACT['bv-del']=async t=>{const id=t.dataset.id;{const b=S.brackets.find(x=>x.id===id);if(!await askDel((b&&b.date?b.date.slice(5).replace('-','.')+' ':'')+'대진표'))return}closeModal();await del('brackets',id);if(draft&&draft.id===id){draft.id=null;saveDraft()}toast('대진표 삭제 완료');render()};
ACT['bv-img']=async t=>{const b=S.brackets.find(x=>x.id===t.dataset.id);if(!b)return;const inline=t.dataset.inline;const st=inline?$('#stage'):$('#bv-stage');const el=st&&st.querySelector('.poster');if(!el)return;await exportPoster(el,normB(b));fitIn(st)};
/* 참석 시간 표시 · 설정 (늦참 · 조퇴) */
const rStart=r=>String(rTime(cfg,r)||'').split(/[–~-]/)[0].trim();const rEnd=r=>String(rTime(cfg,r)||'').split(/[–~-]/).pop().trim();
const avTxt=(a,R)=>a.from>0&&a.to<R-1?`${rStart(a.from)}~${rEnd(a.to)}`:a.from>0?`${rStart(a.from)}~`:`~${rEnd(a.to)}`;
ACT['avail']=(t,e)=>{if(e){e.preventDefault();e.stopPropagation()}const k=t.dataset.k;const R=roundsOf(cfg);const p=rosterAll().find(x=>x.key===k);const a=avOf(cfg,R)[k]||{from:0,to:R-1};
  const opt=(sel,fn)=>Array.from({length:R},(_,r)=>`<option value="${r}"${r===sel?' selected':''}>${r+1}타임 ${h(fn(r))}</option>`).join('');
  openModal(`참석 시간 · ${p?p.name:''}`,`<div class="av-quick"><button type="button" class="btn sm" data-act="av-q" data-q="late">1타임 늦게</button><button type="button" class="btn sm" data-act="av-q" data-q="early">마지막 타임 빠짐</button><button type="button" class="btn sm ghost" data-act="av-q" data-q="all">전체 참석</button></div>
    <div class="grid2"><label class="f">도착 (이 타임부터)<select class="in" name="from">${opt(a.from,rStart)}</select></label><label class="f">퇴장 (이 타임까지)<select class="in" name="to">${opt(a.to,rEnd)}</select></label></div>
    <p class="small muted" style="margin:8px 0 0">시간 밖 타임은 배정 안 함 · 경기 수는 참석 타임에 비례 · 대진표 휴식 칸에 늦참 · 조퇴 표시</p>`,
    fd=>{const f=+fd.from,to=+fd.to;if(to<f){toast('퇴장 타임이 도착 타임보다 앞');throw new Error('keep')}cfg.avail={...(cfg.avail||{})};if(f===0&&to===R-1)delete cfg.avail[k];else cfg.avail[k]={from:f,to};saveCfg();render()},'','sm')};
ACT['av-q']=t=>{const f=$('#mform');if(!f)return;const R=roundsOf(cfg);const q=t.dataset.q;f.querySelector('[name=from]').value=q==='late'?'1':'0';f.querySelector('[name=to]').value=String(q==='early'?R-2:R-1)};
/* 필수 페어: 같은 팀으로 최소 1타임 (cfg.mustPairs = [[key,key]]) · 필수 조건 7번 */
/* [a,b] 또는 [a,b,상대1,상대2] · 상대편이 참석자에서 빠지면 페어만 유지 */
const mustList=()=>(cfg.mustPairs||[]).filter(p=>Array.isArray(p)&&p.length>=2&&cfg.picked.includes(p[0])&&cfg.picked.includes(p[1])).map(p=>p.length===4&&cfg.picked.includes(p[2])&&cfg.picked.includes(p[3])?p.slice(0,4):p.slice(0,2));
function mustBox(){const all=rosterAll();const nmk=k=>(all.find(x=>x.key===k)||{}).name||'?';const L=mustList();
  return `<div class="must"><div class="must-h"><b>필수 페어</b><span class="small muted">같은 팀으로 최소 1타임 배정</span><button type="button" class="btn sm" data-act="must-add">+ 필수 페어 추가</button></div>${L.length?`<div class="must-list">${L.map((p,i)=>`<span class="must-chip">${h(nmk(p[0]))} &amp; ${h(nmk(p[1]))}${p.length===4?` <span class="muted">vs</span> ${h(nmk(p[2]))} &amp; ${h(nmk(p[3]))}`:''}<button type="button" data-act="must-del" data-i="${i}" aria-label="필수 페어 삭제">×</button></span>`).join('')}</div>`:''}</div>`}
ACT['must-add']=()=>{const all=byName(rosterAll().filter(p=>cfg.picked.includes(p.key)));if(all.length<2){toast('참석자 2명 이상 먼저 선택');return}
  const opts=sel=>all.map(p=>`<option value="${h(p.key)}"${p.key===sel?' selected':''}>${h(p.name)} (${p.gender==='M'?'남':'여'})</option>`).join('');
  const optN=`<option value="">지정 안 함</option>`;
  openModal('필수 페어 추가',`<div class="grid2"><label class="f">첫 번째<select class="in" name="a">${opts(all[0].key)}</select></label><label class="f">두 번째<select class="in" name="b">${opts(all[1].key)}</select></label></div>
    <div class="f" style="margin-top:8px"><span>상대편 (선택)</span><div class="grid2"><select class="in" name="c" aria-label="상대편 첫 번째">${optN}${opts('')}</select><select class="in" name="d" aria-label="상대편 두 번째">${optN}${opts('')}</select></div></div>
    <p class="small muted" style="margin:8px 0 0">두 사람을 같은 팀으로 최소 1타임 배정 · 다른 조건보다 우선 · 상대편 지정 시 그 두 사람과 맞붙는 경기로 배정 (남복 · 여복 · 혼복 구성이 같아야 함)</p>`,
    fd=>{const g=k=>(rosterAll().find(x=>x.key===k)||{}).gender;const pat=(x,y)=>[g(x),g(y)].sort().join('');
      if(fd.a===fd.b){toast('서로 다른 두 사람 선택');throw new Error('keep')}const L=mustList();if(L.some(p=>p[0]&&p.slice(0,2).includes(fd.a)&&p.slice(0,2).includes(fd.b))){toast('이미 등록된 페어');throw new Error('keep')}
      let row=[fd.a,fd.b];if(fd.c||fd.d){if(!fd.c||!fd.d){toast('상대편은 두 사람 모두 선택 또는 모두 지정 안 함');throw new Error('keep')}
        const four=[fd.a,fd.b,fd.c,fd.d];if(new Set(four).size<4){toast('네 사람이 모두 달라야 함');throw new Error('keep')}
        if(pat(fd.a,fd.b)!==pat(fd.c,fd.d)){toast('상대편 성별 구성이 다름 (남녀 페어는 남녀 페어와)');throw new Error('keep')}row=four}
      cfg.mustPairs=L.concat([row]);saveCfg();render();toast('필수 페어 추가')},'','sm')};
ACT['must-del']=t=>{const L=mustList();L.splice(+t.dataset.i,1);cfg.mustPairs=L;saveCfg();render()};
function viewDraw(){
  if(RO)return viewDrawRO();
  const all=rosterAll();
  const q=plq.trim();const match=p=>!q||p.name.includes(q)||(p.nick||'').includes(q);
  const picked=new Set(cfg.picked);
  const pc=all.filter(p=>picked.has(p.key));
  const pm=pc.filter(p=>p.gender==='M').length,pf=pc.length-pm,pg=pc.filter(p=>p.guest).length;
  const C=cfg.courtList.length,R=roundsOf(cfg),need=C*4;
  const row=p=>`<label><input type="checkbox" data-pick="${h(p.key)}"${picked.has(p.key)?' checked':''}><span class="grow">${h(p.name)}${p.nick?` <span class="muted small">(${h(nk(p.nick))})</span>`:''}${p.guest&&p.inviter?` <span class="muted small">· ${h(memberById(p.inviter)?.name||'')} 초대</span>`:''}</span><span class="g-${p.gender} small pl-g">${p.gender==='M'?'남':'여'}</span><span class="pl-lv">${p.lvUnknown?stars(null):stars(p.level)}</span><span class="pl-act">${picked.has(p.key)?(()=>{const a=avOf(cfg,R)[p.key];return `<button type="button" class="pl-time${a?' on':''}" data-act="avail" data-k="${h(p.key)}" aria-label="참석 시간">${a?h(avTxt(a,R)):'시간'}</button>`})():''}${p.guest?`<button type="button" class="btn ghost sm" data-act="guest-edit" data-id="${h(p.key)}" aria-label="게스트 수정">수정</button>`:''}</span></label>`;
  const mem=plf==='G'?[]:byName(all.filter(p=>!p.guest&&match(p))),gst=plf==='M'?[]:byName(all.filter(p=>p.guest&&match(p)));
  const plist=all.length?`<div class="plist" data-ks="plist">${mem.length?`<div class="grp">회원 ${mem.length}</div>${mem.map(row).join('')}`:''}${gst.length?`<div class="grp">게스트 ${gst.length}</div>${gst.map(row).join('')}`:''}</div>`:`<div class="empty" style="margin-top:8px">회원 등록 또는 게스트 추가 필요</div>`;
  let needBox;
  if(pc.length<need){const short=need-pc.length;needBox=`<div class="need warn"><b>${short}명 부족.</b> 코트 ${C}면 전체 사용 시 최소 ${need}명 필요. 현재 인원 기준 타임당 ${Math.floor(pc.length/4)}면 사용<div class="row" style="margin-top:6px"><button class="btn sm" data-act="guest-new">신규 게스트 추가</button></div>${recruitBox(short)}</div>`}
  else{const avg=(R*need/pc.length);needBox=`<div class="need">타임당 ${need}명 경기, ${pc.length-need}명 벤치 · 1인 평균 <b>${avg.toFixed(1)}경기</b> (${R}타임)${pf%2?'<br>여성 참석자 홀수로 타임별 남녀 수 조정에 따른 벤치 변동 가능':''}${pf<4&&pf>0?'<br>여성 4명 미만으로 여복 편성 불가':''}<div class="row" style="margin-top:6px"><button class="btn sm" data-act="guest-new">신규 게스트 추가</button></div>${pc.length-need>C*2?'':recruitBox(2)}</div>`}
  const courtOpts=S.courts.map(c=>`<option value="${h(c.name)}">`).join('');
  const saved=S.brackets.slice().sort((a,b)=>(b.cfg?.date||'').localeCompare(a.cfg?.date||''));
  const settings=`<section class="panel"><div class="panel-h"><h2>모임 설정</h2><div class="row"><button class="btn sm" data-act="reg-defaults" title="${REG.place} · 토 ${REG.gameStart}–${REG.end}">정기모임 기본값</button></div></div>${(()=>{const ev=cfg.eventId&&S.events.find(e=>e.id===cfg.eventId);const mm=ev&&cfg.matchId&&mGet(ev,cfg.matchId);return ev?`<div class="evdraw-bar"><span><b>행사 대진</b> · ${h(ev.title)}${mm?' · '+h(mm.name):''}${(ev.teams||[]).length>=2?` · 팀전(${ev.teams.map(t=>h(t.name)).join(' vs ')})`:''}</span><button class="btn sm ghost" data-act="ev-draw-clear">해제</button></div>`:''})()}
    <div style="display:flex;flex-direction:column;gap:10px">
    <label class="f">제목<input class="in" id="c-title" data-cfg="title" value="${h(cfg.title)}"></label>
    <div class="grid2"><label class="f">날짜${calField(cfg.date,{id:'c-date',extra:'data-cfg="date"'})}</label><label class="f">장소<input class="in" id="c-place" data-cfg="place" list="courtlist" value="${h(cfg.place)}"></label></div>
    <div class="grid3"><label class="f">첫 게임${timeField(cfg.start,{id:'c-start',extra:'data-cfg="start"',title:'첫 게임 시각'})}</label><label class="f">게임(분)<input class="in" type="number" min="10" max="120" step="5" id="c-mins" data-cfg="mins" value="${h(cfg.mins)}"></label></div>
    <div class="grid2"><label class="f">타임 수<div class="stepper"><button type="button" class="btn" data-act="c-rounds" data-v="-1" aria-label="타임 줄이기">−</button><input class="in num" type="number" min="1" max="20" id="c-rounds" data-cfg="rounds" value="${roundsOf(cfg)}" inputmode="numeric"><button type="button" class="btn" data-act="c-rounds" data-v="1" aria-label="타임 늘리기">+</button></div></label>
    <label class="f">쉬는 시간<select class="in" id="c-brk" data-cfg="brk">${[0,5,10,15].map(v=>`<option value="${v}"${brkOf(cfg)===v?' selected':''}>${v?v+'분':'없음'}</option>`).join('')}</select></label></div>
    <div class="small muted" id="c-rinfo">${rinfo(cfg)}</div>
    <div><div class="row" style="justify-content:space-between"><span class="small muted" style="font-weight:600">코트 ${C}면</span><div class="row"><button class="btn sm" data-act="court-n" data-v="-1" aria-label="코트 줄이기"${C<=1?' disabled':''}>−</button><button class="btn sm" data-act="court-n" data-v="1" aria-label="코트 늘리기"${C>=6?' disabled':''}>+</button></div></div>
      <div style="display:flex;flex-direction:column;gap:6px;margin-top:6px">${cfg.courtList.map((c,i)=>`<div class="courtrow"><input class="in" id="cn-${i}" data-court="${i}" data-k="name" value="${h(c.name)}" aria-label="코트 ${i+1} 이름"><select class="in" id="cp-${i}" data-court="${i}" data-k="pref" aria-label="코트 ${i+1} 배정">${Object.entries(PREF).map(([k,v])=>`<option value="${k}"${c.pref===k?' selected':''}>${v}</option>`).join('')}</select></div>`).join('')}</div></div>
    <label class="f">편성 방식<select class="in" id="c-mode" data-cfg="mode">${Object.entries(MODES).map(([k,v])=>`<option value="${k}"${cfg.mode===k?' selected':''}>${v}</option>`).join('')}</select></label>
    </div><datalist id="courtlist">${courtOpts}</datalist></section>
    <section class="panel"><div class="panel-h"><h2>참석자 <span class="num muted">${pc.length}</span></h2><div class="row"><button class="btn sm" data-act="pick-all">회원 전체</button><button class="btn sm" data-act="pick-none">해제</button></div></div>
    <div class="small muted">남 ${pm} · 여 ${pf}${pg?` · 게스트 ${pg}`:''}</div>
    ${needBox}
    ${mustBox()}
    <div class="row" style="margin-top:10px;flex-wrap:nowrap"><input class="in" id="pl-q" placeholder="이름·닉네임 검색" value="${h(plq)}" data-plq="1" style="flex:1"><div class="seg">${[['','전체'],['M','회원'],['G',`게스트 ${all.filter(p=>p.guest).length}`]].map(([v,l])=>`<button class="${plf===v?'on':''}" data-act="pl-f" data-v="${v}">${l}</button>`).join('')}</div></div>
    ${plist}
    <button class="btn ball" style="width:100%;margin-top:14px;padding:10px" data-act="gen">${draft?'대진표 다시 생성':'대진표 생성'}</button>${cfg.eventId?'<button class="btn" style="width:100%;margin-top:8px;padding:10px" data-act="gen-blank">빈 대진표로 직접 입력</button>':''}
    </section>`;
  let selbar='';
  if(draft&&sel){const k=getSlot(sel.r,sel.slot);const inMatch=sel.slot[0]==='m';selbar=`<div class="selbar"><span><b>${h(dn(draft.players[k]?.name))}</b> 선택됨 (${sel.r+1}타임) · 같은 타임의 다른 이름 또는 빈자리 선택</span><span class="row" style="margin-left:auto"><button class="btn sm" data-act="sel-clear">${inMatch?'자리 비우기 (벤치로)':'이 타임에서 빼기'}</button><button class="btn sm danger" data-act="sel-out">모든 타임에서 빼기</button><button class="btn sm ghost" data-act="sel-cancel">취소</button></span></div>`}
  const zIco=posterZoom==='fit'?'<path d="M11 8v6M8 11h6"/>':'<path d="M8 11h6"/>';
  const stage=draft?`${guide('이름 눌러 변경·삭제 · 길게 눌러 끌어 동성끼리 교체',`<button type="button" class="btn zoom-btn" data-act="zoom-toggle"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>${zIco}</svg>${posterZoom==='fit'?'크게 보기':'화면에 맞추기'}</button>`)}
    ${selbar}<div class="stage" id="stage">${posterHtml()}</div>
    <div class="stage-bar stage-acts">${(()=>{const ec=emptyCount();const lock=ec&&!draft.allowBlank;const tip=lock?` class="tipwrap" data-tip="대진표 입력 완료 필요 (빈자리 ${ec}곳)" tabindex="0"`:' class="tipwrap"';const dis=lock?' disabled':'';
      return `<div class="row"><button class="btn" data-act="br-save">${draft.id?'저장':'초안 저장'}</button>${draft.status==='확정'?'<button class="btn" data-act="br-unconfirm">확정 해제</button>':`<span${tip}><button class="btn pri" data-act="br-confirm"${dis}>확정</button></span>`}<span${tip}><button class="btn ball" data-act="br-img"${dis}>이미지 다운로드</button></span>${ec||draft.allowBlank?`<div class="emptywarn${draft.allowBlank?' ok':''}">${ec?`빈자리 ${ec}곳 · `:''}${draft.allowBlank?'공란 허용: 빈자리는 – 로 두고 확정·다운로드 가능 (현장에서 채움)':'모두 채워야 확정·다운로드 가능'}<label class="check blank-tg"><input type="checkbox" data-blank="1"${draft.allowBlank?' checked':''}> 공란 허용</label></div>`:''}</div>`})()}</div>${drawCheckHtml()}`:
    `<div class="empty" style="padding:60px 16px"><b>참석자 목록에서 인원 선택 후 '대진표 생성' 버튼으로 생성</b>기존 카톡 공지와 같은 형식(타임 · 코트 1–3 · 벤치)으로 생성</div>`;
  return `<div class="page-head"><div><h1>대진표</h1><p>매주 토요일 정기모임 대진 자동 생성, 수정 후 이미지 다운로드 및 카톡방 공지</p></div></div>
  ${logicHtml()}
  <div class="draw"><div>${settings}</div><div style="min-width:0">${stage}</div></div>
  <div class="draw-hist">${historyPanel(saved)}${statsPanel()}</div>`;
}
document.addEventListener('input',e=>{
  const t=e.target;
  /* 저장된 대진을 불러온 상태에서 날짜 변경: 새 대진으로 복사할지 원본 날짜를 고칠지 선택 */
  if(t.dataset.cfg==='date'&&draft&&draft.id&&t.value&&t.value!==draft.cfg.date&&S.brackets.some(b=>b.id===draft.id)){
    const v=t.value,old=draft.cfg.date;t.value=old;if(dateAsk)return;dateAsk=true;
    choiceDialog({title:`날짜를 ${fmtD(v)}로 변경`,msg:`${fmtD(old)} 대진 기록을 어떻게 할지 선택`,choices:[
      {key:'new',label:'새 대진으로 복사',sub:`${fmtD(old)} 기록은 그대로, ${fmtD(v)} 새 초안`,cls:'pri'},
      {key:'move',label:'원본 날짜 수정',sub:`${fmtD(old)} 기록을 ${fmtD(v)}로 옮김`,cls:''}]}).then(ch=>{dateAsk=false;
      if(ch){if(ch==='new'){draft.id=null;draft.status='초안'}cfg.date=v;draft.cfg.date=v;saveCfg();saveDraft();toast(ch==='new'?`${fmtD(old)} 기록 유지 · ${fmtD(v)} 새 초안`:`${fmtD(old)} 기록 날짜 ${fmtD(v)}로 변경 · 저장 필요`)}
      render()});
    return}
  if(t.dataset.cfg){if(!cfg.rounds)cfg.rounds=roundsOf(cfg);let v=t.value;if(['mins','rounds','brk'].includes(t.dataset.cfg))v=Number(v)||0;if(t.dataset.cfg==='rounds'){if(!v)return;v=Math.max(1,Math.min(20,v))}cfg[t.dataset.cfg]=v;
    if(['start','mins','rounds','brk'].includes(t.dataset.cfg)){cfg.end=endOf(cfg);const ri=$('#c-rinfo');if(ri)ri.textContent=rinfo(cfg)}saveCfg();
    if(t.dataset.cfg==='rounds'||t.dataset.cfg==='brk'){clearTimeout(window._rT);window._rT=setTimeout(render,250)}
    if(draft&&['title','date','place'].includes(t.dataset.cfg)){draft.cfg[t.dataset.cfg]=v;saveDraft();const st=$('#stage');if(st){st.innerHTML=posterHtml();fitPoster()}}}
  if(t.dataset.court!==undefined&&t.dataset.k==='name'){cfg.courtList[+t.dataset.court].name=t.value;saveCfg();if(draft&&draft.cfg.courtList&&draft.cfg.courtList[+t.dataset.court]){draft.cfg.courtList[+t.dataset.court].name=t.value;saveDraft();const st=$('#stage');if(st)st.innerHTML=posterHtml()}}
  if(t.dataset.plq){plq=t.value;render()}
});
document.addEventListener('change',e=>{
  const t=e.target;
  if(t.dataset.pick!==undefined){const k=t.dataset.pick;cfg.picked=t.checked?[...new Set([...cfg.picked,k])]:cfg.picked.filter(x=>x!==k);saveCfg();render()}
  if(t.dataset.court!==undefined&&t.dataset.k==='pref'){cfg.courtList[+t.dataset.court].pref=t.value;saveCfg();render()}
  if(t.dataset.cfg==='mode'||t.dataset.cfg==='start'||t.dataset.cfg==='end'||t.dataset.cfg==='mins')render();
});
ACT['court-n']=t=>{const v=+t.dataset.v;if(v>0&&cfg.courtList.length<6)cfg.courtList.push({name:cLetter(cfg.courtList.length),pref:''});if(v<0&&cfg.courtList.length>1)cfg.courtList.pop();saveCfg();render()};
ACT['c-rounds']=t=>{if(!cfg.rounds)cfg.rounds=roundsOf(cfg);cfg.rounds=Math.max(1,Math.min(20,roundsOf(cfg)+Number(t.dataset.v)));cfg.end=endOf(cfg);saveCfg();render()};
ACT['reg-defaults']=()=>{delete cfg.eventId;delete cfg.matchId;Object.assign(cfg,{title:REG.title,place:REG.place,start:REG.gameStart,end:REG.end,mins:30,rounds:5,brk:0,courtList:defCourts(),date:cfg.date&&diffDays(cfg.date)>=0&&(parseYmd(cfg.date).getDay()===REG.weekday||mkDates().some(x=>x.d===cfg.date))&&cfg.date>=nextRegNow()?cfg.date:nextRegNow()});saveCfg();render()};
ACT['reg-draw']=t=>{closeDayPop();Object.assign(cfg,{title:REG.title,place:REG.place,start:REG.gameStart,end:REG.end,date:t.dataset.d});saveCfg();location.hash='#draw'};
ACT['pick-all']=()=>{cfg.picked=[...new Set([...cfg.picked,...activeMembers().map(m=>m.id)])];saveCfg();render()};
ACT['pick-none']=()=>{cfg.picked=[];saveCfg();render()};
function recruitText(n){const d=parseYmd(cfg.date);return `[SBPB 게스트 모집]\n${d?`${d.getMonth()+1}/${d.getDate()}(${WD[d.getDay()]})`:''} ${REG.start}~${REG.end} ${cfg.place||REG.place}\n게스트 ${n}명 모집합니다! 🎾\n복식 게임 위주로 진행합니다. 참여 희망 시 댓글 부탁드립니다.`}
function recruitBox(n){return `<details class="recruit" id="recruit"${lsGet('sbpb-recruit-open',false)?' open':''}><summary><span>게스트 모집 문구 미리보기</span><span class="led-tg"><span class="tg-o">펼치기</span><span class="tg-c">접기</span> <i>▾</i></span></summary><pre class="rtext">${h(recruitText(n))}</pre><button class="btn sm" data-act="recruit-copy" data-n="${n}">문구 복사</button></details>`}
document.addEventListener('click',e=>{const d=e.target.closest&&e.target.closest('details');if(d&&!d.open&&!e.target.closest('summary')){e.preventDefault();d.open=true}});
document.addEventListener('toggle',e=>{if(e.target.id==='recruit')lsSet('sbpb-recruit-open',e.target.open)},true);
ACT['recruit-copy']=async t=>{
  const n=+t.dataset.n||1;const txt=recruitText(n);
  try{await navigator.clipboard.writeText(txt);toast('모집 문구 복사 완료')}catch(e){openModal('모집 공지 문구',`<textarea class="in" rows="6" readonly>${h(txt)}</textarea><div class="guide"><span class="g-i" aria-hidden="true">i</span><span class="g-t">문구 길게 눌러 복사</span></div>`,async()=>{})}
};
/* ---- guests ---- */
const nk=s=>{s=String(s||'');return [...s].length>5?[...s].slice(0,5).join('')+'…':s};
// 회원·게스트 표 공통 열 폭 (닉네임·배지가 길어져도 열이 밀리지 않음)
/* 회원 표: 거주 · 직장은 남는 폭을 나눠 쓰고 메모는 좁게 */
const MEM_COLS='<colgroup><col style="width:52px"><col style="width:130px"><col style="width:104px"><col style="width:104px"><col style="width:150px"><col><col><col style="width:136px"><col style="width:120px"><col style="width:180px"></colgroup>';
const PEOPLE_COLS='<colgroup><col style="width:52px"><col style="width:150px"><col style="width:112px"><col style="width:110px"><col style="width:150px"><col style="width:110px"><col style="width:140px"><col style="width:132px"><col></colgroup>';
function guestSection(){
  const q=(mf.q||'').trim();
  const list=S.guests.filter(g=>!q||(g.name||'').includes(q)||(g.nick||'').includes(q)||(g.memo||'').includes(q)).sort((x,y)=>(y.lastDate||'').localeCompare(x.lastDate||'')||(x.name||'').localeCompare(y.name||''));
  const lv=g=>g.level===null||g.level===undefined||g.level===''?stars(null):stars(g.level);
  const invName=g=>g.inviter?h(memberById(g.inviter)?.name||''):'';const exM=g=>g.memberId?'<span class="chip">전 회원</span>':'';
  const inv=g=>[exM(g),invName(g)?invName(g)+' 초대':''].filter(Boolean).join(' ');
  const visit=g=>g.visits?`${g.visits}회 · ${fmtD(g.lastDate)}`:'방문 기록 없음';
  return `<div class="sec-h"><div><h2>게스트 <span class="num muted" style="font-size:15px">${S.guests.length}</span></h2><p class="small muted" style="margin:2px 0 0">게스트 오픈톡방 우선 공지 대상. 대진표 참석자 목록에서 바로 선택 가능</p></div><button class="btn pri" data-act="guest-new" data-ctx="members">게스트 추가</button></div>
  ${S.guests.length?`<div class="tbl-wrap"><table class="tbl mt">${PEOPLE_COLS}<thead><tr><th style="cursor:default">No.</th><th style="cursor:default">이름</th><th style="cursor:default">성별</th><th style="cursor:default">레벨</th><th style="cursor:default">구력</th><th style="cursor:default">초대 회원</th><th style="cursor:default">방문</th><th style="cursor:default">연락 경로</th><th style="cursor:default">메모</th></tr></thead><tbody>
  ${list.map((g,i)=>`<tr data-act="guest-edit" data-id="${g.id}" style="cursor:pointer"><td class="num muted">${i+1}</td><td title="${h(g.name)}${g.nick?` (${h(g.nick)})`:""}"><b>${h(g.name)}</b>${g.nick?` <span class="muted small">(${h(nk(g.nick))})</span>`:''}</td><td class="g-${g.gender}">${g.gender==='M'?'남':'여'}</td><td>${lv(g)}</td><td>${h(g.career||'')}</td><td>${inv(g)}</td><td class="small">${visit(g)}</td><td class="muted">${h(g.contact||'')}</td><td class="muted small" style="max-width:220px;overflow:hidden;text-overflow:ellipsis">${h(g.memo||'')}</td></tr>`).join('')}
  ${!list.length?'<tr><td colspan="9" class="muted" style="text-align:center;padding:20px">조건에 맞는 게스트 없음</td></tr>':''}</tbody></table></div>
  <div class="mcards">${list.map((g,i)=>`<div class="mcard" data-act="guest-edit" data-id="${g.id}"><div class="top1"><div><span class="num muted small" style="margin-right:6px">${i+1}</span><b>${h(g.name)}</b>${g.nick?` <span class="muted small">(${h(nk(g.nick))})</span>`:''} <span class="g-${g.gender} small">${g.gender==='M'?'남':'여'}</span></div>${lv(g)}</div><div class="meta">${g.career?`<span>구력 ${h(g.career)}</span>`:''}${g.memberId?`<span>${exM(g)}</span>`:''}${g.inviter?`<span>${invName(g)} 초대</span>`:''}<span>${visit(g)}</span>${g.contact?`<span>${h(g.contact)}</span>`:''}</div></div>`).join('')||'<div class="empty">조건에 맞는 게스트 없음</div>'}</div>`
  :`<div class="empty"><b>등록된 게스트 없음</b>기존 방문 게스트를 미리 등록하면 대진표 참석자 목록에서 바로 선택 가능</div>`}`;
}
function guestForm(g={},ctx=''){
  return `<div class="grid2"><label class="f">이름<input class="in" name="name" required value="${h(g.name)}"></label>
  <label class="f">닉네임 (선택)<input class="in" name="nick" value="${h(g.nick)}" placeholder="오픈톡방 닉네임"></label></div>
  <div class="grid2"><label class="f">성별<select class="in" name="gender"><option value="M"${g.gender==='M'?' selected':''}>남</option><option value="F"${g.gender==='F'?' selected':''}>여</option></select></label>
  <div class="f">실력 레벨${levelSelect('level',g.id?(g.level??''):'',true)}</div></div>
  <div class="grid2">
<label class="f">초대한 회원<select class="in" name="inviter"><option value="">선택 안 함</option>${activeMembers().map(m=>`<option value="${m.id}"${g.inviter===m.id?' selected':''}>${h(m.name)}</option>`).join('')}</select></label></div>
  <div class="grid2"><label class="f">구력 (선택)<input class="in" name="career" value="${h(g.career)}" placeholder="예: 2년"></label><label class="f">연락 경로 (선택)<input class="in" name="contact" value="${h(g.contact)}" placeholder="예: 오픈채팅, 지인"></label></div>
  <label class="f">메모<textarea class="in" name="memo" placeholder="정회원 가입 의사, 특이사항 등">${h(g.memo)}</textarea></label>
  ${ctx==='members'?'':`<label class="check"><input type="checkbox" name="attend"${g.id?'':' checked'}> 이번 대진표 참석자에 포함</label>`}
  ${g.id?`<div class="convbox"><div><b>정회원 등록</b><span>${g.memberId&&memberById(g.memberId)?'전 회원 기록 복원 후 올해 등록 추가':'회원 명단으로 이동, 올해 등록으로 기록'}</span></div><button type="button" class="btn pri" data-act="g-to-member" data-id="${g.id}">정회원 등록</button></div>${g.memberId?`<div class="convbox"><div><b>전 회원 기록 초기화</b><span>'전 회원' 표시와 예전 회원 기록(등록 연도 등) 삭제. 처음부터 게스트였던 것으로 처리</span></div><button type="button" class="btn danger" data-act="g-clear-member" data-id="${g.id}">초기화</button></div>`:''}`:''}`;
}
const guestFromFd=(fd,old={})=>({...old,name:fd.name.trim(),nick:(fd.nick||'').trim(),gender:fd.gender,level:fd.level===''?null:Number(fd.level),inviter:fd.inviter,career:fd.career.trim(),contact:fd.contact.trim(),memo:fd.memo.trim()});
ACT['guest-new']=t=>{const fill=t.dataset.fill&&pickCtx?{...pickCtx}:null;openModal('게스트 등록',guestForm({},t.dataset.ctx||''),async fd=>{const id=uid();await put('guests',id,{...guestFromFd(fd),createdAt:Date.now(),visits:0});if(fd.attend&&!cfg.picked.includes(id)){cfg.picked.push(id);saveCfg()}
  if(fill&&draft){pickCtx=fill;setTimeout(()=>{if(S.guests.find(g=>g.id===id)||!db)placeInto(id);else{const iv=setInterval(()=>{if(S.guests.find(g=>g.id===id)){clearInterval(iv);pickCtx=fill;placeInto(id)}},200);setTimeout(()=>clearInterval(iv),5000)}},0)}
  render()})};
ACT['guest-edit']=(t,e)=>{e.preventDefault();const g=S.guests.find(x=>x.id===t.dataset.id);if(!g)return;openModal(`게스트 ${g.name}`,guestForm(g,route==='members'?'members':'')+`${g.visits?`<p class="small muted" style="margin:0">방문 ${g.visits}회 · 최근 ${fmtFull(g.lastDate)}</p>`:''}`,async fd=>{await put('guests',g.id,guestFromFd(fd,g));if(fd.attend&&!cfg.picked.includes(g.id)){cfg.picked.push(g.id);saveCfg()}},`<button type="button" class="btn danger" data-act="guest-del" data-id="${g.id}">삭제</button>`)};
ACT['guest-del']=async t=>{const id=t.dataset.id;{const g=S.guests.find(x=>x.id===id);if(!await askDel(g?g.name+' 게스트':'게스트'))return}cfg.picked=cfg.picked.filter(x=>x!==id);saveCfg();del('guests',id);closeModal()};
/* ---- save / confirm / export ---- */
ACT['gen']=()=>{if(draft&&draft.status==='확정'&&!ACT._genOk){ACT._genOk=1;toast('확정된 대진표. 한 번 더 누르면 새 초안 생성');setTimeout(()=>ACT._genOk=0,3000);return}ACT._genOk=0;generate()};
async function saveBracket(){const id=draft.id||uid();draft.id=id;saveDraft();const old=S.brackets.find(x=>x.id===id)||{};await put('brackets',id,{...old,cfg:draft.cfg,players:draft.players,rounds:draft.rounds,status:draft.status,allowBlank:!!draft.allowBlank,createdBy:old.createdBy||myId||null});}
ACT['br-save']=async()=>{try{await saveBracket();toast('대진표 저장 완료');render()}catch(e){}};
document.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.blank&&draft){draft.allowBlank=e.target.checked;saveDraft();render()}});
ACT['br-confirm']=async()=>{
  if(emptyCount()&&!draft.allowBlank){toast('대진표 입력 완료 필요');return}
  draft.status='확정';sel=null;
  try{await saveBracket();
    for(const k of Object.keys(draft.players)){const g=S.guests.find(x=>x.id===k);if(g&&g.lastDate!==draft.cfg.date)await put('guests',g.id,{...g,lastDate:draft.cfg.date,visits:(g.visits||0)+1})}
    toast('확정 완료. 이미지 다운로드 후 카톡방 공지')}catch(e){}
  render()};
ACT['br-unconfirm']=async()=>{draft.status='초안';try{await saveBracket()}catch(e){}render()};
ACT['br-load']=t=>{const b=S.brackets.find(x=>x.id===t.dataset.id);if(!b)return;closeModal();if(route!=='draw')location.hash='#draw';const bc={...b.cfg};if(!bc.courtList){const n=Math.max(...b.rounds.map(R=>R.matches.length));bc.courtList=Array.from({length:n},(_,i)=>({name:cLetter(i),pref:''}))}
  if(!bc.eventId)bc.courtList=bCourts(bc);draft={id:b.id,cfg:bc,players:b.players,rounds:JSON.parse(JSON.stringify(b.rounds)),status:b.status,allowBlank:!!b.allowBlank};
  Object.assign(cfg,{title:bc.title,date:bc.date,place:bc.place,start:bc.start,end:bc.end||cfg.end,mins:bc.mins,rounds:roundsOf(bc),brk:brkOf(bc),courtList:JSON.parse(JSON.stringify(bc.courtList))});saveCfg();saveDraft();sel=null;render();window.scrollTo(0,0)};
/* 대진표 이미지: 브라우저가 배치한 위치(요소 상자)는 그대로 쓰고 글자는 canvas로 직접 그림
   (html2canvas는 아이폰 사파리에서 글자 폭을 잘못 재 겹침 · 띄어쓰기 누락 발생) */
async function domToCanvas(root,scale){
  try{await document.fonts.ready}catch(e){}
  const R0=root.getBoundingClientRect();const W=Math.ceil(R0.width),H=Math.ceil(R0.height);
  const cv=document.createElement('canvas');cv.width=W*scale;cv.height=H*scale;const ctx=cv.getContext('2d');ctx.scale(scale,scale);
  const px=v=>parseFloat(v)||0;const vis=c=>c&&c!=='transparent'&&!/rgba\([^)]*,\s*0\)$/.test(c);
  const rr=(x,y,w,h,r)=>{r=Math.min(r,w/2,h/2);ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()};
  const imgs={};const loadImg=src=>imgs[src]||(imgs[src]=new Promise(res=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>res(null);im.src=src}));
  const walk=async(el,alpha)=>{const cs=getComputedStyle(el);if(cs.display==='none'||cs.visibility==='hidden')return;const op=alpha*(px(cs.opacity)||(cs.opacity==='0'?0:1));
    const b=el.getBoundingClientRect();if(!b.width&&!b.height&&el.children.length===0)return;const x=b.left-R0.left,y=b.top-R0.top;
    ctx.globalAlpha=op;
    if(vis(cs.backgroundColor)){ctx.fillStyle=cs.backgroundColor;rr(x,y,b.width,b.height,px(cs.borderTopLeftRadius));ctx.fill()}
    /* 둥근 모서리 + overflow:hidden (표): 안쪽 칸 배경을 둥근 모양으로 자르고, 테두리는 칸을 다 그린 뒤 맨 위에 그림 */
    const clip=px(cs.borderTopLeftRadius)>2&&(cs.overflow==='hidden'||cs.overflowX==='hidden');
    const drawB=()=>[['Top',x,y,x+b.width,y],['Bottom',x,y+b.height,x+b.width,y+b.height],['Left',x,y,x,y+b.height],['Right',x+b.width,y,x+b.width,y+b.height]].forEach(([sd,x1,y1,x2,y2])=>{const w=px(cs['border'+sd+'Width']);if(!w||cs['border'+sd+'Style']==='none'||!vis(cs['border'+sd+'Color']))return;
      if(px(cs.borderTopLeftRadius)>2&&sd==='Top'&&cs.borderTopWidth===cs.borderLeftWidth){ctx.strokeStyle=cs.borderTopColor;ctx.lineWidth=w;if(cs.borderTopStyle==='dashed')ctx.setLineDash([4,3]);rr(x+w/2,y+w/2,b.width-w,b.height-w,px(cs.borderTopLeftRadius));ctx.stroke();ctx.setLineDash([]);return}
      if(px(cs.borderTopLeftRadius)>2&&cs.borderTopWidth===cs.borderLeftWidth)return;
      ctx.strokeStyle=cs['border'+sd+'Color'];ctx.lineWidth=w;ctx.beginPath();const o=sd==='Top'||sd==='Left'?w/2:-w/2;if(sd==='Top'||sd==='Bottom'){ctx.moveTo(x1,y1+o);ctx.lineTo(x2,y2+o)}else{ctx.moveTo(x1+o,y1);ctx.lineTo(x2+o,y2)}ctx.stroke()});
    if(!clip)drawB();
    if(el.tagName==='IMG'){const im=await loadImg(el.src);if(im)ctx.drawImage(im,x,y,b.width,b.height);return}
    const fstr=`${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;const txtAll=[...el.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim();
    if(txtAll&&document.fonts&&document.fonts.load){try{await document.fonts.load(fstr,txtAll)}catch(e){}}/* 그 글자에 필요한 웹 폰트 조각을 먼저 불러와 canvas도 같은 폰트 사용 */
    ctx.font=fstr;ctx.fillStyle=cs.color;ctx.textBaseline='middle';
    const kids=[...el.childNodes];const L=x+px(cs.paddingLeft)+px(cs.borderLeftWidth),Rr=x+b.width-px(cs.paddingRight)-px(cs.borderRightWidth);
    const elKids=kids.filter(n=>n.nodeType===1);
    const Tp=y+px(cs.paddingTop)+px(cs.borderTopWidth),Bt=y+b.height-px(cs.paddingBottom)-px(cs.borderBottomWidth);const lh=cs.lineHeight==='normal'?px(cs.fontSize)*1.3:px(cs.lineHeight);
    /* 글자를 브라우저가 잡은 자리(slot) 안에 맞춰 그림: 넓으면 가로로 줄이고, 브라우저가 줄바꿈했으면 같은 줄 수로 나눔 (아이폰 canvas 폰트 차이 흡수) */
    const fit=(txt,x0,x1,yc,align)=>{const w=ctx.measureText(txt).width,sw=Math.max(1,x1-x0);const k=w>sw?sw/w:1;/* 넓으면 가로 · 세로 같은 비율로 축소 (글자 모양 유지) */const ww=w*k;const dx=align==='left'?x0:align==='right'?x1-ww:(x0+x1-ww)/2;
      ctx.save();ctx.translate(dx,yc);ctx.scale(k,k);ctx.fillText(txt,0,0);ctx.restore()};
    kids.forEach((n,i)=>{if(n.nodeType!==3)return;const raw=n.textContent.replace(/\s+/g,' ');const t=raw.trim();if(!t)return;
      const prev=kids.slice(0,i).reverse().find(k=>k.nodeType===1&&k.getBoundingClientRect().width);const next=kids.slice(i+1).find(k=>k.nodeType===1&&k.getBoundingClientRect().width);
      const sp=ctx.measureText(' ').width;
      if(prev||next||cs.display==='inline'){/* 인라인 글자: 앞뒤 요소 사이 또는 상자 전체가 글자 자리 */
        let a=prev?prev.getBoundingClientRect().right-R0.left:L,z=next?next.getBoundingClientRect().left-R0.left:Rr;
        if(!prev&&next&&cs.display!=='inline'){const w=ctx.measureText(t).width;a=z-w-(/\s$/.test(raw)?sp:0)}
        if(prev&&!next&&cs.display!=='inline'){const w=ctx.measureText(t).width;z=a+w+(/^\s/.test(raw)?sp:0)}
        if(/^\s/.test(raw))a+=Math.min(sp,(z-a)/3);if(/\s$/.test(raw)&&(z-a)>ctx.measureText(t).width)z-=Math.min(sp,(z-a)/3);
        fit(t,a,z,(Tp+Bt)/2,/\s$/.test(raw)?'left':'center');return}
      const al=cs.textAlign==='center'?'center':cs.textAlign==='right'||cs.textAlign==='end'?'right':'left';
      const nl=Math.max(1,Math.round((Bt-Tp)/lh));
      if(nl===1){fit(t,L,Rr,(Tp+Bt)/2,al);return}
      /* 여러 줄: 공백 · – 뒤에서 나눠 줄마다 폭이 비슷하게 */
      const tok=t.split(/(?<=[\s–\-~,])/);const lines=[];let cur='';const tgt=ctx.measureText(t).width/nl;
      tok.forEach(k=>{if(cur&&ctx.measureText(cur+k).width>tgt*1.15&&lines.length<nl-1){lines.push(cur.trim());cur=k}else cur+=k});lines.push(cur.trim());
      const top=(Tp+Bt)/2-lines.length*lh/2;lines.forEach((ln,li)=>fit(ln,L,Rr,top+lh*(li+.5),al))});
    if(clip){ctx.save();rr(x,y,b.width,b.height,px(cs.borderTopLeftRadius));ctx.clip();for(const k of elKids)await walk(k,op);ctx.restore();ctx.globalAlpha=op;drawB()}
    else for(const k of elKids)await walk(k,op);
  };
  ctx.fillStyle=getComputedStyle(root).backgroundColor||'#FBFBF9';ctx.fillRect(0,0,W,H);
  await walk(root,1);ctx.globalAlpha=1;return cv}
async function exportPoster(el,d){
  /* 화면 확대 · 축소(#view zoom) 상태에서도 같은 배치로: 캡처하는 동안 배율 해제 */
  const zv=$('#view');const z0=zv?zv.style.zoom:'';if(zv&&z0)zv.style.zoom='';try{return await exportPoster0(el,d)}finally{if(zv&&z0){zv.style.zoom=z0;fitPoster()}}}
async function exportPoster0(el,d){
  if(typeof html2canvas!=='function'){toast('이미지 도구 불러오기 실패. 새로고침 후 재시도 필요');return}
  resetScale(el);el.classList.add('exporting');
  try{await document.fonts.ready}catch(e){}
  let canvas;try{canvas=el.classList.contains('poster')?await domToCanvas(el,2):await html2canvas(el,{scale:2,backgroundColor:'#FBFBF9',useCORS:true})}catch(e){el.classList.remove('exporting');toast('이미지 생성 실패. 재시도 필요');return}
  el.classList.remove('exporting');
  const dt=parseYmd(d.cfg.date);const fname=`SBPB_대진표_${dt?`${dt.getMonth()+1}월${dt.getDate()}일`:''}.png`;
  canvas.toBlob(async blob=>{
    if(dl){try{await dl.save({filename:fname,data:blob});toast('이미지 저장 완료');return}catch(e){if(e&&e.code==='declined')return}}
    const url=URL.createObjectURL(blob);
    openModal('대진표 이미지',`<div class="guide"><span class="g-i" aria-hidden="true">i</span><span class="g-t">이미지 길게 눌러 저장</span></div><img class="imgprev" src="${url}" alt="대진표 이미지">`,async()=>{});
  },'image/png');
}
ACT['br-img']=async()=>{
  if(!$('#poster'))return;
  if(emptyCount()&&!draft.allowBlank){toast('대진표 입력 완료 필요');return}
  sel=null;$('#stage').innerHTML=posterHtml();await exportPoster($('#poster'),draft);fitPoster();
};

/* =========================================================
   EVENTS
   ========================================================= */
let memoOpen=lsGet('sbpb-memo-open',false);
document.addEventListener('toggle',e=>{if(e.target.id==='memo-fold'){memoOpen=e.target.open;lsSet('sbpb-memo-open',memoOpen);const s=e.target.querySelector('summary .muted');if(s)s.textContent=memoOpen?'접기':'펼치기'}},true);
function setMemoOpen(v){memoOpen=v;lsSet('sbpb-memo-open',v);const d=$('#memo-fold');if(d)d.open=v;const hd=$('#evdetail .evhead');if(hd){hd.setAttribute('aria-expanded',String(v));hd.title=v?'메모 접기':'메모 펼치기'}}
ACT['memo-toggle']=(t,e)=>{if(e&&e.target.closest('a,button,input,textarea,select'))return;setMemoOpen(!memoOpen)};
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('evhead')){e.preventDefault();setMemoOpen(!memoOpen)}});
let noteView=lsGet('sbpb-note-view','sticky');
ACT['note-more']=t=>{t.classList.toggle('open')};
ACT['note-view']=t=>{noteView=t.dataset.v;lsSet('sbpb-note-view',noteView);render()};
let evSel=null,evFilter='all',evPastMore=false,noteColor='yellow';
function evForm(ev={}){
  return `<label class="f">행사명<input class="in" name="title" required value="${h(ev.title)}" placeholder="예: 2026 송년 내부대회"></label>
  <div class="grid2"><label class="f">종류<select class="in" name="type">${EV_TYPES.map(t=>`<option${ev.type===t?' selected':''}>${t}</option>`).join('')}</select></label>
  <label class="f">진행 상태<select class="in" name="status">${EV_STATUS.map(t=>`<option${ev.status===t?' selected':''}>${t}</option>`).join('')}</select></label></div>
  <div class="grid2"><label class="f">시작일${calField(ev.date,{name:'date',required:true})}</label><label class="f">종료일 (MT 등)${calField(ev.endDate,{name:'endDate'})}</label></div>
  <div class="grid2"><label class="f">시작 시간 (선택)${timeField(ev.startTime,{name:'startTime',title:'시작 시간',clear:true})}</label><label class="f">종료 시간 (선택)${timeField(ev.endTime,{name:'endTime',title:'종료 시간',clear:true})}</label></div>
  <div class="grid2"><label class="f">장소<input class="in" name="place" value="${h(ev.place)}"></label><label class="f">담당 운영진<input class="in" name="owner" list="staffs" value="${h(ev.owner)}"><datalist id="staffs">${S.members.filter(m=>isStaff(m)).map(m=>`<option value="${h(m.name)}">`).join('')}</datalist></label></div>
  <div class="grid2" id="gen-fields"${ev.type==='개인대회'||ev.type==='회의'?' hidden':''}><label class="f">예산 (원)<input class="in" type="number" name="budget" value="${h(ev.budget)}"></label><label class="f">예상 인원<input class="in" type="number" name="headcount" value="${h(ev.headcount)}"></label></div>
  <div class="f" id="conf-fields" data-px="cfx"${ev.type==='개인대회'?' hidden':''}><span>확정 인원 <b class="num" id="cf-n" style="color:var(--court)">${(ev.confirmed||[]).length+(ev.confirmedExtra||[]).length}명</b> <span style="font-weight:500">(참석 확정된 멤버 선택 · + 로 게스트 추가)</span></span><input type="hidden" name="cfx" value="${h(JSON.stringify(ev.confirmedExtra||[]))}"><div class="cbchips cf-chips">${(()=>{const cf=ev.confirmed||[];const list=byName(activeMembers());cf.forEach(id=>{if(!list.some(m=>m.id===id)){const m=memberById(id);if(m)list.push(m)}});return list.map(m=>`<label><input type="checkbox" name="cf_${m.id}"${cf.includes(m.id)?' checked':''}>${h(m.name)}</label>`).join('')})()}${(ev.confirmedExtra||[]).map(cfxChip).join('')}<button type="button" class="cf-add" data-act="cf-add" aria-label="게스트 추가">+</button></div></div>
  <fieldset class="fs" id="tour-fields"${ev.type==='개인대회'?'':' hidden'}><legend>개인 대회 출전 정보</legend>
    <div class="grid2"><label class="f">부문<input class="in" name="division" list="divs" value="${h(ev.division)}" placeholder="예: 신인부, 개나리부"></label>
    <label class="f">종목<select class="in" name="category">${(()=>{const cats=['남자복식','여자복식','혼합복식','남자단식','여자단식','단체전','기타'];if(ev.category&&!cats.includes(ev.category))cats.push(ev.category);return cats.map(c=>`<option${ev.category===c?' selected':''}>${c}</option>`).join('')})()}</select></label></div>
    <div class="grid2"><label class="f">주최<input class="in" name="host" list="hosts" value="${h(ev.host)}" placeholder="예: KATO, 구 협회장배"></label>
    <label class="f">참가 조건<input class="in" name="cond" value="${h(ev.cond)}" placeholder="예: 구력 3년 미만, 비입상자"></label></div>
    <div class="f" style="display:flex;flex-direction:column;gap:6px;font-size:12px;color:var(--muted);font-weight:600">출전 멤버<div class="cbchips">${byName(activeMembers()).map(m=>`<label><input type="checkbox" name="ent_${m.id}" data-ent="${m.id}"${(ev.entrants||[]).includes(m.id)?' checked':''}>${h(m.name)}</label>`).join('')||'<span class="small muted">회원 등록 필요</span>'}</div></div>
    <div class="f" data-px="partners"><span>외부 파트너 (선택 · 멤버가 아닌 파트너)</span><input type="hidden" name="partners" value="${h(JSON.stringify(ptList(ev)))}"><div class="cbchips px-chips">${ptList(ev).map(cfxChip).join('')}<button type="button" class="cf-add px-add" data-act="cf-add" data-title="외부 파트너 추가">+ 게스트 추가</button></div></div>
    <div class="grid2"><label class="f">결과<select class="in" name="result">${RESULTS.map(r=>`<option${(ev.result||'대기')===r?' selected':''}>${r}</option>`).join('')}</select></label>
    <label class="f">결과 메모<input class="in" name="resultNote" value="${h(ev.resultNote)}" placeholder="예: 결승 6:4 승, 본선 2승 1패"></label></div>
    <div class="f" style="display:flex;flex-direction:column;gap:6px;font-size:12px;color:var(--muted);font-weight:600">응원 간 멤버 <span style="font-weight:500">(출전 멤버 제외)</span><div class="cbchips">${byName(activeMembers()).map(m=>{const ent=(ev.entrants||[]).includes(m.id);return `<label${ent?' class="off"':''}><input type="checkbox" name="ch_${m.id}" data-ch="${m.id}"${!ent&&(ev.cheer||[]).includes(m.id)?' checked':''}${ent?' disabled':''}>${h(m.name)}</label>`}).join('')}</div></div>
  </fieldset>
  <label class="f">개요 · 메모<textarea class="in" name="desc" placeholder="상대 클럽, 진행 방식, 회비, 대회 요강 링크 등">${h(ev.desc)}</textarea></label>
  <datalist id="divs">${['신인부','오픈부','개나리부','국화부','베테랑부','챌린저부','지역부','혼합복식부'].map(x=>`<option value="${x}">`).join('')}</datalist>
  <datalist id="hosts">${['KATO','KATA','KTA','구 테니스협회','시 테니스협회','동호회 주최'].map(x=>`<option value="${x}">`).join('')}</datalist>`;
}
const byName=list=>list.slice().sort((x,y)=>(x.name||'').localeCompare(y.name||'','ko'));
document.addEventListener('change',e=>{const id=e.target.dataset&&e.target.dataset.ent;if(!id)return;const ch=document.querySelector(`#mform input[data-ch="${id}"]`);if(!ch)return;ch.disabled=e.target.checked;if(e.target.checked)ch.checked=false;ch.closest('label').classList.toggle('off',e.target.checked)});
const RESULTS=['대기','우승','준우승','3위','4강','8강','16강','32강','본선 진출','예선','기권','주최 측 취소'];
const resultCls=r=>r==='우승'?'win':['준우승','3위','4강'].includes(r)?'podium':'';
document.addEventListener('change',e=>{if(e.target.name==='type'&&e.target.closest('#mform')){const t=e.target.value==='개인대회';const f=$('#tour-fields');if(f)f.hidden=!t;const g=$('#gen-fields');if(g)g.hidden=t||e.target.value==='회의';const cf=$('#conf-fields');if(cf)cf.hidden=t}});
/* confirmed attendees beyond members: registered guests ("g:<id>") or a typed name ("n:<name>") */
const cfxName=x=>x.startsWith('g:')?((S.guests.find(g=>g.id===x.slice(2))||{}).name||'(삭제된 게스트)'):x.slice(2);
const cfxChip=x=>`<span class="cfx" data-x="${h(x)}">${h(cfxName(x))}<i>게스트</i><button type="button" data-act="cf-x-del" aria-label="빼기">×</button></span>`;
function cfCount(){const n=$('#cf-n');if(n)n.textContent=(document.querySelectorAll('#conf-fields input[type=checkbox]:checked').length+document.querySelectorAll('#conf-fields .cfx').length)+'명'}
function pxSync(f){if(!f)return;f.querySelector(`[name=${f.dataset.px}]`).value=JSON.stringify([...f.querySelectorAll('.cfx')].map(e=>e.dataset.x));if(f.id==='conf-fields')cfCount()}
function pxAdd(f,x){if(!f||[...f.querySelectorAll('.cfx')].some(e=>e.dataset.x===x))return;f.querySelector('.cf-add').insertAdjacentHTML('beforebegin',cfxChip(x));pxSync(f)}
/* external partners in a tournament: registered guests or a new name */
/* 출전자 한 줄: 멤버 + 외부 파트너(게스트 표시) */
const entLine=e=>(e.entrants||[]).map(nameOf).map(h).concat(ptNames(e).map(n=>`${h(n)}<i class="gmark">G</i>`)).join(', ');
const ptList=e=>e.partners||(e.partner?['n:'+e.partner]:[]);
const ptNames=e=>ptList(e).map(cfxName);
ACT['cf-x-del']=t=>{const f=t.closest('[data-px]');t.closest('.cfx').remove();pxSync(f)};
ACT['cf-add']=t=>{const f=t.closest('[data-px]');const have=new Set([...f.querySelectorAll('.cfx')].map(e=>e.dataset.x));const title=t.dataset.title||'확정 인원 추가';
  const gl=byName(S.guests.filter(g=>!have.has('g:'+g.id)));
  const ov=document.createElement('div');ov.className='me-ov';ov.id='cfxpick';ov._f=f;
  ov.innerHTML=`<div class="me-box cfx-box" role="dialog" aria-modal="true" aria-label="${h(title)}"><div class="me-bar"><span></span><b>${h(title)}</b><button type="button" class="btn ghost" data-act="cfx-close">닫기</button></div>
    <div class="cfx-new"><input class="in" id="cfx-name" placeholder="게스트 이름 직접 입력" enterkeyhint="done"><button type="button" class="btn pri" data-act="cfx-name-add">추가</button></div>
    <div class="cfx-sec">등록된 게스트 ${gl.length}</div><div class="cfx-list">${gl.length?gl.map(g=>`<button type="button" data-act="cfx-g" data-id="${g.id}"><b>${h(g.name)}</b>${g.nick?` <span class="muted small">(${h(nk(g.nick))})</span>`:''} <span class="g-${g.gender} small">${g.gender==='M'?'남':'여'}</span>${g.inviter?` <span class="muted small">· ${h(memberById(g.inviter)?.name||'')} 초대</span>`:''}</button>`).join(''):'<p class="muted small" style="padding:12px 16px;margin:0">추가할 게스트 없음</p>'}</div></div>`;
  document.body.appendChild(ov)};
ACT['cfx-close']=()=>{const o=$('#cfxpick');if(o)o.remove()};
ACT['cfx-g']=t=>{const o=$('#cfxpick');pxAdd(o&&o._f,'g:'+t.dataset.id);t.remove();toast('추가 완료')};
ACT['cfx-name-add']=()=>{const o=$('#cfxpick');const i=$('#cfx-name');const v=(i.value||'').trim();if(!v){i.focus();return}pxAdd(o&&o._f,'n:'+v);i.value='';toast(`${v} 추가 완료`)};
document.addEventListener('keydown',e=>{if(e.target.id==='cfx-name'&&e.key==='Enter'){e.preventDefault();ACT['cfx-name-add']()}});
document.addEventListener('change',e=>{if(e.target.name&&e.target.name.startsWith('cf_'))cfCount()});
const evFromFd=(fd,old={})=>{
  const o={...old,title:fd.title.trim(),type:fd.type,status:fd.status,date:fd.date,endDate:fd.endDate&&fd.endDate>=fd.date?fd.endDate:'',startTime:fd.startTime||'',endTime:fd.startTime?(fd.endTime||''):'',place:fd.place.trim(),owner:fd.owner.trim(),headcount:fd.headcount,budget:fd.budget,desc:fd.desc.trim()};
  if(fd.type!=='개인대회'){try{o.confirmedExtra=JSON.parse(fd.cfx||'[]')}catch(e){o.confirmedExtra=[]}}
  if(fd.type!=='개인대회')o.confirmed=Object.keys(fd).filter(k=>k.startsWith('cf_')&&fd[k]===true).map(k=>k.slice(3));
  if(fd.type==='개인대회'){const ids=pre=>Object.keys(fd).filter(k=>k.startsWith(pre)&&fd[k]===true).map(k=>k.slice(pre.length));
    Object.assign(o,{division:fd.division.trim(),category:fd.category,host:fd.host.trim(),cond:fd.cond.trim(),entrants:ids('ent_'),partners:(()=>{try{return JSON.parse(fd.partners||'[]')}catch(e){return []}})(),partner:'',result:fd.result,resultNote:fd.resultNote.trim(),cheer:ids('ch_').filter(x=>!ids('ent_').includes(x))})}
  return o};
ACT['ev-new']=t=>{const stay=!!t.dataset.stay;closeDayPop();openModal(t.dataset.type==='개인대회'?'대회 출전 기록':'행사 추가',evForm({date:t.dataset.d||'',status:t.dataset.type==='개인대회'?'확정':'기획중',type:t.dataset.type||''}),async fd=>{const id=uid();await put('events',id,{...evFromFd(fd),createdAt:Date.now()});evSel=id;if(stay){toast('일정 추가 완료');reopenPop()}else location.hash='#events/'+encodeURIComponent(id)})};
ACT['ev-edit']=()=>{const ev=S.events.find(e=>e.id===evSel);if(!ev)return;openModal('행사 수정',evForm(ev),fd=>put('events',ev.id,evFromFd(fd,ev)),`<button type="button" class="btn danger" data-act="ev-del">삭제</button>`)};
ACT['ev-del']=async t=>{const id=evSel;{const ev=S.events.find(x=>x.id===id);const nn=S.notes.filter(n=>n.eventId===id).length;if(!await askDel(ev?ev.title:'행사',nn?`메모 ${nn}개 포함 삭제`:''))return}closeModal();for(const n of S.notes.filter(n=>n.eventId===id))await del('notes',n.id);await del('events',id);evSel=null;if(evRoute)location.hash='#events'};
/* 행사 열기: 휴대폰은 이벤트 페이지 안에서 상세 화면으로 전체 전환 (#events/행사id), PC는 목록 옆 상세 */
ACT['ev-open']=t=>{closeDayPop();const id=t.dataset.id;if(route==='events'&&!evMobile()&&evSel===id&&!t.closest('#daypop')){setMemoOpen(!memoOpen);return}
  if(route==='events'&&!evRoute){evListY=window.scrollY;evFromList=true}else evFromList=false;evSel=id;const h2='#events/'+encodeURIComponent(id);if(location.hash!==h2)location.hash=h2;else render()};
ACT['ev-back']=()=>{if(evFromList){evFromList=false;history.back()}else location.hash='#events'};
ACT['cheer']=async t=>{const ev=S.events.find(e=>e.id===evSel);if(!ev)return;const id=t.dataset.id;const c=new Set(ev.cheer||[]);c.has(id)?c.delete(id):c.add(id);try{await put('events',ev.id,{...ev,cheer:[...c]})}catch(e){}};
const nameOf=id=>memberById(id)?.name||'(삭제된 회원)';
ACT['ev-filter']=t=>{evFilter=t.dataset.v;evPastMore=false;render()};
ACT['ev-past-more']=()=>{evPastMore=true;render()};
ACT['ev-past-less']=()=>{evPastMore=false;render();const b=$('.ev-more');b&&b.scrollIntoView({block:'center'})};
ACT['note-color']=t=>{noteColor=t.dataset.c;document.querySelectorAll('.sw').forEach(s=>s.setAttribute('aria-pressed',s.dataset.c===noteColor))};
ACT['note-add']=async()=>{const ta=$('#note-text');const txt=ta.value.trim();if(!txt){ta.focus();return}const id=uid();try{await put('notes',id,{eventId:evSel,text:txt,color:noteColor,authorId:myId||null,createdAt:Date.now(),rot:(Math.random()*3-1.5).toFixed(1)});ta.value='';lsSet('sbpb-notedraft','')}catch(e){}};
ACT['note-del']=async t=>{if(!await askDel('메모'))return;del('notes',t.dataset.id)};
ACT['note-edit']=t=>{const n=S.notes.find(x=>x.id===t.dataset.id);if(!n)return;openModal('메모 수정',`<label class="f">내용<textarea class="in" name="text" rows="6">${h(n.text)}</textarea></label><label class="f">분류<select class="in" name="color">${Object.entries(NOTE_KIND).map(([c,k])=>`<option value="${c}"${n.color===c?' selected':''}>${k}</option>`).join('')}</select></label>`,fd=>put('notes',n.id,{...n,text:fd.text.trim(),color:fd.color}))};

/* ---------- 행사 대진 (MT · 내부대회): 팀전 · 점수 · 시상 ---------- */
const TEAM_C=['#2F6FBF','#D9480F','#2F9E44','#7048E8'];const TEAM_CN=['파랑','주황','초록','보라'];
const tcol=(ev,i)=>{const t=ev&&ev.teams&&ev.teams[i];return t&&t.color!=null&&TEAM_C[t.color]?TEAM_C[t.color]:TEAM_C[i%4]};
const evOfB=b=>b&&b.cfg&&b.cfg.eventId?S.events.find(e=>e.id===b.cfg.eventId):null;
/* 선수 key → 팀 번호 (행사에 등록된 팀 기준) */
function teamMap(ev){const m={};((ev&&ev.teams)||[]).forEach((t,i)=>(t.members||[]).forEach(k=>m[k]=i));return m}
/* 팀전 집계: 경기 승수 → 동점이면 득실(게임 차) */
function teamTally(ev){const T=(ev&&ev.teams)||[];if(T.length<2)return null;const tm=teamMap(ev);const r=T.map((t,i)=>({i,name:t.name,w:0,l:0,gf:0,ga:0}));let played=0;
  S.brackets.filter(b=>b.cfg&&b.cfg.eventId===ev.id).forEach(b=>(b.rounds||[]).forEach(R=>(R.matches||[]).forEach(m=>{if(!m||!m.sc||m.sc[0]===''||m.sc[1]===''||m.sc[0]==null||m.sc[1]==null)return;
    const ta=tm[(m.a||[]).find(Boolean)],tb=tm[(m.b||[]).find(Boolean)];if(ta==null||tb==null||ta===tb)return;const x=+m.sc[0],y=+m.sc[1];played++;
    r[ta].gf+=x;r[ta].ga+=y;r[tb].gf+=y;r[tb].ga+=x;if(x>y){r[ta].w++;r[tb].l++}else if(y>x){r[tb].w++;r[ta].l++}})));
  const rank=r.slice().sort((p,q)=>q.w-p.w||(q.gf-q.ga)-(p.gf-p.ga));return {rows:r,rank,played}}
const tdot=(ev,k)=>{if(!ev||!k)return '';const i=teamMap(ev)[k];return i==null?'':`<i class="tdot" style="background:${tcol(ev,i)}" title="${h(ev.teams[i].name)}"></i>`};
function evGames(ev){if(ev.type==='개인대회')return '';const bs=S.brackets.filter(b=>b.cfg&&b.cfg.eventId===ev.id).sort((x,y)=>(x.cfg.start||'').localeCompare(y.cfg.start||''));
  /* 기타(회식 · 신년회 등): 기본은 대진 섹션 없이 "+ 대진 · 매치 추가" 버튼만, 누르거나 기록이 있으면 펼침 */
  const hasG=evMatches(ev).length||bs.length||(ev.teams||[]).length||(ev.awards||[]).length;const optional=ev.type==='기타';
  if(optional&&!ev.games&&!hasG)return RO?'':'<div class="eg-off"><button type="button" class="btn sm ghost" data-act="eg-on">+ 대진 · 매치 추가</button></div>';
  const T=ev.teams||[];const tl=teamTally(ev);const aw=ev.awards||[];
  const nMatch=bs.reduce((s,b)=>s+(b.rounds||[]).reduce((t,R)=>t+(R.matches||[]).filter(m=>m&&(m.a||[]).some(Boolean)).length,0),0);
  const res=tl&&bs.length?`<div class="eg-res">${tl.rank.map((x,j)=>`<span class="eg-sc${j===0&&(tl.rank[0].w!==tl.rank[1].w||(tl.rank[0].gf-tl.rank[0].ga)!==(tl.rank[1].gf-tl.rank[1].ga))?' win':''}"><i class="tdot" style="background:${tcol(ev,x.i)}"></i>${h(x.name)} <b class="num">${x.w}승</b> <span class="muted small">${x.l}패 · 득실 ${x.gf-x.ga>0?'+':''}${x.gf-x.ga}</span></span>`).join('')}<span class="small muted">점수 입력 ${tl.played}/${nMatch}경기</span></div>`:'';
  /* 팀 카드: 팀명 · 성적 · 멤버를 한 상자에 */
  const lead=tl&&tl.played&&tl.rank.length>1&&(tl.rank[0].w!==tl.rank[1].w||(tl.rank[0].gf-tl.rank[0].ga)!==(tl.rank[1].gf-tl.rank[1].ga))?tl.rank[0].i:-1;
  const teamsHtml=T.length?`<div class="eg-teams">${T.map((t,i)=>{const x=tl&&tl.rows[i];return `<div class="eg-team${lead===i?' win':''}"><b class="eg-tn"><i class="tdot" style="background:${tcol(ev,i)}"></i>${h(t.name)}</b>${x&&bs.length?`<div class="eg-ts"><b class="num">${x.w}승</b> <span class="muted small">${x.l}패 · 득실 ${x.gf-x.ga>0?'+':''}${x.gf-x.ga}</span></div>`:''}<span class="small muted">${h((t.members||[]).map(k=>keyName(k)).join(', '))}</span></div>`}).join('')}</div>${tl&&bs.length?`<p class="small muted" style="margin:-4px 0 0">점수 입력 ${tl.played}/${nMatch}경기</p>`:''}`:'';
  /* 경기 현황: 타임 · 코트마다 대결과 점수 */
  const nmK=(b,k)=>k?keyName(k,b):'–';
  const games=bs.map(b=>`<div class="eg-games"><div class="eg-h"><h4 class="st-h" style="margin:0">경기 현황 <span class="small muted" style="font-weight:500">${h(b.cfg.title||'')}</span></h4>${RO?'':`<button class="btn sm" data-act="bv-score" data-id="${b.id}">점수 입력</button>`}</div>
    ${(b.rounds||[]).map((R,ri)=>`<div class="eg-rd"><span class="eg-t num">${ri+1}<small>${h((R.time||'').split('–')[0])}</small></span><div class="eg-ms">${(R.matches||[]).map((m,ci)=>{if(!m||!(m.a||[]).some(Boolean))return '';const sc=m.sc&&m.sc[0]!==''&&m.sc[1]!==''&&m.sc[0]!=null;const wa=sc&&+m.sc[0]>+m.sc[1],wb=sc&&+m.sc[1]>+m.sc[0];
      return `<div class="eg-m"><span class="eg-c">${h(((b.cfg.courtList||[])[ci]||{}).name||'')}</span><span class="eg-p${wa?' w':''}">${tdot(ev,m.a.find(Boolean))}<span>${m.a.map(k=>h(nmK(b,k))).join('<br>')}</span></span><span class="eg-s num">${sc?`${m.sc[0]} : ${m.sc[1]}`:'vs'}</span><span class="eg-p r${wb?' w':''}"><span>${m.b.map(k=>h(nmK(b,k))).join('<br>')}</span>${tdot(ev,m.b.find(Boolean))}</span></div>`}).join('')}</div></div>`).join('')}</div>`).join('');
  return `<div class="evgames"><div class="eg-h"><h3>행사 대진 · 결과${optional&&!hasG&&!RO?' <button type="button" class="eg-hide" data-act="eg-off">숨기기</button>':''}</h3>${RO?'':`<div class="row"><button class="btn sm pri" data-act="m-add">매치 추가</button><button class="btn sm" data-act="eg-teams">팀 설정</button><button class="btn sm" data-act="eg-award">시상 추가</button>${evMatches(ev).length>=2?'<button class="btn sm" data-act="mv-all">통합본</button>':''}</div>`}</div>
    ${teamsHtml}${matchesHtml(ev)}
    ${aw.length?`<div class="eg-aw"><h4 class="st-h">시상</h4>${aw.map((x,i)=>`<div class="eg-awr"><b>${h(x.t)}</b><span>${h(x.w)}</span>${RO?'':`<button class="x" data-act="eg-award-del" data-i="${i}" aria-label="시상 삭제">×</button>`}</div>`).join('')}</div>`:''}</div>`}
ACT['eg-on']=async()=>{const ev=curEv();if(!ev)return;const {id,...rest}=ev;await put('events',ev.id,{...rest,games:true});render()};
ACT['eg-off']=async()=>{const ev=curEv();if(!ev)return;const {id,...rest}=ev;await put('events',ev.id,{...rest,games:false});render()};
ACT['eg-award']=()=>{const ev=S.events.find(e=>e.id===evSel);if(!ev)return;
  openModal('시상 추가',`<label class="f">상 이름<input class="in" name="t" required placeholder="예: 우승 팀 · MVP · 발리 대전 우승"></label><label class="f">수상자<input class="in" name="w" required placeholder="예: 사방 · 홍길동"></label>`,async fd=>{if(!fd.t.trim()||!fd.w.trim())return;const {id,...rest}=ev;await put('events',ev.id,{...rest,awards:(ev.awards||[]).concat({t:fd.t.trim(),w:fd.w.trim()})});toast('시상 기록 추가');render()})};
ACT['eg-award-del']=async t=>{const ev=S.events.find(e=>e.id===evSel);if(!ev)return;{const x=(ev.awards||[])[+t.dataset.i];if(!await askDel((x&&x.t?x.t+' ':'')+'시상'))return}const aw=(ev.awards||[]).slice();aw.splice(+t.dataset.i,1);const {id,...rest}=ev;await put('events',ev.id,{...rest,awards:aw});render()};
ACT['eg-teams']=(_t,_e,n)=>{const ev=S.events.find(e=>e.id===evSel);if(!ev)return;const T=(ev.teams&&ev.teams.length?ev.teams:Array.from({length:Math.max(2,+n||2)},(_,i)=>({name:`팀 ${i+1}`,members:[]})));const tm=teamMap({teams:T});
  const ppl=byName(S.members.filter(isCur).map(m=>({key:m.id,name:m.name}))).concat(byName(S.guests.map(g=>({key:g.id,name:g.name,g:true}))).filter(p=>tm[p.key]!=null));
  openModal('팀 설정',`<div class="grid2">${T.map((t,i)=>`<div class="f"><label class="f" style="margin:0">팀 ${i+1} 이름<input class="in" name="tn${i}" value="${h(t.name)}"></label><label class="f" style="margin:6px 0 0">색<select class="in" name="tc${i}">${TEAM_C.map((c,ci)=>`<option value="${ci}"${(t.color!=null?t.color:i)===ci?' selected':''}>${TEAM_CN[ci]}</option>`).join('')}</select></label></div>`).join('')}</div>
    <div class="guide"><span class="g-i" aria-hidden="true">i</span><span class="g-t">이름 눌러 팀 지정 · 다시 눌러 해제</span></div><div class="eg-pick">${ppl.map(p=>`<div class="eg-prow"><span>${h(p.name)}${p.g?' <span class="gmark">G</span>':''}</span><span class="seg">${T.map((t,i)=>`<button type="button" data-act="eg-tpick" data-k="${h(p.key)}" data-i="${i}" class="${tm[p.key]===i?'on':''}">${i+1}</button>`).join('')}</span><input type="hidden" name="tk_${h(p.key)}" value="${tm[p.key]==null?'':tm[p.key]}"></div>`).join('')}</div>`,
    async fd=>{const teams=T.map((t,i)=>({name:(fd['tn'+i]||'').trim()||`팀 ${i+1}`,color:Number(fd['tc'+i]??i),members:[]}));Object.keys(fd).filter(k=>k.startsWith('tk_')&&fd[k]!=='').forEach(k=>teams[+fd[k]].members.push(k.slice(3)));
      const {id,...rest}=ev;await put('events',ev.id,{...rest,teams});toast('팀 저장');render()})};
ACT['eg-tpick']=t=>{const row=t.closest('.eg-prow');const inp=row.querySelector('input');const on=t.classList.contains('on');row.querySelectorAll('button').forEach(b=>b.classList.remove('on'));if(on)inp.value='';else{t.classList.add('on');inp.value=t.dataset.i}};
/* 점수 입력: 대진 보기 창에서 경기마다 게임 점수 */
ACT['bv-score']=t=>{const b=S.brackets.find(x=>x.id===t.dataset.id);if(!b)return;const ev=evOfB(b);const courts=b.cfg.courtList||[];const nm=k=>k?keyName(k,b):'–';
  openModal('점수 입력',`<p class="small muted" style="margin:0 0 8px">게임 점수 입력 · 비워 두면 미입력${ev&&ev.teams?' · 팀 승패와 득실 자동 계산':''}</p><div class="sc-list">${b.rounds.map((R,ri)=>R.matches.map((m,ci)=>m?`<div class="sc-row"><span class="sc-t">${ri+1}타임 · ${h((courts[ci]||{}).name||'코트 '+(ci+1))}</span><span class="sc-p">${tdot(ev,m.a.find(Boolean))}${h(m.a.map(nm).join(' · '))}</span><input class="in num" name="s_${ri}_${ci}_0" inputmode="numeric" value="${m.sc?h(m.sc[0]??''):''}" aria-label="점수"><span class="muted">:</span><input class="in num" name="s_${ri}_${ci}_1" inputmode="numeric" value="${m.sc?h(m.sc[1]??''):''}" aria-label="점수"><span class="sc-p">${tdot(ev,m.b.find(Boolean))}${h(m.b.map(nm).join(' · '))}</span></div>`:'').join('')).join('')}</div>`,
    async fd=>{const rounds=b.rounds.map((R,ri)=>({...R,matches:R.matches.map((m,ci)=>{if(!m)return m;const x=(fd[`s_${ri}_${ci}_0`]||'').trim(),y=(fd[`s_${ri}_${ci}_1`]||'').trim();const o={...m};if(x===''&&y==='')delete o.sc;else o.sc=[x===''?'':+x,y===''?'':+y];return o})}));
      const {id,...rest}=b;await put('brackets',b.id,{...rest,rounds});toast('점수 저장');setTimeout(()=>openBracketView(b.id),50)})};
/* 행사 대진 파일 가져오기: 시간표와 팀 · 대진 */
function eventBracketImport(j){const ev=S.events.find(e=>e.date===j.date&&(!j.eventTitle||e.title.includes(j.eventTitle)))||S.events.find(e=>e.date===j.date);
  if(!ev){toast(`${j.date} 행사를 찾지 못함 · 이벤트에 먼저 등록 필요`);return}
  const ix=nameIndex();const unknown=new Set();const kof=n=>{if(!n)return null;const p=ix[n];if(p)return p.key;unknown.add(n);return 'n:'+n};
  const players={};const reg=n=>{const k=kof(n);if(!k)return null;if(!players[k]){const p=ix[n];players[k]=p?{name:p.name,gender:p.gender,level:p.level,guest:p.guest}:{name:n,gender:'',level:3,guest:true,unreg:true}}return k};
  const rounds=j.rounds.map(R=>({matches:R.matches.map(m=>{const o={a:m.a.map(reg),b:m.b.map(reg)};if(m.t)o.t=m.t;return o}),rest:(R.rest||[]).map(reg).filter(Boolean),...(R.time?{time:R.time}:{})}));
  const teams=(j.teams||[]).map((t,i)=>({name:t.name,color:t.color!=null?t.color:i,members:t.members.map(kof).filter(Boolean)}));
  const body=`<div class="mi-list"><div><b>${h(ev.title)}</b> ${fmtD(ev.date)}</div><div>${h(j.courts.join(' · '))} · ${h(j.start)} 시작 · ${rounds.length}타임 · ${Object.keys(players).length}명</div>${teams.length?`<div>팀: ${teams.map(t=>h(t.name)+' '+t.members.length+'명').join(' · ')}</div>`:''}</div>${unknown.size?`<p class="small" style="margin:8px 0 0">회원 · 게스트 목록에 없는 이름: ${[...unknown].map(h).join(', ')}</p>`:''}`;
  openModal('행사 대진 가져오기',body,async()=>{const bid='ev-'+ev.id+'-'+(j.key||'main');
    await put('brackets',bid,{cfg:{title:j.title||ev.title,date:ev.date,place:ev.place||'',start:j.start,end:j.end||'',mins:j.mins||30,courtList:j.courts.map(n=>({name:n,pref:''})),eventId:ev.id},players,rounds,status:'확정',createdBy:myId||null});
    const {id,...rest}=ev;const upd={...rest};if(teams.length)upd.teams=teams;if(Array.isArray(ev.matches)&&!ev.matches.some(m=>m.bracketId===bid))upd.matches=ev.matches.concat({id:'m-b-'+bid,name:j.title||ev.title,kind:'D',fmt:'rot',bracketId:bid});
    if(upd.teams||upd.matches)await put('events',ev.id,upd);toast('행사 대진 등록');evSel=ev.id;render()})}

/* 점수 파일 가져오기: 날짜의 대진표에서 같은 타임 · 같은 네 명 경기를 찾아 점수만 채움 (편 순서가 반대면 점수도 반대로) */
function scoreImport(j){const bs=S.brackets.filter(b=>b.cfg&&b.cfg.date===j.date&&Array.isArray(b.rounds));
  if(!bs.length){toast(`${j.date} 대진표 없음 · 대진 먼저 등록 필요`);return}
  const nk=(b,k)=>k?String(keyName(k,b)).replace(/\s+/g,''):'';const nn=x=>String(x||'').replace(/\s+/g,'');const sk=a=>a.map(nn).filter(Boolean).sort().join('|');
  const plan=b=>{const out=[],miss=[];j.rounds.forEach((R,ri)=>(R.matches||[]).forEach((m,mi)=>{const BR=(b.rounds[ri]||{}).matches||[];const A=sk(m.a),B=sk(m.b);let hit=null;
      BR.forEach((x,ci)=>{if(hit||!x)return;const xa=sk((x.a||[]).map(k=>nk(b,k))),xb=sk((x.b||[]).map(k=>nk(b,k)));if(xa===A&&xb===B)hit={ci,sc:[+m.sc[0],+m.sc[1]]};else if(xa===B&&xb===A)hit={ci,sc:[+m.sc[1],+m.sc[0]]}});
      if(hit)out.push({ri,...hit});else miss.push(`${ri+1}타임 ${m.a.join('·')} vs ${m.b.join('·')}`)}));return {b,out,miss}};
  const best=bs.map(plan).sort((x,y)=>y.out.length-x.out.length)[0];const total=j.rounds.reduce((n,R)=>n+(R.matches||[]).length,0);
  if(!best.out.length){toast('대진표에서 같은 경기를 찾지 못함');return}
  const had=best.out.filter(o=>{const m=best.b.rounds[o.ri].matches[o.ci];return hasSc(m)&&(+m.sc[0]!==o.sc[0]||+m.sc[1]!==o.sc[1])}).length;
  const body=`<div class="mi-list"><div><b>${h(best.b.cfg.title||'대진표')}</b> ${fmtD(j.date)}</div><div>점수 입력 ${best.out.length}경기 / 파일 ${total}경기${had?` · 기존 점수 변경 ${had}경기`:''}</div></div>${best.miss.length?`<p class="small" style="margin:8px 0 0">대진표에서 찾지 못한 경기 (제외): ${best.miss.map(h).join(', ')}</p>`:''}`;
  openModal('점수 가져오기',body,async()=>{const b=best.b;const rounds=JSON.parse(JSON.stringify(b.rounds));best.out.forEach(o=>{rounds[o.ri].matches[o.ci].sc=o.sc});
    const {id,...rest}=b;await put('brackets',b.id,{...rest,rounds});toast(`점수 ${best.out.length}경기 저장`);setTimeout(()=>openBracketView(b.id),50)})}

/* ---------- 행사 대진 형식: 옵션 조합 (참가 단위 · 진행 방식 · 팀전 · 조) + 수정 가능한 프리셋 ----------
   ev.tourney = {title,fmt:{unit,prog,groups,adv},groups:[{name,teams:[{p:[keys],rank}]}],teams:[...](조 없는 토너먼트),lg:[{g,a,b,sc,w}](리그 경기 · 배열 순서 = 진행 순서),ko:[{stage,a,b,sc,w}]}
   ko의 a/b: 'A1'(A조 1위) · 'T3'(3번 팀) · 'W0'(0번 경기 승자) */
const UNIT_L={rot:'개인 로테이션',pair:'고정 페어',single:'단식'};
const PROG_L={time:'타임표',league:'리그',ko:'토너먼트','league-ko':'리그 → 토너먼트'};
const PRESET_DEF=[{id:'p-reg',name:'정기모임',unit:'rot',prog:'time',teams:0,groups:0,adv:2,order:1},{id:'p-team',name:'팀전 (MT)',unit:'rot',prog:'time',teams:2,groups:0,adv:2,order:2},
  {id:'p-lgko',name:'혼복 대전 (리그 → 토너먼트)',unit:'pair',prog:'league-ko',teams:0,groups:2,adv:2,order:3},{id:'p-single',name:'단식 토너먼트',unit:'single',prog:'ko',teams:0,groups:0,adv:2,order:4}];
function presets(){const over={};(S.presets||[]).forEach(p=>over[p.id]=p);const out=PRESET_DEF.map(p=>over[p.id]?{...p,...over[p.id]}:p);(S.presets||[]).forEach(p=>{if(!PRESET_DEF.some(d=>d.id===p.id))out.push(p)});
  return out.filter(p=>!p.deleted).sort((x,y)=>(x.order||99)-(y.order||99)||x.name.localeCompare(y.name,'ko'))}
const fmtLine=p=>`${UNIT_L[p.unit]} · ${PROG_L[p.prog]}${p.teams>=2?` · ${p.teams}팀 팀전`:''}${p.prog!=='time'&&p.prog!=='ko'&&p.groups?` · ${p.groups}개 조`:''}${p.prog==='league-ko'?` · 조별 ${p.adv}팀 진출`:''}`;
const optSelects=(p,pre='')=>`<div class="grid2"><label class="f">참가 단위<select class="in" name="${pre}unit">${Object.entries(UNIT_L).map(([v,l])=>`<option value="${v}"${p.unit===v?' selected':''}>${l}</option>`).join('')}</select></label>
  <label class="f">진행 방식<select class="in" name="${pre}prog">${Object.entries(PROG_L).map(([v,l])=>`<option value="${v}"${p.prog===v?' selected':''}>${l}</option>`).join('')}</select></label>
  <label class="f">팀전<select class="in" name="${pre}teams">${[0,2,3,4].map(n=>`<option value="${n}"${(+p.teams||0)===n?' selected':''}>${n?n+'팀':'없음'}</option>`).join('')}</select></label>
  <label class="f">조 (리그)<select class="in" name="${pre}groups">${[[0,'없음 · 단일 리그'],[2,'2개 조'],[3,'3개 조'],[4,'4개 조']].map(([n,l])=>`<option value="${n}"${(+p.groups||0)===n?' selected':''}>${l}</option>`).join('')}</select></label>
  <label class="f">조별 본선 진출<select class="in" name="${pre}adv">${[1,2].map(n=>`<option value="${n}"${(+p.adv||2)===n?' selected':''}>${n}팀</option>`).join('')}</select></label></div>`;
const optFrom=(fd,pre='')=>({unit:fd[pre+'unit'],prog:fd[pre+'prog'],teams:+fd[pre+'teams']||0,groups:+fd[pre+'groups']||0,adv:+fd[pre+'adv']||2});

/* 대진표 › 행사 대진: 행사 + 형식(프리셋 또는 직접 조합) */
ACT['ev-draw']=()=>{const evs=S.events.filter(e=>e.type!=='개인대회'&&e.date).sort((x,y)=>Math.abs(diffDays(x.date))-Math.abs(diffDays(y.date))).slice(0,30);
  if(!evs.length){toast('이벤트에 행사를 먼저 등록');return}const PS=presets();const p0=PS[0];
  openModal('행사 대진',`<label class="f">행사<select class="in" name="ev">${evs.map(e=>`<option value="${e.id}"${e.id===cfg.eventId?' selected':''}>${h(fmtD(e.date))} · ${h(e.title)}</option>`).join('')}</select></label>
    <div class="f"><div class="eg-h"><span>형식 (프리셋)</span><button type="button" class="btn sm ghost" data-act="ps-manage">프리셋 관리</button></div><div class="ev-fmt">${PS.map((p,i)=>`<label class="check"><input type="radio" name="preset" value="${p.id}"${i===0?' checked':''}> <span><b>${h(p.name)}</b> <span class="small muted">${h(fmtLine(p))}</span></span></label>`).join('')}</div></div>
    <details class="ps-opt"><summary class="small">옵션 직접 조정</summary>${optSelects(p0,'o_')}</details>`,
    fd=>{const ev=S.events.find(e=>e.id===fd.ev);if(!ev)return;const o=optFrom(fd,'o_');
      if(o.prog==='time'){Object.assign(cfg,{eventId:ev.id,title:ev.title,date:ev.date,place:ev.place||cfg.place});const tm=(ev.teams||[]).flatMap(t=>t.members||[]);const roster=new Set(rosterAll().map(p=>p.key));
        const want=tm.length?tm:(ev.confirmed||[]);if(want.length)cfg.picked=want.filter(k=>roster.has(k));saveCfg();toast(`${ev.title} 행사 대진으로 설정`);render();
        if(o.teams>=2&&(ev.teams||[]).length<2){evSel=ev.id;setTimeout(()=>ACT['eg-teams'](null,null,o.teams),80)}return}
      if(o.unit==='rot'){toast('리그 · 토너먼트는 고정 페어 또는 단식으로');return}
      setTimeout(()=>trBuild(ev,o),60)})};
document.addEventListener('change',e=>{if(e.target.name!=='preset'||!e.target.closest('#mform'))return;const p=presets().find(x=>x.id===e.target.value);if(!p)return;
  const f=e.target.closest('#mform');['unit','prog','teams','groups','adv'].forEach(k=>{const s=f.querySelector(`[name=o_${k}]`);if(s)s.value=String(p[k]??(k==='adv'?2:0))})});
ACT['ev-draw-clear']=()=>{delete cfg.eventId;delete cfg.matchId;saveCfg();render()};
/* 프리셋 관리: 이름 · 옵션 수정, 추가, 삭제 */
ACT['ps-manage']=()=>{const PS=presets();
  openModal('프리셋 관리',`<div class="ps-list">${PS.map(p=>`<div class="ps-row"><div><b>${h(p.name)}</b><div class="small muted">${h(fmtLine(p))}</div></div><div class="row"><button type="button" class="btn sm" data-act="ps-edit" data-id="${p.id}">수정</button><button type="button" class="btn sm ghost" data-act="ps-del" data-id="${p.id}">삭제</button></div></div>`).join('')}</div>
    <button type="button" class="btn" data-act="ps-edit" data-id="" style="margin-top:12px">프리셋 추가</button>`,()=>{})};
ACT['ps-edit']=t=>{const p=presets().find(x=>x.id===t.dataset.id)||{name:'',unit:'pair',prog:'ko',teams:0,groups:0,adv:2};
  openModal(t.dataset.id?'프리셋 수정':'프리셋 추가',`<label class="f">이름<input class="in" name="name" required value="${h(p.name)}" placeholder="예: 송년 단식 토너먼트"></label>${optSelects(p)}`,
    async fd=>{if(!fd.name.trim())return;const id=t.dataset.id||'p-'+uid();await put('presets',id,{...(S.presets||[]).find(x=>x.id===id),name:fd.name.trim(),...optFrom(fd),order:p.order||50,deleted:false});toast('프리셋 저장');setTimeout(()=>ACT['ps-manage'](),60)})};
ACT['ps-del']=async t=>{const id=t.dataset.id;const p=presets().find(x=>x.id===id);if(!p)return;if(!await askDel(p.name+' 프리셋','이미 만든 행사 대진에는 영향 없음'))return;
  if(PRESET_DEF.some(d=>d.id===id))await put('presets',id,{...p,deleted:true});else await del('presets',id);toast('프리셋 삭제');ACT['ps-manage']()};

/* 참가 팀 입력 → 형식대로 조 · 리그 경기 · 본선 생성 */
const KO_STAGE=n=>n===2?'결승':n===4?'4강':n+'강';
function rrPairs(n){const out=[];const ids=[...Array(n).keys()];if(n%2)ids.push(-1);const m=ids.length;for(let r=0;r<m-1;r++){for(let i=0;i<m/2;i++){const x=ids[i],y=ids[m-1-i];if(x>=0&&y>=0)out.push([x,y])}ids.splice(1,0,ids.pop())}return out}
function koFromRefs(refs){const ko=[];let n=refs.length;let cur=refs;while(cur.length>1){const nx=[];for(let i=0;i<cur.length;i+=2){if(cur[i+1]==null){nx.push(cur[i]);continue}ko.push({stage:KO_STAGE(n),a:cur[i],b:cur[i+1],w:null});nx.push('W'+(ko.length-1))}cur=nx;n/=2}return ko}
/* 토너먼트: 매 라운드 남은 인원을 앞에서부터 둘씩 대결, 홀수면 마지막 한 명만 다음 라운드로 (부전승) */
function seedRefs(list){return koFromRefs(list.slice())}
function trBuild(ev,o){const T=ev.tourney;o=o||(T&&T.fmt)||{unit:'pair',prog:'ko',groups:0,adv:2};const lines=T?(T.groups&&T.groups.length?T.groups.flatMap(g=>g.teams):T.teams||[]).map(t=>t.p.map(k=>keyName(k)).join('/')).join('\n'):'';
  const single=o.unit==='single';
  openModal('행사 대진 만들기',`<p class="small muted" style="margin:0 0 8px">${h(ev.title)} · ${h(fmtD(ev.date))} · ${h(UNIT_L[o.unit])} · ${h(PROG_L[o.prog])}</p><label class="f">이름<input class="in" name="title" value="${h(T?T.title:'')}" placeholder="예: 혼복 대전 · 단식 토너먼트"></label>
    <label class="f">참가 ${single?'선수 (한 줄에 한 명)':'페어 (한 줄에 한 팀 · "이름/이름")'}<textarea class="in" name="teams" rows="8" placeholder="${single?'홍길동&#10;김영희':'홍길동/김영희&#10;이철수/박지민'}">${h(lines)}</textarea></label>
    ${o.prog!=='ko'?`<div class="grid2"><label class="f">조<select class="in" name="groups">${[[0,'없음 · 단일 리그'],[2,'2개 조'],[3,'3개 조'],[4,'4개 조']].map(([n,l])=>`<option value="${n}"${(+o.groups||0)===n?' selected':''}>${l}</option>`).join('')}</select></label>${o.prog==='league-ko'?`<label class="f">조별 본선 진출<select class="in" name="adv">${[1,2].map(n=>`<option value="${n}"${(+o.adv||2)===n?' selected':''}>${n}팀</option>`).join('')}</select></label>`:''}</div>
    <label class="f">조 배정<select class="in" name="mix"><option value="order">입력 순서대로</option><option value="rand">무작위</option></select></label>`:''}
    ${T?'<p class="small" style="margin:8px 0 0">저장하면 기존 기록(순위 · 승자 · 점수)을 새로 만든 것으로 바꿈</p>':''}`,
    async fd=>{const ix=nameIndex();const kof=n=>{n=n.trim();const p=ix[n];return p?p.key:'n:'+n};
      let teams=fd.teams.split('\n').map(s=>s.trim()).filter(Boolean).map(s=>({p:(single?[s]:s.split(/\s*[\/&,]\s*/)).filter(Boolean).map(kof),rank:null}));
      if(teams.length<2){toast('참가 2팀 이상 입력');return}
      const tr=trMake(teams,o,{title:fd.title.trim(),groups:fd.groups,adv:fd.adv,mix:fd.mix});
      const {id,...rest}=ev;await put('events',ev.id,{...rest,tourney:tr});evSel=ev.id;toast('행사 대진 만듦 · 이벤트에서 결과 기록');location.hash='#events';render()})}
/* 참가 팀 목록 → 형식대로 조 · 리그 경기 · 본선 */
function trMake(teams,o,x={}){
  const fmt={...o,groups:+(x.groups??o.groups??0),adv:+(x.adv||o.adv||2)};let tr={title:(x.title||'').trim()||PROG_L[o.prog],fmt,groups:[],teams:[],lg:[],ko:[]};
      if(o.prog==='ko'){tr.teams=teams;tr.ko=seedRefs(teams.map((_,i)=>'T'+i))}
      else{if(x.mix==='rand')teams=shuffle(teams);const G=Math.max(1,fmt.groups);const L='ABCD';tr.groups=Array.from({length:G},(_,i)=>({name:G>1?L[i]+'조':'리그',teams:[]}));teams.forEach((t,i)=>tr.groups[i%G].teams.push(t));
        /* 리그 경기: 조마다 풀리그, 조를 번갈아 가며 진행 순서 배치 (현장에서 끌어다 놓아 변경) */
        const per=tr.groups.map((g,gi)=>rrPairs(g.teams.length).map(([a,b])=>({g:gi,a,b,w:null})));const mx=Math.max(...per.map(x=>x.length));for(let i=0;i<mx;i++)per.forEach(x=>{if(x[i])tr.lg.push(x[i])});
        if(o.prog==='league-ko')stage2(tr,advRefs(G,fmt.adv,teams.length))}
  return tr}
/* 조별 진출 ref (시드 순서) */
function advRefs(G,adv,n){if(G===1)return Array.from({length:Math.min(4,n)},(_,i)=>'A'+(i+1));if(G===2)return adv===2?['A1','B2','B1','A2']:['A1','B1'];
  if(G===4)return adv===2?['A1','B2','C1','D2','B1','A2','D1','C2']:['A1','B1','C1','D1'];return adv===2?['A1','B2','C1','A2','B1','C2']:['A1','B1','C1']}
/* 2단계: 진출 수가 2 · 4 · 8이면 토너먼트, 3 · 6이면 결선 리그 (부전승 없음) · 단일 리그는 상위 팀 토너먼트 */
function stage2(tr,refs){const k=refs.length;tr.fl=[];tr.flRefs=[];
  if(tr.groups.length<=1||k===2||k===4||k===8){tr.ko=seedRefs(refs);return}
  tr.ko=[];tr.flRefs=refs.slice();tr.fl=rrPairs(k).map(([a,b])=>({a:refs[a],b:refs[b],w:null}))}
ACT['tr-build']=()=>{const ev=S.events.find(e=>e.id===evSel);if(ev)trBuild(ev)};

/* 순위: 리그 결과(승수 → 득실)가 있으면 자동, 없으면 직접 입력한 순위 */
function grpStand(tr,gi){const g=tr.groups[gi];const st=g.teams.map((t,ti)=>({ti,t,w:0,l:0,gf:0,ga:0,pl:0}));let any=false;
  (tr.lg||[]).forEach(m=>{if(m.g!==gi||!m.w)return;any=true;const A=st[m.a],B=st[m.b];if(!A||!B)return;A.pl++;B.pl++;const sc=m.sc&&m.sc[0]!==''&&m.sc[1]!==''&&m.sc[0]!=null?m.sc:null;
    if(sc){A.gf+=+sc[0];A.ga+=+sc[1];B.gf+=+sc[1];B.ga+=+sc[0]}if(m.w==='a'){A.w++;B.l++}else{B.w++;A.l++}});
  st.forEach(x=>{x.id=x.ti;x.seed=x.ti});
  const out=any?rankRows(st.slice(),(tr.lg||[]).filter(m=>m.g===gi)):st.slice().sort((x,y)=>(x.t.rank||9)-(y.t.rank||9));
  out.forEach((x,i)=>x.rank=any||x.t.rank?i+1:null);return {rows:out,auto:any,done:any&&(tr.lg||[]).every(m=>m.g!==gi||m.w)}}
/* 리그 순위: 승수 → 득실 → 맞대결(동률 팀끼리 경기 승수) → 직접 입력 순위 · 시드 */
function rankRows(rows,ms){const d=r=>r.gf-r.ga;const base=(x,y)=>y.w-x.w||d(y)-d(x);const tail=(x,y)=>((x.t&&x.t.rank)||9)-((y.t&&y.t.rank)||9)||x.seed-y.seed;
  rows.sort((x,y)=>base(x,y)||tail(x,y));let i=0;
  while(i<rows.length){let j=i+1;while(j<rows.length&&!base(rows[i],rows[j]))j++;
    if(j-i>1){const ids=new Set(rows.slice(i,j).map(r=>r.id));const hw={};ms.forEach(m=>{if(!m.w||!ids.has(m.a)||!ids.has(m.b))return;const k=m.w==='a'?m.a:m.b;hw[k]=(hw[k]||0)+1});
      rows.splice(i,j-i,...rows.slice(i,j).sort((x,y)=>(hw[y.id]||0)-(hw[x.id]||0)||tail(x,y)))}i=j}
  return rows}
/* 결선 리그 순위 (조 순위 ref끼리 풀리그) */
function flStand(tr){const refs=tr.flRefs||[];const st=refs.map((r,i)=>({id:r,seed:i,ref:r,t:trTeam(tr,r),w:0,l:0,gf:0,ga:0}));const by={};st.forEach(x=>by[x.id]=x);let any=false;
  (tr.fl||[]).forEach(m=>{if(!m.w)return;const A=by[m.a],B=by[m.b];if(!A||!B)return;any=true;if(hasSc(m)){A.gf+=+m.sc[0];A.ga+=+m.sc[1];B.gf+=+m.sc[1];B.ga+=+m.sc[0]}if(m.w==='a'){A.w++;B.l++}else{B.w++;A.l++}});
  const rows=any?rankRows(st.slice(),tr.fl):st.slice();rows.forEach((x,i)=>x.rank=any?i+1:null);return {rows,auto:any,done:!!(tr.fl||[]).length&&tr.fl.every(m=>m.w)}}
const grpRefLabel=ref=>/^[A-D]\d$/.test(ref||'')?`${ref[0]}조 ${ref.slice(1)}위`:(ref||'미정');
function trTeam(tr,ref){if(!ref)return null;if(ref[0]==='T')return (tr.teams||[])[+ref.slice(1)]||null;if(ref[0]==='W'){const m=tr.ko[+ref.slice(1)];return m&&m.w?trTeam(tr,m.w==='a'?m.a:m.b):null}
  const gi=(tr.groups||[]).findIndex(x=>x.name[0]===ref[0]||(ref[0]==='A'&&x.name==='리그'));if(gi<0)return null;const s=grpStand(tr,gi);if(s.auto&&!s.done)return null;const r=s.rows.find(x=>x.rank===+ref.slice(1));return r?r.t:null}
const trName=t=>t?t.p.map(k=>keyName(k)).join(' / '):'미정';
const hasSc=m=>m.sc&&m.sc[0]!==''&&m.sc[1]!==''&&m.sc[0]!=null&&m.sc[1]!=null;
/* 본선 라운드 이름: 참가 수가 2 · 4 · 8 · 16…이면 8강 · 4강 · 결승, 아니면 1차전 · 2차전 · 결승 (부전승 있음) */
function koRounds(tr){const ko=tr.ko||[];const rd=[];const rof=r=>r&&r[0]==='W'?rd[+r.slice(1)]||0:0;ko.forEach((m,i)=>{rd[i]=1+Math.max(rof(m.a),rof(m.b))});
  const R=Math.max(0,...rd);const ents=new Set();ko.forEach(m=>[m.a,m.b].forEach(r=>{if(r&&r[0]!=='W')ents.add(r)}));const n=ents.size;const pow=n>1&&(n&(n-1))===0;
  const name=r=>r===R?'결승':pow?KO_STAGE(Math.pow(2,R-r+1)):`${r}차전`;return {rd,name:i=>name(rd[i]),R}}
/* 부전승: 라운드 r을 건너뛰는 ref (r+1 경기에 들어가는데 r 경기 출신이 아님) */
function koByes(tr){const K=koRounds(tr);const ko=tr.ko||[];const out={};ko.forEach((m,i)=>['a','b'].forEach(s=>{const ref=m[s];if(!ref)return;const src=ref[0]==='W'?K.rd[+ref.slice(1)]:0;const r=K.rd[i];if(src<r-1)out[r-1]={ref,i,s}}));return out}
function koRefLabel(tr,ref){const t=trTeam(tr,ref);if(t)return trName(t);if(/^[A-D]\d$/.test(ref||''))return grpRefLabel(ref);if(ref&&ref[0]==='W'){const K=koRounds(tr);const i=+ref.slice(1);const same=(tr.ko||[]).map((_,j)=>j).filter(j=>K.rd[j]===K.rd[i]);return `${K.name(i)} ${same.indexOf(i)+1}경기 승자`}return ref||'미정'}
ACT['tr-bye']=t=>{const c=trCtx(t),ev=c.ev;if(!ev||!c.tr)return;const tr=c.tr;const r=+t.dataset.r;const K=koRounds(tr);const by=koByes(tr)[r];if(!by)return;
  const ms=(tr.ko||[]).map((m,i)=>({m,i})).filter(x=>K.rd[x.i]===r);const cands=ms.flatMap(x=>[x.m.a,x.m.b]).concat(by.ref);
  openModal('부전승 지정',`<p class="small muted" style="margin:0 0 8px">${h(K.name(ms[0].i))}을 건너뛰고 바로 다음 라운드로 갈 사람 · 나머지는 순서대로 대결 · 이 라운드부터의 승자 기록은 지워짐</p><div class="ev-fmt">${cands.map((ref,j)=>`<label class="check"><input type="radio" name="bye" value="${j}"${ref===by.ref?' checked':''}> <span>${h(koRefLabel(tr,ref))}</span></label>`).join('')}</div>`,
    async fd=>{const x=cands[+fd.bye];if(x===by.ref)return;const rest=cands.filter((_,j)=>j!==+fd.bye);const t2=JSON.parse(JSON.stringify(tr));
      ms.forEach((o,k)=>{t2.ko[o.i].a=rest[2*k];t2.ko[o.i].b=rest[2*k+1];delete t2.ko[o.i].sc});t2.ko[by.i][by.s]=x;
      t2.ko.forEach((m,i)=>{if(K.rd[i]>=r){m.w=null;if(K.rd[i]>r)delete m.sc}});await saveTr(ev,t2,c.mid);toast('부전승 지정')})};
/* 대진표 나무: 라운드 이름을 경기마다 대신 층마다 왼쪽 칸에 한 번만 (같은 이름의 첫 연결선 높이) */
function bkLabels(root){(root||document).querySelectorAll('.bk-wrap').forEach(w=>{const tree=w.querySelector('.tr-tree.bk'),gut=w.querySelector('.bk-gut');if(!tree||!gut)return;
  const wr=w.getBoundingClientRect();const base=wr.top;const sc=wr.height/(w.offsetHeight||1)||1;const seen={};tree.querySelectorAll('.bk-stem .bk-rn').forEach(el=>{el.classList.add('bk-hide');const t=el.textContent;const r=el.parentElement.getBoundingClientRect();const y=(r.top+r.height/2-base)/sc;if(!(t in seen)||y<seen[t])seen[t]=y});
  gut.innerHTML=Object.entries(seen).map(([t,y])=>`<span class="bk-gl" style="top:${Math.round(y)}px">${h(t)}</span>`).join('')})}
function tourHtml(ev,mm){const tr=mm?mm.tr:ev.tourney;if(!tr)return '';tr.groups=tr.groups||[];tr.lg=tr.lg||[];tr.ko=tr.ko||[];tr.fl=tr.fl||[];
  const fin=tr.ko[tr.ko.length-1];let champ=fin&&fin.w?trTeam(tr,fin.w==='a'?fin.a:fin.b):null;const FS=tr.fl.length?flStand(tr):null;if(FS&&FS.done)champ=FS.rows[0].t;
  if(!tr.ko.length&&tr.groups.length===1&&tr.lg.length&&tr.lg.every(m=>m.w))champ=grpStand(tr,0).rows[0].t;
  const side=(m,i,s,act)=>{const t=act==='tr-win'?trTeam(tr,m[s]):tr.groups[m.g].teams[m[s]];const won=m.w===s;const KRb=act==='tr-win'?koRounds(tr):null;const ref=m[s]||'';const bye=!!KRb&&KRb.rd[i]>1&&(/^[A-DT]/.test(ref)||(ref[0]==='W'&&KRb.rd[+ref.slice(1)]+1<KRb.rd[i]));return `<button type="button" class="tr-side${won?' w':''}${m.w&&!won?' l':''}" ${RO||!t?'disabled':''} data-act="${act}" data-i="${i}" data-s="${s}"><span>${h(trName(t))}${bye?' <span class="tr-bye">부전승</span>':''}</span>${hasSc(m)?`<b class="num">${m.sc[s==='a'?0:1]}</b>`:''}</button>`};
  const KR=koRounds(tr);const cols=[];tr.ko.forEach((m,i)=>{const st=KR.name(i);let c=cols.find(x=>x.r===KR.rd[i]);if(!c){c={r:KR.rd[i],st,ms:[]};cols.push(c)}c.ms.push([m,i])});cols.sort((x,y)=>x.r-y.r);
  const BY=koByes(tr);
  const fromW=r=>r&&r[0]==='W'?+r.slice(1):-1;const nLeaf=i=>{const m=tr.ko[i];return ['a','b'].reduce((n,s)=>{const k=fromW(m[s]);return n+(k>=0?nLeaf(k):1)},0)};
  const box=(m,i,s,leaf)=>{const t=trTeam(tr,m[s]);const won=m.w===s;const nm=t?trName(t):grpRefLabel(m[s]);return `<button type="button" class="tr-side bk-box${leaf?' leaf':''}${won?' w':''}${m.w&&!won?' l':''}${t?'':' tbd'}" ${RO||!t?'disabled':''} data-act="tr-win" data-i="${i}" data-s="${s}"><span>${h(nm)}</span>${hasSc(m)?`<b class="num">${m.sc[s==='a'?0:1]}</b>`:''}</button>`};
  const LW=60;
  const body=i=>{const m=tr.ko[i];return `<div class="bk-n"><div class="bk-stem${m.w?' on':''}"><span class="bk-rn">${h(KR.name(i))}</span></div><div class="bk-kids">${['a','b'].map(s=>{const k=fromW(m[s]);const lv=k>=0?nLeaf(k):1;return `<div class="bk-c${m.w===s?' on':''}" style="flex:${lv} 1 0;min-width:${lv*LW}px"><div class="bk-up"></div>${k<0&&KR.rd[i]>1?`${box(m,i,s,false)}<div class="bk-down on bk-byeln"><span class="bk-rn">부전승</span></div><button type="button" class="tr-side bk-box leaf" disabled><span>${h(trName(trTeam(tr,m[s])))}</span></button>`:box(m,i,s,k<0)}${k>=0?`<div class="bk-down${tr.ko[k].w?' on':''}"></div>${body(k)}`:''}</div>`}).join('')}</div></div>`};
  const byeBtns=RO?'':cols.filter(c=>BY[c.r]).map(c=>`<button type="button" class="tr-byebtn" data-act="tr-bye" data-r="${c.r}">${h(c.st)} 부전승 지정</button>`).join('');
  const ko=tr.ko.length?`<h4 class="tr-sec">본선${byeBtns}</h4><div class="bk-wrap"><div class="bk-gut" aria-hidden="true"></div><div class="tr-tree bk"><div class="bk-root" style="min-width:${nLeaf(tr.ko.length-1)*LW}px"><span class="tr-st bk-champ-st">우승</span><div class="bk-n"><div class="tr-side bk-box bk-champ${champ?' w':''}">${champ?h(trName(champ)):'<span class="muted">미정</span>'}</div></div>${body(tr.ko.length-1)}</div></div></div>`:'';
  const multi=tr.groups.length>1;
  const stand=tr.groups.length?`<div class="tr-groups">${tr.groups.map((g,gi)=>{const s=grpStand(tr,gi);return `<div class="tr-g"><b>${h(g.name)}${s.auto?' <span class="small muted" style="font-weight:500">결과로 자동 계산</span>':''}</b>${s.rows.map(x=>`<div class="tr-gt${x.rank&&(tr.ko.length||tr.fl.length)&&x.rank<=(tr.fmt&&tr.fmt.adv||2)?' adv':''}"><span class="num">${x.rank?x.rank+'위':'–'}</span><span>${h(trName(x.t))}</span>${s.auto?`<span class="num small">${x.w}승 ${x.l}패${x.gf||x.ga?` · ${x.gf-x.ga>0?'+':''}${x.gf-x.ga}`:''}</span>`:''}</div>`).join('')}</div>`}).join('')}</div>`:'';
  const lg=tr.lg.length?`<div class="lg-list" data-lg="1">${tr.lg.map((m,i)=>`<div class="lg-row" data-i="${i}">${RO?'':'<span class="lg-grip" aria-label="순서 바꾸기" title="끌어서 순서 바꾸기">⋮⋮</span>'}<span class="lg-n num">${i+1}</span>${multi?`<span class="lg-g">${h(tr.groups[m.g].name)}</span>`:''}<div class="lg-ms">${side(m,i,'a','lg-win')}${side(m,i,'b','lg-win')}</div></div>`).join('')}</div>`:'';
  /* 결선 리그: 우승 칸 → 결선 리그(순위 · 경기) → 조별 예선 칸, 연결선으로 이어 표시 */
  const flSide=(m,i,s)=>{const t=trTeam(tr,m[s]);const won=m.w===s;return `<button type="button" class="tr-side${won?' w':''}${m.w&&!won?' l':''}${t?'':' tbd'}" ${RO||!t?'disabled':''} data-act="fl-win" data-i="${i}" data-s="${s}"><span>${h(t?trName(t):grpRefLabel(m[s]))}</span>${hasSc(m)?`<b class="num">${m.sc[s==='a'?0:1]}</b>`:''}</button>`};
  const fl=FS?`<h4 class="tr-sec">결선 리그</h4><div class="fl-wrap"><span class="tr-st bk-champ-st">우승</span><div class="tr-side bk-box bk-champ${champ?' w':''}">${champ?h(trName(champ)):'<span class="muted">미정</span>'}</div><div class="fl-stem${champ?' on':''}"></div>
    <div class="fl-box"><div class="fl-tbl">${FS.rows.map(x=>`<div class="fl-tr${FS.done&&x.rank===1?' top':''}"><span class="num">${x.rank?x.rank+'위':'–'}</span><span>${h(x.t?trName(x.t):grpRefLabel(x.ref))}</span><span class="num small">${FS.auto?`${x.w}승 ${x.l}패${x.gf||x.ga?` · ${x.gf-x.ga>0?'+':''}${x.gf-x.ga}`:''}`:''}</span></div>`).join('')}</div>
    <div class="fl-ms">${tr.fl.map((m,i)=>`<div class="lg-row fl-row"><span class="lg-n num">${i+1}</span><div class="lg-ms">${flSide(m,i,'a')}${flSide(m,i,'b')}</div></div>`).join('')}</div></div>
    <div class="fl-stem${tr.groups.every((_,gi)=>grpStand(tr,gi).done)?' on':''}"></div><div class="fl-fork" style="--n:${tr.groups.length}">${tr.groups.map((_,gi)=>`<i class="${grpStand(tr,gi).done?'on':''}"></i>`).join('')}</div>
    <div class="tr-groups fl-groups" style="--n:${tr.groups.length}">${tr.groups.map((g,gi)=>{const s=grpStand(tr,gi);const ad=tr.fmt&&tr.fmt.adv||2;return `<div class="tr-g"><b>${h(g.name)}</b>${s.rows.map(x=>`<div class="tr-gt${x.rank&&x.rank<=ad?' adv':''}"><span class="num">${x.rank?x.rank+'위':'–'}</span><span class="fl-nm">${x.t.p.map(k=>`<span>${h(keyName(k))}</span>`).join('')}</span>${s.auto?`<span class="num fl-rec">${x.w}승 ${x.l}패${x.gf||x.ga?` · ${x.gf-x.ga>0?'+':''}${x.gf-x.ga}`:''}</span>`:''}</div>`).join('')}</div>`}).join('')}</div></div>`:'';
  const tk=mm?(/^(MS|MD)$/.test(mm.kind)?' tk-m':/^(WS|WD)$/.test(mm.kind)?' tk-w':' tk-x'):' tk-x';
  return `<div class="tr${tk}"><div class="eg-h"><h4 class="st-h" style="margin:0">${h(tr.title||'토너먼트')}</h4>${RO?'':'<button class="btn sm" data-act="tr-score">점수 입력</button>'}</div>
    ${tr.fmt&&!mm?`<p class="small muted" style="margin:0">${h(UNIT_L[tr.fmt.unit]||'')} · ${h(PROG_L[tr.fmt.prog]||'')}</p>`:''}
    ${champ?`<div class="tr-champ">우승 <b>${h(trName(champ))}</b></div>`:''}${ko}${fl}
    ${tr.groups.length&&!FS?`<div class="eg-h"><h4 class="tr-sec">${tr.ko.length?'조별 예선':'리그'}</h4>${RO||tr.lg.length?'':'<button class="btn sm" data-act="tr-rank">조 순위 입력</button>'}</div>${stand}`:''}
    ${lg?`<h4 class="tr-sec">${FS?'조별 예선 경기':'리그 경기'}</h4>${RO?'':guide('⋮⋮ 끌어 순서 변경')}${lg}`:''}
    ${RO?'':guide('이긴 팀 눌러 승리 기록 · 다시 눌러 해제')}</div>`}
const saveTr=async(ev,tr,mid)=>{if(mid){await mSave(ev,mid,{tr});return}const {id,...rest}=ev;await put('events',ev.id,{...rest,tourney:tr});render()};
const trCtx=t=>{const ev=curEv();if(!ev)return {};const mid=midOf(t);const m=mid&&mGet(ev,mid);return {ev,mid,tr:m?m.tr:ev.tourney}};
ACT['tr-win']=async t=>{const c=trCtx(t),ev=c.ev;if(!ev||!c.tr)return;const tr=JSON.parse(JSON.stringify(c.tr));const m=tr.ko[+t.dataset.i];m.w=m.w===t.dataset.s?null:t.dataset.s;
  tr.ko.forEach((x,j)=>{if(j>+t.dataset.i&&(x.a==='W'+t.dataset.i||x.b==='W'+t.dataset.i))x.w=null});await saveTr(ev,tr,c.mid)};
ACT['fl-win']=async t=>{const c=trCtx(t),ev=c.ev;if(!ev||!c.tr)return;const tr=JSON.parse(JSON.stringify(c.tr));const m=tr.fl[+t.dataset.i];m.w=m.w===t.dataset.s?null:t.dataset.s;await saveTr(ev,tr,c.mid)};
ACT['lg-win']=async t=>{const c=trCtx(t),ev=c.ev;if(!ev||!c.tr)return;const tr=JSON.parse(JSON.stringify(c.tr));const m=tr.lg[+t.dataset.i];m.w=m.w===t.dataset.s?null:t.dataset.s;await saveTr(ev,tr,c.mid)};
ACT['tr-score']=t=>{const c=trCtx(t),ev=c.ev;if(!ev||!c.tr)return;const tr=c.tr;const lgN=t=>trName(t);
  const row=(key,label,A,B,m)=>`<div class="sc-row"><span class="sc-t">${h(label)}</span><span class="sc-p">${h(A)}</span><input class="in num" name="${key}_0" inputmode="numeric" value="${m.sc?h(m.sc[0]??''):''}" aria-label="점수"><span class="muted">:</span><input class="in num" name="${key}_1" inputmode="numeric" value="${m.sc?h(m.sc[1]??''):''}" aria-label="점수"><span class="sc-p">${h(B)}</span></div>`;
  openModal('점수 입력',`<div class="sc-list">${(tr.lg||[]).map((m,i)=>row('l'+i,`리그 ${i+1}${tr.groups.length>1?' · '+tr.groups[m.g].name:''}`,lgN(tr.groups[m.g].teams[m.a]),lgN(tr.groups[m.g].teams[m.b]),m)).join('')}${(tr.fl||[]).map((m,i)=>row('f'+i,`결선 ${i+1}`,koRefLabel(tr,m.a),koRefLabel(tr,m.b),m)).join('')}${tr.ko.map((m,i)=>row('k'+i,koRounds(tr).name(i),koRefLabel(tr,m.a),koRefLabel(tr,m.b),m)).join('')}</div><p class="small muted" style="margin:8px 0 0">점수를 넣으면 높은 쪽이 승자로 기록 · 비워 두면 기존 승자 유지</p>`,
    async fd=>{const t2=JSON.parse(JSON.stringify(tr));const ap=(m,k)=>{const x=(fd[k+'_0']||'').trim(),y=(fd[k+'_1']||'').trim();if(x===''&&y===''){delete m.sc;return}m.sc=[x===''?'':+x,y===''?'':+y];if(x!==''&&y!==''&&+x!==+y)m.w=+x>+y?'a':'b'};
      (t2.lg||[]).forEach((m,i)=>ap(m,'l'+i));(t2.fl||[]).forEach((m,i)=>ap(m,'f'+i));t2.ko.forEach((m,i)=>ap(m,'k'+i));await saveTr(ev,t2,c.mid);toast('점수 저장')})};
ACT['tr-rank']=t=>{const c=trCtx(t),ev=c.ev;if(!ev||!c.tr)return;const tr=c.tr;
  openModal('조 순위',tr.groups.map((g,gi)=>`<div class="f"><b>${h(g.name)}</b>${g.teams.map((t,ti)=>`<label class="eg-prow"><span>${h(trName(t))}</span><select class="in" name="r_${gi}_${ti}" style="width:96px"><option value="">–</option>${g.teams.map((_,r)=>`<option value="${r+1}"${t.rank===r+1?' selected':''}>${r+1}위</option>`).join('')}</select></label>`).join('')}</div>`).join(''),
    async fd=>{const t2=JSON.parse(JSON.stringify(tr));t2.groups.forEach((g,gi)=>g.teams.forEach((t,ti)=>{const v=fd[`r_${gi}_${ti}`];t.rank=v?+v:null}));await saveTr(ev,t2,c.mid);toast('조 순위 저장')})};
/* 리그 경기 순서: ⋮⋮ 손잡이를 끌어 놓기 (휴대폰 터치 포함) */
document.addEventListener('pointerdown',e=>{const gp=e.target.closest('.lg-grip');if(!gp||RO)return;e.preventDefault();const row=gp.closest('.lg-row'),list=row.parentElement;const ph=row.getBoundingClientRect();row.classList.add('drag');
  try{gp.setPointerCapture(e.pointerId)}catch(_){}
  const move=ev=>{const y=ev.clientY;const rows=[...list.querySelectorAll('.lg-row:not(.drag)')];let before=null;for(const r of rows){const b=r.getBoundingClientRect();if(y<b.top+b.height/2){before=r;break}}if(before!==row.nextSibling)list.insertBefore(row,before)};
  const up=async()=>{document.removeEventListener('pointermove',move);document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',up);row.classList.remove('drag');
    const order=[...list.querySelectorAll('.lg-row')].map(r=>+r.dataset.i);if(order.every((v,i)=>v===i))return;const c=trCtx(row),ev=c.ev;if(!ev||!c.tr)return;
    const tr=JSON.parse(JSON.stringify(c.tr));tr.lg=order.map(i=>tr.lg[i]);await saveTr(ev,tr,c.mid);toast('경기 순서 변경')};
  document.addEventListener('pointermove',move);document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up)});
function tourneyImport(j){const ev=S.events.find(e=>j.eventTitle&&e.title.includes(j.eventTitle)&&(!j.date||e.date===j.date))||(j.date&&S.events.find(e=>e.date===j.date));
  if(!ev){toast(`"${j.eventTitle||j.date}" 행사를 찾지 못함 · 이벤트에 먼저 등록 필요`);return}
  const ix=nameIndex();const unknown=new Set();const kof=n=>{const p=ix[n];if(p)return p.key;unknown.add(n);return 'n:'+n};
  const tr={title:j.title||'토너먼트',groups:j.groups.map(g=>({name:g.name,teams:g.teams.map(t=>({p:t.p.map(kof),rank:t.rank||null}))})),ko:(j.ko||[{stage:'4강',a:'A1',b:'B2'},{stage:'4강',a:'B1',b:'A2'},{stage:'결승',a:'W0',b:'W1'}]).map(m=>({...m,w:m.w||null}))};
  openModal('토너먼트 가져오기',`<div class="mi-list"><div><b>${h(ev.title)}</b> ${fmtD(ev.date)} · ${h(tr.title)}</div>${tr.groups.map(g=>`<div>${h(g.name)}: ${g.teams.map(t=>h(t.p.map(k=>keyName(k)).join('/'))).join(', ')}</div>`).join('')}</div>${unknown.size?`<p class="small" style="margin:8px 0 0">회원 · 게스트 목록에 없는 이름: ${[...unknown].map(h).join(', ')}</p>`:''}`,
    async()=>{const {id,...rest}=ev;const aw=(ev.awards||[]).slice();(j.awards||[]).forEach(x=>{if(!aw.some(y=>y.t===x.t&&y.w===x.w))aw.push({t:x.t,w:x.w})});const mid='m-imp-'+(j.key||(tr.title||'t').replace(/\s+/g,''));const ms=evMatches(ev).filter(m=>m.id!=='m-legacy-t'&&m.id!==mid).concat({id:mid,name:tr.title||'토너먼트',kind:j.kind||'XD',fmt:tr.ko.length?(tr.groups.length?'league-ko':'ko'):'league',groups:tr.groups.length,adv:2,entries:tr.groups.flatMap(g=>g.teams).map(t=>({p:t.p.slice()})),tr});
      await put('events',ev.id,{...rest,matches:ms,tourney:null,awards:aw});evSel=ev.id;toast('토너먼트 등록');render()})}

/* ---------- 이벤트 › 행사 대진 준비: 형식 선택 → 팀 · 페어 설정 → 대진 만들기 ---------- */
/* 참가자: 확정 인원(회원) + 확정 게스트 · 직접 입력 이름 */
/* 페어 목록: Firestore는 배열 안의 배열을 저장 못 하므로 [{p:[a,b]}] 형태로 저장 (예전 [[a,b]]도 읽음) */
const evPairs=ev=>(ev.pairs||[]).map(x=>Array.isArray(x)?x:(x&&x.p)||[]).filter(p=>p.length);
function evPeople(ev){const out=(ev.confirmed||[]).slice();(ev.confirmedExtra||[]).forEach(x=>out.push(x.startsWith('g:')?x.slice(2):x));return [...new Set(out)]}
const pGender=k=>{const m=S.members.find(x=>x.id===k)||S.guests.find(x=>x.id===k);return m?m.gender:''};
ACT['ev-fmt']=()=>{const ev=S.events.find(e=>e.id===evSel);if(!ev)return;const PS=presets();const cur=ev.fmt||PS[0];
  openModal('대회 형식',`<div class="ev-fmt">${PS.map(p=>`<label class="check"><input type="radio" name="preset" value="${p.id}"${(ev.fmt&&ev.fmt.preset===p.id)||(!ev.fmt&&p===PS[0])?' checked':''}> <span><b>${h(p.name)}</b> <span class="small muted">${h(fmtLine(p))}</span></span></label>`).join('')}</div>
    <details class="ps-opt"${ev.fmt&&!ev.fmt.preset?' open':''}><summary class="small">옵션 직접 조정</summary>${optSelects(cur,'o_')}</details><div class="row" style="margin-top:8px"><button type="button" class="btn sm ghost" data-act="ps-manage">프리셋 관리</button></div>`,
    async fd=>{const o=optFrom(fd,'o_');const p=PS.find(x=>x.id===fd.preset);const same=p&&['unit','prog','teams','groups','adv'].every(k=>String(p[k]??(k==='adv'?2:0))===String(o[k]));
      const nf={...o,preset:same?p.id:'',name:same?p.name:'직접 조합'};const tf=ev.tourney&&ev.tourney.fmt;
      const changed=ev.tourney&&(!tf||['unit','prog','groups','adv'].some(k=>String(tf[k]??'')!==String(nf[k]??''))||nf.prog==='time');
      const {id,...rest}=ev;await put('events',ev.id,{...rest,fmt:nf});toast('대회 형식 저장');render();
      if(changed)setTimeout(async()=>{const ch=await choiceDialog({title:'대진도 새 형식으로',msg:`형식이 바뀌어 지금 대진(${ev.tourney.title||''})과 맞지 않음`,choices:[{key:'manual',label:'새 형식으로 직접 입력',sub:'기존 대진의 순위 · 승자 · 점수는 지워짐',cls:'pri'},{key:'go',label:'새 형식으로 자동 생성',sub:'기존 대진의 순위 · 승자 · 점수는 지워짐'},{key:'keep',label:'기존 대진 유지',sub:'형식만 저장'}]});
        const ev2=S.events.find(e=>e.id===ev.id)||{...ev,fmt:nf};if(ch==='go')await evRemake(ev2,true);else if(ch==='manual'){if(nf.prog==='time'){await evRemake(ev2,true);return}trManual(ev2)}},80)})};
/* 형식대로 대진 다시 만들기: 참가자가 모자라면 기존 대진만 지우고 안내 */
async function evRemake(ev,fromFmt){const o=ev.fmt;const {id,...rest}=ev;
  if(o.prog==='time'){await put('events',ev.id,{...rest,tourney:null});toast('타임표 형식 · "대진 만들기"로 대진표 화면에서 생성');render();return}
  const teams=o.unit==='single'?evPeople(ev).map(k=>({p:[k],rank:null})):o.unit==='pair'?evPairs(ev).map(p=>({p:p.slice(),rank:null})):[];
  if(teams.length<2){await put('events',ev.id,{...rest,tourney:null});toast(o.unit==='pair'?'페어 설정 후 "대진 만들기"':o.unit==='single'?'확정 인원 체크 후 "대진 만들기"':'리그 · 토너먼트는 고정 페어 또는 단식');render();return}
  const tr=trMake(teams,o,{title:o.name&&o.name!=='직접 조합'?o.name.replace(/\s*\(.*\)$/,''):PROG_L[o.prog],groups:o.groups,adv:o.adv,mix:'rand'});
  await put('events',ev.id,{...rest,tourney:tr});toast(fromFmt?'새 형식으로 대진 다시 만듦':'대진 만듦');render()}
/* 페어 설정: 확정 인원 버튼을 페어 칸(2칸씩)에 끌어다 놓기 · 누르고 칸 누르기로도 가능 · 무작위(남녀 혼합) */
let PE=null;
function peHtml(){const chip=(k,sel)=>`<button type="button" class="pe-chip g-${pGender(k)||'x'}${PE.sel===k?' on':''}" data-pk="${h(k)}">${h(keyName(k))}</button>`;
  return `<div class="pe-pool" data-pe-pool="1">${PE.pool.length?PE.pool.map(k=>chip(k)).join(''):'<span class="small muted">모든 인원 배치 완료</span>'}</div>
  <div class="pe-slots">${PE.slots.map((s,i)=>`<div class="pe-pair"><span class="pe-n num">${i+1}</span>${[0,1].map(j=>`<div class="pe-cell${s[j]?'':' empty'}" data-pe-cell="${i}_${j}">${s[j]?chip(s[j]):'<span class="muted small">비어 있음</span>'}</div>`).join('')}</div>`).join('')}</div>`}
function peDraw(){const el=$('#pe');if(el)el.innerHTML=peHtml();const c=$('#pe-count');if(c)c.textContent=`${PE.slots.filter(s=>s[0]&&s[1]).length}/${PE.slots.length}팀 완성`}
function peTake(k){PE.pool=PE.pool.filter(x=>x!==k);PE.slots.forEach(s=>{for(let j=0;j<2;j++)if(s[j]===k)s[j]=null})}
function peWhere(k){for(let i=0;i<PE.slots.length;i++)for(let j=0;j<2;j++)if(PE.slots[i][j]===k)return [i,j];return null}
function peDrop(k,target){if(!k)return;if(target==='pool'){peTake(k);PE.pool.push(k);PE.pool=byName(PE.pool.map(x=>({key:x,name:keyName(x)}))).map(x=>x.key)}
  else{const [i,j]=target.split('_').map(Number);const from=peWhere(k);const prev=PE.slots[i][j];if(prev===k)return;peTake(k);
    if(prev){if(from)PE.slots[from[0]][from[1]]=prev;else{PE.slots[i][j]=null;PE.pool.push(prev)}}PE.slots[i][j]=k}
  PE.sel=null;peDraw()}
function openPairEditor(ppl,cur,onSave,mixed){const N=Math.ceil(ppl.length/2);const slots=Array.from({length:N},()=>[null,null]);const used=new Set();
  cur.slice(0,N).forEach((p,i)=>p.forEach((k,j)=>{if(ppl.includes(k)&&j<2&&!used.has(k)){slots[i][j]=k;used.add(k)}}));
  PE={pool:ppl.filter(k=>!used.has(k)),slots,sel:null};
  openModal('페어 설정',`<div class="pe-top"><span class="small muted">대상 ${ppl.length}명 · <b id="pe-count"></b></span><div class="row"><button type="button" class="btn sm" data-act="ev-pairs-rand">무작위${mixed?' (남녀 혼합)':''}</button><button type="button" class="btn sm ghost" data-act="ev-pairs-clear">모두 비우기</button></div></div>
    <div class="guide"><span class="g-i" aria-hidden="true">i</span><span class="g-t">이름 끌어 페어 칸에 놓기 · 빈칸 눌러 선택 · 이름 눌러 빼기</span></div><div id="pe">${peHtml()}</div>`,
    async()=>{const bad=PE.slots.filter(s=>(s[0]?1:0)+(s[1]?1:0)===1);if(bad.length){toast('한 명만 들어간 페어가 있음');throw new Error('keep')}
      await onSave(PE.slots.filter(s=>s[0]&&s[1]).map(s=>[s[0],s[1]]))});
  peDraw()}
ACT['ev-pairs']=()=>{const ev=S.events.find(e=>e.id===evSel);if(!ev)return;const ppl=byName(evPeople(ev).map(k=>({key:k,name:keyName(k)}))).map(x=>x.key);
  if(ppl.length<2){toast('행사 확정 인원 먼저 체크 (수정 › 확정 인원)');return}
  openPairEditor(ppl,evPairs(ev),async pairs=>{const {id,...rest}=ev;await put('events',ev.id,{...rest,pairs:pairs.map(p=>({p}))});toast(`페어 ${pairs.length}팀 저장`);render()},true)};
ACT['ev-pairs-rand']=()=>{const all=PE.pool.concat(PE.slots.flat().filter(Boolean));const M=shuffle(all.filter(k=>pGender(k)==='M')),F=shuffle(all.filter(k=>pGender(k)==='F')),O=all.filter(k=>pGender(k)!=='M'&&pGender(k)!=='F');
  const order=[];while(M.length&&F.length)order.push(M.pop(),F.pop());order.push(...shuffle(M.concat(F,O)));PE.slots=PE.slots.map(()=>[null,null]);PE.pool=[];
  order.forEach((k,i)=>{const s=PE.slots[Math.floor(i/2)];if(s)s[i%2]=k;else PE.pool.push(k)});PE.sel=null;peDraw()};
ACT['ev-pairs-clear']=()=>{PE.pool=byName(PE.pool.concat(PE.slots.flat().filter(Boolean)).map(k=>({key:k,name:keyName(k)}))).map(x=>x.key);PE.slots=PE.slots.map(()=>[null,null]);PE.sel=null;peDraw()};
/* 끌어다 놓기 (터치 · 마우스) + 누르기 선택 */
document.addEventListener('pointerdown',e=>{const c=e.target.closest('.pe-chip');if(!c||!PE||!$('#pe'))return;e.preventDefault();const k=c.dataset.pk;const x0=e.clientX,y0=e.clientY;let ghost=null;
  const target=ev=>{if(ghost)ghost.style.display='none';const el=document.elementFromPoint(ev.clientX,ev.clientY);if(ghost)ghost.style.display='';const cell=el&&el.closest('[data-pe-cell]');if(cell)return cell.dataset.peCell;if(el&&el.closest('[data-pe-pool]'))return 'pool';return null};
  const move=ev=>{if(!ghost&&Math.hypot(ev.clientX-x0,ev.clientY-y0)<6)return;if(!ghost){ghost=c.cloneNode(true);ghost.classList.add('pe-ghost');document.body.appendChild(ghost);c.classList.add('dragging')}
    ghost.style.left=ev.clientX+'px';ghost.style.top=ev.clientY+'px';document.querySelectorAll('.pe-cell.over').forEach(x=>x.classList.remove('over'));const t=target(ev);if(t&&t!=='pool'){const cell=document.querySelector(`[data-pe-cell="${t}"]`);if(cell)cell.classList.add('over')}};
  const up=ev=>{document.removeEventListener('pointermove',move);document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',up);
    if(ghost){const t=target(ev);ghost.remove();c.classList.remove('dragging');if(t)peDrop(k,t);else peDraw();return}
    PE.tapAt=Date.now();const loc=peWhere(k);if(PE.sel&&PE.sel!==k&&loc){peDrop(PE.sel,loc.join('_'));return}if(loc&&!PE.sel){peDrop(k,'pool');return}PE.sel=PE.sel===k?null:k;peDraw()};
  document.addEventListener('pointermove',move);document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up)});
document.addEventListener('click',e=>{if(!PE||!$('#pe'))return;if(PE.tapAt&&Date.now()-PE.tapAt<500&&!e.target.closest('[data-pe-pick]'))return;const dd=e.target.closest('[data-pe-pick]');if(dd){const c=dd.closest('.pe-dd');peDrop(dd.dataset.pePick,c.dataset.cell);return}
  const old=$('.pe-dd');if(old&&!e.target.closest('.pe-dd'))old.remove();if(e.target.closest('.pe-chip'))return;const cell=e.target.closest('[data-pe-cell]');
  if(PE.sel){if(cell){peDrop(PE.sel,cell.dataset.peCell);return}if(e.target.closest('[data-pe-pool]'))peDrop(PE.sel,'pool');return}
  /* 빈 칸 누르기: 아직 배치 안 된 인원 목록에서 선택 */
  if(cell&&cell.classList.contains('empty')){if(!PE.pool.length){toast('남은 인원 없음');return}const box=document.createElement('div');box.className='pe-dd';box.dataset.cell=cell.dataset.peCell;
    box.innerHTML=PE.pool.map(k=>`<button type="button" data-pe-pick="${h(k)}"><i class="pe-g g-${pGender(k)||'x'}"></i>${h(keyName(k))}</button>`).join('');cell.appendChild(box)}});
/* 대진 만들기: 타임표는 대진표 화면으로, 리그 · 토너먼트는 이 행사에 바로 생성 */
ACT['ev-make']=async()=>{const ev=S.events.find(e=>e.id===evSel);if(!ev)return;const o=ev.fmt;if(!o){ACT['ev-fmt']();return}
  if(o.prog==='time'){Object.assign(cfg,{eventId:ev.id,title:ev.title,date:ev.date,place:ev.place||cfg.place});const roster=new Set(rosterAll().map(p=>p.key));const tm=(ev.teams||[]).flatMap(t=>t.members||[]);
    const want=tm.length?tm:evPeople(ev);if(want.length)cfg.picked=want.filter(k=>roster.has(k));saveCfg();location.hash='#draw';toast('대진표 화면에서 생성 · 저장하면 이 행사에 연결');return}
  const ch=await choiceDialog({title:ev.tourney?'대진 다시 만들기':'대진 만들기',msg:ev.tourney?'저장하면 기존 순위 · 승자 · 점수 기록은 지워짐':`${o.unit==='single'?'확정 인원':'등록한 페어'} 기준`,choices:[{key:'manual',label:'직접 입력',sub:o.prog==='ko'?'1라운드 대진 칸에 페어 · 선수 놓기':'조 칸에 페어 · 선수 놓기 (리그 경기는 자동 구성)',cls:'pri'},{key:'auto',label:'자동 생성',sub:'무작위 조 편성 · 시드 배치'}]});
  if(ch==='manual')trManual(ev);else if(ch==='auto')await evRemake(ev,false)};
/* ---------- 행사 대진 직접 입력: 등록한 페어 · 선수를 조 칸 또는 1라운드 대진 칸에 놓기 ----------
   SE={items:[{p:[keys]}],pool:[idx],boxes:[{label,cap,slots:[idx|null]}],sel,mode:'group'|'ko'} */
let SE=null;
const seLabel=i=>trName(SE.items[i]);
function seHtml(){const chip=i=>`<button type="button" class="pe-chip se-chip${SE.sel===i?' on':''}" data-si="${i}">${h(seLabel(i))}</button>`;
  return `<div class="pe-pool" data-se-pool="1">${SE.pool.length?SE.pool.map(chip).join(''):'<span class="small muted">모두 배치 완료</span>'}</div>
  <div class="se-boxes${SE.mode==='ko'?' ko':''}">${SE.boxes.map((b,bi)=>`<div class="se-box"><b class="se-l">${h(b.label)}</b>${b.slots.map((s,j)=>`${SE.mode==='ko'&&j===1?'<span class="se-vs">vs</span>':''}<div class="pe-cell${s==null?' empty':''}" data-se-cell="${bi}_${j}">${s!=null?chip(s):`<span class="muted small">${SE.mode==='ko'?'비어 있음 (부전승)':'비어 있음'}</span>`}</div>`).join('')}</div>`).join('')}</div>`}
function seDraw(){const el=$('#se');if(el)el.innerHTML=seHtml()}
function seWhere(i){for(let b=0;b<SE.boxes.length;b++){const j=SE.boxes[b].slots.indexOf(i);if(j>=0)return [b,j]}return null}
function seDrop(i,t){if(i==null)return;const from=seWhere(i);if(t==='pool'){if(from)SE.boxes[from[0]].slots[from[1]]=null;if(!SE.pool.includes(i))SE.pool.push(i);SE.pool.sort((x,y)=>x-y)}
  else{const [b,j]=t.split('_').map(Number);const prev=SE.boxes[b].slots[j];if(prev===i)return;SE.pool=SE.pool.filter(x=>x!==i);if(from)SE.boxes[from[0]].slots[from[1]]=null;
    if(prev!=null){if(from)SE.boxes[from[0]].slots[from[1]]=prev;else SE.pool.push(prev)}SE.boxes[b].slots[j]=i}SE.sel=null;seDraw()}
function trManual(items,o,save){if(!Array.isArray(items)){const ev=items;o=ev.fmt;items=o.unit==='single'?evPeople(ev).map(k=>({p:[k]})):evPairs(ev).map(p=>({p:p.slice()}));save=async tr=>{const {id,...rest}=ev;await put('events',ev.id,{...rest,tourney:tr});toast('대진 저장');render()}}
  if(items.length<2){toast('2팀 이상 필요');return}
  const n=items.length;let boxes,mode;
  if(o.prog==='ko'){mode='ko';boxes=Array.from({length:Math.ceil(n/2)},(_,i)=>({label:`1차전 ${i+1}경기`,cap:2,slots:[null,null]}))}
  else{mode='group';const G=Math.max(1,+o.groups||0);const cap=Math.ceil(n/G);boxes=Array.from({length:G},(_,i)=>({label:G>1?'ABCD'[i]+'조':'리그',cap,slots:Array(cap).fill(null)}))}
  SE={items,pool:items.map((_,i)=>i),boxes,sel:null,mode};
  openModal('대진 직접 입력',`${guide('이름 끌어 칸에 놓기 · 빈칸 눌러 선택 · 이름 눌러 빼기')}${mode==='group'?'<p class="small muted" style="margin:0 0 8px">리그 경기는 조 안에서 모두 한 번씩 자동 구성</p>':''}<div id="se">${seHtml()}</div>`,
    async()=>{if(SE.pool.length){toast(`배치 안 된 ${SE.pool.length}팀 있음`);throw new Error('keep')}
      const title=o.name&&o.name!=='직접 조합'?o.name.replace(/\s*\(.*\)$/,''):PROG_L[o.prog];let tr;
      if(mode==='ko'){const teams=[];const refs=[];const ko=[];SE.boxes.forEach(b=>{const [x,y]=b.slots;const rx=x!=null?(teams.push({p:SE.items[x].p,rank:null}),'T'+(teams.length-1)):null,ry=y!=null?(teams.push({p:SE.items[y].p,rank:null}),'T'+(teams.length-1)):null;
          if(rx&&ry){ko.push({stage:SE.boxes[0].label.split(' ')[0],a:rx,b:ry,w:null});refs.push('W'+(ko.length-1))}else refs.push(rx||ry)});
        let cur=refs,nn=refs.length;while(cur.length>1){const nx=[];for(let i=0;i<cur.length;i+=2){const A=cur[i],B=cur[i+1];if(A&&B){ko.push({stage:KO_STAGE(nn),a:A,b:B,w:null});nx.push('W'+(ko.length-1))}else nx.push(A||B||null)}cur=nx;nn/=2}
        tr={title,fmt:{...o},groups:[],teams,lg:[],ko}}
      else{const groups=SE.boxes.map(b=>({name:b.label,teams:b.slots.filter(s=>s!=null).map(s=>({p:SE.items[s].p,rank:null}))}));
        tr=trMake([],o,{title});tr.groups=groups;tr.lg=[];const per=groups.map((g,gi)=>rrPairs(g.teams.length).map(([a,b])=>({g:gi,a,b,w:null})));const mx=Math.max(0,...per.map(x=>x.length));for(let i=0;i<mx;i++)per.forEach(x=>{if(x[i])tr.lg.push(x[i])});
        if(o.prog!=='league-ko')tr.ko=[];else stage2(tr,advRefs(groups.length,+o.adv||2,groups[0].teams.length))}
      await save(tr)});SE.sel=null};
document.addEventListener('pointerdown',e=>{const c=e.target.closest('.se-chip');if(!c||!SE||!$('#se'))return;e.preventDefault();const i=+c.dataset.si;const x0=e.clientX,y0=e.clientY;let ghost=null;
  const target=ev=>{if(ghost)ghost.style.display='none';const el=document.elementFromPoint(ev.clientX,ev.clientY);if(ghost)ghost.style.display='';const cell=el&&el.closest('[data-se-cell]');if(cell)return cell.dataset.seCell;if(el&&el.closest('[data-se-pool]'))return 'pool';return null};
  const move=ev=>{if(!ghost&&Math.hypot(ev.clientX-x0,ev.clientY-y0)<6)return;if(!ghost){ghost=c.cloneNode(true);ghost.classList.add('pe-ghost');document.body.appendChild(ghost);c.classList.add('dragging')}
    ghost.style.left=ev.clientX+'px';ghost.style.top=ev.clientY+'px';document.querySelectorAll('.pe-cell.over').forEach(x=>x.classList.remove('over'));const t=target(ev);if(t&&t!=='pool'){const cell=document.querySelector(`[data-se-cell="${t}"]`);if(cell)cell.classList.add('over')}};
  const up=ev=>{document.removeEventListener('pointermove',move);document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',up);
    if(ghost){const t=target(ev);ghost.remove();c.classList.remove('dragging');if(t)seDrop(i,t);else seDraw();return}
    SE.tapAt=Date.now();const loc=seWhere(i);if(SE.sel!=null&&SE.sel!==i&&loc){seDrop(SE.sel,loc.join('_'));return}if(loc&&SE.sel==null){seDrop(i,'pool');return}SE.sel=SE.sel===i?null:i;seDraw()};
  document.addEventListener('pointermove',move);document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up)});
document.addEventListener('click',e=>{if(!SE||!$('#se'))return;if(SE.tapAt&&Date.now()-SE.tapAt<500&&!e.target.closest('[data-se-pick]'))return;const dd=e.target.closest('[data-se-pick]');if(dd){seDrop(+dd.dataset.sePick,dd.closest('.pe-dd').dataset.cell);return}
  const old=$('#se .pe-dd');if(old&&!e.target.closest('.pe-dd'))old.remove();if(e.target.closest('.se-chip'))return;const cell=e.target.closest('[data-se-cell]');
  if(SE.sel!=null){if(cell){seDrop(SE.sel,cell.dataset.seCell);return}if(e.target.closest('[data-se-pool]'))seDrop(SE.sel,'pool');return}
  if(cell&&cell.classList.contains('empty')){if(!SE.pool.length){toast('남은 팀 없음');return}const box=document.createElement('div');box.className='pe-dd';box.dataset.cell=cell.dataset.seCell;
    box.innerHTML=SE.pool.map(i=>`<button type="button" data-se-pick="${i}">${h(seLabel(i))}</button>`).join('');cell.appendChild(box)}});
/* 타임표 행사: 빈 대진표로 시작해 칸마다 직접 넣기 */
ACT['gen-blank']=()=>{const pool=rosterAll().filter(p=>cfg.picked.includes(p.key));if(!pool.length){toast('참석자 먼저 선택');return}
  const P={};pool.forEach(p=>P[p.key]={name:p.name,gender:p.gender,star:Number(p.level)||3,level:p.guest?p.level:tierLv(p.key,p.level),guest:p.guest});const courts=cfg.courtList,R=roundsOf(cfg);
  const rounds=Array.from({length:R},()=>({matches:courts.map(()=>({a:[null,null],b:[null,null]})),rest:[]}));const {picked:_p,...cfgRest}=cfg;
  draft={id:draft&&draft.status!=='확정'?draft.id:null,cfg:JSON.parse(JSON.stringify(cfgRest)),players:P,rounds,status:'초안',allowBlank:true};sel=null;saveDraft();render();toast('빈자리 눌러 인원 배정')};

/* ---------- 행사 매치: 행사 하나에 매치 여러 개 (종목 × 형식) ----------
   ev.matches=[{id,name,kind,fmt,groups,adv,entries:[{p:[keys],rank,rec}],tr,bracketId}]
   kind: MS 남자단식 · WS 여자단식 · S 혼합단식 · MD 남자복식 · WD 여자복식 · XD 혼합복식 · D 자유복식 · EV 이벤트 게임
   fmt: rot 로테이션 타임표 · league 리그 · ko 토너먼트 · league-ko 리그 → 토너먼트 · rank 순위 기록 */
const MK_L={MS:'남자단식',WS:'여자단식',S:'혼합단식',MD:'남자복식',WD:'여자복식',XD:'혼합복식',D:'자유복식',EV:'이벤트 게임'};
const MF_L={rot:'로테이션 타임표',league:'리그',ko:'토너먼트','league-ko':'리그 → 토너먼트',rank:'순위 기록'};
const mSingle=m=>['MS','WS','S','EV'].includes(m.kind);
const mGenderOk=(m,k)=>{const g=pGender(k);return m.kind==='MS'||m.kind==='MD'?g==='M':m.kind==='WS'||m.kind==='WD'?g==='F':true};
/* 예전 구조(ev.tourney · 행사 대진표)는 읽을 때 매치로 보여주고, 처음 저장할 때 ev.matches로 옮김 */
function evMatches(ev){if(Array.isArray(ev.matches))return ev.matches;const out=[];
  if(ev.tourney){const T=ev.tourney;const single=T.fmt&&T.fmt.unit==='single';out.push({id:'m-legacy-t',name:T.title||'토너먼트',kind:single?'S':'XD',fmt:T.ko&&T.ko.length?(T.groups&&T.groups.length?'league-ko':'ko'):'league',
    entries:(T.groups&&T.groups.length?T.groups.flatMap(g=>g.teams):T.teams||[]).map(t=>({p:t.p.slice()})),tr:T})}
  S.brackets.filter(b=>b.cfg&&b.cfg.eventId===ev.id).forEach(b=>out.push({id:'m-b-'+b.id,name:b.cfg.title||ev.title,kind:'D',fmt:'rot',bracketId:b.id}));return out}
const midOf=t=>{const el=t&&t.closest&&t.closest('[data-mid]');return el?el.dataset.mid:null};
const curEv=()=>S.events.find(e=>e.id===evSel);
const mGet=(ev,mid)=>evMatches(ev).find(m=>m.id===mid);
async function mSaveAll(ev,ms){const {id,...rest}=ev;await put('events',ev.id,{...rest,matches:ms,tourney:null});render()}
async function mSave(ev,mid,patch){await mSaveAll(ev,evMatches(ev).map(m=>m.id===mid?{...m,...patch}:m))}
const mBracket=m=>m.fmt==='rot'?(S.brackets.find(b=>b.id===m.bracketId)||S.brackets.find(b=>b.cfg&&b.cfg.matchId===m.id)):null;
const mO=m=>({unit:mSingle(m)?'single':'pair',prog:m.fmt,groups:+m.groups||0,adv:+m.adv||2,name:m.name});
const entName=e=>e.p.map(k=>keyName(k)).join(' / ');
/* 매치 결과: 우승 · 준우승 · 3위 */
function mPodium(ev,m){if(m.fmt==='rank'){const r=(m.entries||[]).filter(e=>e.rank).sort((x,y)=>x.rank-y.rank);return [1,2,3].map(n=>r.filter(e=>e.rank===n).map(entName).join(', ')).map(s=>s||null)}
  if(m.tr){const tr=m.tr;const ko=tr.ko||[];const fin=ko[ko.length-1];if((tr.fl||[]).length){const F=flStand(tr);return F.done?[0,1,2].map(i=>F.rows[i]&&F.rows[i].t?trName(F.rows[i].t):null):[null,null,null]}if(fin&&fin.w){const w=trTeam(tr,fin.w==='a'?fin.a:fin.b),l=trTeam(tr,fin.w==='a'?fin.b:fin.a);return [w&&trName(w),l&&trName(l),null]}
    if(!ko.length&&(tr.groups||[]).length===1&&(tr.lg||[]).length&&tr.lg.every(x=>x.w)){const r=grpStand(tr,0).rows;return [0,1,2].map(i=>r[i]?trName(r[i].t):null)}return [null,null,null]}
  if(m.fmt==='rot'&&(ev.teams||[]).length>=2){const tl=teamTally(ev);if(tl&&tl.played){const [a,b]=tl.rank;if(a.w!==b.w||(a.gf-a.ga)!==(b.gf-b.ga))return [a.name+' 팀',b.name+' 팀',null]}}return [null,null,null]}
const medal=(n,txt)=>`<span class="md md${n}"><b>${n}위</b>${txt?` ${h(txt)}`:''}</span>`;
function matchesHtml(ev){const ms=evMatches(ev);const board=ms.map(m=>({m,p:mPodium(ev,m)})).filter(x=>x.p[0]);
  return `${board.length?`<div class="mboard"><h4 class="st-h" style="margin:0 0 8px">매치별 결과</h4>${board.map(x=>`<div class="mb-row"><b>${h(x.m.name)}</b><div class="mb-p">${x.p.map((t,i)=>t?medal(i+1,t):'').join('')}</div></div>`).join('')}</div>`:''}
    ${ms.length?ms.map(m=>matchCard(ev,m)).join(''):`<p class="small muted" style="margin:0">${RO?'등록된 대진 없음':'매치 없음 · "매치 추가"로 팀전 · 단식 · 복식 · 이벤트 게임 추가'}</p>`}`}
function matchCard(ev,m){const n=(m.entries||[]).length;const unit=m.fmt==='rot'||mSingle(m)?'명':'팀';const b=mBracket(m);
  const acts=RO?'':`<div class="row">${m.fmt!=='rank'?`<button class="btn sm" data-act="m-entries">참가${m.fmt==='rot'||mSingle(m)?'자':' 페어'}</button>`:`<button class="btn sm" data-act="m-entries">참가자</button>`}
    ${m.fmt==='rank'?'<button class="btn sm pri" data-act="m-rank">결과 입력</button>':m.fmt==='rot'?`<button class="btn sm pri" data-act="m-make">${b?'대진 다시 만들기':'대진 만들기'}</button>`:`<button class="btn sm pri" data-act="m-make">${m.tr?'대진 다시 만들기':'대진 만들기'}</button>`}
    <button class="btn sm ghost" data-act="mt-edit">수정</button></div>`;
  let body='';
  if(m.fmt==='rank'){const es=(m.entries||[]).map((e,i)=>({e,i})).sort((x,y)=>(x.e.rank||999)-(y.e.rank||999));
    body=es.length?`<div class="rk-list">${es.map(({e})=>`<div class="rk-row">${e.rank&&e.rank<=3?medal(e.rank,''):`<span class="rk-n num">${e.rank?e.rank+'위':'–'}</span>`}<span class="rk-name">${h(entName(e))}</span>${e.rec?`<span class="small muted">${h(e.rec)}</span>`:''}</div>`).join('')}</div>`:''}
  else if(m.fmt==='rot')body=b?`<div class="list"><div class="li click" data-act="bv-open" data-id="${b.id}"><div class="grow"><div class="ttl">${h(b.cfg.title||m.name)}</div><div class="sub">${h(b.cfg.start||'')}${b.rounds?` · ${b.rounds.length}타임`:''} · ${(b.cfg.courtList||[]).map(c=>h(c.name)).join(' · ')}</div></div><span class="chip">대진 보기</span></div></div>${(ev.teams||[]).length>=2?gamesHtml(ev,b):''}`:'<p class="small muted" style="margin:0">대진 없음 · "대진 만들기"를 누르면 대진표 화면에서 생성 (저장하면 이 매치에 연결)</p>';
  else body=m.tr?tourHtml(ev,m):'<p class="small muted" style="margin:0">대진 없음 · 참가 설정 후 "대진 만들기"</p>';
  const pd=mPodium(ev,m);const op=(lsGet('sbpb-mopen',[])||[]).includes(m.id);
  return `<details class="mcard2" data-mid="${h(m.id)}"${op?' open':''}><summary><div class="mc-h"><b class="mc-t">${h(m.name)}</b><div class="small muted">${h(MK_L[m.kind]||'')} · ${h(MF_L[m.fmt]||'')}${m.fmt==='league-ko'&&m.groups?` · ${m.groups}개 조`:''}${n?` · ${n}${unit}`:''}</div>${pd[0]?`<div class="mb-p">${medal(1,pd[0])}</div>`:''}</div><span class="led-tg"><span class="tg-o">펼치기</span><span class="tg-c">접기</span> <i>▾</i></span></summary><div class="mc-b">${acts}${body}</div></details>`}
document.addEventListener('toggle',e=>{const d=e.target;if(d.classList&&d.classList.contains('mcard2')&&d.open)requestAnimationFrame(()=>bkLabels(d));if(!d.classList||!d.classList.contains('mcard2'))return;const s=new Set(lsGet('sbpb-mopen',[])||[]);if(d.open)s.add(d.dataset.mid);else s.delete(d.dataset.mid);lsSet('sbpb-mopen',[...s])},true);
/* 팀전 경기 현황 (로테이션 대진 하나) */
function gamesHtml(ev,b){const nmK=k=>k?keyName(k,b):'–';
  return `<div class="eg-games"><div class="eg-h"><h4 class="st-h" style="margin:0">경기 현황</h4>${RO?'':`<button class="btn sm" data-act="bv-score" data-id="${b.id}">점수 입력</button>`}</div>
    ${(b.rounds||[]).map((R,ri)=>`<div class="eg-rd"><span class="eg-t num">${ri+1}<small>${h((R.time||'').split('–')[0])}</small></span><div class="eg-ms">${(R.matches||[]).map((m,ci)=>{if(!m||!(m.a||[]).some(Boolean))return '';const sc=m.sc&&m.sc[0]!==''&&m.sc[1]!==''&&m.sc[0]!=null;const wa=sc&&+m.sc[0]>+m.sc[1],wb=sc&&+m.sc[1]>+m.sc[0];
      return `<div class="eg-m"><span class="eg-c">${h(((b.cfg.courtList||[])[ci]||{}).name||'')}</span><span class="eg-p${wa?' w':''}">${tdot(ev,m.a.find(Boolean))}<span>${m.a.map(k=>h(nmK(k))).join('<br>')}</span></span><span class="eg-s num">${sc?`${m.sc[0]} : ${m.sc[1]}`:'vs'}</span><span class="eg-p r${wb?' w':''}"><span>${m.b.map(k=>h(nmK(k))).join('<br>')}</span>${tdot(ev,m.b.find(Boolean))}</span></div>`}).join('')}</div></div>`).join('')}</div>`}
/* 매치 추가 · 수정 */
function matchForm(m){return `<label class="f">이름<input class="in" name="name" value="${h(m.name||'')}" placeholder="비우면 종목 이름 (예: 남자단식)"></label>
  <div class="grid2"><label class="f">종목<select class="in" name="kind">${Object.entries(MK_L).map(([v,l])=>`<option value="${v}"${m.kind===v?' selected':''}>${l}</option>`).join('')}</select></label>
  <label class="f">형식<select class="in" name="fmt">${Object.entries(MF_L).map(([v,l])=>`<option value="${v}"${m.fmt===v?' selected':''}>${l}</option>`).join('')}</select></label>
  <label class="f mf-lg"${m.fmt==='league'||m.fmt==='league-ko'?'':' hidden'}>조 (리그)<select class="in" name="groups">${[[0,'없음 · 단일 리그'],[2,'2개 조'],[3,'3개 조'],[4,'4개 조']].map(([n,l])=>`<option value="${n}"${(+m.groups||0)===n?' selected':''}>${l}</option>`).join('')}</select></label>
  <label class="f mf-ko"${m.fmt==='league-ko'?'':' hidden'}>조별 본선 진출<select class="in" name="adv">${[1,2].map(n=>`<option value="${n}"${(+m.adv||2)===n?' selected':''}>${n}팀</option>`).join('')}</select></label></div>
  <p class="small muted" style="margin:0">로테이션 타임표: 매 타임 페어가 바뀌는 방식(정기모임 · 팀전) · 순위 기록: 이벤트 게임처럼 참가자 순위 · 기록만 남김 · 참가자 목록은 종목 성별에 맞춰 표시</p>`}
document.addEventListener('change',e=>{if(e.target.name!=='fmt'&&e.target.name!=='kind'||!e.target.closest('#mform'))return;const f=e.target.closest('#mform');const v=(f.querySelector('[name=fmt]')||{}).value;const lg=f.querySelector('.mf-lg'),ko=f.querySelector('.mf-ko');if(lg)lg.hidden=!(v==='league'||v==='league-ko');if(ko)ko.hidden=v!=='league-ko'});
const mFromFd=fd=>({name:(fd.name||'').trim()||MK_L[fd.kind],kind:fd.kind,fmt:fd.fmt,groups:+fd.groups||0,adv:+fd.adv||2});
ACT['m-add']=()=>{const ev=curEv();if(!ev)return;openModal('매치 추가',matchForm({kind:'XD',fmt:'league-ko',groups:2,adv:2}),async fd=>{const m={id:'m-'+uid(),...mFromFd(fd),entries:[]};if(m.kind==='EV'&&fd.fmt==='rot')m.fmt='rank';
  await mSaveAll(ev,evMatches(ev).concat(m));toast(`${m.name} 추가`)})};
document.addEventListener('change',e=>{if(e.target.name!=='kind'||!e.target.closest('#mform'))return;const f=e.target.closest('#mform');const fmt=f.querySelector('[name=fmt]');if(fmt&&e.target.value==='EV')fmt.value='rank'});
ACT['mt-edit']=t=>{const ev=curEv(),mid=midOf(t);const m=ev&&mGet(ev,mid);if(!m)return;
  openModal('매치 수정',matchForm(m),async fd=>{const p=mFromFd(fd);const changed=p.kind!==m.kind||p.fmt!==m.fmt||p.groups!==(+m.groups||0)||p.adv!==(+m.adv||2);
    const patch={...p};if(changed){if(m.tr)patch.tr=null;if(mSingle(p)!==mSingle(m)||(p.fmt==='rot')!==(m.fmt==='rot'))patch.entries=[]}
    await mSave(ev,mid,patch);toast(changed&&m.tr?'형식이 바뀌어 대진 초기화 · "대진 만들기"로 다시 생성':'매치 수정')},`<button type="button" class="btn danger" data-act="mt-del" data-mid="${h(mid)}">삭제</button>`)};
ACT['mt-del']=async t=>{const ev=curEv();if(!ev)return;const mm=evMatches(ev).find(m=>m.id===t.dataset.mid);if(!await askDel(mm?mm.name:'매치','대진 · 결과 포함 삭제'))return;closeModal();await mSaveAll(ev,evMatches(ev).filter(m=>m.id!==t.dataset.mid));toast('매치 삭제')};
/* 참가 설정: 단식 · 로테이션 · 이벤트 게임은 사람 고르기, 복식은 페어 칸에 배치 */
function mPeople(ev,m){let ppl=evPeople(ev);if(!ppl.length)ppl=activeMembers().map(x=>x.id);return byName(ppl.filter(k=>mGenderOk(m,k)).map(k=>({key:k,name:keyName(k)}))).map(x=>x.key)}
ACT['m-entries']=t=>{const ev=curEv(),mid=midOf(t);const m=ev&&mGet(ev,mid);if(!m)return;const ppl=mPeople(ev,m);
  if(m.fmt==='rot'||mSingle(m)){const on=new Set((m.entries||[]).flatMap(e=>e.p));
    openModal(`${m.name} 참가자`,`<p class="small muted" style="margin:0 0 8px">${evPeople(ev).length?'행사 확정 인원':'활동 회원'} 중 선택${m.kind==='MS'||m.kind==='MD'?' · 남자만':m.kind==='WS'||m.kind==='WD'?' · 여자만':''}</p><div class="row" style="margin-bottom:8px"><button type="button" class="btn sm" data-act="m-pick-all">모두 선택</button><button type="button" class="btn sm ghost" data-act="m-pick-none">모두 해제</button></div>
      <div class="toggle m-pick">${ppl.map(k=>`<button type="button" data-act="m-pick" data-k="${h(k)}" aria-pressed="${on.has(k)}"><i class="pe-g g-${pGender(k)||'x'}"></i>${h(keyName(k))}</button>`).join('')}</div>`,
      async()=>{const ks=[...document.querySelectorAll('#mform .m-pick [aria-pressed="true"]')].map(b=>b.dataset.k);const old={};(m.entries||[]).forEach(e=>{if(e.p.length===1)old[e.p[0]]=e});
        await mSave(ev,mid,{entries:ks.map(k=>({p:[k],...(old[k]&&old[k].rank?{rank:old[k].rank}:{}),...(old[k]&&old[k].rec?{rec:old[k].rec}:{})}))});toast(`참가 ${ks.length}명 저장`)});return}
  if(ppl.length<2){toast('행사 확정 인원 먼저 체크 (수정 › 확정 인원)');return}
  openPairEditor(ppl,(m.entries||[]).map(e=>e.p),async pairs=>{await mSave(ev,mid,{entries:pairs.map(p=>({p}))});toast(`페어 ${pairs.length}팀 저장`)},m.kind==='XD')};
ACT['m-pick']=t=>t.setAttribute('aria-pressed',String(t.getAttribute('aria-pressed')!=='true'));
ACT['m-pick-all']=()=>document.querySelectorAll('#mform .m-pick button').forEach(b=>b.setAttribute('aria-pressed','true'));
ACT['m-pick-none']=()=>document.querySelectorAll('#mform .m-pick button').forEach(b=>b.setAttribute('aria-pressed','false'));
/* 대진 만들기 */
ACT['m-make']=async t=>{const ev=curEv(),mid=midOf(t);let m=ev&&mGet(ev,mid);if(!m)return;
  if(!Array.isArray(ev.matches)){await mSaveAll(ev,evMatches(ev));}
  if(m.fmt==='rot'){Object.assign(cfg,{eventId:ev.id,matchId:m.id,title:`${ev.title} ${m.name}`.trim(),date:ev.date,place:ev.place||cfg.place});const roster=new Set(rosterAll().map(p=>p.key));
    const want=(m.entries||[]).flatMap(e=>e.p);const tm=(ev.teams||[]).flatMap(t=>t.members||[]);const pick=(want.length?want:tm.length?tm:evPeople(ev)).filter(k=>roster.has(k));if(pick.length)cfg.picked=pick;
    saveCfg();location.hash='#draw';toast('대진표 화면에서 생성 · 저장하면 이 매치에 연결');return}
  const items=(m.entries||[]).map(e=>({p:e.p.slice()}));if(items.length<2){toast(mSingle(m)?'참가자 2명 이상 선택 필요':'페어 2팀 이상 설정 필요');return}
  const n=items.length;const recs=trRecs(n,m);const cur=recs.findIndex(r=>r.cur);
  openModal(m.tr?'대진 다시 만들기':'대진 만들기',`<p class="small muted" style="margin:0 0 8px">${h(m.name)} · ${n}팀</p>
    <div class="f"><b>구성</b><div class="ev-fmt">${recs.map((r,i)=>`<label class="check"><input type="radio" name="rc" value="${i}"${i===(cur>=0?cur:0)?' checked':''}> <span><b>${h(r.label)}</b>${r.rec?' <span class="rec-tag">추천</span>':''}<span class="small muted rec-sub">총 ${r.games}경기 · ${h(durTxt(r.games))}</span></span></label>`).join('')}</div>
      <p class="small muted" style="margin:4px 0 0">시간: 경기당 30분 · 코트 2면 기준 · 리그 동률은 승수 → 득실 → 맞대결 순</p></div>
    <div class="f"><b>만드는 방법</b><div class="ev-fmt"><label class="check"><input type="radio" name="how" value="manual" checked> <span><b>직접 입력</b> <span class="small muted">조 · 1라운드 칸에 놓기</span></span></label><label class="check"><input type="radio" name="how" value="auto"> <span><b>자동 생성</b> <span class="small muted">무작위 조 편성 · 시드 배치</span></span></label></div></div>
    ${m.tr?'<p class="small" style="margin:8px 0 0">저장하면 기존 순위 · 승자 · 점수 기록은 지워짐</p>':''}`,
    async fd=>{const r=recs[+fd.rc]||recs[0];const p={fmt:r.fmt,groups:r.groups,adv:r.adv};await mSave(curEv(),mid,p);const m2={...m,...p};
      const save=async tr=>{const e2=curEv();await mSave(e2,mid,{tr});toast('대진 저장')};
      if(fd.how==='manual')setTimeout(()=>trManual(items,mO(m2),save),60);else await save(trMake(items.map(x=>({p:x.p,rank:null})),mO(m2),{title:m.name,groups:m2.groups,adv:m2.adv,mix:'rand'}))})};
/* 팀 수별 구성 후보: 총 경기 수 · 예상 시간, 추천 1개 + 현재 설정 */
const durTxt=g=>{const t=Math.ceil(g/2)*30;const hh=Math.floor(t/60),mm=t%60;return '약 '+(hh?hh+'시간':'')+(mm?(hh?' ':'')+mm+'분':'')};
function trRecs(n,m){const rr=k=>k*(k-1)/2;const sizes=G=>Array.from({length:G},(_,i)=>Math.floor(n/G)+(i<n%G?1:0));const pow=k=>k>1&&(k&(k-1))===0;
  const one=(fmt,G,adv)=>{if(fmt==='ko')return {fmt,groups:0,adv:2,games:n-1,label:pow(n)?`토너먼트 (${KO_STAGE(n)}부터)`:'토너먼트 (부전승 있음)'};
    if(fmt==='league'&&!G)return {fmt,groups:0,adv:2,games:rr(n),label:'단일 리그'};const sz=sizes(Math.max(1,G));const g1=sz.reduce((a,k)=>a+rr(k),0);
    if(fmt==='league')return {fmt,groups:G,adv,games:g1,label:`${G}개 조 리그 (본선 없음)`};
    const k=G<=1?Math.min(4,n):G*adv;const ko=G<=1||k===2||k===4||k===8;const who=G<=1?`상위 ${k}팀`:`조 ${adv===1?'1위':'1 · 2위'}`;
    return {fmt,groups:G,adv,games:g1+(ko?k-1:rr(k)),label:G<=1?`단일 리그 → ${who} 토너먼트`:`${G}개 조 → ${who} ${ko?(k===2?'결승':KO_STAGE(k)+' 토너먼트'):k+'팀 결선 리그'}`}};
  const all=[one('ko')];if(n<=6)all.push(one('league',0));
  [2,3,4].forEach(G=>{const sz=sizes(G);if(sz[G-1]<3||sz[0]>5)return;[1,2].forEach(adv=>all.push(one('league-ko',G,adv)))});
  const REC={2:['ko'],3:['league',0],4:['ko'],5:['league',0],6:['league-ko',2,1],7:['league-ko',2,1],8:['league-ko',2,2],9:['league-ko',3,1],10:['league-ko',3,1],11:['league-ko',3,1],12:['league-ko',4,1]}[n];
  const same=(r,f,G,adv)=>r.fmt===f&&(f==='ko'||(+r.groups||0)===(+G||0))&&(f!=='league-ko'||r.adv===adv);
  let rec=REC?all.find(r=>same(r,...REC)):null;if(!rec)rec=all.slice().sort((x,y)=>Math.abs(x.games-1.5*n)-Math.abs(y.games-1.5*n))[0];rec.rec=true;
  const out=[rec,...all.filter(r=>r!==rec).sort((x,y)=>Math.abs(x.games-rec.games)-Math.abs(y.games-rec.games)).slice(0,3)];
  if(m&&m.fmt){const G=+m.groups||0,adv=+m.adv||2;let c=out.find(r=>same(r,m.fmt,G,adv));if(!c){c=all.find(r=>same(r,m.fmt,G,adv))||one(m.fmt,G,adv);out.push(c)}if(m.tr)c.cur=true}
  return out}
/* 순위 기록: 참가자 전원 순위 · 기록 */
ACT['m-rank']=t=>{const ev=curEv(),mid=midOf(t);const m=ev&&mGet(ev,mid);if(!m)return;const es=m.entries||[];if(!es.length){toast('참가자 먼저 선택');return}const N=es.length;
  openModal(`${m.name} 결과`,`<p class="small muted" style="margin:0 0 8px">참가자 전원 순위 · 기록 (공동 순위 가능)</p><div class="rk-edit">${es.map((e,i)=>`<div class="rk-er"><span>${h(entName(e))}</span><select class="in" name="r_${i}"><option value="">–</option>${Array.from({length:N},(_,r)=>`<option value="${r+1}"${e.rank===r+1?' selected':''}>${r+1}위</option>`).join('')}</select><input class="in" name="c_${i}" value="${h(e.rec||'')}" placeholder="기록 (선택)"></div>`).join('')}</div>`,
    async fd=>{await mSave(ev,mid,{entries:es.map((e,i)=>({p:e.p,...(fd['r_'+i]?{rank:+fd['r_'+i]}:{}),...((fd['c_'+i]||'').trim()?{rec:fd['c_'+i].trim()}:{})}))});toast('결과 저장')})};

/* 매치 보기 · 통합본: 행사 매치를 이미지로 저장할 수 있는 한 장으로 */
function mvBody(ev,m){if(m.fmt==='rot'){const b=mBracket(m);return b?posterHtml(normB(b),false):'<p class="small muted">대진 없음</p>'}
  if(m.fmt==='rank'){const es=(m.entries||[]).slice().sort((x,y)=>(x.rank||999)-(y.rank||999));return es.length?`<div class="rk-list">${es.map(e=>`<div class="rk-row">${e.rank&&e.rank<=3?medal(e.rank,''):`<span class="rk-n num">${e.rank?e.rank+'위':'–'}</span>`}<span class="rk-name">${h(entName(e))}</span>${e.rec?`<span class="small muted">${h(e.rec)}</span>`:''}</div>`).join('')}</div>`:'<p class="small muted">참가자 없음</p>'}
  return m.tr?tourHtml(ev,m):'<p class="small muted">대진 없음</p>'}
function openMatchView(evId,mid){const ev=S.events.find(e=>e.id===evId);if(!ev)return;evSel=ev.id;const ms=evMatches(ev).filter(m=>!mid||m.id===mid);const one=ms.length===1&&mid;
  const sheet=`<div class="poster mv-sheet" id="mv-sheet"><div class="mv-head"><img class="p-logo" src="logo-g-lg.png" alt="SBPB Tennis Club"><div><div class="p-title">${h(ev.title)}${one?' · '+h(ms[0].name):''}</div><div class="p-meta">${fmtFull(ev.date)}${ev.place?' · '+h(ev.place):''}${one?'':` · 매치 ${ms.length}개`}</div></div></div>
    ${!one?(()=>{const bd=ms.map(m=>({m,p:mPodium(ev,m)})).filter(x=>x.p[0]);return bd.length?`<div class="mboard">${bd.map(x=>`<div class="mb-row"><b>${h(x.m.name)}</b><div class="mb-p">${x.p.map((t,i)=>t?medal(i+1,t):'').join('')}</div></div>`).join('')}</div>`:''})():''}
    ${ms.map(m=>`<div class="mv-sec" data-mid="${h(m.id)}">${one?'':`<h3 class="mv-t">${h(m.name)} <span class="small muted">${h(MK_L[m.kind]||'')} · ${h(MF_L[m.fmt]||'')}</span></h3>`}${mvBody(ev,m)}</div>`).join('')}
    <div class="p-foot"><div class="p-sign">사방팔방 SBPB</div></div></div>`;
  $('#modal-root').innerHTML=`<div class="ov" data-act="ov-close"><div class="modal wide" role="dialog" aria-modal="true" aria-label="매치 보기"><div class="m-head"><h2>${one?h(ms[0].name):'통합본'}</h2><button type="button" class="modal-x" data-act="close-modal" aria-label="닫기">×</button></div><div class="stage mv-wrap" id="mv-stage">${sheet}</div><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn" data-act="ev-open" data-id="${ev.id}">행사로 이동</button><button class="btn ball" data-act="mv-img" data-date="${h(ev.date)}">이미지 다운로드</button></div></div></div>`;lockPage();fitIn($('#mv-stage'));bkLabels($('#mv-stage'))}
ACT['mv-open']=t=>{closeDayPop&&closeDayPop();openMatchView(t.dataset.ev,t.dataset.mid||'')};
ACT['mv-img']=async t=>{const el=$('#mv-sheet');if(el){await exportPoster(el,{cfg:{date:t.dataset.date}});fitIn($('#mv-stage'))}};
ACT['mv-all']=()=>{const ev=curEv();if(ev)openMatchView(ev.id,'')};
function evSetupHtml(ev){const o=ev.fmt;const ppl=evPeople(ev);const need=o?(o.teams>=2?'teams':o.unit==='pair'?'pairs':o.unit==='single'?'single':'rot'):null;
  const st=need==='teams'?`팀 ${(ev.teams||[]).length}개`:need==='pairs'?`페어 ${evPairs(ev).length}팀`:`참가 ${ppl.length}명`;
  return `<div class="ev-setup"><div><b>대회 형식</b> <span>${o?h(o.name||'')+' · '+h(fmtLine(o)):'<span class="muted">미정</span>'}</span></div>${o?`<div class="small muted">${st}${need==='pairs'&&evPairs(ev).length?` · ${h(evPairs(ev).map(p=>p.map(k=>keyName(k)).join('/')).join(', '))}`:''}</div>`:''}
    ${RO?'':`<div class="row"><button class="btn sm" data-act="ev-fmt">${o?'형식 변경':'형식 선택'}</button>${need==='teams'||(ev.teams||[]).length?'<button class="btn sm" data-act="eg-teams">팀 설정</button>':''}${need==='pairs'?'<button class="btn sm" data-act="ev-pairs">페어 설정</button>':''}${o?`<button class="btn sm pri" data-act="ev-make">대진 만들기</button>`:''}</div>`}</div>`}
function viewEvents(){
  const sorted=S.events.slice().sort((a,b)=>(a.date||'').localeCompare(b.date||''));
  // 예정: 가까운 날짜부터 · 지난 이벤트: 최근 것부터
  const base=EV_TYPES.includes(evFilter)?sorted.filter(e=>e.type===evFilter):sorted;
  const isUp=e=>e.date&&diffDays(e.endDate||e.date)>=0;
  const up=base.filter(isUp),past=base.filter(e=>!isUp(e)).reverse();
  const PAST_N=3;const showUp=evFilter!=='past',showPast=evFilter!=='upcoming',secs=showUp&&showPast;
  const pastShown=secs&&!evPastMore?past.slice(0,PAST_N):past;
  const list=(showUp?up:[]).concat(showPast?pastShown:[]);
  if(!evSel||!S.events.find(e=>e.id===evSel))evSel=(list[0]||sorted[0]||{}).id||null;
  const ev=S.events.find(e=>e.id===evSel);
  const filters=[['all','전체'],['upcoming','예정'],['past','지난 이벤트']];
  const left=`<section class="panel evlist"><div class="row" style="margin-bottom:10px">${filters.map(([v,l])=>`<button class="btn sm ${evFilter===v?'pri':'ghost'}" data-act="ev-filter" data-v="${v}">${l}</button>`).join('')}</div>
   <div class="list">${(()=>{const row=e=>{const d=parseYmd(e.date);const nc=S.notes.filter(n=>n.eventId===e.id).length;return `<div class="li click t-${h(e.type)}${e.id===evSel?' on':''}" data-act="ev-open" data-id="${e.id}">${dateBox(e.date)}<div class="grow"><div class="ttl">${h(e.title)}</div><div class="sub"><span class="chip ttag">${e.type==='개인대회'?'개인 대회':h(e.type)}</span><span class="sub-t">${evTime(e)?`${evTime(e)}<span class="sep">·</span>`:''}${e.type==='개인대회'?`${entLine(e)}${e.result&&e.result!=='대기'?`<span class="sep">·</span><b>${h(e.result)}</b>`:''}`:h(e.status||'')}${nc?`<span class="sep">·</span>메모 ${nc}`:''}</span></div></div>${e.date&&diffDays(e.date)>=0?`<span class="dday small">${ddayLabel(e.date)}</span>`:''}</div>`};const sec=(l,n)=>`<div class="ev-sec">${l} <span class="num">${n}</span></div>`;
     let o='';if(showUp){if(secs)o+=sec('예정',up.length);o+=up.map(row).join('')||(secs?'<div class="muted small ev-none">예정된 행사 없음</div>':'')}
     if(showPast){if(secs)o+=sec('지난 이벤트',past.length);o+=pastShown.map(row).join('');if(secs&&past.length>PAST_N)o+=evPastMore?`<button class="btn sm ghost ev-more" data-act="ev-past-less">지난 이벤트 접기</button>`:`<button class="btn sm ghost ev-more" data-act="ev-past-more">지난 이벤트 ${past.length-PAST_N}건 더 보기</button>`;if(secs&&!past.length)o+='<div class="muted small ev-none">지난 행사 없음</div>'}
     return o||'<div class="muted small" style="padding:8px">해당 행사 없음</div>'})()}</div></section>`;
  let right;
  if(!ev)right=`<div class="empty" style="padding:60px 16px"><b>등록된 행사 없음</b>행사별 회의 내용과 할 일을 스티커 메모로 기록 가능<div class="row"><button class="btn pri" data-act="ev-new">행사 추가</button></div></div>`;
  else{
    const notes=S.notes.filter(n=>n.eventId===ev.id).sort((a,b)=>(a.createdAt||0)-(b.createdAt||0));
    const draftTxt=lsGet('sbpb-notedraft','');
    const isT=ev.type==='개인대회';const ch=(ev.cheer||[]);
    const tour=isT?`<div class="tour"><div><div class="l">출전</div><div class="v">${h((ev.entrants||[]).map(nameOf).join(', ')||'미입력')}${ptNames(ev).length?` <span class="muted">+ ${h(ptNames(ev).join(', '))}</span>`:''}</div></div><div><div class="l">부문 · 종목</div><div class="v">${h(ev.division||'–')} · ${h(ev.category||'–')}</div></div>${ev.host?`<div><div class="l">주최</div><div class="v">${h(ev.host)}</div></div>`:''}${ev.cond?`<div><div class="l">참가 조건</div><div class="v">${h(ev.cond)}</div></div>`:''}<div><div class="l">결과</div><div class="v"><span class="result ${resultCls(ev.result)}">${h(ev.result||'대기')}</span>${ev.resultNote?` <span class="small muted">${h(ev.resultNote)}</span>`:''}</div></div></div>
      ${(()=>{const past=ev.date&&diffDays(ev.endDate||ev.date)<0;  // finished: show only who went; edit via 수정
        return `<div class="cheer"><h3>응원단 <span class="cnt">${ch.length}</span><span class="small muted" style="font-weight:500">${ch.length?`${h(ch.map(nameOf).join(', '))} 님 응원 참석`:past?'응원 간 멤버 없음 · 수정에서 추가 가능':'응원 간 멤버 선택하여 체크'}</span></h3>
      ${past?(ch.length?`<div class="toggle done">${byName(ch.map(id=>({id,name:nameOf(id)}))).map(m=>`<span class="ch-on">${h(m.name)}</span>`).join('')}</div>`:''):`<div class="toggle">${byName(activeMembers().filter(m=>!(ev.entrants||[]).includes(m.id))).map(m=>`<button data-act="cheer" data-id="${m.id}" aria-pressed="${ch.includes(m.id)}">${h(m.name)}</button>`).join('')}</div>`}</div>`})()}`:'';
    right=`<section class="panel t-${h(ev.type)}" id="evdetail"><button type="button" class="btn ev-edit-corner" data-act="ev-edit"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/></svg>수정</button><div class="evhead" data-act="memo-toggle" role="button" tabindex="0" aria-expanded="${memoOpen}" title="${memoOpen?'메모 접기':'메모 펼치기'}"><div><span class="chip ttag">${isT?'개인 대회':h(ev.type)}</span> <span class="chip">${h(ev.status)}</span><h2 style="margin-top:6px">${h(ev.title)}</h2>
      ${ev.status==='취소'&&ev.cancelReason?`<div class="small" style="margin-top:6px;color:var(--muted)">취소 사유: <b>${h(ev.cancelReason)}</b>${ev.cancelNote?' · '+h(ev.cancelNote):''}</div>`:''}<div class="meta-row"><span>${fmtFull(ev.date)}${ev.endDate?' – '+fmtFull(ev.endDate):''}${evTime(ev)?' '+evTime(ev):''}</span>${ev.place?`<span>장소 ${h(ev.place)}</span>`:''}${ev.owner&&!MV?`<span>담당 ${h(ev.owner)}</span>`:''}${ev.headcount?`<span>${h(ev.headcount)}명 예상</span>`:''}${(ev.confirmed||[]).length+(ev.confirmedExtra||[]).length?`<span>${(ev.confirmed||[]).length+(ev.confirmedExtra||[]).length}명 확정</span>`:''}${ev.budget&&!MV?`<span>예산 ${Number(ev.budget).toLocaleString()}원</span>`:''}${(()=>{const s=ledSum(ev.id);return s.es.length?`<span><a href="#money" data-act="led-go" data-id="${ev.id}">정산 지출 ${won(s.out)}${s.inc?' · 수입 '+won(s.inc):''}</a></span>`:''})()}</div>${(ev.confirmed||[]).length+(ev.confirmedExtra||[]).length&&ev.type!=='개인대회'?`<div class="conf-line"><b>확정</b>${byName((ev.confirmed||[]).map(id=>({id,name:nameOf(id)}))).map(m=>`<span>${h(m.name)}</span>`).join('')}${(ev.confirmedExtra||[]).map(x=>`<span class="ex">${h(cfxName(x))}<i>G</i></span>`).join('')}</div>`:''}</div>
      <div class="row">${ev.date&&diffDays(ev.date)>=0?`<span class="dday" style="font-size:26px;color:var(--tc)">${ddayLabel(ev.date)}</span>`:''}</div></div>
      ${tour}${meetBox(ev)}${evGames(ev)}<details class="memo-fold" id="memo-fold"${memoOpen?' open':''}><summary><span>메모 <b class="num">${notes.length}</b>${ev.desc?' · 개요':''}</span><span class="small muted">${memoOpen?'접기':'펼치기'}</span></summary>
      ${ev.desc?`<p style="white-space:pre-wrap;margin:12px 0 14px">${h(ev.desc)}</p>`:'<div style="height:12px"></div>'}
      <div class="composer"><textarea class="in" id="note-text" placeholder="회의 내용, 할 일, 아이디어 메모" data-notedraft="1">${h(draftTxt)}</textarea>
        <div style="display:flex;flex-direction:column;gap:8px"><div class="swatches">${Object.entries(NOTE_KIND).map(([c,k])=>`<button class="sw nc-${c}" data-act="note-color" data-c="${c}" aria-pressed="${noteColor===c}" title="${k}" aria-label="${k}"></button>`).join('')}</div><button class="btn pri" data-act="note-add">메모 붙이기</button></div></div>
      <div class="row" style="justify-content:space-between;margin-top:12px"><div class="legend" style="margin:0">${Object.entries(NOTE_KIND).map(([c,k])=>`<span><i class="dot nc-${c}" style="background:var(--nc)"></i>${k}</span>`).join('')}</div><div class="seg">${[['sticky','스티커'],['list','목록']].map(([v,l])=>`<button class="${noteView===v?'on':''}" data-act="note-view" data-v="${v}">${l}</button>`).join('')}</div></div>
      ${notes.length&&noteView==='list'?`<div class="nlist">${notes.map(n=>`<div class="nl nc-${h(n.color||'yellow')}"><div class="nl-top"><span class="nl-kind">${NOTE_KIND[n.color]||'메모'}</span><span class="nl-meta">${names[n.authorId]?h(names[n.authorId])+' · ':''}${n.createdAt?new Date(n.createdAt).toLocaleDateString('ko-KR',{month:'numeric',day:'numeric'}):''}</span><span class="nl-acts"><button class="x" data-act="note-edit" data-id="${n.id}">수정</button><button class="x" data-act="note-del" data-id="${n.id}" aria-label="메모 삭제">×</button></span></div><div class="nl-text clamp" data-act="note-more" title="눌러서 전체 보기">${h(n.text)}</div></div>`).join('')}</div>`:notes.length?`<div class="board">${notes.map(n=>`<article class="note nc-${h(n.color||'yellow')}" style="--rot:${Number(n.rot)||0}deg"><div class="kind">${NOTE_KIND[n.color]||'메모'}</div><div class="nt clamp" data-act="note-more" title="눌러서 전체 보기">${h(n.text)}</div><div class="nf"><span>${names[n.authorId]?h(names[n.authorId])+' · ':''}${n.createdAt?new Date(n.createdAt).toLocaleDateString('ko-KR',{month:'numeric',day:'numeric'}):''}</span><span><button class="x" data-act="note-edit" data-id="${n.id}" aria-label="메모 수정">수정</button><button class="x" data-act="note-del" data-id="${n.id}" aria-label="메모 삭제">×</button></span></div></article>`).join('')}</div>`:'<p class="muted small" style="margin-top:14px">메모 없음. 첫 회의 내용 기록 가능</p>'}
      </details>
    </section>`;
  }
  const head=`<div class="page-head"><div><h1>이벤트</h1><p>내부대회 · 교류전 · MT 일정과 기획 메모, 멤버 개인 대회 출전 기록</p></div><div class="row"><button class="btn pri" data-act="ev-new">행사 추가</button></div></div>`;
  /* 휴대폰: 목록 화면과 상세 화면을 이벤트 페이지 안에서 전환 */
  if(evMobile()){if(evRoute&&ev)return `<div class="ev-back"><button type="button" class="btn ghost" data-act="ev-back">← 행사 목록</button></div>${right}`;return head+left}
  return `${head}<div class="evwrap">${left}<div style="min-width:0">${right}</div></div>`;
}
document.addEventListener('input',e=>{if(e.target.dataset.notedraft)lsSet('sbpb-notedraft',e.target.value)});

/* =========================================================
   COURTS
   ========================================================= */
function ruleFields(prefix,r={}){
  return `<div class="grid3"><label class="f">방식<select class="in" name="${prefix}type"><option value="monthly"${r.type!=='weekly'&&r.type!=='manual'?' selected':''}>매월 특정일</option><option value="weekly"${r.type==='weekly'?' selected':''}>매주 특정 요일</option><option value="rolling"${r.type==='rolling'?' selected':''}>이용일 N일 전</option><option value="manual"${r.type==='manual'?' selected':''}>날짜 직접</option></select></label>
  <label class="f rv-text"${r.type==='manual'?' hidden':''}>일 / 요일<input class="in" name="${prefix}val" value="${h(r.type==='weekly'?WD[r.weekday||0]:r.type==='manual'?'':r.type==='rolling'?(r.days||''):String(r.day||'').replace(/\bL\b/,'말일'))}" placeholder="10,25 · 말일 · 30 · 월"></label>
  <div class="f rv-date"${r.type==='manual'?'':' hidden'}>날짜${calField(r.type==='manual'?r.date:'',{name:prefix+'date'})}</div>
  <label class="f">시각${timeField(r.time||'10:00',{name:prefix+'time',title:'오픈 시각'})}</label></div>`;
}
function ruleFrom(fd,p){const type=fd[p+'type'],v=(fd[p+'val']||'').trim(),time=fd[p+'time']||'00:00';
  if(type==='weekly'){const i=WD.indexOf(v.replace('요일',''));return {type,weekday:i<0?1:i,time}}
  if(type==='manual'){const d=fd[p+'date']||v;return {type,date:/^\d{4}-\d{2}-\d{2}$/.test(d)?d:'',time}}
  if(type==='rolling'){const n=parseInt(v);return {type,days:n>0?n:30,time:fd[p+'time']||''}}
  if(!v)return {};/* 일 입력 없으면 오픈 규칙 없음 */
  const parts=v.split(/[,·\s]+/).filter(Boolean);const ds=parts.filter(x=>!/말/.test(x)).map(n=>parseInt(n)).filter(n=>n>=1&&n<=31);const last=parts.some(x=>/말/.test(x));
  const list=[...new Set(ds)].sort((a,b)=>a-b).map(String);if(last)list.push('L');return {type:'monthly',day:(list.length?list:['1']).join(','),time}}
/* 요금 · 이용 시간: 줄마다 칩으로 구분 · 카드에는 최저 요금 · 오늘 이용 시간 + 상세 펼치기 */
const FEE_PL=['공통','실내','실외'],FEE_DY=['매일','평일','주말·공휴일'],FEE_TM=['종일','주간','야간'],FEE_U=['1시간','2시간','1회'],HR_SS=['연중','하절기','동절기'];
let rowSeq=0;
const segRadio=(name,opts,cur)=>`<div class="segp">${opts.map(o=>`<label><input type="radio" name="${name}" value="${h(o)}"${o===cur?' checked':''}><span>${h(o)}</span></label>`).join('')}</div>`;
const monSel=(name,v)=>`<select class="in sm-in" name="${name}">${Array.from({length:12},(_,i)=>`<option value="${i+1}"${+v===i+1?' selected':''}>${i+1}월</option>`).join('')}</select>`;
function feeRowHtml(r={}){const i=++rowSeq;return `<div class="xrow" data-i="${i}"><div class="xrow-h"><b>요금 구분</b><button type="button" class="btn sm ghost" data-act="xrow-del">삭제</button></div>
  ${segRadio(`fe_${i}_pl`,FEE_PL,r.pl||'공통')}${segRadio(`fe_${i}_dy`,FEE_DY,r.dy||'매일')}${segRadio(`fe_${i}_tm`,FEE_TM,r.tm||'종일')}
  <div class="xrow-v"><span class="sfx"><input class="in" inputmode="numeric" data-comma="1" data-selall="1" name="fe_${i}_n" value="${r.n?Number(r.n).toLocaleString('ko-KR'):''}" placeholder="8,000"><i>원</i></span>${segRadio(`fe_${i}_u`,FEE_U,r.u||'1시간')}</div>
  <input class="in" name="fe_${i}_note" value="${h(r.note||'')}" placeholder="비고 (선택) · 예: 조명비 별도 3,000원"></div>`}
function hrRowHtml(r={}){const i=++rowSeq;return `<div class="xrow" data-i="${i}"><div class="xrow-h"><b>시간 구분</b><button type="button" class="btn sm ghost" data-act="xrow-del">삭제</button></div>
  ${segRadio(`hr_${i}_ss`,HR_SS,r.ss||'연중')}${segRadio(`hr_${i}_dy`,FEE_DY,r.dy||'매일')}
  <div class="xrow-v"><input class="in" type="time" name="hr_${i}_s" value="${h(r.s||'')}" aria-label="시작 시간"><span class="muted">–</span><input class="in" type="time" name="hr_${i}_e" value="${h(r.e||'')}" aria-label="종료 시간"></div></div>`}
ACT['xrow-add']=t=>{const box=$(t.dataset.k==='fee'?'#fee-rows':'#hr-rows');if(!box)return;box.insertAdjacentHTML('beforeend',t.dataset.k==='fee'?feeRowHtml():hrRowHtml());const last=box.lastElementChild;const inp=last&&last.querySelector('input[type=text],input[inputmode],input[type=time]');if(inp)inp.focus()};
ACT['xrow-del']=t=>{const r=t.closest('.xrow');if(r)r.remove()};
const rowsFrom=(fd,pre,keys)=>{const ids=[...new Set(Object.keys(fd).filter(k=>k.startsWith(pre+'_')).map(k=>k.split('_')[1]))];return ids.map(i=>{const o={};keys.forEach(k=>o[k]=fd[`${pre}_${i}_${k}`]);return o})};
const pick=(v,list,d)=>list.includes(v)?v:d;
const feesFromFd=fd=>rowsFrom(fd,'fe',['pl','dy','tm','n','u','note']).map(r=>({pl:pick(r.pl,FEE_PL,'공통'),dy:pick(r.dy,FEE_DY,'매일'),tm:pick(r.tm,FEE_TM,'종일'),n:numOf(r.n)||0,u:pick(r.u,FEE_U,'1시간'),note:String(r.note||'').trim().slice(0,80)})).filter(r=>r.n>0);
const hoursFromFd=fd=>rowsFrom(fd,'hr',['ss','dy','s','e']).map(r=>({ss:pick(r.ss,HR_SS,'연중'),dy:pick(r.dy,FEE_DY,'매일'),s:r.s,e:r.e})).filter(r=>/^\d\d:\d\d$/.test(r.s||'')&&/^\d\d:\d\d$/.test(r.e||''));
/* 예전 요금(금액 + 단위)은 공통 · 매일 · 종일 한 줄로 읽음 */
const feesOf=c=>Array.isArray(c.fees)&&c.fees.length?c.fees:(c.feeN?[{pl:'공통',dy:'매일',tm:'종일',n:+c.feeN,u:c.feeUnit||'1시간',note:''}]:[]);
const perHour=f=>f.u==='2시간'?f.n/2:f.u==='1시간'?f.n:null;
function feeMin(c){const fs=feesOf(c);if(!fs.length)return null;const hr=fs.filter(f=>perHour(f)!=null);if(hr.length){const m=Math.min(...hr.map(perHour));return {txt:`1시간당 ${won(Math.round(m))}`,more:fs.length>1}}const m=Math.min(...fs.map(f=>f.n));return {txt:`1회 ${won(m)}`,more:fs.length>1}}
const feeLabel=f=>[f.dy==='매일'?'':f.dy,f.tm==='종일'?'':f.tm].filter(Boolean).join(' ')||'전체';
function feeDetail(c){const fs=feesOf(c);const by={};fs.forEach(f=>(by[f.pl]=by[f.pl]||[]).push(f));return FEE_PL.filter(p=>by[p]).map(p=>`<div class="xd-g">${Object.keys(by).length>1||p!=='공통'?`<b>${h(p)}</b>`:''}${by[p].map(f=>`<div class="xd-r"><span>${h(feeLabel(f))}</span><span class="num">${h(f.u)}당 ${won(f.n)}</span>${f.note?`<span class="muted">${h(f.note)}</span>`:''}</div>`).join('')}</div>`).join('')}
const seasonOf=(c,d)=>{const s=(c.season||{}).s||3,e=(c.season||{}).e||10;const m=d.getMonth()+1;return (s<=e?(m>=s&&m<=e):(m>=s||m<=e))?'하절기':'동절기'};
function hoursToday(c){const hs=c.hours||[];if(!hs.length)return null;const d=today0();const ss=seasonOf(c,d);const we=d.getDay()===0||d.getDay()===6;
  const ok=hs.filter(x=>(x.ss==='연중'||x.ss===ss)&&(x.dy==='매일'||(we?x.dy==='주말·공휴일':x.dy==='평일')));
  const sc=x=>(x.ss!=='연중'?2:0)+(x.dy!=='매일'?1:0);ok.sort((a,b)=>sc(b)-sc(a));return ok[0]||'none'}
function hoursDetail(c){const hs=c.hours||[];const sn=c.season||{s:3,e:10};return HR_SS.filter(s=>hs.some(x=>x.ss===s)).map(s=>`<div class="xd-g"><b>${h(s)}${s==='하절기'?` (${sn.s||3}–${sn.e||10}월)`:s==='동절기'?` (${((sn.e||10)%12)+1}–${((sn.s||3)+10)%12+1}월)`:''}</b>${hs.filter(x=>x.ss===s).map(x=>`<div class="xd-r"><span>${h(x.dy)}</span><span class="num">${h(x.s)}–${h(x.e)}</span></div>`).join('')}</div>`).join('')}
function courtForm(c={}){
  return `<div class="grid2"><label class="f">코트 이름<input class="in" name="name" required value="${h(c.name)}" placeholder="예: OO공원 테니스장"></label><label class="f">위치 (구·시)<input class="in" name="district" list="areas-c" value="${h(c.district)}" placeholder="예: 송파구"></label></div>
  <label class="f">주소 (선택 시 네이버 지도 연결)<input class="in" name="address" value="${h(c.address)}" placeholder="예: 서울 광진구 천호대로 731"></label>
  <label class="f">네이버 지도 링크 (선택 · 비우면 주소로 검색)<input class="in" type="url" name="map" value="${h(c.map)}" placeholder="https://naver.me/..."></label>
  <label class="f">연락처 (선택 · 누르면 전화 연결)<input class="in" name="phone" type="tel" inputmode="tel" value="${h(fmtPhone(c.phone))}" placeholder="02-000-0000"></label>
  <div class="grid2"><label class="f">면 수<span class="sfx"><input class="in" inputmode="numeric" data-selall="1" name="courts" value="${h(courtsN(c.courts)||'')}" placeholder="4"><i>면</i></span></label>
  </div>
  <div class="f"><span>요금</span><div class="xrows" id="fee-rows">${(feesOf(c).length?feesOf(c):[{}]).map(feeRowHtml).join('')}</div><button type="button" class="btn sm xadd" data-act="xrow-add" data-k="fee">+ 요금 추가</button>${c.fee&&!feesOf(c).length?`<span class="small muted" style="font-weight:500">기존 입력: ${h(c.fee)}</span>`:''}</div>
  <div class="f"><span>이용 시간</span><div class="xrows" id="hr-rows">${(c.hours&&c.hours.length?c.hours:[{}]).map(hrRowHtml).join('')}</div><button type="button" class="btn sm xadd" data-act="xrow-add" data-k="hr">+ 이용 시간 추가</button>
    <div class="season small">하절기 ${monSel('sumS',(c.season||{}).s||3)} – ${monSel('sumE',(c.season||{}).e||10)} · 그 외 동절기</div></div>
  <div class="f"><span>바닥 (중복 선택 가능)</span><div class="iopick">${(()=>{const cur=surfList(c.surface);return [...new Set([...SURFACES,...cur])].map(s=>`<label><input type="checkbox" name="surf_${h(s)}"${cur.includes(s)?' checked':''}><span>${h(s)}</span></label>`).join('')})()}</div></div>
  <div class="f"><span>실내 · 실외 (중복 선택 가능)</span><div class="iopick"><label><input type="checkbox" name="indoor"${c.indoor?' checked':''}><span>실내</span></label><label><input type="checkbox" name="outdoor"${c.outdoor?' checked':''}><span>실외</span></label></div></div>
  <div class="grid2"><label class="f">구분<select class="in" name="kind">${KINDS.map(([k,l])=>`<option value="${k}"${kindOf(c)===k?' selected':''}>${l}</option>`).join('')}</select></label>
  <label class="f">예약 링크<input class="in" type="url" name="url" value="${h(c.url)}" placeholder="https://..."></label></div>
  <label class="check"><input type="checkbox" name="smash"${isSmash(c)?' checked':''}> 스매시 앱으로 예약 (목록 맨 아래에 표시)</label>
  <div><div class="small muted" style="font-weight:600;margin-bottom:4px">일반 예약 오픈</div>${ruleFields('g_',c.genRule)}</div>
  <label class="check"><input type="checkbox" name="resident"${c.resident?' checked':''}> 관내 주민 우선 예약 있음</label>
  <div><div class="small muted" style="font-weight:600;margin-bottom:4px">주민 우선 예약 오픈 (해당 시)</div>${ruleFields('r_',c.resRule)}</div>
  <div class="grid2"><label class="f">우선 대상 지역<input class="in" name="area" list="areas-c" value="${h(c.area)}" placeholder="비우면 위치와 같음"></label><label class="check" style="align-self:end;padding-bottom:8px"><input type="checkbox" name="workers"${c.workers?' checked':''}> 관내 직장인도 포함</label></div>
  <div class="f"><span>편의시설 (중복 선택 가능)</span><div class="iopick wrap">${(()=>{const cur=c.amen||[];return [...new Set([...AMENITIES,...cur])].map(a=>`<label><input type="checkbox" name="amen_${h(a)}"${cur.includes(a)?' checked':''}><span>${h(a)}</span></label>`).join('')})()}</div></div>
  <label class="f">취소 규정 (선택)<textarea class="in" name="cancel" rows="2" placeholder="예: 이용 3일 전까지 전액 환불 · 이후 환불 불가">${h(c.cancel||'')}</textarea></label>
  <div class="f">예약 대상 기간 / 메모${bigMemo('memo',c.memo,'예: 다음 달 이용분 오픈, 1인 월 2회 제한, 추첨제','코트 메모')}</div>
  <datalist id="areas-c">${SEOUL.concat(NEAR).map(a=>`<option value="${a}">`).join('')}</datalist>`;
}
const courtFromFd=(fd,old={})=>({...old,phone:fmtPhone(fd.phone||''),cancel:(fd.cancel||'').trim(),amen:Object.keys(fd).filter(k=>k.startsWith('amen_')&&fd[k]===true).map(k=>k.slice(5)),name:fd.name.trim(),district:fd.district.trim(),address:(fd.address||'').trim(),map:safeUrl(fd.map),courts:courtsN(fd.courts)?courtsN(fd.courts)+'면':'',surface:Object.keys(fd).filter(k=>k.startsWith('surf_')&&fd[k]===true).map(k=>k.slice(5)).join('·'),indoor:!!fd.indoor,outdoor:!!fd.outdoor,fees:feesFromFd(fd),hours:hoursFromFd(fd),season:{s:+fd.sumS||3,e:+fd.sumE||10},feeN:0,feeUnit:'',fee:feesFromFd(fd).length?'':(old.fee||''),url:safeUrl(fd.url),platform:old.platform||'etc',kind:fd.kind||'public',smash:!!fd.smash,genRule:ruleFrom(fd,'g_'),resident:!!fd.resident,resRule:ruleFrom(fd,'r_'),area:fd.area.trim(),workers:!!fd.workers,memo:(feesFromFd(fd).length&&old.fee&&!fd.memo.includes(old.fee)?['요금 상세: '+old.fee,fd.memo.trim()].filter(Boolean).join('\n'):fd.memo.trim())});
const courtUrlOk=fd=>{for(const k of ['url','map']){const v=(fd[k]||'').trim();if(v&&!safeUrl(v)){toast('링크는 https://로 시작');throw new Error('keep')}}};
ACT['c-new']=()=>openModal('코트 추가',courtForm(),fd=>(courtUrlOk(fd),put('courts',uid(),{...courtFromFd(fd),createdAt:Date.now()})));
ACT['c-edit']=t=>{const c=S.courts.find(x=>x.id===t.dataset.id);if(!c)return;openModal('코트 수정',courtForm(c),fd=>(courtUrlOk(fd),put('courts',c.id,courtFromFd(fd,c))),`<button type="button" class="btn danger" data-act="c-del" data-id="${c.id}">삭제</button>`)};
ACT['c-del']=async t=>{{const c=S.courts.find(x=>x.id===t.dataset.id);if(!await askDel(c?c.name:'코트'))return}del('courts',t.dataset.id);closeModal()};
// 예약처: 카드에 예약 링크가 없을 때 연결할 기본 사이트 (예전 데이터 호환)
const PLATFORMS=[
  {k:'seoul',url:'https://yeyak.seoul.go.kr/web/search/selectPageListDetailSearchImg.do?code=T100&dCode=T108'},
  {k:'olympic',url:'https://www.ksponco.or.kr/online/tennis/index.do'},
  {k:'naver',url:'https://booking.naver.com'},
  {k:'smash',url:''},
  {k:'etc',url:''}];
const KINDS=[['public','공공 코트'],['private','사설 코트']];
const courtsN=v=>{const m=String(v||'').match(/\d+/);return m?+m[0]:0};
const feeText=c=>{const m=feeMin(c);return m?m.txt+(m.more?'~':''):(c.fee||'')};
const SURFACES=['하드','클레이','인조잔디'];
/* 코트 편의시설: 버튼으로 선택 · 카드에 칩으로 표시 */
const AMENITIES=['주차','샤워실','탈의실','화장실','야간 조명','매점','휴게실'];
const surfList=s=>String(s||'').split(/\s*[·,\/]\s*/).map(x=>x.trim()).filter(Boolean);
const isSmash=c=>c.smash!==undefined?!!c.smash:(c.platform==='smash'&&!c.url&&!/엠무브|mmove/i.test(c.name||''));
const kindOf=c=>c.kind||(c.platform==='smash'||c.platform==='naver'?'private':'public');
const platOf=c=>PLATFORMS.find(p=>p.k===c.platform)||PLATFORMS[PLATFORMS.length-1];
const mapUrl=q=>'https://map.naver.com/p/search/'+encodeURIComponent(q);
/* 보안: 링크는 http(s)만 허용 (javascript: 등 차단) · 저장 · 출력 모두 */
const safeUrl=u=>{const v=String(u||'').trim();return /^https?:\/\/[^\s"'<>]+$/i.test(v)?v:''};
const addrLink=(addr,name,map)=>`<a class="addr ci" href="${h(safeUrl(map)||mapUrl(addr||name||''))}" target="_blank" rel="noopener"><svg class="ci-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg><span>${addr?h(addr):'지도에서 위치 보기'} <span aria-hidden="true">↗</span></span></a>`;
const telRow=p=>p?`<a class="tel ci" href="tel:${h(telDigits(p))}" data-act="tel"><svg class="ci-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg><span>${h(fmtPhone(p))}</span></a>`:'';
const MMOVE='https://mmove.co.kr/bbs/page.php?hid=m02_01';
const courtUrl=c=>safeUrl(c.url)||(/엠무브|mmove/i.test(c.name||'')?MMOVE:platOf(c).url);
let courtArea='',courtQ='';const cqNorm=x=>String(x||'').replace(/\s+/g,'').toLowerCase();
function viewCourts(){
  const ops=openings(45);
  const areas=[...new Set(S.courts.map(c=>c.district).filter(Boolean))].sort();
  const cq=cqNorm(courtQ);const list=S.courts.filter(c=>(!courtArea||c.district===courtArea)&&(!cq||cqNorm(c.name).includes(cq))).map(c=>({c,n:[c.resident?shownOpen(c,'res').d:null,shownOpen(c,'gen').d].filter(Boolean).sort((a,b)=>a-b)[0]})).sort((a,b)=>{const k=o=>o.n?+o.n:(o.c.genRule&&o.c.genRule.type==='rolling'?9e15:Infinity);/* 정렬: D-7 이내 예약 오픈 → 즐겨찾기 → 나머지 (각 묶음 안은 오픈일 순) */const soon=o=>o.n&&(o.n-Date.now())<=7*864e5;const grp=o=>soon(o)?0:o.c.fav?1:2;return grp(a)-grp(b)||(isSmash(a.c)-isSmash(b.c))||k(a)-k(b)||(a.c.name||'').localeCompare(b.c.name||'','ko')});
  const tl=ops.length?`<div class="timeline">${ops.slice(0,12).map(o=>`<div class="tl ${o.kind}"><div class="dday">${ddayLabel(ymd(o.date))}</div><div style="font-weight:600">${h(o.court.name)}</div><div class="small muted">${o.date.getMonth()+1}/${o.date.getDate()} (${WD[o.date.getDay()]}) ${pad(o.date.getHours())}:${pad(o.date.getMinutes())}</div><div style="margin-top:4px">${o.kind==='res'?`<span class="chip warn">주민 우선${MV?'':` · ${priorityMembers(o.court).length}명 가능`}</span>`:'<span class="chip court">일반 오픈</span>'}</div></div>`).join('')}</div>`:'';
  const card=({c})=>{
    const gS=shownOpen(c,'gen'),rS=c.resident?shownOpen(c,'res'):{d:null};const g=gS.d,r=rS.d;
    const pm=priorityMembers(c);
    const fd=d=>`${d.getMonth()+1}.${d.getDate()} (${WD[d.getDay()]})`;
    const ob=(l,d,rule)=>{const rc=l.startsWith('주민')?' res':'';if(rule&&rule.type==='rolling'){const n=Number(rule.days||0);const [hh,mi]=(rule.time||'00:00').split(':').map(Number);const now=new Date();const opened=now.getHours()*60+now.getMinutes()>=hh*60+mi;
        const upto=today0();upto.setDate(upto.getDate()+n-(opened?0:1));const nx=today0();nx.setDate(nx.getDate()+(opened?1:0));const nxUse=new Date(nx);nxUse.setDate(nxUse.getDate()+n);
        return `<div class="open-box roll${rc}"><div class="l">${l}</div><div class="big">이용일 <b>${n}일 전</b>${rule.time?` <b>${h(rule.time)}</b>`:''}</div><div class="d">지금 <b>${fd(upto)}</b> 이용분까지 예약 가능</div><div class="d">다음 오픈 ${opened?'내일':'오늘'} ${h(rule.time||'')} → ${fd(nxUse)} 이용분</div></div>`}
      if(!d)return `<div class="open-box${rc}"><div class="l">${l}</div><div class="big">미정</div><div class="d">${h(ruleText(rule))}</div></div>`;
      const S2=rc?rS:gS;const live=S2&&S2.live&&S2.d===d;const dd=diffDays(ymd(d));
      return `<div class="open-box${rc}${live?' live':''}"><div class="l">${l}${live?' · 예약 중':''}</div><div class="big"><span class="dday">${ddayLabel(ymd(d))}</span><b>${fd(d)} ${pad(d.getHours())}:${pad(d.getMinutes())}</b></div><div class="d">${live&&rc&&S2.until?`주민 우선 예약 기간 · 일반 오픈 ${fd(S2.until)} ${pad(S2.until.getHours())}:${pad(S2.until.getMinutes())} 전까지`:live?'오늘 오픈 · 내일부터 다음 오픈 표시':h(ruleText(rule))}</div>${live?`<div class="d">${h(ruleText(rule))}</div>`:''}</div>`};
    return `<article class="ccard" data-cid="${h(c.id)}">
    <div class="hd"><h3>${RO?(c.fav?'<span class="c-fav on" aria-label="즐겨찾기">★</span>':''):`<button type="button" class="c-fav${c.fav?' on':''}" data-act="c-fav" data-id="${h(c.id)}" aria-pressed="${!!c.fav}" aria-label="즐겨찾기">${c.fav?'★':'☆'}</button>`}${h(c.name)}</h3><div class="row">${c.resident?'<span class="chip warn">주민 우선</span>':''}<button class="btn sm ghost" data-act="c-edit" data-id="${c.id}">수정</button></div></div>
    <div class="cbadges">${c.district?`<span class="cb cb-area">${h(c.district)}</span>`:''}${surfList(c.surface).map(s=>`<span class="cb ${({'인조잔디':'cb-grass','하드':'cb-hard','클레이':'cb-clay'})[s]||'cb-etc'}">${h(s)}</span>`).join('')}${c.indoor?'<span class="cb cb-io">실내</span>':''}${c.outdoor?'<span class="cb cb-io">실외</span>':''}${c.courts?`<span class="cb-n">${h(c.courts)}</span>`:''}${isSmash(c)?'<span class="cb cb-etc">스매시 앱 예약</span>':''}</div>
    <div class="c-row">${addrLink(c.address,c.name,c.map)}</div>
    <div class="c-row">${c.phone?telRow(c.phone):'<span class="ci ci-none"><svg class="ci-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg><span>-</span></span>'}</div>
    <div class="opens${c.genRule&&c.genRule.type&&c.resident?' two':''}">${c.genRule&&c.genRule.type?`${c.resident?ob('주민 우선 오픈',r,c.resRule):''}${ob('일반 오픈',g,c.genRule)}`:'<div class="open-box none"><div class="l">예약 오픈</div><div class="d">오픈 일정 미입력</div></div>'}</div>
    <div class="kvr"><span class="k">요금</span><div class="v">${(()=>{const m=feeMin(c);if(!m)return c.fee?h(c.fee):'-';return m.more?`<details class="xd"><summary><span>${h(m.txt)}~</span><span class="xd-t">상세</span></summary>${feeDetail(c)}</details>`:h(m.txt)+(feesOf(c)[0].note?` <span class="muted">${h(feesOf(c)[0].note)}</span>`:'')})()}</div></div>
    <div class="kvr"><span class="k">이용 시간</span><div class="v">${(()=>{const t=hoursToday(c);if(!t)return '-';const one=(c.hours||[]).length===1;const txt=t==='none'?'오늘 운영 정보 없음':`오늘 ${h(t.s)}–${h(t.e)}`;return one?txt:`<details class="xd"><summary><span>${txt}</span><span class="xd-t">상세</span></summary>${hoursDetail(c)}</details>`})()}</div></div>
    <div class="kvr"><span class="k">편의시설</span><div class="v"><div class="amen">${(c.amen||[]).map(a=>`<span class="am">${h(a)}</span>`).join('')}${(c.amen||[]).includes('주차')?'':'<span class="am-warn"><i aria-hidden="true">!</i>주차 불가</span>'}</div></div></div>
    <div class="kvr"><span class="k">취소 규정</span><div class="v">${c.cancel?`<div class="memo-clip cx" tabindex="0">${h(c.cancel)}</div>`:'-'}</div></div>
    <div class="kvr"><span class="k">메모</span><div class="v">${c.memo?`<div class="memo-clip" tabindex="0" aria-label="메모 (넘치면 스크롤)">${h(c.memo)}</div>`:'-'}</div></div>
    ${c.resident?`<div class="prio"><div class="l">우선 예약 가능 회원 · ${h(c.area||c.district)}${c.workers?' 거주·직장':' 거주'} 기준 ${pm.length}명</div><div class="chips">${pm.length?pm.map(({m,why})=>`<span class="chip ${why==='거주'?'court':''}">${h(m.name)}${why==='직장'?' (직장)':''}</span>`).join(''):'<span class="small muted">해당 지역 회원 없음</span>'}</div></div>`:'<div class="prio-none" aria-hidden="true"></div>'}
    ${courtUrl(c)?`<a class="btn pri c-go" href="${h(courtUrl(c))}" target="_blank" rel="noopener">예약 페이지 열기 ↗</a>`:'<div class="c-go none" aria-hidden="true"></div>'}
    </article>`};
  const cards=KINDS.map(([k,l])=>{const items=list.filter(({c})=>kindOf(c)===k);return items.length?`<section class="plat"><div class="plat-h"><h3>${l} <span class="num muted" style="font-size:13px">${items.length}</span></h3></div><div class="cards">${items.map(card).join('')}</div></section>`:''}).join('');
  // area coverage: which districts have members
  const memAreas={};activeMembers().forEach(m=>{if(m.district)memAreas[m.district]=(memAreas[m.district]||0)+1});
  return `<div class="page-head"><div><h1>코트</h1><p>${MV?'코트별 예약 오픈 일정 · 요금 · 예약 링크':'정기대관 코트 사용 현황 및 추가 코트 예약 관리'}</p></div></div>
  ${rentalSection()}
  <div class="sec-h" id="extra"><div><h2>추가 코트 예약</h2><p class="small muted" style="margin:2px 0 0">예약처별 오픈 규칙·요금·예약 링크</p></div><div class="row"><button class="btn pri" data-act="c-new">코트 추가</button></div></div>
  ${MV?'<div class="postit">추가하고 싶은 코트나 잘못된 정보가 있다면 운영진에게 알려 주세요.</div>':''}
  ${S.courts.length?`<section class="panel"><div class="panel-h"><h2>45일 내 예약 오픈</h2><span class="small muted">주민 우선 오픈은 주황색</span></div>${tl||'<div class="muted small">45일 내 오픈 예정 코트 없음</div>'}</section>
  <div class="toolbar" style="margin-top:16px"><input class="in search" id="c-q" type="search" placeholder="코트 이름 검색" value="${h(courtQ)}" data-cq="1" autocomplete="off"><select class="in" id="c-area" data-carea="1"><option value="">지역 전체</option>${areas.map(a=>`<option${courtArea===a?' selected':''}>${h(a)}</option>`).join('')}</select>${MV?'':`<span class="small muted">회원 거주지: ${Object.entries(memAreas).sort((a,b)=>b[1]-a[1]).map(([a,n])=>`${h(areaLabel(a))} ${n}`).join(' · ')||'미입력'}</span>`}</div>
  ${cards||`<div class="empty">${courtQ?`'${h(courtQ)}' 이름의 코트 없음`:'해당 지역 코트 없음'}</div>`}`:
  `<div class="empty" style="padding:50px 16px"><b>등록된 추가 코트 없음</b>예약 링크·오픈일·주민 우선 여부 입력 시 다음 오픈일까지 남은 기간과 우선 예약 가능 회원 표시<div class="row"><button class="btn pri" data-act="c-new">코트 추가</button></div></div>`}`;
}
document.addEventListener('change',e=>{if(e.target.dataset.carea){courtArea=e.target.value;render()}});
document.addEventListener('input',e=>{if(e.target.dataset&&e.target.dataset.cq){courtQ=e.target.value;render()}});

/* ---------- regular rental court (정기대관) ---------- */
let rentMonth=null,rentYear=null,archFilter='';
function rentalInfo(){return S.rentals.find(r=>r.id==='main')||{name:REG.place+' 테니스장',courts:3,fee:'',from:'',to:'',contact:'',memo:''}}
function satsIn(y,m){const out=[];const d=new Date(y,m,1);while(d.getMonth()===m){if(d.getDay()===REG.weekday)out.push(ymd(d));d.setDate(d.getDate()+1)}return out}
function satState(ds){const rs=regStat(ds);if(rs)return rs.status==='취소'?{k:'cx',l:rs.reason,rs}:{k:'del',l:'미진행',rs};const r=rentalInfo();if((r.from&&ds<r.from)||(r.to&&ds>r.to))return {k:'out',l:'계약 외'};return diffDays(ds)<0?{k:'used',l:'사용'}:{k:'plan',l:'예정'}}
// 청구 기준: 사용·우천·클럽 사정 취소·미진행은 청구, 코트 측 취소는 대체일 사용 시만 청구 (미사용 시 비용 없음)
function billOf(ds){const s=satState(ds);if(s.k==='out')return 'none';if(s.k==='plan')return 'pending';if(s.k==='cx'&&isCourtCx(s.rs)){const m=mkState(s.rs);return m==='사용'?'charge':m==='미사용'?'deduct':'pending'}return 'charge'}
function won(n){return (Number(n)||0).toLocaleString('ko-KR')+'원'}
function rentalSection(){
  const r=rentalInfo();const t=today0();
  if(!rentMonth)rentMonth=`${t.getFullYear()}-${pad(t.getMonth()+1)}`;if(!rentYear)rentYear=t.getFullYear();
  const [y,m]=rentMonth.split('-').map(Number);const sats=satsIn(y,m-1);const fee=Number(r.fee)||0;
  const mc={used:0,cx:0,del:0,plan:0,out:0,charge:0,pending:0};sats.forEach(ds=>{mc[satState(ds).k]++;const b=billOf(ds);if(b==='charge'||b==='pending')mc[b]++});
  const monthRows=sats.map(ds=>{const s=satState(ds);const br=S.brackets.find(b=>b.cfg&&b.cfg.date===ds&&b.status==='확정');
    return `<tr class="${s.k==='cx'||s.k==='del'?'dim':''}"><td class="num">${fmtD(ds)}</td><td><span class="st st-${s.k}">${h(s.l)}</span></td><td class="muted small">${s.rs?h(s.rs.note||''):''}${mkInfo(s.rs)}${br?`<button class="btn sm ghost" data-act="bv-open" data-id="${br.id}">대진표</button>`:''}</td><td style="text-align:right">${RO||s.k==='out'?'':s.rs?`${isCourtCx(s.rs)?`<button class="btn sm" data-act="reg-makeup" data-d="${ds}">대체일</button>`:''}<button class="btn sm ghost" data-act="reg-restore" data-d="${ds}">복구</button>`:`<button class="btn sm ghost" data-act="reg-cancel" data-d="${ds}">취소</button>`}</td></tr>`}).join('');
  // yearly summary
  const months=Array.from({length:12},(_,i)=>{const ss=satsIn(rentYear,i);const o={used:0,cx:0,del:0,plan:0,out:0,reasons:{},charge:0,deduct:0,pending:0};ss.forEach(ds=>{const s=satState(ds);o[s.k]++;const b=billOf(ds);if(b!=='none')o[b]++;if(s.k==='cx')o.reasons[s.l]=(o.reasons[s.l]||0)+1});return o});
  const tot=months.reduce((a,o)=>{['used','cx','del','plan'].forEach(k=>a[k]+=o[k]);Object.entries(o.reasons).forEach(([k,v])=>a.reasons[k]=(a.reasons[k]||0)+v);return a},{used:0,cx:0,del:0,plan:0,reasons:{}});
  const maxCx=Math.max(1,...months.map(o=>o.cx));
  const yearRows=months.map((o,i)=>`<tr><td>${i+1}월</td><td class="num">${o.used}</td>${CANCEL_REASONS.map(k=>`<td class="num${o.reasons[k]?'':' muted'}">${o.reasons[k]||'–'}</td>`).join('')}<td class="num${o.del?'':' muted'}">${o.del||'–'}</td>${MV?'':`<td class="num">${fee?won(o.charge*fee):'–'}</td>`}<td><div class="cxbar"><i style="width:${o.cx/maxCx*100}%"></i></div></td></tr>`).join('');
  // archive
  const arch=S.regstat.slice().filter(x=>!archFilter||x.reason===archFilter||(archFilter==='미진행'&&x.status==='삭제')).sort((a,b)=>b.id.localeCompare(a.id));
  const reasonsUsed=[...new Set(S.regstat.map(x=>x.status==='삭제'?'미진행':x.reason))];
  return `<section class="panel rent">
    <div class="sec-h" style="margin-top:0"><div><h2>정기대관 코트 관리</h2><p class="small muted" style="margin:2px 0 0">${h(r.name)} · 매주 토 ${REG.start}–${REG.end} · ${h(r.courts||3)}면${fee&&!MV?` · 회당 ${won(fee)}`:''}${(r.from||r.to)&&!MV?` · 계약 ${r.from?fmtD(r.from):''}~${r.to?fmtD(r.to):''}`:''}</p>${addrLink(r.address,r.name,r.map)}</div>${RO?'':'<button class="btn" data-act="rent-edit">대관 정보 수정</button>'}</div>
    ${!MV&&(r.memo||r.contact)?`<p class="small muted" style="margin:0 0 12px;white-space:pre-wrap">${[r.contact&&('담당·연락처: '+telText(r.contact)),r.memo&&h(r.memo)].filter(Boolean).join('\n')}</p>`:''}
    <div class="rent-grid">
      <div class="rent-box"><div class="panel-h" style="margin-bottom:8px"><h3>${y}년 ${m}월 사용 현황</h3><div class="row"><button class="btn sm" data-act="rent-m" data-v="-1" aria-label="이전 달">‹</button><button class="btn sm" data-act="rent-m" data-v="0">이번 달</button><button class="btn sm" data-act="rent-m" data-v="1" aria-label="다음 달">›</button></div></div>
        <div class="rent-kpi"><div><b class="num">${mc.used}</b><span>사용</span></div><div><b class="num">${mc.cx}</b><span>취소</span></div><div><b class="num">${mc.del}</b><span>미진행</span></div><div><b class="num">${mc.plan}</b><span>예정</span></div>${MV?'':`<div><b class="num">${fee?won(mc.charge*fee):'–'}</b><span>청구 금액</span></div>`}</div>
        <div class="tbl-wrap"><table class="tbl rtbl"><tbody>${monthRows}</tbody></table></div></div>
      <details class="rent-box rent-fold" id="rent-yr"${lsGet('sbpb-rent-yr',false)?' open':''}><summary><h3>${rentYear}년 연간 현황</h3><span class="led-tg"><span class="tg-o">펼치기</span><span class="tg-c">접기</span> <i>▾</i></span></summary><div class="row rent-nav"><button class="btn sm" data-act="rent-y" data-v="-1" aria-label="이전 해">‹ 이전 해</button><button class="btn sm" data-act="rent-y" data-v="1" aria-label="다음 해">다음 해 ›</button></div>
        <div class="chips" style="margin-bottom:8px"><span class="chip">사용 <b class="num">${tot.used}</b></span>${CANCEL_REASONS.map(k=>`<span class="chip${tot.reasons[k]?' cxchip':''}">${k} <b class="num">${tot.reasons[k]||0}</b></span>`).join('')}<span class="chip">미진행 <b class="num">${tot.del}</b></span>${fee?`<span class="chip court">청구 금액 <b class="num">${won(months.reduce((s,o)=>s+o.charge,0)*fee)}</b></span>`:''}</div>
        <div class="tbl-wrap"><table class="tbl ytbl"><thead><tr><th>월</th><th>사용</th>${CANCEL_REASONS.map(k=>`<th>${k.replace(' 취소','')}</th>`).join('')}<th>미진행</th>${MV?'':'<th>금액</th>'}<th>취소</th></tr></thead><tbody>${yearRows}</tbody></table></div></details>
    </div>
    ${MV?'':'<p class="small muted" style="margin:12px 0 0">분기별 대관료 정산은 <a href="#money">정산 탭</a>에서 확인</p>'}
    <details class="rent-box rent-fold" id="rent-arch" style="margin-top:16px"${lsGet('sbpb-rent-arch',false)?' open':''}><summary><h3>취소 기록 아카이브 <span class="muted small">${S.regstat.length}건</span></h3><span class="led-tg"><span class="tg-o">펼치기</span><span class="tg-c">접기</span> <i>▾</i></span></summary><div class="row rent-nav"><button class="btn sm ${archFilter?'ghost':'pri'}" data-act="arch-f" data-v="">전체</button>${reasonsUsed.map(k=>`<button class="btn sm ${archFilter===k?'pri':'ghost'}" data-act="arch-f" data-v="${h(k)}">${h(k)}</button>`).join('')}</div>
      ${arch.length?`<div class="list arch">${arch.map(x=>`<div class="li"><span class="st st-${x.status==='삭제'?'del':'cx'}">${h(x.status==='삭제'?'미진행':x.reason)}</span><div class="grow"><div class="ttl">${fmtFull(x.id)}</div><div class="sub">${h(x.note||'메모 없음')} · 기록 ${x.createdAt?new Date(x.createdAt).toLocaleDateString('ko-KR'):''}</div>${mkInfo(x)}</div>${RO?'':`${isCourtCx(x)?`<button class="btn sm" data-act="reg-makeup" data-d="${x.id}">대체일</button>`:''}<button class="btn sm ghost" data-act="reg-restore" data-d="${x.id}">복구</button>`}</div>`).join('')}</div>`:'<div class="muted small">취소 기록 없음. 대시보드 캘린더 또는 월별 사용 현황 표에서 취소 처리 시 기록</div>'}
    </details>
  </section>`;
}
ACT['rent-m']=t=>{const v=+t.dataset.v;const tt=today0();if(!v){rentMonth=`${tt.getFullYear()}-${pad(tt.getMonth()+1)}`}else{const [y,m]=rentMonth.split('-').map(Number);const d=new Date(y,m-1+v,1);rentMonth=`${d.getFullYear()}-${pad(d.getMonth()+1)}`}render()};
ACT['rent-y']=t=>{rentYear+=+t.dataset.v;render()};
ACT['arch-f']=t=>{archFilter=t.dataset.v;render()};
ACT['rent-edit']=()=>{const r=rentalInfo();openModal('정기대관 정보',`<label class="f">코트 이름<input class="in" name="name" required value="${h(r.name)}"></label>
  <label class="f">주소 (선택 시 네이버 지도 연결)<input class="in" name="address" value="${h(r.address)}" placeholder="예: 서울 동대문구 서울시립대로 163"></label>
  <div class="grid2"><label class="f">사용 면 수<input class="in" type="number" min="1" name="courts" value="${h(r.courts||3)}"></label><label class="f">회당 대관료 (원)<input class="in" inputmode="numeric" data-comma="1" name="fee" value="${r.fee?h(Number(r.fee).toLocaleString('ko-KR')):''}" placeholder="예: 60,000"></label></div>
  <div class="grid2"><label class="f">계약 시작일${calField(r.from,{name:'from'})}</label><label class="f">계약 종료일${calField(r.to,{name:'to'})}</label></div>
  <label class="f">담당자·연락처<input class="in" name="contact" value="${h(r.contact)}" placeholder="예: 체육시설 관리팀 02-000-0000"></label>
  <label class="f">정산·운영 메모<textarea class="in" name="memo" placeholder="예: 우천 취소분 익월 이월, 코트 측 취소 시 환불">${h(r.memo)}</textarea></label>`,fd=>put('rentals','main',{...rentalInfo(),name:fd.name.trim(),address:(fd.address||'').trim(),courts:Number(fd.courts)||3,fee:numOf(fd.fee),from:fd.from,to:fd.to,contact:fd.contact.trim(),memo:fd.memo.trim()}))};

/* =========================================================
   MONEY (정산): 월 회비 · 행사 정산 · 정기대관 분기 정산
   ========================================================= */
let MONEY_AFTER=null;
let monY=new Date().getFullYear(),monM=new Date().getMonth()+1,ledFocus=null;
let ledOpen=(()=>{const v=lsGet('sbpb-led-open',null);return Array.isArray(v)?new Set(v):null})();
function ledRow(x){
  if(RO)return `<tr class="${x.kind==='in'?'inc':''}"><td>${h(x.item||'')}</td><td class="num">${won(x.amount)}</td><td>${x.kind==='in'?'수입':'지출'}</td><td>${h(x.cat||'')}</td><td>${h(x.payer||'')}</td><td>${fmtD(x.date)}</td><td>${h(x.memo||'')}</td><td></td></tr>`;
  const f=(k,extra='')=>`id="lf-${x.id}-${k}" data-led="${k}" data-id="${x.id}" ${extra}`;
  return `<tr class="${x.kind==='in'?'inc':''}"><td><input class="cell" ${f('item','placeholder="항목" aria-label="항목"')} value="${h(x.item||'')}"></td>
    <td><input class="cell num" inputmode="numeric" ${f('amount','placeholder="0" aria-label="금액"')} value="${x.amount?Number(x.amount).toLocaleString('ko-KR'):''}"></td>
    <td><select class="cell" ${f('kind')} aria-label="구분"><option value="out"${x.kind!=='in'?' selected':''}>지출</option><option value="in"${x.kind==='in'?' selected':''}>수입</option></select></td>
    <td><button type="button" class="cell cpick" ${f('cat')} data-act="cp-open" data-k="cat" aria-haspopup="listbox" aria-label="분류">${x.cat?h(x.cat):'<span class="ph">분류</span>'}<i aria-hidden="true">▾</i></button></td>
    <td><button type="button" class="cell cpick" ${f('payer')} data-act="cp-open" data-k="payer" aria-haspopup="listbox" aria-label="결제·담당">${x.payer?h(x.payer):'<span class="ph">결제·담당</span>'}<i aria-hidden="true">▾</i></button></td>
    <td>${calField(x.date,{extra:f('date'),cell:true,required:true})}</td>
    <td><input class="cell" ${f('memo','placeholder="메모" aria-label="메모"')} value="${h(x.memo||'')}"></td>
    <td>${x.draft?'':`<button type="button" class="cell-x" data-act="led-del" data-id="${x.id}" aria-label="행 삭제">×</button>`}</td></tr>`;
}
const duesCfg=()=>({fee:10000,start:'2026-01',...(S.dues.find(d=>d.id==='cfg')||{})});
const dueOf=(mid,y,mo)=>((S.dues.find(d=>d.id===`${y}-${mid}`)||{}).m||{})[mo];
function dueState(m,y,mo){const c=duesCfg();if(`${y}-${pad(mo)}`<(c.start||''))return 'na';return dueOf(m.id,y,mo)||'none'}
function duesPeople(Y){const ids=new Set(S.dues.filter(d=>Number(d.year)===Y).map(d=>d.memberId));const now=new Date().getFullYear();
  return S.members.filter(m=>!m.sample&&((isCur(m)&&(yearsOf(m).includes(Y)||Y===now))||ids.has(m.id))).sort((x,y)=>(x.name||'').localeCompare(y.name||'','ko'))}
// 모임 통장: 이월 잔액 + 회비(납부 체크 자동) + 정산 기록(행사·일반) 수입 − 지출
const bankCfg=Y=>S.dues.find(d=>d.id==='bank-'+Y)||{};
function duesIncome(Y){const fee=Number(duesCfg().fee)||0;const by=Array(12).fill(0);S.dues.filter(d=>Number(d.year)===Y&&d.memberId).forEach(d=>Object.entries(d.m||{}).forEach(([mo,v])=>{if(v==='paid'&&+mo>=1&&+mo<=12)by[+mo-1]+=fee}));return by}
function bankYear(Y){const du=duesIncome(Y);const mi=du.slice(),mo=Array(12).fill(0);const inc={},out={};const dT=du.reduce((x,y)=>x+y,0);if(dT)inc['회비']=dT;
  S.ledger.filter(x=>(x.date||'').startsWith(String(Y))).forEach(x=>{const m=+(x.date||'').slice(5,7)-1;const v=Number(x.amount)||0;if(!v)return;const k=x.cat||(x.kind==='in'?'기타 수입':'기타');
    if(x.kind==='in'){inc[k]=(inc[k]||0)+v;if(m>=0)mi[m]+=v}else{out[k]=(out[k]||0)+v;if(m>=0)mo[m]+=v}});
  const sum=o=>Object.values(o).reduce((x,y)=>x+y,0);return {inc,out,I:sum(inc),O:sum(out),mi,mo}}
function opening(Y,d=0){const c=bankCfg(Y);if(c.opening!==undefined&&c.opening!==null&&c.opening!=='')return Number(c.opening)||0;if(Y<=CLUB_Y||d>8)return 0;const p=bankYear(Y-1);return opening(Y-1,d+1)+p.I-p.O}
const LED_OUT=['코트 대여','식비','음료·간식','공·용품','상품·시상','교통','숙박','기타'];
const LED_IN=['참가비','회비 지원','후원','기타 수입'];
function ledSum(evId){const es=S.ledger.filter(x=>(x.eventId||'')===(evId||''));const inc=es.filter(x=>x.kind==='in').reduce((s,x)=>s+(Number(x.amount)||0),0);const out=es.filter(x=>x.kind!=='in').reduce((s,x)=>s+(Number(x.amount)||0),0);return {es,inc,out}}
function billYear(y){return Array.from({length:12},(_,i)=>{const o={charge:0,deduct:0,pending:0};satsIn(y,i).forEach(ds=>{const b=billOf(ds);if(b!=='none')o[b]++});return o})}

function bankHtml(Y){
  const B=bankYear(Y),op=opening(Y),cfg=bankCfg(Y),bal=op+B.I-B.O;const manual=cfg.opening!==undefined&&cfg.opening!==null&&cfg.opening!=='';
  const tot=B.I+B.O;const ip=tot?Math.round(B.I/tot*100):0;
  const brk=(o,T,cls)=>{const es=Object.entries(o).sort((x,y)=>y[1]-x[1]);const mx=Math.max(1,...es.map(e=>e[1]));return es.length?es.map(([k,v])=>`<div class="bk-row"><span class="bk-k">${h(k)}</span><div class="tr"><div class="fl ${cls}" style="width:${v/mx*100}%"></div></div><span class="num">${won(v)}</span><span class="num muted bk-p">${T?Math.round(v/T*100):0}%</span></div>`).join(''):'<div class="muted small">기록 없음</div>'};
  const now=new Date();const lastM=Y===now.getFullYear()?now.getMonth()+1:Y<now.getFullYear()?12:0;let run=op;
  const firstM=B.mi.concat().map((v,i)=>v||B.mo[i]).findIndex(Boolean);const mrows=firstM<0?'':Array.from({length:lastM},(_,i)=>{run+=B.mi[i]-B.mo[i];if(i<firstM)return '';return `<tr><td>${i+1}월</td><td class="num inc">${B.mi[i]?'+'+won(B.mi[i]):'–'}</td><td class="num out">${B.mo[i]?'-'+won(B.mo[i]):'–'}</td><td class="num${run<0?' neg':''}">${won(run)}</td></tr>`}).join('');
  const act=cfg.actual!==undefined&&cfg.actual!==null&&cfg.actual!=='';const diff=act?Number(cfg.actual)-bal:0;
  return `<section class="panel"><div class="panel-h"><div><h2>모임 통장</h2><div class="small muted">${Y}년 수입·지출 전체 흐름 · 회비는 납부 체크 기준 자동 집계 · 그 외 수입·지출은 행사 정산(행사 외 일반 포함) 기록 기준</div></div>${RO?'':'<button class="btn sm" data-act="bank-cfg">잔액 설정</button>'}</div>
    <div class="led-kpi bank-kpi"><div><span>${Y-1}년 이월 잔액${manual?'':' · 자동'}</span><b class="num">${won(op)}</b></div><div><span>${Y}년 수입</span><b class="num inc">+${won(B.I)}</b></div><div><span>${Y}년 지출</span><b class="num out">-${won(B.O)}</b></div><div class="bal"><span>현재 잔액 (장부 기준)</span><b class="num${bal<0?' neg':''}">${won(bal)}</b></div></div>
    ${act?`<div class="need${Math.abs(diff)>0?' warn':''}" style="margin-top:10px">통장 실잔액 <b>${won(cfg.actual)}</b>${cfg.actualAt?` (${fmtD(cfg.actualAt)} 확인)`:''} · 장부와 차이 <b>${diff===0?'없음':(diff>0?'+':'')+won(diff)}</b>${diff?' · 누락된 수입·지출 기록 확인 필요':''}</div>`:''}
    <div class="bk-ratio"><div class="bk-bar" role="img" aria-label="수입 ${ip}%, 지출 ${100-ip}%">${tot?`<i class="inc" style="width:${ip}%"></i><i class="out" style="width:${100-ip}%"></i>`:''}</div><div class="small muted">${tot?`수입 ${ip}% · 지출 ${100-ip}% · 수입 대비 지출 ${B.I?Math.round(B.O/B.I*100):0}%`:'기록된 수입·지출 없음'}</div></div>
    <div class="bk-grid2"><div><h3 class="bk-h">수입 구성 <span class="num muted">${won(B.I)}</span></h3>${brk(B.inc,B.I,'inc')}</div><div><h3 class="bk-h">지출 구성 <span class="num muted">${won(B.O)}</span></h3>${brk(B.out,B.O,'out')}</div></div>
    ${lastM?`<h3 class="bk-h" style="margin-top:16px">월별 흐름</h3><div class="xwrap"><table class="tbl ytbl bk-tbl"><thead><tr><th>월</th><th>수입</th><th>지출</th><th>월말 잔액</th></tr></thead><tbody><tr class="muted"><td>이월</td><td></td><td></td><td class="num">${won(op)}</td></tr>${mrows}</tbody></table></div>`:''}
    <p class="small muted" style="margin:10px 0 0;line-height:1.6">공 구입 등 행사와 무관한 지출은 행사 정산의 '행사 외 일반'에 기록 · 정기대관료는 정기대관 코트 정산의 분기별 '납부 기록'으로 반영 · ${Y+1}년 이월 잔액은 ${Y}년 말 잔액으로 자동 계산</p></section>`;
}
ACT['bank-cfg']=()=>{const Y=monY;const c=bankCfg(Y);const auto=(()=>{if(Y<=CLUB_Y)return 0;const p=bankYear(Y-1);return opening(Y-1)+p.I-p.O})();const fm=v=>v===undefined||v===null||v===''?'':Number(v).toLocaleString('ko-KR');
  openModal(`${Y}년 모임 통장 설정`,`<label class="f">${Y-1}년 이월 잔액 (원)<input class="in" inputmode="numeric" data-comma="1" name="opening" value="${fm(c.opening)}" placeholder="${Y<=CLUB_Y?'예: 500,000':'비우면 자동 '+auto.toLocaleString('ko-KR')}"></label>
  <p class="small muted" style="margin:0">${Y<=CLUB_Y?'모임 통장 시작 잔액 입력':'비워 두면 '+(Y-1)+'년 장부 잔액으로 자동 이월'}</p>
  <div class="grid2"><label class="f">통장 실잔액 (선택)<input class="in" inputmode="numeric" data-comma="1" name="actual" value="${fm(c.actual)}" placeholder="은행 앱 잔액"></label><label class="f">확인 날짜${calField(c.actualAt||ymd(today0()),{name:'actualAt'})}</label></div>
  <p class="small muted" style="margin:0">실잔액 입력 시 장부 잔액과 차이 표시. 차이가 있으면 누락된 기록 확인</p>`,
  fd=>put('dues','bank-'+Y,{opening:String(fd.opening||'').trim()===''?null:numOf(fd.opening),actual:String(fd.actual||'').trim()===''?null:numOf(fd.actual),actualAt:fd.actualAt||''}))};
ACT['rent-pay']=async t=>{const Y=+t.dataset.y,q=+t.dataset.q,amt=+t.dataset.amt;if(!t.dataset.confirm){t.dataset.confirm='1';t.textContent=`${won(amt)} 지출 기록`;t.classList.add('pri');return}
  try{await put('ledger',uid(),{eventId:'',kind:'out',cat:'코트 대여',item:`${Y}년 ${q}분기 정기대관료`,amount:amt,payer:'회비 통장',memo:'',date:ymd(today0()),rentQ:`${Y}-${q}`,createdAt:Date.now()});toast(`${q}분기 대관료 지출 기록 완료`)}catch(e){}};
/* ---------- 정산 › 공 재고: 구매(몇 구짜리 몇 통) · 사용(몇 통 개봉, 쓴 공은 연습구로) · 연습구 조정 ----------
   balls 문서: {date,kind:'buy'|'use'|'prac',per(구),cans(통),price,toPrac,n(연습구 증감),note} */
const BALL_PER=[2,3,4];
function ballStock(){const st={};BALL_PER.forEach(p=>st[p]=0);let prac=0;
  (S.balls||[]).forEach(b=>{const per=+b.per||0,c=+b.cans||0;if(b.kind==='buy')st[per]=(st[per]||0)+c;else if(b.kind==='use'){st[per]=(st[per]||0)-c;if(b.toPrac)prac+=c*per}else if(b.kind==='prac')prac+=+b.n||0});
  return {st,prac}}
const BALL_MEMO='공 사용량: 하루 약 3~4캔\n공 구매처: 쿠팡 · 36캔 박스 구매 시 약 3달 사용\n연습구: 개봉한 공을 모아 에코백에 보관 · 개인 연습구는 각자 지참\n보관 장소: 시립대 사물함\n참고: 헤드 공은 용코치님이 여러 브랜드를 직접 사용해 보고 선정 · 겨울에는 추위로 공이 잘 튀지 않을 수 있어 여분 확보 권장';
const ballInfo=()=>(S.balls||[]).find(b=>b.id==='info')||{};
function ballsHtml(Y){const {st,prac}=ballStock();const bi=ballInfo();const rows=(S.balls||[]).filter(b=>b.kind!=='info').slice().sort((x,y)=>(y.date||'').localeCompare(x.date||'')||(y.at||0)-(x.at||0));
  const yb=rows.filter(b=>b.kind==='buy'&&(b.date||'').startsWith(Y+''));const yu=rows.filter(b=>b.kind==='use'&&(b.date||'').startsWith(Y+''));
  const pers=BALL_PER.filter(p=>st[p]);const totalBalls=BALL_PER.reduce((s,p)=>s+st[p]*p,0);
  const line=b=>b.kind==='buy'?`<b>구매</b> ${b.per}구 ${b.cans}통${b.price?` · ${won(b.price)}`:''}`:b.kind==='use'?`<b>사용</b> ${b.per}구 ${b.cans}통 개봉${b.toPrac?` · 연습구 +${b.cans*b.per}`:''}`:`<b>연습구</b> ${(+b.n>0?'+':'')+b.n}개`;
  const PER_N=5;const shown=ballMore?rows:rows.slice(0,PER_N);
  return `<section class="panel balls"><div class="panel-h"><h2>공 재고</h2>${RO?'':`<div class="row"><button class="btn sm" data-act="ball-add" data-k="buy">구매</button><button class="btn sm" data-act="ball-add" data-k="use">사용</button><button class="btn sm" data-act="ball-add" data-k="prac">연습구 조정</button></div>`}</div>
    ${bi.memo||bi.url||!RO?`<div class="ball-info"><div class="bi-h"><b>참고</b>${RO?'':'<button type="button" class="btn sm ghost" data-act="ball-info">수정</button>'}</div>${bi.memo?`<p class="bi-t">${h(bi.memo)}</p>`:'<p class="bi-t muted">메모 없음 · 수정 눌러 구매처 · 보관 장소 등 입력</p>'}${safeUrl(bi.url)?`<a class="btn sm pri bi-go" href="${h(safeUrl(bi.url))}" target="_blank" rel="noopener">공 구매 바로가기</a>`:''}</div>`:''}
    <div class="ball-sum"><div class="bs"><span class="l">새 공</span><b class="num">${pers.length?pers.map(p=>`${p}구 ${st[p]}통`).join(' · '):'0통'}</b><span class="small muted">총 ${totalBalls}구</span></div>
      <div class="bs"><span class="l">연습구</span><b class="num">${prac}개</b></div>
      <div class="bs"><span class="l">${Y}년</span><b class="num">구매 ${yb.reduce((s,b)=>s+(+b.cans||0),0)}통 · 사용 ${yu.reduce((s,b)=>s+(+b.cans||0),0)}통</b><span class="small muted">구매 금액 ${won(yb.reduce((s,b)=>s+(+b.price||0),0))}</span></div></div>
    ${BALL_PER.some(p=>st[p]<0)?'<p class="small" style="margin:8px 0 0;color:var(--warn)">재고가 음수인 종류가 있음 · 구매 기록 확인 필요</p>':''}
    <div class="list ball-list">${shown.length?shown.map(b=>`<div class="li${RO?'':' click'}" ${RO?'':`data-act="ball-edit" data-id="${b.id}"`}><span class="ball-dot bd-${b.kind}"></span><div class="grow"><div class="ttl">${line(b)}</div><div class="sub">${fmtD(b.date)}${b.note?' · '+h(b.note):''}</div></div></div>`).join(''):'<div class="muted small" style="padding:8px 0">기록 없음 · 구매부터 기록</div>'}</div>
    ${rows.length>PER_N?`<button class="btn sm ghost ev-more" data-act="ball-more">${ballMore?'접기':`기록 ${rows.length-PER_N}건 더 보기`}</button>`:''}</section>`}
ACT['ball-info']=()=>{const bi=ballInfo();openModal('공 재고 참고',`<label class="f">메모<textarea class="in" name="memo" rows="7" placeholder="예: 공 구매처 · 보관 장소 · 사용량">${h(bi.memo||'')}</textarea></label><label class="f">공 구매 링크<input class="in" name="url" type="url" inputmode="url" value="${h(bi.url||'')}" placeholder="https://"></label>`,
  async fd=>{const url=(fd.url||'').trim();if(url&&!safeUrl(url)){toast('링크는 https://로 시작');throw new Error('keep')}await put('balls','info',{kind:'info',memo:(fd.memo||'').trim(),url,at:Date.now()});toast('참고 메모 저장');render()})};
let ballMore=false;ACT['ball-more']=()=>{ballMore=!ballMore;render()};
function ballForm(k,b={}){const per=`<label class="f">종류<select class="in" name="per">${BALL_PER.map(p=>`<option value="${p}"${(+b.per||3)===p?' selected':''}>${p}구짜리 (1통 ${p}개)</option>`).join('')}</select></label>`;
  const date=`<label class="f">날짜${calField(b.date||ymd(today0()),{name:'date',required:true})}</label>`;const note=`<label class="f">메모 (선택)<input class="in" name="note" value="${h(b.note||'')}" placeholder="${k==='buy'?'예: 던롭 포트 · 온라인 구매':k==='use'?'예: 정기모임 · MT':'예: 낡은 공 버림 · 기증'}"></label>`;
  if(k==='buy')return `<div class="grid2">${date}${per}</div><div class="grid2"><label class="f">수량 (통)<input class="in" name="cans" inputmode="numeric" data-selall="1" value="${h(b.cans||'')}" required></label><label class="f">금액 (원 · 선택)<input class="in" name="price" inputmode="numeric" data-comma="1" data-selall="1" value="${b.price?Number(b.price).toLocaleString('ko-KR'):''}"></label></div>${note}`;
  if(k==='use')return `<div class="grid2">${date}${per}</div><label class="f">개봉 수량 (통)<input class="in" name="cans" inputmode="numeric" data-selall="1" value="${h(b.cans||'')}" required></label><label class="check"><input type="checkbox" name="toPrac"${b.toPrac!==false?' checked':''}> 쓴 공은 연습구로 (통 × 구 수만큼 연습구 추가)</label>${note}`;
  return `${date}<div class="grid2"><label class="f">변경<select class="in" name="sign"><option value="-"${+b.n<0||b.n==null?' selected':''}>빼기 (버림 · 분실)</option><option value="+"${+b.n>0?' selected':''}>더하기 (기증 · 발견)</option></select></label><label class="f">개수<input class="in" name="n" inputmode="numeric" data-selall="1" value="${b.n?Math.abs(b.n):''}" required></label></div>${note}`}
const ballFromFd=(k,fd)=>{const o={kind:k,date:fd.date,note:(fd.note||'').trim()};if(k==='prac'){o.n=(fd.sign==='+'?1:-1)*numOf(fd.n)}else{o.per=+fd.per;o.cans=numOf(fd.cans);if(k==='buy')o.price=numOf(fd.price);else o.toPrac=!!fd.toPrac}return o};
const BALL_T={buy:'공 구매',use:'공 사용',prac:'연습구 조정'};
ACT['ball-add']=t=>{const k=t.dataset.k;openModal(BALL_T[k],ballForm(k),async fd=>{const o=ballFromFd(k,fd);if(k!=='prac'&&!o.cans){toast('수량 입력 필요');throw new Error('keep')}if(k==='prac'&&!o.n){toast('개수 입력 필요');throw new Error('keep')}
  await put('balls',uid(),{...o,at:Date.now()});toast(`${BALL_T[k]} 기록`);render()})};
ACT['ball-edit']=t=>{const b=(S.balls||[]).find(x=>x.id===t.dataset.id);if(!b)return;
  openModal(BALL_T[b.kind]+' 수정',ballForm(b.kind,b),async fd=>{const {id,...rest}=b;await put('balls',b.id,{...rest,...ballFromFd(b.kind,fd)});toast('수정 완료');render()},`<button type="button" class="btn danger" data-act="ball-del" data-id="${b.id}">삭제</button>`)};
ACT['ball-del']=async t=>{if(!await askDel('공 재고 기록'))return;await del('balls',t.dataset.id);closeModal();toast('기록 삭제');render()};
/* 구글 연동 (공용 구글 계정 Apps Script → gsync, 운영진 전용 · 회원 읽기 차단) */
const gsOf=id=>(S.gsync||[]).find(x=>x.id===id);
const gDoc=u=>{const v=safeUrl(u);return /^https:\/\/docs\.google\.com\//.test(v)?v:''};/* 보안: 구글 문서 주소만 링크 */
const gsAt=t=>{const d=new Date(Number(t)||0);return t?`${d.getMonth()+1}.${d.getDate()} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`:''};
const gOpen=(u,l)=>u?`<a class="btn sm" href="${h(u)}" target="_blank" rel="noopener noreferrer">${l}</a>`:'';
function gLedgerHtml(){const g=gsOf('ledger');
  if(!g)return `<section class="panel gled"><div class="panel-h"><div><h2>회계장부</h2><div class="small muted">구글 시트 연동 전 · 공용 계정 동기화 설정 후 자동 표시</div></div></div></section>`;
  const mo=Number(String(g.month||'').split('-')[1])||'';const n=v=>Number(v)||0;const bal=n(g.balance);
  const rows=(g.recent||[]).slice(0,5).map(r=>`<div class="gl-row"><span class="gl-d num">${h(fmtD(r.date)||r.date||'')}</span><span class="gl-t">${h(r.item||'–')}${r.memo?`<span class="muted small">${h(r.memo)}</span>`:''}</span><span class="num ${r.kind==='in'?'inc':'out'}">${r.kind==='in'?'+':'-'}${won(n(r.amount))}</span></div>`).join('')||'<div class="muted small">기록 없음</div>';
  return `<section class="panel gled"><div class="panel-h"><div><h2>회계장부</h2><div class="small muted">구글 시트 기준${g.syncedAt?` · ${gsAt(g.syncedAt)} 동기화`:''}</div></div>${gOpen(gDoc(g.url),'회계장부 열기')}</div>
    ${g.error?`<div class="need warn">동기화 오류 · ${h(g.error)}</div>`:''}
    <div class="led-kpi bank-kpi gl-kpi"><div class="bal"><span>현재 잔액</span><b class="num${bal<0?' neg':''}">${won(bal)}</b></div><div><span>${mo}월 수입</span><b class="num inc">+${won(n(g.monthIn))}</b></div><div><span>${mo}월 지출</span><b class="num out">-${won(n(g.monthOut))}</b></div></div>
    <h3 class="bk-h" style="margin-top:16px">최근 내역</h3><div class="gl-list">${rows}</div></section>`}
function meetBox(ev){if(ev.type!=='회의'||MV)return '';const g=gsOf('meet_'+ev.id);const u=g&&gDoc(g.url);
  if(!u)return `<div class="gdoc"><div class="gdoc-h"><b>회의록</b></div><p class="muted small">구글 독스 회의록 자동 생성 대기 (등록 후 최대 5분)</p></div>`;
  const t=String(g.text||'').trim();
  return `<div class="gdoc"><div class="gdoc-h"><b>회의록</b>${g.syncedAt?`<span class="small muted">${gsAt(g.syncedAt)} 동기화</span>`:''}${gOpen(u,'구글 독스에서 열기')}</div>${guide('일시 · 장소 · 참여자는 이벤트 수정에서 변경 · 회의주제 · 회의내용은 구글 독스에서 작성')}${Array.isArray(g.blocks)&&g.blocks.length?gBlocks(g.blocks):t?`<div class="gdoc-body">${h(t)}</div>`:'<p class="muted small">작성된 내용 없음</p>'}</div>`}
/* 회의록 문서 구조 표시: 표 항목(kv) · 제목 줄(h) · 번호 목록(li) · 문단(p) */
function gBlocks(bs){let o='',kv='';const flush=()=>{if(kv){o+=`<dl class="gd-kv">${kv}</dl>`;kv=''}};
  bs.forEach(b=>{if(!b||typeof b!=='object')return;const x=String(b.x||'');
    if(b.t==='kv'){kv+=`<dt>${h(b.k||'')}</dt><dd${b.v?'':' class="muted"'}>${b.v?h(b.v):'–'}</dd>`;return}flush();
    if(b.t==='h'){if(x!=='회의록')o+=`<div class="gd-h">${h(x)}</div>`}
    else if(b.t==='li'){const lv=Math.max(0,Math.min(4,Number(b.lv)||0));o+=`<div class="gd-li" style="--lv:${lv}"><span class="gd-m">${h(String(b.m||'•'))}</span><span>${h(x)}</span></div>`}
    else if(x)o+=`<p class="gd-p">${h(x)}</p>`});
  flush();return `<div class="gdoc-body gd">${o}</div>`}
function viewMoney(){
  const Y=monY,M=monM;const cfg=duesCfg();const fee=Number(cfg.fee)||0;const ppl=duesPeople(Y);
  // ----- dues: month -----
  const cnt={paid:0,none:0,free:0,na:0};ppl.forEach(m=>cnt[dueState(m,Y,M)]++);
  const segBtns=(m,s)=>RO?`<span class="due-st ${s}">${s==='paid'?'납부':s==='free'?'면제':'미납'}</span>`:`<div class="seg due-seg">${[['paid','납부'],['none','미납']].concat(s==='free'?[['free','면제']]:[]).map(([v,l])=>`<button class="${s===v?'on '+v:''}" data-act="due-set" data-id="${m.id}" data-y="${Y}" data-m="${M}" data-v="${v==='none'?'':v}" aria-pressed="${s===v}">${l}</button>`).join('')}</div>`;
  const rows=ppl.map(m=>{const s=dueState(m,Y,M);return `<div class="due-row${isCur(m)?'':' dim'}"><div class="grow"><b>${h(m.name)}</b>${ST(m)!=='활동'?' '+stChip(m):''}</div>${s==='na'?'<span class="muted small">회비 시작 전</span>':segBtns(m,s)}</div>`}).join('')||'<div class="muted small" style="padding:12px 0">대상 회원 없음</div>';
  // ----- dues: year grid -----
  let yTot=0;
  const yRows=ppl.map(m=>{let n=0;const cells=Array.from({length:12},(_,i)=>{const v=dueState(m,Y,i+1);if(v==='paid')n++;return `<td class="dc ${v}${i+1===M?' cur':''}" data-act="mon-m" data-v="${i+1}" title="${i+1}월">${v==='paid'?'●':v==='free'?'면':v==='na'?'':'○'}</td>`}).join('');yTot+=n;
    return `<tr class="${isCur(m)?'':'dim'}"><th>${h(m.name)}</th>${cells}<td class="num">${n}</td><td class="num">${fee?won(n*fee):'–'}</td></tr>`}).join('');
  const colSum=Array.from({length:12},(_,i)=>ppl.filter(m=>dueState(m,Y,i+1)==='paid').length);
  const dues=`<section class="panel"><div class="panel-h"><div><h2>월 회비</h2><div class="small muted">월 ${won(fee)} · ${cfg.start?cfg.start.replace('-','년 ')+'월부터':''} · ${Y}년 누적 ${won(yTot*fee)}</div></div>${RO?'':'<button class="btn sm" data-act="due-cfg">회비 설정</button>'}</div>
    <div class="due-top"><div class="row"><button class="btn sm" data-act="mon-step" data-v="-1" aria-label="이전 달">‹</button><b class="due-mon">${Y}년 ${M}월</b><button class="btn sm" data-act="mon-step" data-v="1" aria-label="다음 달">›</button></div>
      <div class="chips"><span class="chip ok">납부 ${cnt.paid}</span><span class="chip warn">미납 ${cnt.none}</span>${cnt.free?`<span class="chip">면제 ${cnt.free}</span>`:''}<span class="chip court">${M}월 걷은 금액 ${won(cnt.paid*fee)}</span></div></div>
    <div class="due-list">${rows}</div>
    ${cnt.none&&!RO?`<details class="recruit" id="due-pv"${lsGet('sbpb-due-pv',false)?' open':''}><summary><span>미납 안내 문구 미리보기</span><span class="led-tg"><span class="tg-o">펼치기</span><span class="tg-c">접기</span> <i>▾</i></span></summary><pre class="rtext">${h(dueText())}</pre><button class="btn sm" data-act="due-copy">문구 복사</button></details>`:''}
    <details class="due-yr" id="due-yr"${lsGet('sbpb-due-yr',false)?' open':''}><summary><h3>${Y}년 납부 현황</h3><span class="led-tg"><span class="tg-o">펼치기</span><span class="tg-c">접기</span> <i>▾</i></span></summary>
    ${guide('월 선택 시 납부 체크로 이동')}<div class="small muted" style="margin:0 0 8px">● 납부 · ○ 미납 · 면 면제</div>
    <div class="xwrap"><table class="dtbl"><thead><tr><th>이름</th>${Array.from({length:12},(_,i)=>`<td class="${i+1===M?'cur':''}">${i+1}</td>`).join('')}<td>횟수</td><td>금액</td></tr></thead><tbody>${yRows}</tbody>
    <tfoot><tr><th>합계</th>${colSum.map((n,i)=>`<td class="num${i+1===M?' cur':''}">${n||''}</td>`).join('')}<td class="num">${yTot}</td><td class="num">${fee?won(yTot*fee):'–'}</td></tr></tfoot></table></div></details></section>`;
  // ----- event ledger (accordion + editable sheet) -----
  const evs=S.events.filter(e=>(e.date||'').startsWith(String(Y))&&(!['개인대회','회의'].includes(e.type)||ledSum(e.id).es.length)).sort((x,y)=>(y.date||'').localeCompare(x.date||''));
  if(ledOpen===null&&S.ledger.length){const f=evs.find(e=>ledSum(e.id).es.length);if(f)ledOpen=new Set([f.id])}
  const acc=(id,title,sub)=>{const s=ledSum(id);const open=!!ledOpen&&ledOpen.has(id);const ev=id?S.events.find(e=>e.id===id):null;const head=Number(ev&&ev.headcount)||0;
    const rows=(s.es.length?s.es.slice().sort((x,y)=>(x.createdAt||0)-(y.createdAt||0)):RO?[]:[{id:'new:'+(id||'gen'),draft:true,eventId:id,kind:'out',date:ev&&ev.date?ev.date:ymd(today0())}]).map(ledRow).join('');
    const byCat={};s.es.filter(x=>x.kind!=='in').forEach(x=>{const k=x.cat||'기타';byCat[k]=(byCat[k]||0)+(Number(x.amount)||0)});
    const body=open?`<div class="led-body"><div class="xwrap" data-ks="led-${id||'gen'}"><table class="lsheet"><thead><tr><th style="min-width:170px">항목</th><th style="width:112px">금액</th><th style="width:76px">구분</th><th style="width:110px">분류</th><th style="width:120px">결제·담당</th><th style="width:150px">날짜</th><th style="min-width:130px">메모</th><th style="width:40px"></th></tr></thead>
      <tbody>${rows||`<tr><td colspan="8" class="muted small" style="padding:12px;text-align:center">${RO?'기록 없음':'+ 행 추가 버튼으로 항목 입력'}</td></tr>`}</tbody>
      <tfoot><tr><td>잔액 (수입 − 지출)</td><td class="num${s.inc-s.out<0?' neg':''}">${won(s.inc-s.out)}</td><td colspan="6">수입 ${won(s.inc)} · 지출 ${won(s.out)}${head&&s.out?` · 1인당 ${won(Math.round(s.out/head))}`:''}${ev&&ev.budget?` · 예산 대비 ${Math.round(s.out/ev.budget*100)}%`:''}</td></tr></tfoot></table></div>
      ${RO?'':`<button class="btn led-add" data-act="led-row" data-id="${id}">+ 행 추가</button>`}
      ${Object.keys(byCat).length>1?`<div class="small muted" style="margin-top:8px">분류별 지출 · ${Object.entries(byCat).sort((x,y)=>y[1]-x[1]).map(([k,v])=>`${h(k)} ${won(v)}`).join(' · ')}</div>`:''}</div>`:'';
    return `<div class="led-acc${open?' open':''}"><div class="led-hd" data-act="led-tog" data-id="${id}" role="button" tabindex="0" aria-expanded="${open}"><div class="grow"><div class="ttl">${h(title)}</div><div class="sub">${sub}</div></div><div class="led-mini">${s.es.length?`<span class="num">-${won(s.out)}</span>${s.inc?`<span class="num inc">+${won(s.inc)}</span>`:''}`:'<span class="muted small">기록 없음</span>'}</div><span class="led-tg">${open?'접기':'펼치기'}<i aria-hidden="true">▾</i></span></div>${body}</div>`};
  const ledger=`<section class="panel" style="margin-top:16px"><div class="panel-h"><div><h2>행사 정산</h2></div></div>${guide('행사 눌러 펼치기 · 칸 입력 시 자동 저장')}
    <div class="led-accs">${evs.map(e=>acc(e.id,e.title,`${fmtD(e.date)} · ${h(e.type)}`)).join('')}${acc('','행사 외 일반','공·용품 구입 등 행사와 무관한 지출·수입')}</div>
    <datalist id="led-cats">${LED_OUT.concat(LED_IN).map(v=>`<option value="${v}">`).join('')}</datalist><datalist id="led-payers">${S.members.filter(m=>isStaff(m)&&isCur(m)).map(m=>`<option value="${h(m.name)}">`).join('')}<option value="총무 카드"><option value="회비 통장"></datalist></section>`;
  // ----- regular court quarterly -----
  const r=rentalInfo();const rfee=Number(r.fee)||0;const by=billYear(Y);
  const quarter=`<section class="panel" style="margin-top:16px"><div class="panel-h"><div><h2>정기대관 코트 정산</h2><div class="small muted">${h(r.name)} · 분기별 청구${rfee?` · 회당 ${won(rfee)}`:' · 회당 대관료는 코트 탭 대관 정보에서 입력'}</div></div><a href="#courts">코트 탭</a></div>
    <div class="xwrap"><table class="tbl ytbl"><thead><tr><th>분기</th><th>청구 회차</th><th>차감 (대체일 미사용)</th><th>대기 (예정·대체일 미정)</th><th>청구 금액</th><th>예상 금액</th><th>납부</th></tr></thead><tbody>${[0,1,2,3].map(q=>{const ms=by.slice(q*3,q*3+3);const t=k=>ms.reduce((n,o)=>n+o[k],0);return `<tr><td>${q+1}분기 <span class="muted small">${q*3+1}–${q*3+3}월</span></td><td class="num">${t('charge')}</td><td class="num${t('deduct')?'':' muted'}">${t('deduct')||'–'}</td><td class="num${t('pending')?'':' muted'}">${t('pending')||'–'}</td><td class="num">${rfee?won(t('charge')*rfee):'–'}</td><td class="num muted">${rfee?won((t('charge')+t('pending'))*rfee):'–'}</td><td>${(()=>{const pd=S.ledger.find(x=>x.rentQ===`${Y}-${q+1}`);if(pd)return `<span class="chip ok">납부 ${won(pd.amount)}</span>`;const amt=t('charge')*rfee;return RO||!amt?'<span class="muted small">–</span>':`<button class="btn sm" data-act="rent-pay" data-y="${Y}" data-q="${q+1}" data-amt="${amt}">납부 기록</button>`})()}</td></tr>`}).join('')}</tbody></table></div>
    <p class="small muted" style="margin:8px 0 0;line-height:1.6">청구: 사용 · 우천 취소 · 클럽 사정 취소(행사 대체·기타) · 미진행 · 코트 측 취소 후 대체일 사용. 차감: 코트 측 취소 후 대체일 미사용(비용 없음). 대기: 예정 회차 및 대체일 미정·예정 회차</p></section>`;
  return `<div class="page-head"><div><h1>정산</h1><p>월 회비 납부 · 행사 비용 · 정기대관 분기 정산 · 공 재고</p></div><div class="row"><button class="btn sm" data-act="mon-y" data-v="-1" aria-label="이전 해">‹</button><b class="num" style="font-size:16px">${Y}년</b><button class="btn sm" data-act="mon-y" data-v="1" aria-label="다음 해">›</button></div></div>
  ${gLedgerHtml()}${bankHtml(Y)}${dues}${ledger}${quarter}${ballsHtml(Y)}`;
}
ACT['mon-y']=t=>{monY+=+t.dataset.v;render()};
ACT['mon-m']=t=>{monM=+t.dataset.v;render();const l=$('.due-top');l&&l.scrollIntoView({behavior:'smooth',block:'start'})};
ACT['mon-step']=t=>{let m=monM+(+t.dataset.v);if(m<1){m=12;monY--}if(m>12){m=1;monY++}monM=m;render()};
ACT['due-set']=async t=>{const {id,y,m,v}=t.dataset;const did=`${y}-${id}`;const cur=S.dues.find(d=>d.id===did);const mm={...((cur&&cur.m)||{})};if(v)mm[m]=v;else delete mm[m];
  t.closest('.seg').querySelectorAll('button').forEach(b=>{const on=b===t;b.className=on?'on '+(b.dataset.v||'none'):'';b.setAttribute('aria-pressed',String(on))});
  try{await put('dues',did,{year:+y,memberId:id,m:mm})}catch(e){render()}};
ACT['due-cfg']=()=>{const c=duesCfg();openModal('회비 설정',`<div class="grid2"><label class="f">월 회비 (원)<input class="in" inputmode="numeric" data-comma="1" name="fee" value="${h(Number(c.fee||0).toLocaleString('ko-KR'))}" required></label><label class="f">회비 시작 월${wheelField(c.start,'start','ym','회비 시작 월')}</label></div><p class="small muted" style="margin:0">시작 월 이전은 납부 대상에서 제외</p>`,fd=>put('dues','cfg',{fee:numOf(fd.fee),start:fd.start||''}))};
function dueText(){const Y=monY,M=monM;const fee=Number(duesCfg().fee)||0;const un=duesPeople(Y).filter(m=>isCur(m)&&dueState(m,Y,M)==='none');
  return `[SBPB ${M}월 회비 안내]\n${M}월 회비 ${won(fee)} 미납 확인 부탁드립니다 🙏\n${un.map(m=>m.name).join(', ')}`}
document.addEventListener('toggle',e=>{if(e.target.id==='due-pv')lsSet('sbpb-due-pv',e.target.open);if(e.target.id==='due-yr')lsSet('sbpb-due-yr',e.target.open)},true);
ACT['due-copy']=async()=>{const txt=dueText();
  try{await navigator.clipboard.writeText(txt);toast('미납 안내 문구 복사 완료')}catch(e){openModal('미납 안내 문구',`<textarea class="in" rows="5" readonly>${h(txt)}</textarea><div class="guide"><span class="g-i" aria-hidden="true">i</span><span class="g-t">문구 길게 눌러 복사</span></div>`,async()=>{})}};
// ledger entries
function ledForm(x={}){
  const evs=S.events.filter(e=>e.date).sort((p,q)=>(q.date||'').localeCompare(p.date||'')).slice(0,60);
  return `<div class="f">구분<div class="cbchips">${[['out','지출'],['in','수입']].map(([v,l])=>`<label><input type="radio" name="kind" value="${v}"${(x.kind||'out')===v?' checked':''}>${l}</label>`).join('')}</div></div>
  <div class="grid2"><label class="f">행사<select class="in" name="eventId"><option value="">행사 외 일반</option>${evs.map(e=>`<option value="${e.id}"${(x.eventId||'')===e.id?' selected':''}>${h(fmtD(e.date)+' '+e.title)}</option>`).join('')}</select></label>
  <label class="f">날짜<input class="in" type="date" name="date" required value="${h(x.date||'')}"></label></div>
  <div class="grid2"><label class="f">분류<input class="in" name="cat" list="led-cats" value="${h(x.cat||'')}" placeholder="예: 식비, 코트 대여"></label>
  <label class="f">금액 (원)<input class="in" type="number" inputmode="numeric" min="0" step="1" name="amount" required value="${h(x.amount??'')}"></label></div>
  <label class="f">내용<input class="in" name="item" value="${h(x.item||'')}" placeholder="예: 뒤풀이 식사, 공 2박스"></label>
  <label class="f">결제·담당 (선택)<input class="in" name="payer" list="led-payers" value="${h(x.payer||'')}" placeholder="예: 총무 카드, 홍길동 선결제"></label>
  <label class="f">메모 (선택)<input class="in" name="memo" value="${h(x.memo||'')}" placeholder="영수증, 환급 여부 등"></label>
  <datalist id="led-cats">${LED_OUT.concat(LED_IN).map(v=>`<option value="${v}">`).join('')}</datalist><datalist id="led-payers">${S.members.filter(m=>isStaff(m)&&isCur(m)).map(m=>`<option value="${h(m.name)}">`).join('')}<option value="총무 카드"><option value="회비 통장"></datalist>`;
}
const ledFromFd=(fd,old={})=>({...old,kind:fd.kind==='in'?'in':'out',eventId:fd.eventId||'',date:fd.date,cat:(fd.cat||'').trim()||(fd.kind==='in'?'기타 수입':'기타'),item:(fd.item||'').trim(),amount:Math.max(0,Math.round(Number(fd.amount)||0)),payer:(fd.payer||'').trim(),memo:(fd.memo||'').trim()});
ACT['led-go']=t=>{const id=t.dataset.id;if(ledOpen===null)ledOpen=new Set();ledOpen.add(id);lsSet('sbpb-led-open',[...ledOpen]);const e=S.events.find(x=>x.id===id);if(e&&e.date)monY=+e.date.slice(0,4)};
ACT['led-tog']=t=>{const id=t.dataset.id;if(ledOpen===null)ledOpen=new Set();ledOpen.has(id)?ledOpen.delete(id):ledOpen.add(id);lsSet('sbpb-led-open',[...ledOpen]);render()};
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('led-hd')){e.preventDefault();e.target.click()}});
ACT['led-row']=async t=>{const ev=t.dataset.id||'';const e=ev?S.events.find(x=>x.id===ev):null;const id=uid();ledFocus=id;
  try{await put('ledger',id,{eventId:ev,kind:'out',date:e&&e.date?e.date:ymd(today0()),cat:'',item:'',amount:0,payer:'',memo:'',createdAt:Date.now()})}catch(err){ledFocus=null}};
document.addEventListener('change',async e=>{const t=e.target;if(!t.dataset||!t.dataset.led)return;
  await new Promise(r=>setTimeout(r,0)); // let focus move to the next cell first so a re-render keeps it
  const k=t.dataset.led;let v=t.value;
  if(String(t.dataset.id).startsWith('new:')){const ae=document.activeElement;const nk=ae&&ae.dataset&&ae.dataset.id===t.dataset.id?ae.dataset.led:null;
    if(k==='amount')v=numOf(v);else if(k==='kind')v=v==='in'?'in':'out';else v=String(v).trim();if(!v&&k!=='kind'&&k!=='date'&&!ledDraft[t.dataset.id])return;
    await ledCreate(t.dataset.id,{[k]:v},nk,nk&&ae.value!==undefined&&ae.tagName!=='BUTTON'?ae.value:null);return}
  if(k==='amount')v=numOf(v);else if(k==='kind')v=v==='in'?'in':'out';else v=String(v).trim();
  const x=S.ledger.find(y=>y.id===t.dataset.id);if(x&&String(x[k]??'')===String(v)){if(k==='amount')t.value=v?v.toLocaleString('ko-KR'):'';return}
  await setLed(t.dataset.id,k,v)});
document.addEventListener('focusin',e=>{const t=e.target;if(t.dataset&&t.dataset.led==='amount'&&t.value)t.value=t.value.replace(/[^\d]/g,'')});
document.addEventListener('focusout',e=>{const t=e.target;if(t.dataset&&t.dataset.led==='amount'&&t.value){const n=parseInt(t.value.replace(/[^\d]/g,''),10);if(n)t.value=n.toLocaleString('ko-KR')}});
MONEY_AFTER=()=>{if(ledFocus){const isNew=typeof ledFocus==='string';const fo=isNew?{id:ledFocus,k:'item'}:ledFocus;const el=document.getElementById(`lf-${fo.id}-${fo.k||'item'}`);if(el){ledFocus=null;if(fo.val!=null)el.value=fo.val;el.focus();if(isNew)el.scrollIntoView({block:'center',behavior:'smooth'})}}};
// draft row ("new:<event>") → real entry
// a draft row turns into one real entry; later edits that still reach the draft (fast typing, removed inputs) go to that entry
const ledDraft={},ledPending={};
async function ledCreate(draftId,fields,nextK,nextVal){
  if(ledDraft[draftId]){const id=ledDraft[draftId];for(const [k,v] of Object.entries(fields))await setLed(id,k,v);return id}
  const evKey=draftId.slice(4);const ev=evKey==='gen'?'':evKey;const e=ev?S.events.find(x=>x.id===ev):null;const id=uid();ledDraft[draftId]=id;
  ledFocus=nextK?{id,k:nextK,val:nextVal}:null;
  const doc={eventId:ev,kind:'out',date:e&&e.date?e.date:ymd(today0()),cat:'',item:'',amount:0,payer:'',memo:'',createdAt:Date.now(),...fields};ledPending[id]=doc;
  try{await put('ledger',id,doc)}catch(err){ledFocus=null;delete ledDraft[draftId]}return id}
async function setLed(id,k,v){if(String(id).startsWith('new:'))return ledCreate(id,{[k]:v});const x=S.ledger.find(y=>y.id===id)||(ledPending[id]&&{id,...ledPending[id]});if(!x||String(x[k]??'')===String(v))return;if(ledPending[id])ledPending[id]={...ledPending[id],[k]:v};try{await put('ledger',id,{...x,[k]:v})}catch(err){}}
// in-place picker (분류 · 결제·담당): opens right under the cell
function closeCellPop(){const p=$('#cellpop');if(p)p.remove()}
ACT['cp-open']=t=>{const was=$('#cellpop');if(was&&was.dataset.for===t.id){closeCellPop();return}closeCellPop();
  const id=t.dataset.id,k=t.dataset.k;const x=S.ledger.find(y=>y.id===id)||{kind:'out'};const cur=(x[k]||'');
  const used=[...new Set(S.ledger.map(y=>y[k]).filter(Boolean))];
  const base=k==='cat'?(x.kind==='in'?LED_IN:LED_OUT):S.members.filter(m=>isStaff(m)&&isCur(m)).map(m=>m.name).concat(['총무 카드','회비 통장','개인 선결제']);
  const opts=[...new Set(base.concat(used.filter(v=>k!=='cat'||!(x.kind==='in'?LED_OUT:LED_IN).includes(v))))];
  const p=document.createElement('div');p.id='cellpop';p.className='cellpop';p.dataset.for=t.id;p.setAttribute('role','listbox');
  p.innerHTML=`${opts.map(o=>`<button type="button" role="option" data-act="cp-pick" data-v="${h(o)}" aria-selected="${o===cur}">${h(o)}</button>`).join('')}<div class="cp-in"><input id="cp-txt" placeholder="직접 입력" value="${opts.includes(cur)?'':h(cur)}" autocomplete="off"><button type="button" class="btn sm pri" data-act="cp-pick" data-custom="1">확인</button></div>${cur?'<button type="button" class="cp-clear" data-act="cp-pick" data-v="">비우기</button>':''}`;
  p._ctx={id,k};document.body.appendChild(p);
  placeCellPop();t.setAttribute('aria-expanded','true')};
function placeCellPop(){const p=$('#cellpop');if(!p)return;const t=document.getElementById(p.dataset.for);if(!t){closeCellPop();return}
  p.style.maxHeight='none';const want=Math.min(p.scrollHeight,320);const below=makeRoom(t,Math.min(want,POP_MIN));const r=t.getBoundingClientRect();
  const w=Math.max(r.width,190);const left=Math.max(8,Math.min(r.left,innerWidth-w-8));
  p.style.width=w+'px';p.style.left=left+'px';p.style.maxHeight=Math.max(120,Math.min(320,below))+'px';p.style.top=(r.bottom+4)+'px'}
ACT['cp-pick']=t=>{const p=$('#cellpop');if(!p)return;const {id,k}=p._ctx;let v=t.dataset.custom?($('#cp-txt').value||'').trim():t.dataset.v;closeCellPop();setLed(id,k,v)};
document.addEventListener('keydown',e=>{if(e.target.id==='cp-txt'&&e.key==='Enter'){e.preventDefault();const b=$('#cellpop [data-custom]');b&&b.click()}if(e.key==='Escape')closeCellPop()});
document.addEventListener('click',e=>{if($('#cellpop')&&!e.target.closest('#cellpop')&&!e.target.closest('[data-act="cp-open"]'))closeCellPop()},true);
window.addEventListener('scroll',e=>{const p=$('#cellpop');if(!p||(e.target&&e.target.nodeType===1&&p.contains(e.target)))return;placeCellPop()},true);
window.addEventListener('resize',placeCellPop);if(window.visualViewport)visualViewport.addEventListener('resize',placeCellPop);
window.addEventListener('hashchange',closeCellPop);
ACT['led-del']=async t=>{if(!await askDel('정산 항목'))return;del('ledger',t.dataset.id)};
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('led-it')){e.preventDefault();e.target.click()}});

/* ---------- boot ---------- */
function viewSettings(){
  return `<div class="page-head"><div><h1>설정</h1><p>앱 정보 · 업데이트 기록 · 데이터 관리</p></div></div>
  <div class="set-grid">
  <section class="panel"><div class="panel-h"><h2>앱 정보</h2></div>
    <div class="set-row"><span>현재 버전</span><b>${h(APP_V())}</b></div>
    <div class="set-row"><span>마지막 업데이트</span><b>${NEWS.length?fmtFull(NEWS[0].date):'-'}</b></div>
    ${mode==='db'?`<div class="set-acts"><button class="btn" data-act="backup-open">데이터 백업</button>${art?`<button class="btn" data-act="pub-open">공개본 갱신${pendingCount()?` (${pendingCount()})`:''}</button>`:''}${WEB?`<button class="btn ghost" data-act="web-logout">로그아웃</button>`:''}</div>`:''}
    ${WEB&&mode==='ro'?`<div class="set-acts"><button class="btn" data-act="web-login">운영진 로그인</button></div>`:''}
  </section>
  ${mpwPanel()}
  <section class="panel"><div class="panel-h"><h2>업데이트 기록</h2><span class="small muted">버전별 · 최신 순 · 같은 날 배포는 한 버전</span></div><div id="verwrap">${verBox()}</div></section>
  </div>`}
const VIEWS={home:viewHome,members:viewMembers,draw:viewDraw,events:viewEvents,courts:viewCourts,money:viewMoney,settings:viewSettings};
const AFTER={};
AFTER.courts=()=>{eqCards();if(!courtFocus)return;const id=courtFocus;let el=document.querySelector(`.ccard[data-cid="${CSS.escape(id)}"]`);
  if(!el&&courtArea){courtArea='';render();return}courtFocus=null;if(el)setTimeout(()=>focusEl(el),80)};
/* 같은 묶음(공공 · 사설) 코트 카드 높이 통일: 접힌 상태 기준 가장 긴 카드에 맞춤 (펼친 카드만 늘어남) */
function eqCards(){if(window.CSS&&CSS.supports('grid-template-rows','subgrid')&&innerWidth>720)return;/* PC 여러 열: subgrid가 줄마다 높이 맞춤 */document.querySelectorAll('.plat .cards').forEach(g=>{const cs=[...g.querySelectorAll('.ccard')];cs.forEach(c=>c.style.minHeight='');const mx=Math.max(0,...cs.filter(c=>!c.querySelector('details[open]')).map(c=>c.offsetHeight));cs.forEach(c=>c.style.minHeight=mx+'px')})}
window.addEventListener('resize',()=>{clearTimeout(eqCards._t);eqCards._t=setTimeout(()=>{if(route==='courts')eqCards()},150)});
ACT['c-fav']=async t=>{const c=S.courts.find(x=>x.id===t.dataset.id);if(!c)return;const {id,...rest}=c;await put('courts',id,{...rest,fav:!c.fav});toast(c.fav?'즐겨찾기 해제':'즐겨찾기 추가')};
let posterZoom='fit';
function fitPoster(){fitIn($('#stage'))}
function resetScale(p){p.style.zoom='';p.style.transform='';p.style.marginRight='';p.style.marginBottom=''}
function fitIn(st){const p=st&&st.querySelector('.poster');if(!p)return;resetScale(p);if(posterZoom!=='fit')return;const avail=st.clientWidth-parseFloat(getComputedStyle(st).paddingLeft)*2;const w=p.offsetWidth,hh=p.offsetHeight;const sc=Math.min(1,avail/w);if(sc<1){p.style.transformOrigin='0 0';p.style.transform=`scale(${sc})`;p.style.marginRight=`${-(w*(1-sc))}px`;p.style.marginBottom=`${-(hh*(1-sc))}px`}}
AFTER.draw=fitPoster;
AFTER.money=()=>MONEY_AFTER&&MONEY_AFTER();
/* ---------- content zoom: pinch scales the page body only, header stays fixed ---------- */
let cz=(()=>{const v=Number(lsGet('sbpb-zoom',1));return v>=0.8&&v<=1.8?v:1})();
const clampZ=v=>Math.round(Math.min(1.8,Math.max(0.8,v))*100)/100;
function applyZoom(v,show){cz=clampZ(v);const m=$('#view');if(m)m.style.zoom=cz===1?'':String(cz);lsSet('sbpb-zoom',cz);if(show)zoomPill();clearTimeout(applyZoom.t);applyZoom.t=setTimeout(()=>{if(route==='draw')fitPoster()},120)}
function zoomPill(){let p=$('#zoompill');if(!p){p=document.createElement('div');p.id='zoompill';p.className='zoompill';document.body.appendChild(p)}
  p.innerHTML=`<span class="num">${Math.round(cz*100)}%</span>${cz!==1?'<button data-act="zoom-reset">원래대로</button>':''}`;p.classList.add('on');clearTimeout(zoomPill.t);zoomPill.t=setTimeout(()=>p.classList.remove('on'),1800)}
ACT['zoom-reset']=()=>applyZoom(1,true);
(function(){let d0=0,z0=1,raf=0,pend=null;
  const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
  const inMain=e=>!!(e.target&&e.target.closest&&e.target.closest('#view'))&&!$('#modal-root').innerHTML&&!$('#wheel')&&!$('#dp-back');
  document.addEventListener('touchstart',e=>{if(e.touches.length===2&&inMain(e)){d0=dist(e.touches);z0=cz}},{passive:true});
  document.addEventListener('touchmove',e=>{if(e.touches.length===2&&d0){e.preventDefault();pend=z0*dist(e.touches)/d0;if(!raf)raf=requestAnimationFrame(()=>{raf=0;if(pend!=null)applyZoom(pend,true)})}},{passive:false});
  document.addEventListener('touchend',e=>{if(e.touches.length<2)d0=0},{passive:true});
  // iOS Safari: block the native page zoom gesture so only the body scales
  ['gesturestart','gesturechange'].forEach(t=>document.addEventListener(t,e=>{if(inMain(e)||e.target===document||e.target===document.body)e.preventDefault()},{passive:false}));
  // desktop trackpad pinch (ctrl+wheel) behaves the same way
  document.addEventListener('wheel',e=>{if(e.ctrlKey&&inMain(e)){e.preventDefault();applyZoom(cz*(1-e.deltaY*0.01),true)}},{passive:false});
})();
let rzT;window.addEventListener('resize',()=>{clearTimeout(rzT);rzT=setTimeout(()=>{if(route==='draw')fitPoster()},150)});
ACT['zoom-toggle']=()=>{posterZoom=posterZoom==='fit'?'full':'fit';render()};
/* ---------- data backup ---------- */
ACT['backup-open']=()=>{
  const n=COLS.reduce((s,c)=>s+S[c].length,0);
  $('#modal-root').innerHTML=`<div class="ov" data-act="ov-close"><div class="modal" role="dialog" aria-modal="true" aria-label="데이터 백업"><div class="m-head"><h2>데이터 백업</h2><button type="button" class="modal-x" data-act="close-modal" aria-label="닫기">×</button></div>
  <p class="small muted" style="margin:0 0 14px;line-height:1.6">현재 저장된 전체 데이터 ${n}건 다운로드. 엑셀은 회원·게스트·행사·메모·정기모임 기록·대진표·코트를 시트별로 정리, 전체 데이터(.json)는 복원·이전용 원본</p>
  <div class="bk-grid"><button class="bk" data-act="bk-xlsx"><b>엑셀 (.xlsx)</b><span>명단 확인·인쇄·공유용</span></button><button class="bk" data-act="bk-json"><b>전체 데이터 (.json)</b><span>복원·웹앱 이전용 원본</span></button></div>
  ${WEB?`<button class="bk" data-act="data-import" style="margin-top:10px;width:100%;box-sizing:border-box"><b>데이터 가져오기 (.json)</b><span>백업 파일 또는 이전 운영실에서 받은 전체 데이터 복원</span></button>`:''}
  <p class="small muted" style="margin:12px 0 0">정기적인 백업 권장 (예: 월 1회)</p></div></div>`;
  lockPage();
};
const stamp=()=>{const d=new Date();return `${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}`};
async function saveFile(name,data){
  if(!dl){toast('이 화면에서는 파일 다운로드 불가');return false}
  try{await dl.save({filename:name,data});toast('백업 파일 저장 완료');return true}catch(e){if(e&&e.code==='declined')return false;toast('파일 저장 실패. 잠시 후 재시도 필요');return false}
}
ACT['bk-json']=async()=>{const data={};COLS.forEach(c=>data[c]=S[c]);const blob=new Blob([JSON.stringify({app:'SBPB 운영실',version:1,exportedAt:new Date().toISOString(),data},null,1)],{type:'application/json'});if(await saveFile(`SBPB_백업_${stamp()}.json`,blob))closeModal()};
function loadXLSX(){return new Promise((res,rej)=>{if(window.XLSX)return res(window.XLSX);const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';s.onload=()=>res(window.XLSX);s.onerror=rej;document.head.appendChild(s)})}
ACT['bk-xlsx']=async t=>{
  t.disabled=true;let X;try{X=await loadXLSX()}catch(e){t.disabled=false;toast('엑셀 도구 불러오기 실패. 전체 데이터(.json) 백업 권장');return}
  const mn=id=>memberById(id)?.name||'';const yn=v=>v?'O':'';
  const sheets={
    '회원':S.members.slice().sort((x,y)=>(x.name||'').localeCompare(y.name||'')).map((m,i)=>({'No.':i+1,'이름':m.name,'성별':m.gender==='M'?'남':'여','생년월일':m.birth||'','나이':m.birth?ageOf(m.birth):'','레벨':m.level??'','테니스 시작':m.since||'','구력':career(m.since),'전화번호':fmtPhone(m.phone),'거주지':areaLabel(m.district),'직장':areaLabel(m.work),'상태':ST_LABEL[ST(m)]||ST(m),'등록 연도':yearsOf(m).join(', '),'운영진':yn(isStaff(m)),'직책':staffRole(m),'운영진 임기':Object.keys(staffMap(m)).sort().map(y=>`${y}${staffMap(m)[y]?' '+staffMap(m)[y]:''}`).join(', '),'가입일':m.joined||'','메모':m.memo||''})),
    '게스트':S.guests.map((g,i)=>({'No.':i+1,'이름':g.name,'닉네임':g.nick||'','성별':g.gender==='M'?'남':'여','레벨':g.level??'모름','초대 회원':mn(g.inviter),'방문 횟수':g.visits||0,'최근 방문':g.lastDate||'','구력':g.career||'','연락 경로':g.contact||'','메모':g.memo||''})),
    '행사':S.events.slice().sort((x,y)=>(x.date||'').localeCompare(y.date||'')).map(e=>({'날짜':e.date||'','종료일':e.endDate||'','종류':e.type,'제목':e.title,'상태':e.status||'','장소':e.place||'','담당':e.owner||'','예상 인원':e.headcount||'','확정 인원':(e.confirmed||[]).map(nameOf).concat((e.confirmedExtra||[]).map(cfxName)).join(', '),'예산':e.budget||'','취소 사유':e.cancelReason||'','취소 메모':e.cancelNote||'','출전':(e.entrants||[]).map(mn).join(', '),'외부 파트너':ptNames(e).join(', '),'부문':e.division||'','종목':e.category||'','결과':e.result||'','응원':(e.cheer||[]).map(mn).join(', '),'개요':e.desc||''})),
    '메모':S.notes.slice().sort((x,y)=>(x.createdAt||0)-(y.createdAt||0)).map(n=>({'행사':n.board?'(공유게시판)':S.events.find(e=>e.id===n.eventId)?.title||'(삭제된 행사)','분류':NOTE_KIND[n.color]||'메모','내용':n.text,'작성일':n.createdAt?new Date(n.createdAt).toLocaleDateString('ko-KR'):''})),
    '공지 히스토리':S.notices.slice().sort((x,y)=>(x.date||'').localeCompare(y.date||'')).map(n=>({'날짜':n.date||'','종류':n.kind||'','개요':n.title||'','작성자':n.author||'','내용':n.text||''})),
    '정기모임 기록':S.regstat.slice().sort((x,y)=>x.id.localeCompare(y.id)).map(r=>({'날짜':r.id,'상태':r.status==='삭제'?'미진행':'취소','사유':r.reason||'','메모':r.note||'','대체일':isCourtCx(r)?(r.mkDate||'미정'):'','대체 시간':isCourtCx(r)&&r.mkDate?`${r.mkStart||REG.start}–${r.mkEnd||REG.end}`:'','대체일 상태':isCourtCx(r)?mkState(r):''})),
    '대진표':S.brackets.slice().sort((x,y)=>(x.cfg?.date||'').localeCompare(y.cfg?.date||'')).map(b=>({'날짜':b.cfg?.date||'','제목':b.cfg?.title||'','상태':b.status,'참석 인원':Object.keys(b.players||{}).length,'타임 수':(b.rounds||[]).length,'참석자':Object.values(b.players||{}).map(p=>dn(p.name)+(p.guest?'(G)':'')).join(', ')})),
    '회비':S.dues.filter(d=>d.id!=='cfg'&&d.memberId).sort((x,y)=>(x.year-y.year)||(memberById(x.memberId)?.name||'').localeCompare(memberById(y.memberId)?.name||'')).map(d=>{const o={'연도':d.year,'이름':memberById(d.memberId)?.name||'(삭제된 회원)'};for(let i=1;i<=12;i++){const v=(d.m||{})[i];o[i+'월']=v==='paid'?'O':v==='free'?'면제':''}o['납부 횟수']=Object.values(d.m||{}).filter(v=>v==='paid').length;return o}),
    '행사 정산':S.ledger.slice().sort((x,y)=>(x.date||'').localeCompare(y.date||'')).map(x=>({'날짜':x.date||'','행사':x.eventId?(S.events.find(e=>e.id===x.eventId)?.title||'(삭제된 행사)'):'행사 외 일반','구분':x.kind==='in'?'수입':'지출','분류':x.cat||'','내용':x.item||'','금액':Number(x.amount)||0,'결제·담당':x.payer||'','메모':x.memo||''})),
    '코트':S.courts.map(c=>({'이름':c.name,'지역':c.district||'','주소':c.address||'','예약 링크':c.url||'','일반 오픈':ruleText(c.genRule),'주민 우선':yn(c.resident),'주민 오픈':c.resident?ruleText(c.resRule):'','요금':feeText(c),'메모':c.memo||''})),
  };
  const r=rentalInfo();if(S.rentals.length)sheets['정기대관']=[{'코트':r.name,'주소':r.address||'','면 수':r.courts,'회당 대관료':r.fee,'계약 시작':r.from||'','계약 종료':r.to||'','담당·연락처':r.contact||'','메모':r.memo||''}];
  const wb=X.utils.book_new();
  Object.entries(sheets).forEach(([name,rows])=>{const ws=X.utils.json_to_sheet(rows.length?rows:[{'':'데이터 없음'}]);if(rows.length){ws['!cols']=Object.keys(rows[0]).map(k=>({wch:Math.min(40,Math.max(6,k.length*2,...rows.map(r=>String(r[k]??'').length+2)))}))}X.utils.book_append_sheet(wb,ws,name)});
  const buf=X.write(wb,{type:'array',bookType:'xlsx'});t.disabled=false;
  if(await saveFile(`SBPB_백업_${stamp()}.xlsx`,new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})))closeModal();
};


/* ---------- web app: operator login, operator accounts, data import ---------- */
ACT['web-login']=()=>{if(WEB)window.SBPB_WEB.login().catch(e=>toast('로그인 실패. 잠시 후 재시도 필요'))};
ACT['web-logout']=async()=>{if(!WEB)return;{const ch=await choiceDialog({title:'로그아웃',msg:'이 기기에서 운영실 로그아웃 · 다시 들어올 때 운영진 비밀번호 필요',choices:[{key:'go',label:'로그아웃',cls:'danger'},{key:'no',label:'취소'}]});if(ch!=='go')return}lsSet('sbpb-view','member');await window.SBPB_WEB.logout();location.reload()};
/* 운영실 ↔ 회원 화면 전환: 마지막에 쓰던 화면을 기기에 기억 */
ACT['mode-switch']=()=>{if(!WEB)return;lsSet('sbpb-view',MV?'staff':'member');location.hash='#home';location.reload()};
/* 설정 › 회원 비밀번호 (운영진만) */
let mpwInfo;
async function loadMpw(){try{mpwInfo=await window.SBPB_WEB.member.info()||{}}catch(e){mpwInfo={err:1}}render()}
function mpwPanel(){if(!WEB||mode!=='db')return '';if(mpwInfo===undefined){mpwInfo=null;loadMpw()}
  const i=mpwInfo||{};const days=i.at?Math.floor((Date.now()-i.at)/864e5):null;
  return `<section class="panel"><div class="panel-h"><h2>회원 비밀번호</h2><span class="small muted">회원 화면 입장용 · 회원 공용</span></div>
    ${mpwInfo===null?'<div class="set-row"><span>불러오는 중</span></div>':i.pw?`<div class="set-row"><span>현재 비밀번호</span><b class="mpw" id="mpw-v" data-pw="${h(i.pw)}">••••••</b></div>
    <div class="set-row"><span>마지막 변경</span><b>${fmtFull(ymd(new Date(i.at)))} · ${days}일 전</b></div>
    ${days>=180?'<div class="need warn">변경 후 6개월 경과. 비밀번호 변경 권장</div>':''}`:'<div class="need warn">회원 계정 미생성. 회원 비밀번호 입력 후 회원 화면 사용 가능</div>'}
    <div class="set-acts">${i.pw?'<button class="btn" data-act="mpw-show">비밀번호 보기</button>':''}<button class="btn pri" data-act="mpw-set">${i.pw?'비밀번호 변경':'회원 비밀번호 설정'}</button></div></section>`}
ACT['mpw-show']=t=>{const v=$('#mpw-v');if(!v)return;const on=v.textContent!==v.dataset.pw;v.textContent=on?v.dataset.pw:'••••••';t.textContent=on?'숨기기':'비밀번호 보기'};
ACT['mpw-set']=()=>{const has=mpwInfo&&mpwInfo.pw;openModal(has?'회원 비밀번호 변경':'회원 비밀번호 설정',`<label class="f">새 비밀번호 (6자 이상)<input class="in" name="pw" autocomplete="new-password" required minlength="6"></label>
  <label class="f" id="mpw-old" hidden>현재 회원 비밀번호<input class="in" name="old" autocomplete="off"></label>
  <p class="small muted" style="margin:0">변경 시 다른 기기의 회원 화면은 새 비밀번호 재입력 필요</p>`,async fd=>{const pw=(fd.pw||'').trim();if(pw.length<6){toast('비밀번호 6자 이상 필요');throw new Error('short')}
    const r=await window.SBPB_WEB.member.setPassword(pw,(fd.old||'').trim());
    if(r==='need-old'){const o=$('#mpw-old');if(o)o.hidden=false;toast('이미 만든 회원 계정. 현재 회원 비밀번호 입력 필요');throw new Error('need-old')}
    if(r){toast(r);throw new Error(r)}toast(has?'회원 비밀번호 변경 완료':'회원 비밀번호 설정 완료');loadMpw()})};
ACT['admin-open']=async()=>{if(!WEB)return;let list=[];try{list=await window.SBPB_WEB.getAdmins()}catch(e){}const me=window.SBPB_WEB.user();
  openModal('운영진 계정',`<p class="small muted" style="margin:0;line-height:1.6">구글 로그인 시 수정 권한을 받는 이메일 목록. 한 줄에 하나씩 입력. 대표 계정(${h(window.SBPB_WEB.SUPER)})은 항상 포함</p>
  <label class="f">운영진 이메일<textarea class="in" name="emails" rows="7" placeholder="name@gmail.com">${h(list.join('\n'))}</textarea></label>
  <p class="small muted" style="margin:0">현재 로그인: ${h(me&&me.email||'')}</p>`,
  async fd=>{const em=[...new Set(String(fd.emails||'').split(/[\s,;]+/).map(s=>s.trim().toLowerCase()).filter(s=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s)))];await window.SBPB_WEB.saveAdmins(em);toast(`운영진 ${em.length}명 저장 완료`)},
  `<button type="button" class="btn ghost" data-act="web-logout">로그아웃</button>`)};
/* 지난 대진표 기록 가져오기: 이름으로 회원·게스트를 찾아 연결, 못 찾은 이름은 이름 그대로 보관(미등록) */
const ARCH_GUESS={'남복':'M','여복':'F','남단':'M','여단':'F'};
function nameIndex(){const ix={};S.members.forEach(m=>{if(m.name&&!ix[m.name])ix[m.name]={key:m.id,name:m.name,gender:m.gender,level:Number(m.level)||3,guest:false}});
  S.guests.forEach(g=>{const p={key:g.id,name:g.name,gender:g.gender,level:Number(g.level)||3,guest:true};[g.name,...String(g.nick||'').split(/\s*,\s*/)].forEach(n=>{if(n&&!ix[n])ix[n]=p})});return ix}
async function archiveImport(list,people={}){const ix=nameIndex();const plan=[],skipRain=[],skipHas=[];
  for(const e of list){const ds=e.date;const rs=regStat(ds);
    if(rs&&rs.status==='취소'&&/우천/.test(rs.reason||'')){skipRain.push(ds);continue}
    if(S.brackets.some(b=>b.cfg&&b.cfg.date===ds&&!b.archive)){skipHas.push(ds);continue}
    plan.push(e)}
  if(!plan.length){alert(`가져올 대진 없음${skipRain.length?`\n우천 취소일 제외: ${skipRain.join(', ')}`:''}${skipHas.length?`\n이미 대진표 있음: ${skipHas.join(', ')}`:''}`);return}
  if(!confirm(`지난 대진표 ${plan.length}건을 기록으로 가져옵니다.${skipRain.length?`\n우천 취소일 제외: ${skipRain.join(', ')}`:''}${skipHas.length?`\n이미 대진표가 있어 제외: ${skipHas.join(', ')}`:''}\n진행할까요?`))return;
  let done=0;const unknown=new Set();
  for(const e of plan){const players={};
    const key=(n,t)=>{if(!n)return null;const p=ix[n];if(p){players[p.key]={name:p.name,gender:p.gender,level:p.level,guest:p.guest};return p.key}
      const k='n:'+n;unknown.add(n);if(!players[k])players[k]={name:n,gender:people[n]||'',level:3,guest:true,unreg:true};if(!players[k].gender&&ARCH_GUESS[t])players[k].gender=ARCH_GUESS[t];return k};
    const rounds=e.rounds.map(R=>({matches:R.matches.map(m=>{const all=[...m.a,...m.b].every(x=>!x);const o={a:m.a.map(n=>key(n,m.t)),b:m.b.map(n=>key(n,m.t))};if(!all&&m.t)o.t=m.t;return o}),rest:R.rest.map(n=>key(n)),...(R.time?{time:R.time}:{})}));
    const first=(e.rounds[0]||{}).time;const start=first?first.split('–')[0].padStart(5,'0'):'09:30';
    try{await put('brackets','arch-'+e.date,{cfg:{title:'SBPB 정기모임',date:e.date,place:e.place||REG.place,start,end:'12:00',mins:30,courtList:[0,1,2].map(i=>({name:cLetter(i),pref:''}))},players,rounds,status:'확정',archive:true,allowBlank:!!e.blank,createdBy:myId||null});done++}catch(err){}}
  alert(`대진 기록 가져오기 완료 ${done}건${skipRain.length?`\n우천 취소일 제외: ${skipRain.join(', ')}`:''}${skipHas.length?`\n이미 대진표가 있어 제외: ${skipHas.join(', ')}`:''}${unknown.size?`\n\n회원·게스트 목록에 없는 이름 ${unknown.size}명 (대진표 › 대진 히스토리 › 미등록 이름에서 확인)`:''}`);render()}
/* 회원 정보(생년월일 · 거주지) 파일: 이름으로 찾아 빈 칸은 채우고, 이미 다른 값이 있으면 목록으로 보여주고 고른 것만 변경 */
/* 대진표가 없는 정기모임: 출석 투표 기록으로 출석만 저장 (attend 컬렉션, 문서 id = 날짜) */
function attendImport(days){const ix=nameIndex();const plan=[],skipB=[],skipCx=[],unknown=new Set();
  days.forEach(d=>{const rs=regStat(d.date);if(rs&&(rs.status==='취소'||rs.status==='삭제')){skipCx.push(d.date);return}
    if(pastBrackets().some(b=>b.cfg.date===d.date)){skipB.push(d.date);return}
    const keys=[...new Set(d.names.map(n=>{const p=ix[n];if(!p)unknown.add(n);return p?p.key:'n:'+n}))];plan.push({date:d.date,keys,names:d.names})});
  const body=`${plan.length?`<div class="mi-list">${plan.map(p=>`<div><b>${fmtD(p.date)}</b> 출석 ${p.keys.length}명</div>`).join('')}</div>`:'<p class="small muted">저장할 날짜 없음</p>'}
    ${skipB.length?`<p class="small muted" style="margin:12px 0 0">대진 기록이 있어 제외(대진 기록 사용): ${skipB.map(fmtD).join(', ')}</p>`:''}
    ${skipCx.length?`<p class="small muted" style="margin:8px 0 0">취소된 날이라 제외: ${skipCx.map(fmtD).join(', ')}</p>`:''}
    ${unknown.size?`<p class="small" style="margin:8px 0 0">회원 · 게스트 목록에 없는 이름 (미등록으로 저장): ${[...unknown].map(h).join(', ')}</p>`:''}`;
  openModal('출석 기록 가져오기',body,async()=>{let n=0;for(const p of plan){try{await put('attend',p.date,{date:p.date,keys:p.keys,names:p.names,src:'vote',at:Date.now()});n++}catch(e){}}toast(`출석 기록 ${n}일 저장`);render()})}
function memberInfoImport(rows){const F={birth:'생년월일',district:'거주지'};const fmt=(k,v)=>k==='birth'?fmtBirth(v):areaLabel(v);
  const fill=[],diff=[],same=[],miss=[];
  rows.forEach(r=>{const m=S.members.find(x=>x.name===r.name);if(!m){miss.push(r.name);return}
    Object.keys(F).forEach(k=>{const v=String(r[k]||'').trim();if(!v)return;const cur=String(m[k]||'').trim();
      if(!cur)fill.push({m,k,v});else if(cur!==v)diff.push({m,k,v,cur});else same.push(1)})});
  const body=`${diff.length?`<h3 style="font-size:14px;margin:0 0 6px">앱 값과 다른 항목 ${diff.length}건</h3><p class="small muted" style="margin:0 0 8px">체크한 항목만 파일 값으로 변경 · 체크하지 않으면 앱 값 유지</p>
      <div class="mi-list">${diff.map((x,i)=>`<label class="check"><input type="checkbox" data-mi="${i}"> <span><b>${h(x.m.name)}</b> ${F[x.k]}: 앱 ${h(fmt(x.k,x.cur))} <span class="muted">→</span> 파일 ${h(fmt(x.k,x.v))}</span></label>`).join('')}</div>`:'<p class="small muted" style="margin:0">앱 값과 다른 항목 없음</p>'}
    ${miss.length?`<h3 style="font-size:14px;margin:16px 0 6px">회원 목록에 없는 이름 ${miss.length}명</h3><p class="small" style="margin:0">${miss.map(h).join(', ')}</p>`:''}
    <details class="mi-fill" style="margin-top:16px"><summary class="small"><b>빈 칸 입력 ${fill.length}건</b> <span class="muted">· 이미 같은 값 ${same.length}건 · 저장 시 입력</span></summary>${fill.length?`<div class="mi-list" style="margin-top:8px">${fill.map(x=>`<div><b>${h(x.m.name)}</b> ${F[x.k]} <span class="muted">→</span> ${h(fmt(x.k,x.v))}</div>`).join('')}</div>`:''}</details>`;
  openModal('회원 정보 가져오기',body,async()=>{const pick=[...document.querySelectorAll('#mform [data-mi]:checked')].map(e=>diff[+e.dataset.mi]);
    const by={};fill.concat(pick).forEach(x=>{(by[x.m.id]=by[x.m.id]||{m:x.m,ch:{}}).ch[x.k]=x.v});
    let n=0;for(const {m,ch} of Object.values(by)){const {id,...rest}=m;try{await put('members',id,{...rest,...ch});n++}catch(e){}}
    toast(`회원 ${n}명 정보 반영 · 입력 ${fill.length}건${pick.length?` · 변경 ${pick.length}건`:''}`);render()})}
ACT['data-import']=()=>{const inp=document.createElement('input');inp.type='file';inp.accept='application/json,.json';
  inp.onchange=async()=>{const f=inp.files&&inp.files[0];if(!f)return;let j;try{j=JSON.parse(await f.text())}catch(e){toast('JSON 파일 읽기 실패');return}
    if(j&&Array.isArray(j.archive)){closeModal();await archiveImport(j.archive,j.people||{});return}
    if(j&&j.kind==='memberinfo'&&Array.isArray(j.members)){closeModal();memberInfoImport(j.members);return}
    if(j&&j.kind==='attendance'&&Array.isArray(j.days)){closeModal();attendImport(j.days);return}
    if(j&&j.kind==='eventbracket'&&Array.isArray(j.rounds)){closeModal();eventBracketImport(j);return}
    if(j&&j.kind==='scores'&&Array.isArray(j.rounds)){closeModal();scoreImport(j);return}
    if(j&&j.kind==='tourney'&&Array.isArray(j.groups)){closeModal();tourneyImport(j);return}
    if(j&&j.kind==='courts'&&Array.isArray(j.courts)){closeModal();courtsImport(j.courts,j.source||'');return}
    const data=j&&j.data?j.data:j;const cols=COLS.filter(c=>Array.isArray(data[c]));const n=cols.reduce((s,c)=>s+data[c].length,0);
    if(!n){toast('가져올 데이터 없음');return}
    if(!confirm(`${n}건을 가져옵니다. 같은 항목은 파일 내용으로 덮어씀. 진행할까요?`))return;
    closeModal();let done=0;toast(`가져오는 중… 0/${n}`);
    for(const c of cols)for(const d of data[c]){if(!d||!d.id)continue;const {id,...rest}=d;try{await put(c,String(id),rest)}catch(e){}done++;if(done%20===0)toast(`가져오는 중… ${done}/${n}`)}
    if(0){}else toast(`가져오기 완료 ${done}건`)};
  inp.click()};

/* ---------- password gate ---------- */
function sha256(str){
  const K=[];for(let n=2;K.length<64;n++){let pr=true;for(let d=2;d*d<=n;d++)if(n%d===0){pr=false;break}if(pr)K.push((Math.cbrt(n)%1)*4294967296|0)}
  const by=new TextEncoder().encode(str),l=by.length,buf=new Uint8Array(((l+9+63)>>6)<<6);buf.set(by);buf[l]=0x80;
  const dv=new DataView(buf.buffer);dv.setUint32(buf.length-4,(l*8)>>>0);dv.setUint32(buf.length-8,Math.floor(l*8/4294967296));
  let H=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];const W=new Uint32Array(64);const rr=(x,n)=>(x>>>n)|(x<<(32-n));
  for(let i=0;i<buf.length;i+=64){
    for(let t=0;t<16;t++)W[t]=dv.getUint32(i+t*4);
    for(let t=16;t<64;t++){const s0=rr(W[t-15],7)^rr(W[t-15],18)^(W[t-15]>>>3),s1=rr(W[t-2],17)^rr(W[t-2],19)^(W[t-2]>>>10);W[t]=(W[t-16]+s0+W[t-7]+s1)|0}
    let [a,b,c,d,e,f,g,k]=H;
    for(let t=0;t<64;t++){const t1=(k+(rr(e,6)^rr(e,11)^rr(e,25))+((e&f)^(~e&g))+K[t]+W[t])|0,t2=((rr(a,2)^rr(a,13)^rr(a,22))+((a&b)^(a&c)^(b&c)))|0;k=g;g=f;f=e;e=(d+t1)|0;d=c;c=b;b=a;a=(t1+t2)|0}
    H=H.map((v,j)=>(v+[a,b,c,d,e,f,g,k][j])|0);
  }
  return H.map(v=>(v>>>0).toString(16).padStart(8,'0')).join('');
}
const PW_HASH=PUB.pw||'';/* 보안: 비밀번호 해시는 코드에 두지 않음 */
const IDLE_MS=2*60*60*1000;
let memSeen=0,started=false,lastTouch=0;
function lastSeen(){try{const v=localStorage.getItem('sbpb-auth-seen');return v?Number(v):memSeen}catch(e){return memSeen}}
function touchAuth(){const n=Date.now();memSeen=n;lastTouch=n;try{localStorage.setItem('sbpb-auth-seen',String(n))}catch(e){}}
const authed=()=>{if(WEB)return true;const t=lastSeen();return t>0&&Date.now()-t<IDLE_MS};
function lock(msg){memSeen=0;snapKey=null;try{localStorage.removeItem('sbpb-auth-seen');localStorage.removeItem('sbpb-k')}catch(e){}$('#gate-err').textContent=msg||'';document.body.classList.add('locked');closeModal();$('#gate').hidden=false;$('#gate-pw').value='';setTimeout(()=>$('#gate-pw').focus(),50)}
function unlock(){touchAuth();document.body.classList.remove('locked');$('#gate').hidden=true;render();if(!started){started=true;boot()}else if(mode==='ro')enterRO()}
$('#gate-form').addEventListener('submit',async e=>{e.preventDefault();const v=$('#gate-pw').value;
  if(WEB&&gateKind==='member'){const sb=$('#gate-form button[type=submit]');sb.disabled=true;sb.textContent='확인 중…';const err=await window.SBPB_WEB.member.login(v);sb.disabled=false;sb.textContent='입장하기';
    if(err){$('#gate-err').textContent=err;$('#gate-pw').select();return}lsSet('sbpb-view','member');if(started)location.reload();else bootMember();return}
  if(WEB){lsSet('sbpb-view','staff');const sb=$('#gate-form button[type=submit]');sb.disabled=true;sb.textContent='확인 중…';const err=await window.SBPB_WEB.loginPw(v);sb.disabled=false;sb.textContent='입장하기';if(err){$('#gate-err').textContent=err;$('#gate-pw').select()}return}if(sha256(v)===PW_HASH){$('#gate-err').textContent='';
    if(PUB.snap){const sb=$('#gate-form button[type=submit]');sb.disabled=true;sb.textContent='여는 중…';try{snapKey=await deriveKey(v,PUB.snap.salt);lsSet('sbpb-k',{salt:PUB.snap.salt,k:await exportKey(snapKey)})}catch(err){}sb.disabled=false;sb.textContent='입장하기'}
    unlock()}else{$('#gate-err').textContent='비밀번호 불일치. 다시 입력 필요';$('#gate-pw').select()}});
$('#gate-eye').addEventListener('click',()=>{const i=$('#gate-pw');const show=i.type==='password';i.type=show?'text':'password';$('#gate-eye').textContent=show?'숨기기':'보기'});
['click','keydown','touchstart','scroll'].forEach(ev=>document.addEventListener(ev,()=>{if(document.body.classList.contains('locked'))return;if(Date.now()-lastTouch>60000){if(!authed()){lock();return}touchAuth()}},{passive:true,capture:true}));
setInterval(()=>{if(!document.body.classList.contains('locked')&&!authed())lock()},60000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&!document.body.classList.contains('locked')&&!authed())lock()});
/* web app: password gate → signs in to the shared operator account on Firebase (checked by the server) */
let gateKind='staff';
function showGate(kind,msg){gateKind=kind;const mem=kind==='member';document.body.classList.add('locked');$('#gate').hidden=false;$('#gate').classList.toggle('staff',!mem);$('#gate-badge').hidden=mem;{const im=$('#gate-form img');if(im)im.src=mem?'logo-g-xl.png':'logo-green-xl.png'}
  $('#gate-form h2').textContent=mem?'사방팔방':'사방팔방 운영실';$('#gate-form h2 + p').textContent=mem?'회원 비밀번호 입력':'운영진 비밀번호 입력';
  const p=$('#gate-hint');if(p)p.textContent=mem?'한 번 입력 후 이 기기에서 유지':'한 번 입력 후 로그아웃 전까지 유지';
  $('#gate-alt').textContent=mem?'운영실 입장':'회원 화면으로';$('#gate-pw').autocomplete=mem?'off':'current-password';
  $('#gate-err').textContent=msg||'';$('#gate-pw').value='';setTimeout(()=>$('#gate-pw').focus(),50)}
async function memberGate(){const m=window.SBPB_WEB.member;let u=null;try{u=await Promise.race([m.ready(),new Promise(r=>setTimeout(()=>r(null),9000))])}catch(e){}
  if(u)bootMember();else showGate('member')}
if(!WEB)$('#gate-alt').hidden=true;
$('#gate-alt').addEventListener('click',()=>{if(gateKind==='member'){showGate('staff')}else{lsSet('sbpb-view','member');if(MV||!started)showGate('member');else location.reload()}});
function showWebGate(msg){showGate('staff');
  $('#gate-err').textContent=msg||'';$('#gate-pw').value='';setTimeout(()=>$('#gate-pw').focus(),50)}
// sign-in lasts for the day it was made: a new date asks for the password again
const loginDay=()=>{try{return localStorage.getItem('sbpb-login-day')||''}catch(e){return ''}};
async function webGate(){let st={u:null,ok:false};try{st=await Promise.race([window.SBPB_WEB.state(),new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),9000))])}catch(e){showWebGate(e&&e.message==='timeout'?'로그인 확인 지연. 비밀번호 다시 입력 필요':'');return}
  /* 운영진 로그인: 로그아웃 전까지 유지 (하루 1회 재입력 폐지) */
  if(!st.ok){showWebGate(st.u?'이 계정은 운영진으로 등록되어 있지 않음':'');return}
  document.body.classList.remove('locked');$('#gate').hidden=true;render();if(!started){started=true;boot()}}
/* 기본 화면: 운영진으로 로그인한 적 있는 기기는 운영실, 그 밖은 회원 화면 */
if(WEB&&lsGet('sbpb-view',loginDay()?'staff':'member')!=='staff')memberGate();
else if(WEB){webGate()}
else if(authed()&&(!PUB.snap||((lsGet('sbpb-k',null)||{}).salt===PUB.snap.salt)))unlock();else lock();

window.addEventListener('resize',()=>bkLabels());
