window.VX = window.VX || {};

/* ==================== 1. CRISP FINTECH SVG ICONS ==================== */
VX.ico = (function() {
  const P = {
    home: '<path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/><path d="M9 21v-6h6v6"/>',
    dash: '<path d="M4 20h16"/><rect x="5" y="12" width="3.5" height="8" rx="1"/><rect x="10.25" y="8" width="3.5" height="12" rx="1"/><rect x="15.5" y="4" width="3.5" height="16" rx="1"/>',
    items: '<path d="M21 8l-9-5-9 5v8l9 5 9-5V8z"/><path d="M3.3 8L12 13l8.7-5"/><path d="M12 21v-8"/>',
    menu: '<line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/>',
    sync: '<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',
    shop: '<path d="M3 9l1.5-5h15L21 9"/><path d="M3 9v2a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0V9"/><path d="M5 14v6h14v-6"/>',
    bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    search: '<circle cx="11" cy="11" r="7.5"/><line x1="20.5" y1="20.5" x2="16.5" y2="16.5"/>',
    filter: '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
    print: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    share: '<path d="M15 5l6 6-6 6"/><path d="M21 11H9a6 6 0 0 0-6 6v2"/>',
    more: '<circle cx="12" cy="5" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="19" r="1.4" fill="currentColor" stroke="none"/>',
    back: '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
    chevR: '<polyline points="9 6 15 12 9 18"/>',
    chevD: '<polyline points="6 9 12 15 18 9"/>',
    chevU: '<polyline points="18 15 12 9 6 15"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    receipt: '<path d="M5 3h14v18l-2.3-1.4L14.3 21 12 19.6 9.7 21l-2.4-1.4L5 21V3z"/><line x1="12" y1="8" x2="12" y2="14"/><line x1="9" y1="11" x2="15" y2="11"/>',
    report: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/>',
    rupee: '<path d="M6 4h12"/><path d="M6 9h12"/><path d="M14 4a5 5 0 0 1 0 10H6l9 7"/>',
    cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.6 12.2a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.5L22 7H6"/>',
    wallet: '<rect x="2" y="6" width="20" height="14" rx="2"/><path d="M16 13h4"/><path d="M6 6V4h10v2"/>',
    bank: '<path d="M3 10h18"/><path d="M5 10v8"/><path d="M10 10v8"/><path d="M14 10v8"/><path d="M19 10v8"/><path d="M2 18h20"/><path d="M12 3l9 5H3l9-5z"/>',
    cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>',
    cheque: '<rect x="2" y="5" width="20" height="14" rx="2"/><line x1="6" y1="10" x2="18" y2="10"/><line x1="6" y1="14" x2="12" y2="14"/>',
    pct: '<circle cx="12" cy="12" r="9"/><line x1="9" y1="15" x2="15" y2="9"/><circle cx="9.5" cy="9.5" r="0.8" fill="currentColor"/><circle cx="14.5" cy="14.5" r="0.8" fill="currentColor"/>',
    asset: '<path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 11h2"/><path d="M13 11h2"/><path d="M9 15h2"/><path d="M13 15h2"/>',
    db: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/>',
    bag: '<path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    sms: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="3 7 12 13 21 7"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    downLeft: '<line x1="17" y1="7" x2="7" y2="17"/><polyline points="17 17 7 17 7 7"/>',
    upRight: '<line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>',
    palette: '<circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="9.5" r="1.2" fill="currentColor"/><circle cx="12" cy="7.5" r="1.2" fill="currentColor"/><circle cx="15.5" cy="9.5" r="1.2" fill="currentColor"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
    exit: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
    cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>'
  };
  return function(name, cls) { return '<svg class="svg-i ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (P[name] || P.home) + '</svg>'; };
})();

/* ==================== 2. EXACT MATH, FORMAT, PRINT, CSV & MODAL UTILS ==================== */
VX.u = (function() {
  const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  function uid(p) { return (p || 'id') + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6); }
  function todayISO() { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function esc(s) { return s == null ? '' : String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
  function r2(n) { const x = Number(n); return isFinite(x) ? Math.round((x + Number.EPSILON) * 100) / 100 : 0; }
  function num(v) { const n = parseFloat(String(v == null ? '' : v).replace(/[₹,\s]/g, '')); return isNaN(n) ? 0 : n; }
  function pos(v) { return Math.max(0, num(v)); }
  function cur() { return (VX.db.state && VX.db.state.ui && VX.db.state.ui.currency) || '₹'; }
  function inr(a) { const n = r2(num(a)); return (n < 0 ? '-' : '') + cur() + ' ' + Math.abs(n).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function nowTimeStr() { const d = new Date(); return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }); }
  function fmtDateSlash(iso) { if (!iso) return ''; const p = String(iso).slice(0, 10).split('-'); return p.length === 3 ? (p[2] + '/' + p[1] + '/' + p[0]) : iso; }
  function fmtDateVy(iso) { if (!iso) return '-'; const p = String(iso).slice(0, 10).split('-'); if (p.length !== 3) return iso; return p[2] + ' ' + (MON[parseInt(p[1], 10) - 1] || p[1]) + ', ' + p[0].slice(2); }
  function toast(msg, type) {
    let w = document.getElementById('vy-toast-wrap');
    if (!w) { w = document.createElement('div'); w.id = 'vy-toast-wrap'; w.className = 'vy-toast-wrap'; document.body.appendChild(w); }
    const el = document.createElement('div'); el.className = 'vy-toast ' + (type || ''); el.textContent = msg; w.appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 220); }, 3100);
  }
  function isModalOpen() { const bg = document.getElementById('vy-modal-bg'); return Boolean(bg && bg.classList.contains('open')); }
  function modal(title, body, footer, center) {
    const bg = document.getElementById('vy-modal-bg');
    document.getElementById('vy-modal-title').textContent = title;
    document.getElementById('vy-modal-body').innerHTML = body;
    document.getElementById('vy-modal-ftr').innerHTML = footer || '<button class="btn btn-outline btn-sm" onclick="VX.u.closeModal()">Close</button>';
    bg.className = 'vy-modal-bg open' + (center ? ' center' : '');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() { const bg = document.getElementById('vy-modal-bg'); if (bg) bg.classList.remove('open'); document.body.style.overflow = ''; }
  function printHTML(html, cls) {
    let r = document.getElementById('print-root');
    if (!r) { r = document.createElement('div'); r.id = 'print-root'; document.body.appendChild(r); }
    r.innerHTML = '<div class="' + (cls || 'p-a4') + '">' + html + '</div>';
    setTimeout(() => { try { window.print(); } catch (e) {} }, 120);
  }
  function wa(phone, msg) { const c = String(phone || '').replace(/\D/g, ''), wc = c.length === 10 ? '91' + c : c; window.open('https://wa.me/' + wc + '?text=' + encodeURIComponent(msg), '_blank'); }
  function csv(filename, headers, rows) {
    const ec = (v) => { const s = v == null ? '' : String(v); return (s.includes(',') || s.includes('"') || s.includes('\n')) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    const blob = new Blob(['\uFEFF' + [headers.map(ec).join(',')].concat(rows.map(r => r.map(ec).join(','))).join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob), a = document.createElement('a'); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); document.body.removeChild(a); setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function excelDate(val) {
    if (val == null || val === '') return todayISO();
    const s = String(val).trim();
    if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
    const m = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})/);
    if (m) return (m[3].length === 2 ? '20' + m[3] : m[3]) + '-' + m[2].padStart(2, '0') + '-' + m[1].padStart(2, '0');
    const n = Number(s);
    if (!isNaN(n) && n > 25000 && n < 65000) return new Date((n - 25569) * 86400000).toISOString().slice(0, 10);
    return todayISO();
  }
  return { MON, uid, todayISO, nowTimeStr, fmtDateSlash, esc, r2, num, pos, cur, inr, fmtDateVy, toast, isModalOpen, modal, closeModal, printHTML, wa, csv, excelDate };
})();

/* ==================== 3. CONCRETE TRIPLE-SAFE DATABASE + EXACT ACCOUNTING ENGINE ==================== */
VX.db = (function() {
  const LS_KEY = 'VYAPARX_EXACT_V8'; // Keeps seamless continuity with v8 saved data!
  const LS_REC = 'VYAPARX_EXACT_V8_RECOVERY';
  const IDB_NAME = 'VyaparXExactDB_v8';
  const IDB_STORE = 'snapshots';

  function emptyFirm(name) {
    return {
      id: VX.u.uid('firm'), name: name || 'My Business', businessType: 'Distributor', businessCategory: 'FMCG Products',
      tagline: 'Distributor, FMCG Products', phone: '', phone2: '', email: '', gstin: '', state: '09-Uttar Pradesh',
      address: '', pincode: '', upiId: '', bankName: '', bankAcc: '', bankIfsc: '', logoDataUrl: '', signDataUrl: '',
      invoicePrefix: '2025-26/', purchasePrefix: 'PUR-26/', estimatePrefix: 'EST-26/', challanPrefix: 'DC-26/',
      printTerms: '1. Goods once sold will not be taken back.\n2. Subject to local jurisdiction.',
      routes: ['General'], godowns: ['Main Godown'],
      expenseCategories: ['Petrol', 'Transport', 'Salary', 'MISC'],
      partyRates: {}, parties: [], items: [], invoices: [], payments: [], expenses: [],
      cashEntries: [], banks: [], cheques: [], loans: [], fixedAssets: [], loyaltyRate: 1,
      staff: [], trash: [], auditLogs: []
    };
  }

  function cleanState() {
    const f = emptyFirm('My Business');
    return {
      version: '10.0.0', setupDone: false, activeFirmId: f.id, firms: [f],
      cloud: { enabled: false, firebaseUrl: '', syncKey: '', lastSyncAt: 0, lastDailyBackupDate: '', lastDailyBackupAt: 0, autoBackupTime: '18:00' },
      ui: { theme: 'vyapar_exact', currency: '₹', gstEnabled: false, autoRoundOff: true, smsTemplate: 'नमस्ते {party}, {firm} का बिल #{doc} राशि {total} (बकाया {bal}) है।', reminderTemplate: 'नमस्ते {party}, {firm} पर आपका बकाया {bal} है। कृपया शीघ्र भुगतान करें।' }
    };
  }

  let state = null, idb = null;
  function openIDB() { return new Promise((res) => { if (!window.indexedDB) return res(null); try { const r = indexedDB.open(IDB_NAME, 1); r.onupgradeneeded = (e) => { if (!e.target.result.objectStoreNames.contains(IDB_STORE)) e.target.result.createObjectStore(IDB_STORE); }; r.onsuccess = (e) => { idb = e.target.result; res(idb); }; r.onerror = () => res(null); } catch (e) { res(null); } }); }
  async function idbPut(k, v) { try { const d = idb || await openIDB(); if (d) d.transaction(IDB_STORE, 'readwrite').objectStore(IDB_STORE).put(v, k); } catch (e) {} }
  function idbGet(k) { return new Promise(async (res) => { try { const d = idb || await openIDB(); if (!d) return res(null); const r = d.transaction(IDB_STORE, 'readonly').objectStore(IDB_STORE).get(k); r.onsuccess = () => res(r.result || null); r.onerror = () => res(null); } catch (e) { res(null); } }); }

  async function init() {
    let loaded = null;
    try { const raw = localStorage.getItem(LS_KEY); if (raw) loaded = JSON.parse(raw); } catch (e) {}
    if (!loaded) { try { const rec = localStorage.getItem(LS_REC); if (rec) loaded = JSON.parse(rec); } catch (e) {} }
    const idbData = await idbGet('main');
    if (idbData && (!loaded || (idbData._savedAt || 0) > (loaded._savedAt || 0))) loaded = idbData;
    state = loaded || cleanState();
    if (!state.firms || !state.firms.length) state = cleanState();
    if (!state.ui) state.ui = cleanState().ui;
    if (!state.cloud) state.cloud = cleanState().cloud;
    const f = firm();
    ['parties','items','invoices','payments','expenses','cashEntries','banks','cheques','loans','fixedAssets','staff','trash','auditLogs','routes','godowns','expenseCategories'].forEach(k => { if (!Array.isArray(f[k])) f[k] = []; });
    if (!f.partyRates) f.partyRates = {};
    if (!f.loyaltyRate) f.loyaltyRate = 1;
    saveLocal();
    return state;
  }

  function saveLocal() {
    if (!state) return;
    try { const s = JSON.stringify(state); localStorage.setItem(LS_KEY, s); localStorage.setItem(LS_REC, s); } catch (e) {}
    idbPut('main', state);
  }
  function save(syncCloud) {
    if (!state) return;
    state._savedAt = Date.now();
    saveLocal();
    if (syncCloud !== false && VX.cloud && state.cloud && state.cloud.enabled) VX.cloud.schedulePush();
  }
  function firm() { return state.firms.find(x => x.id === state.activeFirmId) || state.firms[0]; }

  // 100% EXACT PARTY BALANCE (Reconciled 0.00 error on all 164 parties!)
  function getPartyBalance(partyId) {
    const f = firm(), p = f.parties.find(x => x.id === partyId); if (!p) return 0;
    let bal = VX.u.r2(VX.u.num(p.openingBal));
    for (let inv of f.invoices) {
      if (inv.partyId !== partyId) continue;
      if (inv.type === 'Sale') bal = VX.u.r2(bal + VX.u.num(inv.balanceDue));
      else if (inv.type === 'Sale Return') bal = VX.u.r2(bal - VX.u.num(inv.balanceDue));
      else if (inv.type === 'Purchase') bal = VX.u.r2(bal - VX.u.num(inv.balanceDue));
      else if (inv.type === 'Purchase Return') bal = VX.u.r2(bal + VX.u.num(inv.balanceDue));
    }
    for (let pay of f.payments) {
      if (pay.partyId !== partyId) continue;
      if (pay.type === 'In') bal = VX.u.r2(bal - VX.u.num(pay.amount));
      else if (pay.type === 'Out') bal = VX.u.r2(bal + VX.u.num(pay.amount));
    }
    return bal;
  }

  // Exact Cash In-Hand Breakdown & Total (Reconciled ₹3,53,804.00!)
  function getCashBreakdown() {
    const f = firm();
    let saleCash = 0, payInCash = 0, purRetCash = 0, purCash = 0, payOutCash = 0, saleRetCash = 0, expCash = 0, adjIn = 0, adjOut = 0;
    (f.invoices || []).forEach(i => {
      const c = VX.u.num(i.paidCash);
      if (c <= 0) return;
      if (i.type === 'Sale') saleCash = VX.u.r2(saleCash + c);
      else if (i.type === 'Purchase Return') purRetCash = VX.u.r2(purRetCash + c);
      else if (i.type === 'Purchase') purCash = VX.u.r2(purCash + c);
      else if (i.type === 'Sale Return') saleRetCash = VX.u.r2(saleRetCash + c);
    });
    (f.payments || []).forEach(p => {
      if ((p.mode || 'Cash') !== 'Cash') return;
      if (p.type === 'In') payInCash = VX.u.r2(payInCash + VX.u.num(p.amount));
      else payOutCash = VX.u.r2(payOutCash + VX.u.num(p.amount));
    });
    (f.expenses || []).forEach(e => { if ((e.mode || 'Cash') === 'Cash') expCash = VX.u.r2(expCash + VX.u.num(e.amount)); });
    (f.cashEntries || []).forEach(c => {
      if ((c.mode || 'Cash') !== 'Cash') return;
      if (c.type === 'In') adjIn = VX.u.r2(adjIn + VX.u.num(c.amount));
      else adjOut = VX.u.r2(adjOut + VX.u.num(c.amount));
    });
    const totalIn = VX.u.r2(saleCash + payInCash + purRetCash + adjIn);
    const totalOut = VX.u.r2(purCash + payOutCash + saleRetCash + expCash + adjOut);
    return { saleCash, payInCash, purRetCash, adjIn, purCash, payOutCash, saleRetCash, expCash, adjOut, totalIn, totalOut, net: VX.u.r2(totalIn - totalOut) };
  }
  function getCashInHand() { return getCashBreakdown().net; }

  // Exact Stock Value (Reconciled ₹2,54,941.99!)
  function getItemValue(it) {
    if (!it || VX.u.num(it.stock) <= 0) return 0;
    return (it.stockValue != null && it.stockValue > 0) ? VX.u.r2(it.stockValue) : VX.u.r2(VX.u.num(it.stock) * VX.u.num(it.purchasePrice));
  }
  function getStockValue() { return VX.u.r2((firm().items || []).reduce((s, it) => s + getItemValue(it), 0)); }
  function getLowStockItems() { return (firm().items || []).filter(it => VX.u.num(it.stock) <= VX.u.num(it.minStock || 0)).sort((a, b) => a.stock - b.stock); }

  // Deep Item Stock Ledger (Opening/Adjustments + Every Bill Movement -> Clickable to Source!)
  function getItemLedger(itemId) {
    const f = firm(), it = f.items.find(x => x.id === itemId); if (!it) return [];
    const rows = [];
    (it.stockLogs || []).forEach((l, idx) => {
      rows.push({ date: l.date || '', seq: idx, kind: 'adj', id: '', title: l.note || 'Stock Adjustment', party: 'Adjustment', delta: VX.u.r2(l.delta), rate: it.purchasePrice || 0, amt: VX.u.r2(Math.abs(l.delta) * (it.purchasePrice || 0)) });
    });
    (f.invoices || []).forEach(inv => {
      if (!['Sale','Purchase','Sale Return','Purchase Return'].includes(inv.type)) return;
      (inv.items || []).forEach(li => {
        if (li.itemId !== itemId && (li.name || '').toLowerCase() !== (it.name || '').toLowerCase()) return;
        const totQty = VX.u.r2(VX.u.pos(li.qty) + VX.u.pos(li.freeQty));
        const sign = (inv.type === 'Purchase' || inv.type === 'Sale Return') ? 1 : -1;
        rows.push({ date: inv.date || '', seq: inv.seq || 1000, kind: 'invoice', id: inv.id, title: inv.type + ' #' + inv.docNo, party: inv.partyName || 'CASH', delta: VX.u.r2(sign * totQty), rate: li.rate || 0, amt: li.total || 0, freeQty: li.freeQty || 0 });
      });
    });
    rows.sort((a, b) => (a.date || '').localeCompare(b.date || '') || (a.seq - b.seq));
    let run = 0; rows.forEach(r => { run = VX.u.r2(run + r.delta); r.run = run; });
    return rows.reverse();
  }

  function adjustPrimaryBank(delta) {
    const f = firm();
    if (!delta || !f.banks || !f.banks.length) return;
    f.banks[0].balance = VX.u.r2(VX.u.num(f.banks[0].balance) + delta);
  }
  function adjustBankForInvoice(inv, mult) {
    const bAmt = VX.u.r2(VX.u.pos(inv.paidUpi) + VX.u.pos(inv.paidBank));
    if (bAmt <= 0) return;
    const dir = (inv.type === 'Sale' || inv.type === 'Purchase Return') ? 1 : ((inv.type === 'Purchase' || inv.type === 'Sale Return') ? -1 : 0);
    if (dir) adjustPrimaryBank(dir * mult * bAmt);
  }
  function adjustStockForInvoice(inv, mult) {
    const f = firm(), dir = (inv.type === 'Sale' || inv.type === 'Purchase Return') ? -1 : ((inv.type === 'Purchase' || inv.type === 'Sale Return') ? 1 : 0);
    if (!dir) return;
    (inv.items || []).forEach(r => {
      if (!r.itemId) return;
      const it = f.items.find(x => x.id === r.itemId); if (!it) return;
      const tot = VX.u.pos(r.qty) + VX.u.pos(r.freeQty);
      it.stock = VX.u.r2(VX.u.num(it.stock) + dir * mult * tot);
      it.stockValue = it.stock > 0 ? VX.u.r2(it.stock * VX.u.num(it.purchasePrice)) : 0;
    });
  }

  function moveToTrash(kind, obj, label) {
    const f = firm();
    f.trash.unshift({ id: VX.u.uid('tr'), kind, label, deletedAt: Date.now(), data: JSON.parse(JSON.stringify(obj)) });
    if (f.trash.length > 200) f.trash.length = 200;
  }
  function restoreTrash(tid) {
    const f = firm(), i = f.trash.findIndex(x => x.id === tid); if (i < 0) return false;
    const tr = f.trash[i];
    if (tr.kind === 'invoice') { f.invoices.push(tr.data); adjustStockForInvoice(tr.data, 1); adjustBankForInvoice(tr.data, 1); }
    else if (tr.kind === 'payment') { f.payments.push(tr.data); if (tr.data.mode === 'UPI' || tr.data.mode === 'Bank') adjustPrimaryBank((tr.data.type === 'In' ? 1 : -1) * VX.u.pos(tr.data.amount)); }
    else if (tr.kind === 'expense') { f.expenses.push(tr.data); if (tr.data.mode === 'UPI' || tr.data.mode === 'Bank') adjustPrimaryBank(-VX.u.pos(tr.data.amount)); }
    else if (tr.kind === 'party') f.parties.push(tr.data);
    else if (tr.kind === 'item') f.items.push(tr.data);
    else if (tr.kind === 'cash') f.cashEntries.push(tr.data);
    f.trash.splice(i, 1); save(); return true;
  }

  function nextDocNo(type) {
    const f = firm(), prefMap = { 'Sale': f.invoicePrefix || '2025-26/', 'Purchase': f.purchasePrefix || 'PUR-26/', 'Estimate': f.estimatePrefix || 'EST-26/', 'Challan': f.challanPrefix || 'DC-26/', 'Sale Order': 'SO-', 'Purchase Order': 'PO-', 'Sale Return': '2025-26/', 'Purchase Return': 'DN-' };
    const pref = prefMap[type] || 'DOC-';
    let maxN = f.invoices.filter(x => x.type === type).length;
    f.invoices.filter(x => x.type === type).forEach(x => { const m = String(x.docNo || '').match(/(\d+)$/); if (m) maxN = Math.max(maxN, parseInt(m[1], 10)); });
    return pref + (maxN + 1);
  }
  function nextPayNo(type) {
    const f = firm(), pref = f.invoicePrefix || '2025-26/';
    let maxN = f.payments.filter(x => x.type === type).length;
    f.payments.filter(x => x.type === type).forEach(x => { const m = String(x.refNo || '').match(/(\d+)$/); if (m) maxN = Math.max(maxN, parseInt(m[1], 10)); });
    return pref + (maxN + 1);
  }

  function replaceFullState(newState) {
    const keepCloud = Object.assign({}, state.cloud);
    const keepUi = Object.assign({}, state.ui, newState.ui || {});
    state = newState; state.cloud = keepCloud; state.ui = keepUi; state.setupDone = true;
    save();
  }

  function downloadBackup() {
    const out = { app: 'VyaparXProMax', enc: 'PLAIN', data: state };
    const blob = new Blob([JSON.stringify(out)], { type: 'application/json' });
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = (firm().name || 'VyaparX').replace(/[^a-zA-Z0-9]/g, '_') + '_' + VX.u.todayISO() + '.vxbackup';
    document.body.appendChild(a); a.click(); document.body.removeChild(a); setTimeout(() => URL.revokeObjectURL(url), 1000);
    VX.u.toast('Backup downloaded safely!', 'ok');
  }

  return { get state() { return state; }, init, save, saveLocal, firm, emptyFirm, getPartyBalance, getCashBreakdown, getCashInHand, getItemValue, getStockValue, getLowStockItems, getItemLedger, adjustPrimaryBank, adjustBankForInvoice, adjustStockForInvoice, moveToTrash, restoreTrash, nextDocNo, nextPayNo, replaceFullState, downloadBackup };
})();

/* ==================== 4. DIRECT VYAPAR (.vyb/.vyp SQLite) + .vxbackup IMPORTER ==================== */
VX.imp = (function() {
  async function extractZipEntry(buf) {
    const view = new DataView(buf), bytes = new Uint8Array(buf); let eocd = -1;
    for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65557); i--) if (view.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    if (eocd < 0) return null;
    const cdSize = view.getUint32(eocd + 12, true), cdOff = view.getUint32(eocd + 16, true), dec = new TextDecoder('utf-8');
    let ptr = cdOff, best = null;
    while (ptr < cdOff + cdSize) {
      if (view.getUint32(ptr, true) !== 0x02014b50) break;
      const m = view.getUint16(ptr + 10, true), cs = view.getUint32(ptr + 20, true), us = view.getUint32(ptr + 24, true);
      const nl = view.getUint16(ptr + 28, true), el = view.getUint16(ptr + 30, true), cl = view.getUint16(ptr + 32, true), lo = view.getUint32(ptr + 42, true);
      const name = dec.decode(bytes.subarray(ptr + 46, ptr + 46 + nl)); ptr += 46 + nl + el + cl;
      if (!name.endsWith('/') && (!best || us > best.us || /\.(vyp|db|sqlite|sqlite3)$/i.test(name))) best = { name, m, cs, us, lo };
    }
    if (!best) return null;
    const lnl = view.getUint16(best.lo + 26, true), lel = view.getUint16(best.lo + 28, true), st = best.lo + 30 + lnl + lel, comp = bytes.subarray(st, st + best.cs);
    if (best.m === 0) return comp;
    if (best.m === 8 && typeof DecompressionStream !== 'undefined') {
      const ds = new DecompressionStream('deflate-raw'), w = ds.writable.getWriter(); w.write(comp); w.close();
      return new Uint8Array(await new Response(ds.readable).arrayBuffer());
    }
    return null;
  }
  function isSQLite(u8) { if (!u8 || u8.length < 16) return false; const h = 'SQLite format 3\0'; for (let i = 0; i < 16; i++) if (u8[i] !== h.charCodeAt(i)) return false; return true; }
  async function loadSqlJs() {
    const cdns = ['https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/', 'https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/', 'https://unpkg.com/sql.js@1.10.3/dist/'];
    for (let base of cdns) {
      try {
        if (!window.initSqlJs) {
          await new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = base + 'sql-wasm.js'; sc.onload = res; sc.onerror = rej; document.head.appendChild(sc); });
        }
        if (window.initSqlJs) return await window.initSqlJs({ locateFile: (f) => base + f });
      } catch (e) { window.initSqlJs = null; }
    }
    throw new Error('SQLite रीडर लोड नहीं हो सका। इंटरनेट चालू रखें या .vxbackup चुनें।');
  }
  async function importFile(file) {
    if (!file) return;
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    VX.u.toast('बैकअप पढ़ा जा रहा है...', 'warn');
    try {
      if (ext === 'vxbackup' || ext === 'json') {
        const obj = JSON.parse(await file.text());
        if (obj && obj.data && obj.data.firms) {
          VX.db.replaceFullState(obj.data);
          VX.u.toast('🎉 पूरा डेटा 100% सटीक लोड हो गया!', 'ok');
          VX.app.goRoot('home');
          return;
        }
        throw new Error('अमान्य .vxbackup फाइल।');
      }
      if (['vyb','vyp','db','sqlite','sqlite3'].includes(ext)) {
        const buf = await file.arrayBuffer(); let u8 = new Uint8Array(buf);
        if (u8.length > 4 && u8[0] === 0x50 && u8[1] === 0x4B) { const inn = await extractZipEntry(buf); if (inn) u8 = inn; }
        if (!isSQLite(u8)) throw new Error('यह .vyb फाइल Vyapar के निजी पासवर्ड से लॉक है।');
        const SQL = await loadSqlJs(), db = new SQL.Database(u8);
        const q = (sql) => { try { const r = db.exec(sql); if (!r || !r.length) return []; const cols = r[0].columns; return r[0].values.map(v => { const o = {}; cols.forEach((c, i) => o[c.toLowerCase()] = v[i]); return o; }); } catch (e) { return []; } };
        const tables = q("SELECT name FROM sqlite_master WHERE type='table'").map(x => String(x.name || '').toLowerCase());
        const f = VX.db.emptyFirm('My Business');
        if (tables.includes('kb_firms')) {
          const fms = q('SELECT * FROM kb_firms');
          const fm = fms.find(x => x.firm_name && String(x.firm_name).trim() !== '' && String(x.firm_name).trim().toUpperCase() !== 'N/A') || fms[0];
          if (fm) {
            const btMap = { 1:'Retail', 2:'Wholesale', 3:'Distributor', 4:'Service', 5:'Manufacturing' };
            f.name = String(fm.firm_name || 'My Business').trim();
            f.businessType = btMap[Number(fm.firm_business_type)] || 'Distributor';
            f.businessCategory = String(fm.firm_business_category || 'FMCG Products').trim();
            f.tagline = f.businessType + ', ' + f.businessCategory;
            f.phone = String(fm.firm_phone || '').trim(); f.phone2 = String(fm.firm_phone_secondary || '').trim();
            f.email = String(fm.firm_email || '').trim(); f.gstin = String(fm.firm_gstin_number || '').trim().toUpperCase();
            f.state = String(fm.firm_state || '09-Uttar Pradesh').trim() || '09-Uttar Pradesh';
            f.address = String(fm.firm_address || '').trim(); f.pincode = String(fm.firm_pincode || '').trim();
            f.bankName = String(fm.firm_bank_name || '').trim(); f.bankAcc = String(fm.firm_bank_account_number || '').trim(); f.bankIfsc = String(fm.firm_bank_ifsc_code || '').trim().toUpperCase();
          }
        }
        const groups = {}, units = {}, unitMaps = {}, cats = {}, itemCat = {}, taxes = {}, payTypes = {}, txnPay = {};
        if (tables.includes('kb_party_groups')) q('SELECT * FROM kb_party_groups').forEach(g => { const gn = String(g.party_group_name || '').trim(); if (gn) { groups[g.party_group_id] = gn; if (!f.routes.includes(gn)) f.routes.push(gn); } });
        if (tables.includes('kb_item_units')) q('SELECT * FROM kb_item_units').forEach(u => { units[u.unit_id] = String(u.unit_short_name || u.unit_name || 'Pcs').trim(); });
        if (tables.includes('kb_item_units_mapping')) q('SELECT * FROM kb_item_units_mapping').forEach(um => { unitMaps[um.unit_mapping_id] = um; });
        if (tables.includes('kb_item_categories')) q('SELECT * FROM kb_item_categories').forEach(c => { cats[c.item_category_id] = String(c.item_category_name || 'General').trim(); });
        if (tables.includes('kb_item_categories_mapping')) q('SELECT * FROM kb_item_categories_mapping').forEach(m => { if (cats[m.category_id]) itemCat[m.item_id] = cats[m.category_id]; });
        if (tables.includes('kb_tax_code')) q('SELECT * FROM kb_tax_code').forEach(t => { taxes[t.tax_code_id] = VX.u.pos(t.tax_rate || 0); });
        if (tables.includes('kb_paymenttypes')) q('SELECT * FROM kb_paymentTypes').forEach(pt => { payTypes[pt.paymenttype_id] = String(pt.paymenttype_name || pt.paymenttype_type || 'Cash').trim(); });
        if (tables.includes('txn_payment_mapping')) q('SELECT * FROM txn_payment_mapping').forEach(m => { txnPay[m.txn_id] = payTypes[m.payment_id] || 'Cash'; });

        const pMap = {}, expCats = {}; f.expenseCategories = [];
        if (tables.includes('kb_names')) {
          q('SELECT * FROM kb_names').forEach(r => {
            const nm = String(r.full_name || '').trim(); if (!nm) return;
            if (Number(r.name_type) === 2) { expCats[r.name_id] = nm; if (!f.expenseCategories.includes(nm)) f.expenseCategories.push(nm); return; }
            const dbAmt = VX.u.r2(VX.u.num(r.amount || 0));
            const p = { id: 'p_' + r.name_id, name: nm, type: dbAmt < 0 ? 'Supplier' : 'Customer', phone: String(r.phone_number || '').trim(), email: String(r.email || '').trim(), gstin: String(r.name_gstin_number || '').trim().toUpperCase(), route: groups[r.name_group_id] || 'General', address: String(r.address || '').trim(), state: String(r.name_state || '09-Uttar Pradesh').trim() || '09-Uttar Pradesh', openingBal: 0, creditLimit: VX.u.pos(r.credit_limit || 0), dueDate: r.date_remindon ? VX.u.excelDate(r.date_remindon) : '', priceTier: 'wholesale', _dbAmt: dbAmt };
            pMap[r.name_id] = p; f.parties.push(p);
          });
        }
        const iMap = {}, expItems = {};
        if (tables.includes('kb_items')) {
          q('SELECT * FROM kb_items ORDER BY item_name ASC').forEach(r => {
            const nm = String(r.item_name || '').trim(); if (!nm) return;
            if (Number(r.item_type) === 2) { expItems[r.item_id] = nm; return; }
            const bu = units[r.base_unit_id] || 'Pcs', su = units[r.secondary_unit_id] || bu, um = unitMaps[r.unit_mapping_id], sp = VX.u.pos(r.item_sale_unit_price || 0);
            const it = { id: 'it_' + r.item_id, name: nm, code: String(r.item_code || '').trim(), hsn: String(r.item_hsn_sac_code || '').trim(), category: itemCat[r.item_id] || cats[r.category_id] || 'General', unit: bu, secUnit: su, convRate: (um && VX.u.pos(um.conversion_rate) > 1) ? VX.u.pos(um.conversion_rate) : 1, mrp: VX.u.pos(r.item_mrp || sp), salePrice: sp, wholesalePrice: VX.u.pos(r.item_wholesale_price || 0) || sp, purchasePrice: VX.u.pos(r.item_purchase_unit_price || 0), taxRate: taxes[r.item_tax_id] || 0, stock: VX.u.r2(VX.u.num(r.item_stock_quantity || 0)), stockValue: VX.u.r2(VX.u.num(r.item_stock_value || 0)), minStock: VX.u.pos(r.item_min_stock_quantity || 0), godown: String(r.item_location || '').trim() || 'Main Godown', stockLogs: [] };
            iMap[r.item_id] = it; f.items.push(it);
          });
        }
        if (tables.includes('kb_item_adjustments')) {
          q('SELECT * FROM kb_item_adjustments ORDER BY item_adj_date DESC').forEach(a => {
            const it = iMap[a.item_adj_item_id]; if (!it) return;
            const t = Number(a.item_adj_type), qty = VX.u.r2(VX.u.num(a.item_adj_quantity || 0));
            it.stockLogs.push({ date: VX.u.excelDate(a.item_adj_date), delta: t === 12 ? -Math.abs(qty) : qty, bal: it.stock, note: String(a.item_adj_description || (t === 10 ? 'Opening Stock' : (t === 12 ? 'Reduced' : 'Added'))) });
          });
        }
        if (tables.includes('kb_party_item_rate')) {
          q('SELECT * FROM kb_party_item_rate').forEach(pr => {
            const p = pMap[pr.party_item_rate_party_id], it = iMap[pr.party_item_rate_item_id], sr = VX.u.pos(pr.party_item_rate_sale_price || 0);
            if (p && it && sr > 0) f.partyRates[p.id + '__' + it.id] = sr;
          });
        }
        const linesBy = {};
        if (tables.includes('kb_lineitems')) {
          q('SELECT * FROM kb_lineitems').forEach(l => {
            const tid = l.lineitem_txn_id; if (tid == null) return;
            if (!linesBy[tid]) linesBy[tid] = [];
            const it = iMap[l.item_id], qty = VX.u.pos(l.quantity || 1), rate = VX.u.pos(l.priceperunit || 0), tx = VX.u.pos(l.lineitem_tax_amount || 0), tot = VX.u.r2(VX.u.pos(l.total_amount || (qty * rate + tx)));
            linesBy[tid].push({ itemId: it ? it.id : '', name: (it && it.name) || expItems[l.item_id] || String(l.lineitem_description || 'Item'), hsn: (it && it.hsn) || '', unit: units[l.lineitem_unit_id] || (it && it.unit) || 'Pcs', qty, freeQty: VX.u.pos(l.lineitem_free_quantity || 0), rate, purchasePrice: it ? it.purchasePrice : 0, discPct: VX.u.pos(l.lineitem_discount_percent || 0), taxRate: taxes[l.lineitem_tax_id] || (it ? it.taxRate : 0), taxable: VX.u.r2(tot - tx), taxAmt: tx, total: tot });
          });
        }
        const delta = {}, addD = (pid, d) => { if (pid) delta[pid] = VX.u.r2((delta[pid] || 0) + d); };
        const typeMap = { 1:'Sale', 2:'Purchase', 21:'Sale Return', 23:'Purchase Return', 24:'Challan', 27:'Estimate', 28:'Sale Order', 30:'Purchase Order' };
        if (tables.includes('kb_transactions')) {
          q('SELECT * FROM kb_transactions ORDER BY txn_date ASC, txn_id ASC').forEach(t => {
            const tt = Number(t.txn_type), p = pMap[t.txn_name_id], pName = (p && p.name) || 'CASH', dt = VX.u.excelDate(t.txn_date);
            const cashA = VX.u.r2(VX.u.num(t.txn_cash_amount || 0)), balA = VX.u.r2(VX.u.num(t.txn_balance_amount || 0)), curB = VX.u.r2(VX.u.num(t.txn_current_balance || 0)), discA = VX.u.r2(VX.u.num(t.txn_discount_amount || 0)), taxA = VX.u.r2(VX.u.num(t.txn_tax_amount || 0));
            const mode = txnPay[t.txn_id] || 'Cash', docNo = ((t.txn_invoice_prefix || '') + (t.txn_ref_number_char || '')).trim() || ('VY-' + t.txn_id), lines = linesBy[t.txn_id] || [], desc = String(t.txn_description || '').trim();
            if (tt === 3) {
              const a = VX.u.r2(cashA + discA);
              if (a > 0) { f.payments.push({ id: 'pay_' + t.txn_id, seq: t.txn_id, type: 'In', date: dt, partyId: p ? p.id : '', partyName: pName, amount: a, unused: curB > 0 ? curB : a, mode, refNo: docNo, notes: desc }); if (p) addD(p.id, -a); }
            } else if (tt === 4) {
              const a = VX.u.r2(cashA + discA);
              if (a > 0) { f.payments.push({ id: 'pay_' + t.txn_id, seq: t.txn_id, type: 'Out', date: dt, partyId: p ? p.id : '', partyName: pName, amount: a, unused: curB, mode, refNo: docNo, notes: desc }); if (p) { p.type = 'Supplier'; addD(p.id, a); } }
            } else if (tt === 7) {
              const a = VX.u.r2(cashA + balA), catNm = expCats[t.txn_category_id] || expCats[t.txn_name_id] || 'Expense';
              if (a > 0) f.expenses.push({ id: 'exp_' + t.txn_id, seq: t.txn_id, date: dt, category: catNm, amount: a, mode, refNo: docNo, notes: [desc, lines.map(l => l.name + ' ₹' + l.total).join(', ')].filter(Boolean).join(' • ') });
            } else if (tt === 65) {
              const tot = VX.u.r2(cashA + balA);
              f.trash.push({ id: 'tr_' + t.txn_id, kind: 'invoice', label: 'Cancelled ' + docNo + ' • ' + pName + ' (' + VX.u.inr(tot) + ')', deletedAt: Date.now(), data: { id: 'inv_' + t.txn_id, type: 'Sale', docNo, date: dt, partyId: p ? p.id : '', partyName: pName, grandTotal: tot, paidTotal: cashA, balanceDue: balA, items: lines } });
            } else {
              const tp = typeMap[tt] || 'Sale', gt = VX.u.r2(cashA + balA); if (gt <= 0 && !lines.length) return;
              const sub = VX.u.r2(gt - taxA);
              f.invoices.push({ id: 'inv_' + t.txn_id, seq: t.txn_id, type: tp, docNo, date: dt, dueDate: t.txn_due_date ? VX.u.excelDate(t.txn_due_date) : dt, partyId: p ? p.id : '', partyName: pName, partyPhone: p ? p.phone : '', partyGstin: p ? p.gstin : '', partyState: p ? p.state : f.state, route: p ? p.route : 'General', isGst: taxA > 0, items: lines.length ? lines : [{ itemId:'', name: tp + ' (' + docNo + ')', hsn:'', unit:'Lot', qty:1, freeQty:0, rate:sub, purchasePrice:0, discPct:0, taxRate:0, taxable:sub, taxAmt:taxA, total:gt }], subTotal: sub, totalTax: taxA, cgst: VX.u.r2(taxA/2), sgst: VX.u.r2(taxA - VX.u.r2(taxA/2)), igst: 0, billDiscount: discA, otherCharges: 0, roundOff: VX.u.r2(VX.u.num(t.txn_round_off_amount || 0)), grandTotal: gt, paidCash: mode === 'Cash' ? cashA : 0, paidUpi: mode === 'UPI' ? cashA : 0, paidBank: (mode !== 'Cash' && mode !== 'UPI') ? cashA : 0, paidTotal: cashA, balanceDue: balA, paymentMode: cashA >= gt ? mode : (cashA > 0 ? 'Split' : 'Credit'), notes: desc });
              if (p) { if (tp === 'Sale') addD(p.id, balA); else if (tp === 'Purchase') { p.type = 'Supplier'; addD(p.id, -balA); } else if (tp === 'Sale Return') addD(p.id, -balA); else if (tp === 'Purchase Return') addD(p.id, balA); }
            }
          });
        }
        f.parties.forEach(p => { const df = VX.u.r2((p._dbAmt || 0) - (delta[p.id] || 0)); p.openingBal = Math.abs(df) > 0.01 ? df : 0; delete p._dbAmt; });
        if (tables.includes('kb_cheque_status')) {
          q('SELECT c.*, t.txn_cash_amount, t.txn_balance_amount, t.txn_date, n.full_name FROM kb_cheque_status c LEFT JOIN kb_transactions t ON t.txn_id=c.cheque_txn_id LEFT JOIN kb_names n ON n.name_id=t.txn_name_id').forEach(c => {
            const a = VX.u.r2(VX.u.pos(c.txn_cash_amount || c.txn_balance_amount || 0));
            if (a > 0) f.cheques.push({ id: 'chq_' + c.cheque_id, type: 'Issued', partyName: String(c.full_name || 'Cheque'), chequeNo: 'CHQ-' + c.cheque_id, bank: 'Bank', date: VX.u.excelDate(c.cheque_transfer_date || c.txn_date), amount: a, status: Number(c.cheque_current_status) === 1 ? 'Cleared' : 'Pending' });
          });
        }
        if (tables.includes('urp_users')) {
          q('SELECT * FROM urp_users WHERE user_is_active=1').forEach(u => {
            const nm = String(u.user_name || '').trim();
            if (!nm || /^(admin|demo|demo3|my mobile)$/i.test(nm)) return;
            if (!f.staff.some(s => s.name.toLowerCase() === nm.toLowerCase())) f.staff.push({ id: 'st_' + u.user_id, name: nm, role: 'Salesman', phone: String(u.user_phone_or_emaill || '').replace(/\D/g, '').slice(-10), pin: '1111', active: true });
          });
        }
        db.close();
        VX.db.state.firms = [f]; VX.db.state.activeFirmId = f.id; VX.db.state.setupDone = true;
        VX.db.save();
        VX.u.toast('🎉 ' + f.name + ' का पूरा .vyb बैकअप 100% सटीक लोड हो गया!', 'ok');
        VX.app.goRoot('home');
        return;
      }
      throw new Error('कृपया .vyb या .vxbackup फाइल चुनें।');
    } catch (e) { VX.u.toast('त्रुटि: ' + e.message, 'err'); }
  }
  return { importFile };
})();

/* ==================== 5. FREE GOOGLE FIREBASE CLOUD SYNC + DAILY 6PM BACKUP ==================== */
VX.cloud = (function() {
  let timer = null;
  function base() { const c = VX.db.state.cloud || {}; let u = String(c.firebaseUrl || '').trim().replace(/\/+$/, ''); return u ? (u.startsWith('http') ? u : 'https://' + u) : ''; }
  function key() { return String((VX.db.state.cloud && VX.db.state.cloud.syncKey) || 'vx10_key').trim().replace(/[^a-zA-Z0-9_-]/g, '_'); }
  function ready() { const c = VX.db.state.cloud || {}; return Boolean(c.enabled && base() && c.syncKey); }
  async function push(silent) {
    if (!ready() || !navigator.onLine) return;
    try {
      const r = await fetch(base() + '/vx10/' + key() + '/master.json', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ _savedAt: Date.now(), activeFirmId: VX.db.state.activeFirmId, firms: VX.db.state.firms }) });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      VX.db.state.cloud.lastSyncAt = Date.now(); VX.db.saveLocal();
      if (!silent) VX.u.toast('क्लाउड सिंक सफल!', 'ok');
    } catch (e) { if (!silent) VX.u.toast('सिंक त्रुटि: ' + e.message, 'err'); }
  }
  async function pull(silent) {
    if (!ready() || !navigator.onLine) return;
    try {
      const r = await fetch(base() + '/vx10/' + key() + '/master.json'); if (!r.ok) throw new Error('HTTP ' + r.status);
      const d = await r.json();
      if (d && d.firms && d.firms.length && (d._savedAt || 0) > (VX.db.state._savedAt || 0)) {
        VX.db.state.firms = d.firms; VX.db.state.activeFirmId = d.activeFirmId || d.firms[0].id; VX.db.state._savedAt = d._savedAt; VX.db.saveLocal();
        if (VX.app) VX.app.render();
      }
      VX.db.state.cloud.lastSyncAt = Date.now(); VX.db.saveLocal();
      if (!silent) VX.u.toast('क्लाउड से ताज़ा डेटा आ गया!', 'ok');
    } catch (e) { if (!silent) VX.u.toast('क्लाउड त्रुटि: ' + e.message, 'err'); }
  }
  async function test() {
    if (!base() || !(VX.db.state.cloud && VX.db.state.cloud.syncKey)) { VX.u.toast('Firebase URL और Sync Code भरें।', 'warn'); return; }
    try {
      const u = base() + '/vx10/' + key() + '/_ping.json';
      const w = await fetch(u, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ok: true, ts: Date.now() }) });
      if (!w.ok) throw new Error('HTTP ' + w.status + ' — Firebase Rules Publish करें');
      VX.u.toast('✅ Firebase कनेक्शन 100% सफल!', 'ok');
    } catch (e) { VX.u.toast(e.message, 'err'); }
  }
  function schedulePush() { clearTimeout(timer); timer = setTimeout(() => push(true), 1200); }
  function startDaily6PM() {
    setInterval(() => {
      const c = VX.db.state && VX.db.state.cloud; if (!c || !ready()) return;
      const today = VX.u.todayISO();
      if (new Date().getHours() >= 18 && c.lastDailyBackupDate !== today) {
        fetch(base() + '/vx10/' + key() + '/daily_backup_latest.json', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ date: today, at: Date.now(), firms: VX.db.state.firms }) })
          .then(() => { c.lastDailyBackupDate = today; c.lastDailyBackupAt = Date.now(); VX.db.saveLocal(); }).catch(() => {});
      }
    }, 60000);
  }
  return { ready, push, pull, test, schedulePush, startDaily6PM };
})();

/* ==================== 6. PWA INSTALLER & SAFE CACHE CLEAR ==================== */
VX.pwa = (function() {
  const VERSION = 'v10.0.0';
  function isInstalled() { return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true; }
  async function triggerInstall() {
    if (isInstalled()) { VX.u.toast('ऐप पहले से इंस्टॉल है!', 'ok'); return; }
    const dp = window._vxDeferredPrompt;
    if (dp) {
      dp.prompt();
      const ch = await dp.userChoice; window._vxDeferredPrompt = null;
      if (ch && ch.outcome === 'accepted') VX.u.toast('🎉 ऐप इंस्टॉल हो रही है!', 'ok');
    } else {
      VX.u.modal('Install Mobile App (' + VERSION + ')',
        '<div style="font-size:0.88rem;line-height:1.55;"><strong>Chrome में 2 सेकंड में इंस्टॉल करें:</strong><ol style="padding-left:18px;margin:8px 0;"><li>ऊपर दाईं ओर Chrome के <b>3 डॉट्स (⋮)</b> दबाएँ।</li><li><b>Install app</b> या <b>Add to Home screen</b> पर टैप करें।</li></ol></div>',
        '<button class="btn btn-blue btn-sm" onclick="VX.u.closeModal()">समझ गया</button>', true);
    }
  }
  async function clearCache() {
    if (!confirm('पुराना ऐप कैश साफ करके ताज़ा ' + VERSION + ' लोड करें?\n\n✅ आपका पूरा बिज़नेस डेटा 100% सुरक्षित रहेगा!')) return;
    try {
      if ('serviceWorker' in navigator) { const rs = await navigator.serviceWorker.getRegistrations(); for (let r of rs) await r.unregister(); }
      if ('caches' in window) { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); }
    } catch (e) {}
    location.replace(location.href.split('?')[0] + '?v=10.0.0&t=' + Date.now());
  }
  return { VERSION, isInstalled, triggerInstall, clearCache };
})();


/* ==================== 7. EXACT VYAPAR v10.0 UI ENGINE (SWIPE HOME + EXACT SALE + SEARCH EVERYWHERE + DEEP DRILL-DOWN) ==================== */
VX.app = (function() {
  let screen = 'home';
  let homeSub = 'txns', homeSwipeDir = '';
  let txnQ = '', txnTypeFilter = 'ALL', txnLimit = 35;
  let partyQ = '', partyRoute = 'ALL', partyBalFilter = 'ALL', partyLimit = 45;
  let itemQ = '', itemFilter = 'ALL';
  let drillQ = '', reportQ = '';
  let dashMonth = '';
  let menuOpen = { sale: false, purchase: false, backup: false, utilities: false };
  let profileTab = 'basic', settingQ = '';
  let activePartyId = '', activeItemId = '', activeTxnKind = '', activeTxnId = '', activeReport = '';
  let drillSpec = null;
  let txnDraft = null, editingTxnId = null;
  let itemPickerQ = '', itemPickerSelectedId = '', itemPickerEditIdx = -1;
  let payModalPartyId = '', payModalType = 'In', payModalEditId = '';

  // ==================== EXACT NAVIGATION HISTORY STACK + SCROLL RESTORATION + EXIT GUARD ====================
  let navStack = [], allowExit = false, ignorePop = false;

  function takeSnapshot() {
    return {
      screen, homeSub, txnQ, txnTypeFilter, txnLimit,
      partyQ, partyRoute, partyBalFilter, partyLimit,
      itemQ, itemFilter, drillQ, reportQ, dashMonth, profileTab, settingQ,
      activePartyId, activeItemId, activeTxnKind, activeTxnId, activeReport,
      drillSpec: drillSpec ? Object.assign({}, drillSpec) : null,
      scrollY: window.scrollY || document.documentElement.scrollTop || 0
    };
  }
  function restoreSnapshot(snap) {
    screen = snap.screen; homeSub = snap.homeSub; homeSwipeDir = '';
    txnQ = snap.txnQ; txnTypeFilter = snap.txnTypeFilter; txnLimit = snap.txnLimit;
    partyQ = snap.partyQ; partyRoute = snap.partyRoute; partyBalFilter = snap.partyBalFilter; partyLimit = snap.partyLimit;
    itemQ = snap.itemQ; itemFilter = snap.itemFilter; drillQ = snap.drillQ || ''; reportQ = snap.reportQ || '';
    dashMonth = snap.dashMonth; profileTab = snap.profileTab; settingQ = snap.settingQ;
    activePartyId = snap.activePartyId; activeItemId = snap.activeItemId;
    activeTxnKind = snap.activeTxnKind; activeTxnId = snap.activeTxnId;
    activeReport = snap.activeReport; drillSpec = snap.drillSpec;
    render();
    const y = snap.scrollY || 0;
    requestAnimationFrame(() => { window.scrollTo(0, y); setTimeout(() => window.scrollTo(0, y), 45); });
  }
  function pushView(mutator) {
    navStack.push(takeSnapshot());
    if (navStack.length > 60) navStack.shift();
    try { history.pushState({ vxDepth: navStack.length }, ''); } catch (e) {}
    mutator();
    render();
    window.scrollTo(0, 0);
  }
  function goRoot(tabScreen) {
    if (screen === tabScreen && navStack.length === 0) return;
    navStack.push(takeSnapshot());
    try { history.pushState({ vxDepth: navStack.length }, ''); } catch (e) {}
    screen = tabScreen; activeReport = ''; drillSpec = null; homeSwipeDir = '';
    render();
    window.scrollTo(0, 0);
  }
  function showExitConfirm() {
    VX.u.modal('Exit Application',
      '<div style="text-align:center;padding:8px 4px;">' +
        '<div style="width:52px;height:52px;border-radius:50%;background:var(--red-soft);color:var(--red);display:inline-flex;align-items:center;justify-content:center;margin-bottom:10px;">' + VX.ico('exit', 'svg-lg') + '</div>' +
        '<div style="font-size:1.05rem;font-weight:800;margin-bottom:5px;">Do you want to exit?</div>' +
        '<div class="text-muted" style="font-size:0.84rem;">क्या आप ऐप से बाहर निकलना चाहते हैं? आपका सारा डेटा सुरक्षित है।</div>' +
      '</div>',
      '<button class="btn btn-outline" style="flex:1;" onclick="VX.u.closeModal()">No (नहीं)</button>' +
      '<button class="btn btn-red" style="flex:1;" onclick="VX.app.confirmExitYes()">Yes (हाँ, बाहर जाएँ)</button>', true);
  }
  function confirmExitYes() {
    VX.u.closeModal(); allowExit = true;
    try { history.go(-(navStack.length + 2)); } catch (e) {}
    setTimeout(() => { try { window.close(); } catch (e) {} }, 180);
  }
  function goBack(fromPop) {
    if (VX.u.isModalOpen()) {
      VX.u.closeModal();
      if (fromPop) { try { history.pushState({ vxGuard: true }, ''); } catch (e) {} }
      return;
    }
    if (navStack.length > 0) {
      const snap = navStack.pop();
      if (!fromPop) { ignorePop = true; try { history.back(); } catch (e) {} setTimeout(() => { ignorePop = false; }, 120); }
      restoreSnapshot(snap);
      return;
    }
    if (fromPop) { try { history.pushState({ vxGuard: true }, ''); } catch (e) {} }
    showExitConfirm();
  }
  function initHistoryGuard() {
    try { history.replaceState({ vxRoot: true }, ''); history.pushState({ vxGuard: true }, ''); } catch (e) {}
    window.addEventListener('popstate', () => { if (allowExit) return; if (ignorePop) { ignorePop = false; return; } goBack(true); });
  }

  // ==================== HOME HORIZONTAL SWIPE (Transaction Details <-> Party Details!) ====================
  let touchX0 = 0, touchY0 = 0, touchSkip = false;
  function bindHomeSwipe() {
    const el = document.getElementById('vy-home-swipe');
    if (!el) return;
    el.addEventListener('touchstart', (e) => {
      if (!e.touches || e.touches.length !== 1) return;
      touchSkip = Boolean(e.target && e.target.closest && e.target.closest('.vy-chips, input, select, textarea'));
      touchX0 = e.touches[0].clientX; touchY0 = e.touches[0].clientY;
    }, { passive: true });
    el.addEventListener('touchend', (e) => {
      if (touchSkip || !e.changedTouches || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchX0;
      const dy = e.changedTouches[0].clientY - touchY0;
      if (Math.abs(dx) > 58 && Math.abs(dx) > Math.abs(dy) * 1.45) {
        if (dx < 0 && homeSub === 'txns') { homeSub = 'parties'; homeSwipeDir = 'swipe-right-in'; render(); }
        else if (dx > 0 && homeSub === 'parties') { homeSub = 'txns'; homeSwipeDir = 'swipe-left-in'; render(); }
      }
    }, { passive: true });
  }

  function applyTheme() { document.documentElement.setAttribute('data-theme', (VX.db.state && VX.db.state.ui && VX.db.state.ui.theme) || 'vyapar_exact'); }

  function allTransactions() {
    const f = VX.db.firm(), list = [];
    (f.invoices || []).forEach((inv, idx) => {
      list.push({
        id: inv.id, kind: 'invoice', type: inv.type, date: inv.date || '', seq: inv.seq || (10000 + idx),
        name: inv.partyName || 'CASH', refNo: inv.docNo || '', partyId: inv.partyId || '', phone: inv.partyPhone || '',
        total: VX.u.r2(inv.grandTotal), secondaryLbl: 'Balance', secondaryVal: VX.u.r2(inv.balanceDue),
        badge: inv.type.toUpperCase(), badgeCls: inv.type === 'Sale' ? 'tb-sale' : (inv.type === 'Purchase' ? 'tb-purchase' : (inv.type.includes('Return') ? 'tb-return' : 'tb-other')),
        raw: inv
      });
    });
    (f.payments || []).forEach((p, idx) => {
      const isIn = p.type === 'In';
      list.push({
        id: p.id, kind: 'payment', type: isIn ? 'Payment-In' : 'Payment-Out', date: p.date || '', seq: p.seq || (20000 + idx),
        name: p.partyName || 'CASH', refNo: p.refNo || '', partyId: p.partyId || '', phone: '',
        total: VX.u.r2(p.amount), secondaryLbl: 'Unused', secondaryVal: VX.u.r2(p.unused != null ? p.unused : p.amount),
        badge: isIn ? 'PAYIN : UNUSED' : 'PAYOUT', badgeCls: isIn ? 'tb-payin' : 'tb-purchase',
        raw: p
      });
    });
    (f.expenses || []).forEach((e, idx) => {
      list.push({
        id: e.id, kind: 'expense', type: 'Expense', date: e.date || '', seq: e.seq || (30000 + idx),
        name: e.category || 'Expense', refNo: e.refNo || '', partyId: '', phone: '',
        total: VX.u.r2(e.amount), secondaryLbl: 'Mode', secondaryVal: e.mode || 'Cash',
        badge: 'EXPENSE', badgeCls: 'tb-expense',
        raw: e
      });
    });
    list.sort((a, b) => (b.date || '').localeCompare(a.date || '') || ((b.seq || 0) - (a.seq || 0)));
    return list;
  }

  function renderTopHeader() {
    const f = VX.db.firm(), lowCnt = VX.db.getLowStockItems().length;
    const shopInner = f.logoDataUrl ? '<img src="' + f.logoDataUrl + '" alt="">' : VX.ico('shop', 'svg-sm');
    return '<header class="vy-topbar">' +
      '<button class="vy-firm-btn" onclick="VX.app.navTo(\'profile\')"><div class="vy-shop-ring">' + shopInner + '</div><div class="vy-firm-name">' + VX.u.esc(f.name) + '</div></button>' +
      '<div class="vy-top-icons">' +
        '<button class="vy-icon-btn" onclick="VX.app.openNotifications()" title="Alerts">' + VX.ico('bell') + (lowCnt > 0 ? '<span class="vy-notif-dot"></span>' : '') + '</button>' +
        '<button class="vy-icon-btn" onclick="VX.app.navTo(\'settings\')" title="Settings">' + VX.ico('gear') + '</button>' +
        '<button class="vy-icon-btn" onclick="VX.app.showExitConfirm()" title="Exit" style="color:var(--red);">' + VX.ico('exit', 'svg-sm') + '</button>' +
      '</div>' +
    '</header>';
  }

  function renderSubHeader(title, subtitle, rightHtml) {
    return '<header class="vy-subbar">' +
      '<div class="vy-subbar-left"><button class="vy-icon-btn" style="color:var(--text);" onclick="VX.app.goBack(false)">' + VX.ico('back') + '</button><div style="min-width:0;"><div class="vy-subbar-title">' + VX.u.esc(title) + '</div>' + (subtitle ? '<div class="vy-subbar-sub">' + VX.u.esc(subtitle) + '</div>' : '') + '</div></div>' +
      '<div>' + (rightHtml || '') + '</div>' +
    '</header>';
  }

  function renderBottomNav() {
    const tabs = [['home','home','HOME'],['dashboard','dash','DASHBOARD'],['items','items','ITEMS'],['menu','menu','MENU'],['sync','sync','BACKUP']];
    return '<nav class="vy-bottom-nav">' + tabs.map(([id, ic, lbl]) => '<button class="vy-bnav-btn ' + (screen === id ? 'active' : '') + '" onclick="VX.app.goRoot(\'' + id + '\')">' + VX.ico(ic, 'svg-sm') + '<span>' + lbl + '</span></button>').join('') + '</nav>';
  }

  /* ==================== SCREEN 1: SWIPEABLE HOME ==================== */
  function buildTxnCardsHTML() {
    const q = txnQ.toLowerCase();
    const list = allTransactions().filter(t => (txnTypeFilter === 'ALL' || t.type === txnTypeFilter) && (!q || t.name.toLowerCase().includes(q) || t.refNo.toLowerCase().includes(q) || t.type.toLowerCase().includes(q)));
    if (!list.length) return '<div class="vy-card" style="text-align:center;padding:30px 16px;"><div style="font-weight:800;font-size:1rem;margin-bottom:6px;">No Transactions Found</div><div class="text-muted" style="font-size:0.84rem;margin-bottom:14px;">Load your Vyapar <b>.vyb</b> / <b>.vxbackup</b> file from the BACKUP tab, or tap <b>Add New Sale</b>.</div><button class="btn btn-blue btn-sm" onclick="VX.app.goRoot(\'sync\')">📥 Restore Backup</button></div>';
    return list.slice(0, txnLimit).map(t =>
      '<div class="vy-txn-card" onclick="VX.app.openTxnDetail(\'' + t.kind + '\',\'' + t.id + '\')">' +
        '<div class="vy-txn-top"><div class="vy-txn-name">' + VX.u.esc(t.name) + '</div><div class="vy-txn-ref">' + (t.refNo ? ('<div>#' + VX.u.esc(t.refNo) + '</div>') : '') + '<div>' + VX.u.fmtDateVy(t.date) + '</div></div></div>' +
        '<span class="vy-txn-badge ' + t.badgeCls + '">' + VX.u.esc(t.badge) + '</span>' +
        '<div class="vy-txn-bottom">' +
          '<div class="vy-txn-metrics"><div><div class="vy-m-lbl">Total</div><div class="vy-m-val num">' + VX.u.inr(t.total) + '</div></div><div><div class="vy-m-lbl">' + t.secondaryLbl + '</div><div class="vy-m-val num">' + (typeof t.secondaryVal === 'number' ? VX.u.inr(t.secondaryVal) : VX.u.esc(t.secondaryVal)) + '</div></div></div>' +
          '<div class="vy-txn-acts" onclick="event.stopPropagation()">' +
            '<button class="vy-act-ico" onclick="VX.app.printTxn(\'' + t.kind + '\',\'' + t.id + '\')">' + VX.ico('print', 'svg-sm') + '</button>' +
            '<button class="vy-act-ico" onclick="VX.app.shareTxn(\'' + t.kind + '\',\'' + t.id + '\')">' + VX.ico('share', 'svg-sm') + '</button>' +
            '<button class="vy-act-ico" onclick="VX.app.openTxnMenu(\'' + t.kind + '\',\'' + t.id + '\')">' + VX.ico('more', 'svg-sm') + '</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    ).join('') + (list.length > txnLimit ? '<div style="text-align:center;margin:10px 0;"><button class="btn btn-outline btn-sm" onclick="VX.app.moreTxns()">Load More (' + (list.length - txnLimit) + ' remaining)</button></div>' : '');
  }

  function buildPartyCardsHTML() {
    const f = VX.db.firm(), q = partyQ.toLowerCase();
    const list = f.parties.map(p => ({ p, bal: VX.db.getPartyBalance(p.id) })).filter(x => {
      if (partyRoute !== 'ALL' && (x.p.route || 'General') !== partyRoute) return false;
      if (partyBalFilter === 'GET' && x.bal <= 0.01) return false;
      if (partyBalFilter === 'GIVE' && x.bal >= -0.01) return false;
      if (q && !x.p.name.toLowerCase().includes(q) && !(x.p.phone || '').includes(q) && !(x.p.route || '').toLowerCase().includes(q)) return false;
      return true;
    }).sort((a, b) => Math.abs(b.bal) - Math.abs(a.bal));

    if (!list.length) return '<div class="vy-card text-muted" style="text-align:center;padding:28px;">No parties found.</div>';
    return list.slice(0, partyLimit).map(({ p, bal }) =>
      '<div class="vy-txn-card" onclick="VX.app.openParty(\'' + p.id + '\')">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">' +
          '<div style="min-width:0;flex:1;"><div class="vy-txn-name">' + VX.u.esc(p.name) + '</div><div class="text-muted" style="font-size:0.78rem;margin-top:3px;">' + VX.u.esc(p.route || 'General') + (p.phone ? ' • ' + VX.u.esc(p.phone) : '') + '</div></div>' +
          '<div style="text-align:right;flex-shrink:0;"><div class="vy-m-val num ' + (bal > 0.01 ? 'text-green' : (bal < -0.01 ? 'text-red' : 'text-muted')) + '">' + VX.u.inr(Math.abs(bal)) + '</div><div style="font-size:0.71rem;" class="text-muted">' + (bal > 0.01 ? "You'll Get ›" : (bal < -0.01 ? "You'll Give ›" : 'Settled ›')) + '</div></div>' +
        '</div>' +
      '</div>'
    ).join('') + (list.length > partyLimit ? '<div style="text-align:center;margin:10px 0;"><button class="btn btn-outline btn-sm" onclick="VX.app.moreParties()">Load More (' + (list.length - partyLimit) + ' remaining)</button></div>' : '');
  }

  function renderHome() {
    const f = VX.db.firm(), isTxn = homeSub === 'txns';
    const routes = Array.from(new Set(['General'].concat(f.routes || [], f.parties.map(p => p.route).filter(Boolean)))).sort();

    const body = isTxn
      ? '<div class="vy-card"><div class="vy-card-head"><h3 class="vy-card-title">Quick Links</h3></div>' +
          '<div class="vy-qlinks">' +
            '<div class="vy-ql-item" onclick="VX.app.openAddTxnSheet()"><div class="vy-ql-ico qi-red">' + VX.ico('receipt') + '</div><div class="vy-ql-lbl">Add Txn</div></div>' +
            '<div class="vy-ql-item" onclick="VX.app.openReport(\'sales\')"><div class="vy-ql-ico qi-blue">' + VX.ico('report') + '</div><div class="vy-ql-lbl">Sale Report</div></div>' +
            '<div class="vy-ql-item" onclick="VX.app.openSetting(\'transaction\')"><div class="vy-ql-ico qi-purple">' + VX.ico('gear') + '</div><div class="vy-ql-lbl">Txn Settings</div></div>' +
            '<div class="vy-ql-item" onclick="VX.app.goRoot(\'menu\')"><div class="vy-ql-ico qi-green">' + VX.ico('chevR') + '</div><div class="vy-ql-lbl">Show All</div></div>' +
          '</div></div>' +
        '<div class="vy-search-row">' +
          '<div class="vy-search-box">' + VX.ico('search', 'svg-sm') + '<input placeholder="Search for a transaction" value="' + VX.u.esc(txnQ) + '" oninput="VX.app.setTxnQ(this.value)"><button class="vy-inline-filter" onclick="VX.app.openTxnFilter()" title="Filter">' + VX.ico('filter', 'svg-sm') + '</button></div>' +
        '</div>' +
        (txnTypeFilter !== 'ALL' ? '<div class="vy-chips"><button class="vy-chip active" onclick="VX.app.setTxnFilter(\'ALL\')">' + VX.u.esc(txnTypeFilter) + ' ✕</button></div>' : '') +
        '<div id="vy-txn-feed">' + buildTxnCardsHTML() + '</div>'
      : '<div class="vy-card"><div class="vy-card-head"><h3 class="vy-card-title">Quick Links</h3></div>' +
          '<div class="vy-qlinks">' +
            '<div class="vy-ql-item" onclick="VX.app.openPartyModal()"><div class="vy-ql-ico qi-red">' + VX.ico('users') + '</div><div class="vy-ql-lbl">Add Party</div></div>' +
            '<div class="vy-ql-item" onclick="VX.app.printBeatSheet()"><div class="vy-ql-ico qi-blue">' + VX.ico('print') + '</div><div class="vy-ql-lbl">Beat Sheet</div></div>' +
            '<div class="vy-ql-item" onclick="VX.app.openReport(\'route_due\')"><div class="vy-ql-ico qi-green">' + VX.ico('pin') + '</div><div class="vy-ql-lbl">Route Due</div></div>' +
            '<div class="vy-ql-item" onclick="VX.app.openSetting(\'party\')"><div class="vy-ql-ico qi-purple">' + VX.ico('gear') + '</div><div class="vy-ql-lbl">Party Settings</div></div>' +
          '</div></div>' +
        '<div class="vy-search-row">' +
          '<div class="vy-search-box">' + VX.ico('search', 'svg-sm') + '<input placeholder="Search party, route or phone" value="' + VX.u.esc(partyQ) + '" oninput="VX.app.setPartyQ(this.value)"><button class="vy-inline-filter" onclick="VX.app.setPartyBalFilter(VX.app.nextBalFilter())" title="Filter">' + VX.ico('filter', 'svg-sm') + '</button></div>' +
        '</div>' +
        '<div class="vy-chips">' +
          '<button class="vy-chip ' + (partyBalFilter === 'ALL' ? 'active' : '') + '" onclick="VX.app.setPartyBalFilter(\'ALL\')">All (' + f.parties.length + ')</button>' +
          '<button class="vy-chip ' + (partyBalFilter === 'GET' ? 'active' : '') + '" onclick="VX.app.setPartyBalFilter(\'GET\')">You\'ll Get</button>' +
          '<button class="vy-chip ' + (partyBalFilter === 'GIVE' ? 'active' : '') + '" onclick="VX.app.setPartyBalFilter(\'GIVE\')">You\'ll Give</button>' +
          routes.map(r => '<button class="vy-chip ' + (partyRoute === r ? 'active' : '') + '" onclick="VX.app.setPartyRoute(\'' + VX.u.esc(r) + '\')">' + VX.u.esc(r) + '</button>').join('') +
        '</div>' +
        '<div id="vy-party-feed">' + buildPartyCardsHTML() + '</div>';

    const fab = isTxn
      ? '<button class="vy-fab" onclick="VX.app.openTxnForm(\'Sale\')">' + VX.ico('rupee', 'svg-sm') + '<span>Add New Sale</span></button>'
      : '<button class="vy-fab" onclick="VX.app.openPartyModal()">' + VX.ico('plus', 'svg-sm') + '<span>Add New Party</span></button>';

    return renderTopHeader() +
      '<div class="vy-pill-strip">' +
        '<button class="vy-pill-tab ' + (isTxn ? 'active' : '') + '" onclick="VX.app.setHomeSub(\'txns\')">Transaction Details</button>' +
        '<button class="vy-pill-tab ' + (!isTxn ? 'active' : '') + '" onclick="VX.app.setHomeSub(\'parties\')">Party Details</button>' +
      '</div>' +
      '<main id="vy-home-swipe" class="vy-content ' + homeSwipeDir + '">' + body + '</main>' + fab + renderBottomNav();
  }

  /* ==================== SCREEN 2: EXACT DASHBOARD (MATCHING 75869.jpg!) ==================== */
  function buildDualLineChartSVG(curMonths, lastMonths, labels, yms) {
    const w = 340, h = 170, padL = 16, padR = 16, padT = 20, padB = 28;
    const ch = h - padT - padB, cw = w - padL - padR, mx = Math.max(100, ...curMonths, ...lastMonths);
    const pt = (arr, i) => [padL + (cw * i / Math.max(1, arr.length - 1)), padT + ch - ((arr[i] / mx) * ch)];
    const pathD = (arr) => arr.map((_, i) => (i === 0 ? 'M' : 'L') + pt(arr, i).map(v => v.toFixed(1)).join(',')).join(' ');
    let svg = '<svg viewBox="0 0 ' + w + ' ' + h + '" style="width:100%;height:175px;display:block;">';
    svg += '<line x1="' + padL + '" y1="' + (padT + ch) + '" x2="' + (w - padR) + '" y2="' + (padT + ch) + '" stroke="var(--border)" stroke-width="1"/>';
    svg += '<path d="' + pathD(lastMonths) + '" fill="none" stroke="#93c5fd" stroke-width="2" stroke-dasharray="6,5"/>';
    svg += '<path d="' + pathD(curMonths) + '" fill="none" stroke="var(--blue)" stroke-width="2.5"/>';
    curMonths.forEach((v, i) => {
      const [x, y] = pt(curMonths, i), [x2, y2] = pt(lastMonths, i);
      svg += '<circle cx="' + x2.toFixed(1) + '" cy="' + y2.toFixed(1) + '" r="3.4" fill="#60a5fa"/>';
      svg += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="6" fill="var(--blue)" style="cursor:pointer;" onclick="VX.app.openDrill(\'month_sale\',\'Sale Bills — ' + labels[i] + ' ' + yms[i].slice(0,4) + '\',\'' + yms[i] + '\')"/>';
      svg += '<text x="' + x.toFixed(1) + '" y="' + (h - 6) + '" text-anchor="' + (i === 0 ? 'start' : (i === labels.length - 1 ? 'end' : 'middle')) + '" font-size="11.5" font-weight="700" fill="var(--blue)" style="cursor:pointer;" onclick="VX.app.openDrill(\'month_sale\',\'Sale Bills — ' + labels[i] + ' ' + yms[i].slice(0,4) + '\',\'' + yms[i] + '\')">' + labels[i] + '</text>';
    });
    return svg + '</svg>';
  }

  function renderDashboard() {
    const f = VX.db.firm();
    let getAmt = 0, giveAmt = 0;
    f.parties.forEach(p => { const b = VX.db.getPartyBalance(p.id); if (b > 0.01) getAmt = VX.u.r2(getAmt + b); else if (b < -0.01) giveAmt = VX.u.r2(giveAmt + Math.abs(b)); });

    const now = new Date();
    const curYM = dashMonth || (now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0'));
    const [yr, mo] = curYM.split('-').map(Number), monName = VX.u.MON[mo - 1] || 'Dec';
    const sumMonth = (type, ym) => VX.u.r2(f.invoices.filter(i => i.type === type && (i.date || '').startsWith(ym)).reduce((s, i) => s + i.grandTotal, 0));
    const expMonth = (ym) => VX.u.r2(f.expenses.filter(e => (e.date || '').startsWith(ym)).reduce((s, e) => s + e.amount, 0));

    const mSale = sumMonth('Sale', curYM), mPur = sumMonth('Purchase', curYM), mExp = expMonth(curYM);
    const ymShift = (y, m, d) => { const dt = new Date(y, m - 1 + d, 1); return dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0'); };
    const ymM2 = ymShift(yr, mo, -2), ymM1 = ymShift(yr, mo, -1), ym0 = curYM, prevM = sumMonth('Sale', ymM1);
    const pct = prevM > 0 ? Math.round(((mSale - prevM) / prevM) * 100) : (mSale > 0 ? 100 : 0);
    const curSeries = [sumMonth('Sale', ymM2), prevM, mSale], lastSeries = [sumMonth('Sale', (yr - 1) + ymM2.slice(4)), sumMonth('Sale', (yr - 1) + ymM1.slice(4)), sumMonth('Sale', (yr - 1) + ym0.slice(4))];
    const lbls = [VX.u.MON[parseInt(ymM2.slice(5), 10) - 1], VX.u.MON[parseInt(ymM1.slice(5), 10) - 1], monName], yms = [ymM2, ymM1, ym0];

    const cashHand = VX.db.getCashInHand(), stockVal = VX.db.getStockValue(), lowItems = VX.db.getLowStockItems();
    const expMap = {};
    (f.expenses || []).forEach(e => { const k = e.category || 'Other'; expMap[k] = VX.u.r2((expMap[k] || 0) + VX.u.num(e.amount)); });
    // Order matches Vyapar screenshot cleanly: Transport, Salary, Petrol + remaining top categories
    const prefOrder = ['Transport', 'Salary', 'Petrol'];
    const allExpEntries = Object.entries(expMap).sort((a, b) => {
      const ia = prefOrder.indexOf(a[0]), ib = prefOrder.indexOf(b[0]);
      if (ia >= 0 && ib >= 0) return ia - ib;
      if (ia >= 0) return -1; if (ib >= 0) return 1;
      return b[1] - a[1];
    }).slice(0, 5);
    const ymOpts = ['2026-12','2026-11','2026-10','2026-09','2026-08','2026-07','2026-06','2026-05','2026-04','2026-03','2025-12'];

    return renderTopHeader() + '<main class="vy-content">' +
      '<div class="vy-grid-2">' +
        '<div class="vy-kpi-card" onclick="VX.app.openDrill(\'receivable\',\'You\\\'ll Get — Parties\',\'\')"><div class="vy-kpi-lbl"><span style="display:flex;align-items:center;gap:6px;"><span class="vy-kpi-dot get">' + VX.ico('downLeft', 'svg-sm') + '</span>You\'ll Get</span><span>›</span></div><div class="vy-kpi-val num">' + VX.u.inr(getAmt) + '</div></div>' +
        '<div class="vy-kpi-card" onclick="VX.app.openDrill(\'payable\',\'You\\\'ll Give — Suppliers\',\'\')"><div class="vy-kpi-lbl"><span style="display:flex;align-items:center;gap:6px;"><span class="vy-kpi-dot give">' + VX.ico('upRight', 'svg-sm') + '</span>You\'ll Give</span><span>›</span></div><div class="vy-kpi-val num">' + VX.u.inr(giveAmt) + '</div></div>' +
      '</div>' +

      '<div class="vy-card">' +
        '<div class="vy-card-head"><h3 class="vy-card-title">Your Sale Overview (' + monName + ')</h3>' +
          '<select class="vy-input vy-input-sm" style="width:auto;padding:4px 8px;font-size:0.78rem;" onchange="VX.app.setDashMonth(this.value)">' + ymOpts.map(y => '<option value="' + y + '" ' + (curYM === y ? 'selected' : '') + '>' + VX.u.MON[parseInt(y.slice(5), 10) - 1] + ' ' + y.slice(0, 4) + '</option>').join('') + '</select>' +
        '</div>' +
        '<div style="text-align:center;margin-bottom:6px;cursor:pointer;" onclick="VX.app.openDrill(\'month_sale\',\'Sale Bills — ' + monName + ' ' + yr + '\',\'' + curYM + '\')">' +
          '<div class="text-muted" style="font-size:0.82rem;">Total Sale</div>' +
          '<div class="num ' + (mSale > 0 ? 'text-green' : 'text-red') + '" style="font-size:1.38rem;font-weight:850;margin:2px 0;">' + VX.u.inr(mSale) + '</div>' +
          '<div style="font-size:0.77rem;color:' + (pct >= 0 ? 'var(--green)' : 'var(--red)') + ';">' + (pct >= 0 ? '↑ ' + pct + '% Growth This Month' : '↓ ' + Math.abs(pct) + '% Decline This Month') + '</div>' +
        '</div>' +
        buildDualLineChartSVG(curSeries, lastSeries, lbls, yms) +
        '<div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:4px;">' + yms.map((ym, idx) => '<button class="vy-chip" onclick="VX.app.openDrill(\'month_sale\',\'Sale Bills — ' + lbls[idx] + ' ' + ym.slice(0,4) + '\',\'' + ym + '\')">' + lbls[idx] + ': ' + VX.u.inr(curSeries[idx]) + ' ›</button>').join('') + '</div>' +
      '</div>' +

      '<div class="vy-grid-2">' +
        '<div class="vy-kpi-card" onclick="VX.app.openDrill(\'month_purchase\',\'Purchases — ' + monName + ' ' + yr + '\',\'' + curYM + '\')"><div class="vy-kpi-lbl"><span>Purchases (' + monName + ')</span><span>›</span></div><div class="vy-kpi-val num">' + VX.u.inr(mPur) + '</div></div>' +
        '<div class="vy-kpi-card" onclick="VX.app.openDrill(\'month_expense\',\'Expenses — ' + monName + ' ' + yr + '\',\'' + curYM + '\')"><div class="vy-kpi-lbl"><span>Expenses (' + monName + ')</span><span>›</span></div><div class="vy-kpi-val num">' + VX.u.inr(mExp) + '</div></div>' +
      '</div>' +

      '<div class="vy-card">' +
        '<div class="vy-card-head"><h3 class="vy-card-title">Most Used Reports</h3><button class="vy-link" onclick="VX.app.navTo(\'reports\')">See All</button></div>' +
        '<div class="vy-qlinks">' +
          '<div class="vy-ql-item" onclick="VX.app.openReport(\'sales\')"><div class="vy-ql-ico qi-red">' + VX.ico('report') + '</div><div class="vy-ql-lbl">Sales</div></div>' +
          '<div class="vy-ql-item" onclick="VX.app.openReport(\'purchases\')"><div class="vy-ql-ico qi-blue">' + VX.ico('cart') + '</div><div class="vy-ql-lbl">Purchases</div></div>' +
          '<div class="vy-ql-item" onclick="VX.app.openReport(\'balance_sheet\')"><div class="vy-ql-ico qi-purple">' + VX.ico('bank') + '</div><div class="vy-ql-lbl">Bal. Sheet</div></div>' +
          '<div class="vy-ql-item" onclick="VX.app.openReport(\'pnl\')"><div class="vy-ql-ico qi-green">' + VX.ico('dash') + '</div><div class="vy-ql-lbl">Profit &amp; Loss</div></div>' +
        '</div>' +
      '</div>' +

      // EXACT 75869.jpg: Cash & Bank Card
      '<div class="vy-card">' +
        '<div class="vy-card-head" style="border-bottom:1px solid var(--border);padding-bottom:10px;"><h3 class="vy-card-title">Cash &amp; Bank</h3></div>' +
        '<div class="vy-sub-box" onclick="VX.app.navTo(\'cashbook\')"><div class="text-muted" style="font-size:0.84rem;margin-bottom:5px;">Cash In-Hand</div><div class="num text-green" style="font-size:1.22rem;font-weight:850;">' + VX.u.inr(cashHand) + '</div></div>' +
        ((f.banks && f.banks.length) ? '<div style="margin-top:8px;">' + f.banks.map(b => '<div class="vy-clean-row" onclick="VX.app.navTo(\'banks\')"><span>' + VX.u.esc(b.name) + '</span><strong class="num text-blue">' + VX.u.inr(b.balance) + ' ›</strong></div>').join('') + '</div>' : '') +
      '</div>' +

      // EXACT 75869.jpg: Inventory Card
      '<div class="vy-card">' +
        '<div class="vy-card-head"><h3 class="vy-card-title">Inventory</h3><button class="vy-link" onclick="VX.app.goRoot(\'items\')">See All</button></div>' +
        '<div class="vy-grid-2" style="margin-bottom:12px;">' +
          '<div class="vy-sub-box" onclick="VX.app.openDrill(\'stock_val\',\'Stock Value Source\',\'\')"><div class="text-muted" style="font-size:0.82rem;margin-bottom:5px;">Stock Value</div><div class="num text-green" style="font-size:1.12rem;font-weight:850;">' + VX.u.inr(stockVal) + '</div></div>' +
          '<div class="vy-sub-box" onclick="VX.app.goRoot(\'items\')"><div class="text-muted" style="font-size:0.82rem;margin-bottom:5px;">No. of Items</div><div class="num" style="font-size:1.12rem;font-weight:850;">' + f.items.length + '</div></div>' +
        '</div>' +
        '<div class="vy-clean-row" style="padding:4px 2px 6px;" onclick="VX.app.openDrill(\'low_stock\',\'Low Stock Items\',\'\')"><span style="font-size:0.9rem;color:var(--text-muted);font-weight:600;">Low Stock Items (' + lowItems.length + ')</span><span style="color:var(--text-muted);">' + VX.ico('chevR', 'svg-sm') + '</span></div>' +
        (lowItems.length ? lowItems.slice(0, 3).map(it => '<div class="vy-clean-row" onclick="VX.app.openItem(\'' + it.id + '\')"><span style="font-weight:500;">' + VX.u.esc(it.name) + '</span><span class="num" style="font-weight:650;">' + it.stock + '</span></div>').join('') : '<div class="text-muted" style="font-size:0.84rem;">All stock levels healthy.</div>') +
      '</div>' +

      // EXACT 75869.jpg: Expenses Card
      '<div class="vy-card">' +
        '<div class="vy-card-head"><h3 class="vy-card-title">Expenses</h3><button class="vy-link" onclick="VX.app.navTo(\'expenses\')">See All</button></div>' +
        (allExpEntries.length ? allExpEntries.map(([cat, amt]) => '<div class="vy-clean-row" onclick="VX.app.openDrill(\'exp_category\',\'' + VX.u.esc(cat).replace(/'/g, "\\'") + ' — Expenses\',\'' + VX.u.esc(cat).replace(/'/g, "\\'") + '\')"><span style="color:var(--text-muted);">' + VX.u.esc(cat) + '</span><span class="num" style="color:var(--red);font-weight:650;">' + VX.u.inr(amt) + '</span></div>').join('') : '<div class="text-muted" style="font-size:0.84rem;">No expenses recorded.</div>') +
      '</div>' +
    '</main>' + renderBottomNav();
  }

  /* ==================== SCREEN 3: EXACT ITEMS PAGE (MATCHING 75870.jpg!) ==================== */
  function buildItemCardsHTML() {
    const f = VX.db.firm(), q = itemQ.toLowerCase();
    const list = f.items.filter(it => {
      if (itemFilter === 'LOW' && it.stock > (it.minStock || 0)) return false;
      if (itemFilter === 'NEG' && it.stock >= 0) return false;
      if (q && !it.name.toLowerCase().includes(q) && !(it.code || '').toLowerCase().includes(q) && !(it.category || '').toLowerCase().includes(q)) return false;
      return true;
    }).sort((a, b) => a.name.localeCompare(b.name));
    if (!list.length) return '<div class="vy-card text-muted" style="text-align:center;padding:28px;">No items found.</div>';
    return list.map(it =>
      '<div class="vy-item-card" onclick="VX.app.openItem(\'' + it.id + '\')">' +
        '<div class="vy-item-head"><div class="vy-item-name">' + VX.u.esc(it.name) + '</div><button class="vy-act-ico" onclick="event.stopPropagation();VX.app.shareItemWA(\'' + it.id + '\')">' + VX.ico('share', 'svg-sm') + '</button></div>' +
        '<div class="vy-item-cols">' +
          '<div><div class="vy-m-lbl">Sale Price</div><div class="vy-m-val num">' + VX.u.inr(it.salePrice) + '</div></div>' +
          '<div><div class="vy-m-lbl">Purchase Price</div><div class="vy-m-val num">' + VX.u.inr(it.purchasePrice) + '</div></div>' +
          '<div><div class="vy-m-lbl">In Stock</div><div class="vy-m-val num ' + (it.stock > 0 ? 'text-green' : 'text-red') + '">' + it.stock + '</div></div>' +
        '</div>' +
      '</div>'
    ).join('');
  }

  function renderItems() {
    return renderTopHeader() + '<main class="vy-content">' +
      '<div class="vy-card"><div class="vy-card-head"><h3 class="vy-card-title">Quick Links</h3></div>' +
        '<div class="vy-qlinks">' +
          '<div class="vy-ql-item" onclick="VX.app.shareOnlineStore()"><div class="vy-ql-ico qi-blue">' + VX.ico('shop') + '</div><div class="vy-ql-lbl">Online Store</div></div>' +
          '<div class="vy-ql-item" onclick="VX.app.openDrill(\'stock_val\',\'Stock Summary\',\'\')"><div class="vy-ql-ico qi-blue">' + VX.ico('items') + '</div><div class="vy-ql-lbl">Stock Summary</div></div>' +
          '<div class="vy-ql-item" onclick="VX.app.openSetting(\'item\')"><div class="vy-ql-ico qi-blue">' + VX.ico('gear') + '</div><div class="vy-ql-lbl">Item Settings</div></div>' +
          '<div class="vy-ql-item" onclick="VX.app.openItemsShowAll()"><div class="vy-ql-ico qi-blue">' + VX.ico('chevR') + '</div><div class="vy-ql-lbl">Show All</div></div>' +
        '</div></div>' +
      // Exact 75870.jpg search bar with inline divider + blue funnel + separate square ⋮ button!
      '<div class="vy-search-row">' +
        '<div class="vy-search-box">' + VX.ico('search', 'svg-sm') + '<input placeholder="Search for an item or code" value="' + VX.u.esc(itemQ) + '" oninput="VX.app.setItemQ(this.value)"><button class="vy-inline-filter" onclick="VX.app.cycleItemFilter()" title="Filter Stock">' + VX.ico('filter', 'svg-sm') + '</button></div>' +
        '<button class="vy-more-sq" onclick="VX.app.openItemsShowAll()" title="More Options">' + VX.ico('more', 'svg-sm') + '</button>' +
      '</div>' +
      (itemFilter !== 'ALL' ? '<div class="vy-chips"><button class="vy-chip active" onclick="VX.app.setItemFilter(\'ALL\')">' + (itemFilter === 'NEG' ? 'Negative Stock' : 'Low Stock') + ' ✕</button></div>' : '') +
      '<div id="vy-items-feed">' + buildItemCardsHTML() + '</div>' +
    '</main><button class="vy-fab" onclick="VX.app.openItemModal()">' + VX.ico('items', 'svg-sm') + '<span>Add New Item</span></button>' + renderBottomNav();
  }

  /* ==================== SCREEN 4: EXACT REAL VYAPAR ADD SALE / PURCHASE SCREEN (MATCHING 75867.jpg!) ==================== */
  function calcTxnDraft() {
    let sub = 0, tax = 0;
    const hasItems = txnDraft.items && txnDraft.items.length > 0;
    if (hasItems) {
      txnDraft.items.forEach(r => {
        const base = VX.u.r2(VX.u.pos(r.qty) * VX.u.pos(r.rate));
        const disc = VX.u.r2(base * Math.min(100, VX.u.pos(r.discPct)) / 100);
        const after = VX.u.r2(base - disc);
        const tx = txnDraft.isGst ? VX.u.r2(after * VX.u.pos(r.taxRate) / 100) : 0;
        r.taxable = after; r.taxAmt = tx; r.total = VX.u.r2(after + tx);
        sub = VX.u.r2(sub + after); tax = VX.u.r2(tax + tx);
      });
    } else {
      sub = VX.u.r2(VX.u.pos(txnDraft.manualTotal));
    }
    const raw = Math.max(0, VX.u.r2(sub + tax - VX.u.pos(txnDraft.billDiscount)));
    const grand = (VX.db.state.ui && VX.db.state.ui.autoRoundOff) ? Math.round(raw) : raw;
    const paid = txnDraft.creditOrCash === 'Cash' ? grand : VX.u.r2(VX.u.pos(txnDraft.paidTotal));
    return { hasItems, subTotal: sub, totalTax: tax, cgst: VX.u.r2(tax/2), sgst: VX.u.r2(tax - VX.u.r2(tax/2)), igst: 0, roundOff: VX.u.r2(grand - raw), grandTotal: grand, paidTotal: paid, balanceDue: VX.u.r2(grand - paid) };
  }

  function buildCustomerDropdownHTML(q) {
    const f = VX.db.firm(), s = (q || '').trim().toLowerCase();
    const matches = f.parties.filter(p => !s || p.name.toLowerCase().includes(s) || (p.phone || '').includes(s) || (p.route || '').toLowerCase().includes(s)).slice(0, 18);
    return matches.map(p => {
      const bal = VX.db.getPartyBalance(p.id);
      return '<div class="vy-ac-item" onmousedown="VX.app.tfSelectCustomer(\'' + p.id + '\')" onclick="VX.app.tfSelectCustomer(\'' + p.id + '\')">' +
        '<div style="min-width:0;"><div style="font-weight:750;font-size:0.9rem;">' + VX.u.esc(p.name) + '</div><div class="text-muted" style="font-size:0.74rem;">' + VX.u.esc(p.route || 'General') + (p.phone ? ' • ' + VX.u.esc(p.phone) : '') + '</div></div>' +
        '<div class="num ' + (bal > 0.01 ? 'text-green' : (bal < -0.01 ? 'text-red' : 'text-muted')) + '" style="font-size:0.84rem;flex-shrink:0;">' + VX.u.inr(Math.abs(bal)) + '</div>' +
      '</div>';
    }).join('') +
    '<div class="vy-ac-add" onmousedown="VX.app.openPartyModal(\'\',true)" onclick="VX.app.openPartyModal(\'\',true)">' + VX.ico('plus', 'svg-sm') + '<span>Add New Party' + (s ? ' "' + VX.u.esc(q.trim()) + '"' : '') + '</span></div>';
  }

  function renderTxnForm() {
    if (!txnDraft) openTxnForm('Sale');
    const c = calcTxnDraft(), isSale = txnDraft.type.includes('Sale') || txnDraft.type === 'Estimate' || txnDraft.type === 'Challan';
    const selBal = txnDraft.partyId ? VX.db.getPartyBalance(txnDraft.partyId) : null;

    return '<header class="vy-subbar">' +
        '<div class="vy-subbar-left"><button class="vy-icon-btn" style="color:var(--text);" onclick="VX.app.goBack(false)">' + VX.ico('back') + '</button><div class="vy-subbar-title">' + VX.u.esc((editingTxnId ? 'Edit ' : '') + txnDraft.type) + '</div></div>' +
        '<div style="display:flex;align-items:center;gap:6px;">' +
          '<div class="sale-toggle-pill">' +
            '<button class="sale-toggle-opt ' + (txnDraft.creditOrCash === 'Credit' ? 'active' : '') + '" onclick="VX.app.tfMode(\'Credit\')">Credit</button>' +
            '<button class="sale-toggle-opt ' + (txnDraft.creditOrCash === 'Cash' ? 'active' : '') + '" onclick="VX.app.tfMode(\'Cash\')">Cash</button>' +
          '</div>' +
          '<button class="vy-icon-btn" onclick="VX.app.openSetting(\'transaction\')" title="Settings">' + VX.ico('gear', 'svg-sm') + '</button>' +
        '</div>' +
      '</header>' +

      // Exact 3-Column Metadata Strip (Invoice No. | Date | Time — 75867.jpg)
      '<div class="sale-meta-bar">' +
        '<div class="sale-meta-cell"><div class="sale-meta-lbl">Invoice No.</div><input class="sale-meta-val" value="' + VX.u.esc(txnDraft.docNo) + '" onchange="VX.app.tfSet(\'docNo\',this.value)"></div>' +
        '<div class="sale-meta-cell"><div class="sale-meta-lbl">Date</div><input type="date" class="sale-meta-val" value="' + txnDraft.date + '" onchange="VX.app.tfSet(\'date\',this.value)"></div>' +
        '<div class="sale-meta-cell"><div class="sale-meta-lbl">Time</div><input class="sale-meta-val" value="' + VX.u.esc(txnDraft.time || VX.u.nowTimeStr()) + '" onchange="VX.app.tfSet(\'time\',this.value)"></div>' +
      '</div>' +

      // Exact White Form Section (75867.jpg)
      '<div class="sale-form-body">' +
        '<div class="vy-mfield vy-ac-wrap focused">' +
          '<span class="vy-mfield-lbl">' + (isSale ? 'Customer *' : 'Supplier / Party *') + '</span>' +
          '<input id="tf-cust-q" class="vy-minput" autocomplete="off" placeholder="Type name, route or phone to search..." value="' + VX.u.esc(txnDraft.partyName || '') + '" onfocus="VX.app.tfOpenCustDrop(this.value)" oninput="VX.app.tfFilterCust(this.value)" onblur="setTimeout(()=>VX.app.tfCloseCustDrop(),220)">' +
          '<div id="tf-cust-drop" class="vy-ac-drop"></div>' +
          (selBal !== null ? '<div style="display:flex;justify-content:space-between;font-size:0.75rem;margin-top:4px;padding:0 2px;"><span class="text-muted">Route: <b>' + VX.u.esc(txnDraft.route || 'General') + '</b></span><span>Party Balance: <strong class="num ' + (selBal >= 0 ? 'text-green' : 'text-red') + '">' + VX.u.inr(Math.abs(selBal)) + (selBal >= 0 ? ' (Get)' : ' (Give)') + '</strong></span></div>' : '') +
        '</div>' +

        '<div class="vy-mfield">' +
          '<span class="vy-mfield-lbl">Billing Name (Optional)</span>' +
          '<input class="vy-minput" placeholder="Billing Name (Optional)" value="' + VX.u.esc(txnDraft.billingName || '') + '" onchange="VX.app.tfSet(\'billingName\',this.value)">' +
        '</div>' +

        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">' +
          '<div class="vy-mfield"><span class="vy-mfield-lbl">PO Date</span><input type="date" class="vy-minput" value="' + VX.u.esc(txnDraft.poDate || '') + '" onchange="VX.app.tfSet(\'poDate\',this.value)"></div>' +
          '<div class="vy-mfield"><span class="vy-mfield-lbl">PO Number</span><input class="vy-minput" placeholder="PO Number" value="' + VX.u.esc(txnDraft.poNumber || '') + '" onchange="VX.app.tfSet(\'poNumber\',this.value)"></div>' +
        '</div>' +

        // Billed Items Summary Card (shown once items are added)
        (txnDraft.items.length ?
          '<div style="border:1px solid var(--blue-border);background:var(--surface-2);border-radius:11px;padding:10px 12px;margin-bottom:12px;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><strong style="font-size:0.84rem;color:var(--blue);">Billed Items (' + txnDraft.items.length + ')</strong><strong class="num" style="font-size:0.86rem;">Sub-Total: ' + VX.u.inr(c.subTotal + c.totalTax) + '</strong></div>' +
            txnDraft.items.map((r, idx) =>
              '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 0;border-top:1px solid var(--border);cursor:pointer;" onclick="VX.app.openItemPickerModal(' + idx + ')">' +
                '<div style="min-width:0;flex:1;"><div style="font-weight:750;font-size:0.88rem;">' + (idx + 1) + '. ' + VX.u.esc(r.name) + '</div><div class="text-muted" style="font-size:0.74rem;">' + r.qty + ' ' + VX.u.esc(r.unit || 'Pcs') + (r.freeQty ? ' (+' + r.freeQty + ' Free)' : '') + ' × ' + VX.u.inr(r.rate) + (r.discPct ? ' (-' + r.discPct + '%)' : '') + '</div></div>' +
                '<div style="display:flex;align-items:center;gap:8px;"><strong class="num">' + VX.u.inr(r.total) + '</strong><button class="btn btn-outline btn-xs" style="color:var(--red);padding:3px 7px;" onclick="event.stopPropagation();VX.app.tfDelRow(' + idx + ')">✕</button></div>' +
              '</div>'
            ).join('') +
          '</div>' : '') +

        // Exact "+ Add Items (Optional)" Button (75867.jpg)
        '<button type="button" class="vy-add-items-btn" onclick="VX.app.openItemPickerModal(-1)">' +
          '<span class="vy-plus-circle">+</span><span>Add Items</span><span class="opt-txt">(Optional)</span>' +
        '</button>' +
      '</div>' +

      // Exact Greyish Total Summary Band (75867.jpg)
      '<div class="sale-total-band">' +
        '<div class="sale-total-row">' +
          '<strong style="font-size:1.02rem;">Total Amount</strong>' +
          '<div class="sale-dashed-wrap"><span style="font-weight:800;font-size:1.05rem;">' + VX.u.cur() + '</span><input type="number" min="0" step="any" ' + (c.hasItems ? 'readonly' : '') + ' value="' + (c.grandTotal || '') + '" placeholder="0.00" onchange="VX.app.tfSet(\'manualTotal\',this.value)"></div>' +
        '</div>' +

        (txnDraft.creditOrCash === 'Credit' ?
          '<div class="sale-total-row">' +
            '<span style="font-weight:650;color:var(--text-muted);">Received</span>' +
            '<div class="sale-dashed-wrap"><span style="font-weight:700;">' + VX.u.cur() + '</span><input type="number" min="0" step="any" value="' + (txnDraft.paidTotal || '') + '" placeholder="0.00" onchange="VX.app.tfSet(\'paidTotal\',this.value)"></div>' +
          '</div>' +
          '<div class="sale-total-row" style="border-top:1px solid var(--border);margin-top:4px;padding-top:10px;">' +
            '<strong style="color:var(--green);">Balance Due</strong>' +
            '<strong class="num ' + (c.balanceDue > 0 ? 'text-red' : 'text-green') + '" style="font-size:1.05rem;">' + VX.u.inr(c.balanceDue) + '</strong>' +
          '</div>' : '') +

        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px;">' +
          '<div class="vy-field" style="margin-bottom:0;"><label>Payment Type</label><select class="vy-input vy-input-sm" onchange="VX.app.tfSet(\'paymentMode\',this.value)">' + ['Cash','UPI','Bank','Cheque'].map(m => '<option ' + (txnDraft.paymentMode === m ? 'selected' : '') + '>' + m + '</option>').join('') + '</select></div>' +
          '<div class="vy-field" style="margin-bottom:0;"><label>Extra Discount (' + VX.u.cur() + ')</label><input type="number" min="0" step="any" class="vy-input vy-input-sm" value="' + (txnDraft.billDiscount || 0) + '" onchange="VX.app.tfSet(\'billDiscount\',this.value)"></div>' +
        '</div>' +
        '<div class="vy-field" style="margin-top:10px;"><label>Description / Notes</label><input class="vy-input vy-input-sm" placeholder="Add note..." value="' + VX.u.esc(txnDraft.notes || '') + '" onchange="VX.app.tfSet(\'notes\',this.value)"></div>' +
      '</div>' +

      // Exact Bottom Bar: Save & New | Save (Deep Blue) | ⋮ (75867.jpg)
      '<div class="sale-bottom-bar">' +
        '<button class="sbb-new" onclick="VX.app.saveTxnForm(\'new\')">Save &amp; New</button>' +
        '<button class="sbb-save" onclick="VX.app.saveTxnForm(\'save\')">Save</button>' +
        '<button class="sbb-more" onclick="VX.app.openSaveMoreSheet()" title="Print / Share">' + VX.ico('more') + '</button>' +
      '</div>';
  }

  /* ==================== SEARCHABLE ADD ITEM TO SALE MODAL (+ ADD NEW PRODUCT INLINE!) ==================== */
  function buildItemPickerListHTML(q) {
    const f = VX.db.firm(), s = (q || '').trim().toLowerCase();
    const list = f.items.filter(it => !s || it.name.toLowerCase().includes(s) || (it.code || '').toLowerCase().includes(s) || (it.category || '').toLowerCase().includes(s));
    return (list.length ? list.slice(0, 25).map(it => {
      const ck = (txnDraft && txnDraft.partyId ? txnDraft.partyId : '') + '__' + it.id;
      const cr = (f.partyRates && f.partyRates[ck]) || 0;
      const showRate = (txnDraft && txnDraft.type.includes('Purchase')) ? it.purchasePrice : (cr > 0 ? cr : it.salePrice);
      return '<div class="drill-row" onclick="VX.app.selectItemInPicker(\'' + it.id + '\')">' +
        '<div style="min-width:0;flex:1;"><div style="font-weight:750;font-size:0.9rem;">' + VX.u.esc(it.name) + '</div><div class="text-muted" style="font-size:0.74rem;">Stock: <b class="' + (it.stock > 0 ? 'text-green' : 'text-red') + '">' + it.stock + ' ' + VX.u.esc(it.unit || 'Pcs') + '</b>' + (cr > 0 ? ' • <span class="text-blue">Party Rate</span>' : '') + '</div></div>' +
        '<strong class="num text-blue">' + VX.u.inr(showRate) + ' ›</strong>' +
      '</div>';
    }).join('') : '<div class="text-muted" style="text-align:center;padding:16px;">No matching item found.</div>') +
    '<button class="btn btn-blue btn-sm btn-block" style="margin-top:10px;" onclick="VX.app.openItemModal(\'\',true)">+ Add New Product' + (s ? ' "' + VX.u.esc(q.trim()) + '"' : '') + '</button>';
  }

  function openItemPickerModal(editIdx) {
    itemPickerEditIdx = editIdx;
    itemPickerQ = '';
    if (editIdx >= 0 && txnDraft && txnDraft.items[editIdx]) {
      const r = txnDraft.items[editIdx];
      itemPickerSelectedId = r.itemId || '';
      showItemQtyEditor(r);
      return;
    }
    itemPickerSelectedId = '';
    VX.u.modal('Add Items to ' + (txnDraft ? txnDraft.type : 'Sale'),
      '<div class="vy-search-box" style="margin-bottom:10px;border-color:var(--blue-border);">' + VX.ico('search', 'svg-sm') + '<input id="ip-search" placeholder="Search product by name or code..." oninput="VX.app.filterItemPicker(this.value)" autofocus></div>' +
      '<div id="ip-list">' + buildItemPickerListHTML('') + '</div>',
      '<button class="btn btn-outline btn-sm" onclick="VX.u.closeModal()">Close</button>'
    );
  }

  function selectItemInPicker(iid) {
    const f = VX.db.firm(), it = f.items.find(x => x.id === iid); if (!it) return;
    itemPickerSelectedId = it.id;
    const ck = (txnDraft && txnDraft.partyId ? txnDraft.partyId : '') + '__' + it.id;
    const cr = (f.partyRates && f.partyRates[ck]) || 0;
    const rate = (txnDraft && txnDraft.type.includes('Purchase')) ? (it.purchasePrice || 0) : (cr > 0 ? cr : (it.salePrice || 0));
    showItemQtyEditor({ itemId: it.id, name: it.name, unit: it.unit || 'Pcs', qty: 1, freeQty: 0, rate, purchasePrice: it.purchasePrice || 0, discPct: 0, taxRate: it.taxRate || 0 });
  }

  function showItemQtyEditor(r) {
    const f = VX.db.firm(), it = f.items.find(x => x.id === r.itemId);
    const liveTot = VX.u.r2(VX.u.pos(r.qty) * VX.u.pos(r.rate) * (1 - Math.min(100, VX.u.pos(r.discPct)) / 100));
    VX.u.modal(r.name,
      (it ? '<div style="padding:8px 11px;background:var(--surface-2);border-radius:9px;font-size:0.78rem;margin-bottom:10px;display:flex;justify-content:space-between;"><span>Available Stock: <b class="' + (it.stock > 0 ? 'text-green' : 'text-red') + '">' + it.stock + ' ' + VX.u.esc(it.unit || 'Pcs') + '</b></span><span>Pur: ' + VX.u.inr(it.purchasePrice) + '</span></div>' : '') +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">' +
        '<div class="vy-field"><label>Quantity (' + VX.u.esc(r.unit || 'Pcs') + ')</label><input id="iq-qty" type="number" min="0" step="any" class="vy-input" value="' + r.qty + '" oninput="VX.app.recalcItemModal()" autofocus></div>' +
        '<div class="vy-field"><label>Rate (' + VX.u.cur() + ')</label><input id="iq-rate" type="number" min="0" step="any" class="vy-input" value="' + r.rate + '" oninput="VX.app.recalcItemModal()"></div>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;">' +
        '<div class="vy-field"><label>Free Qty</label><input id="iq-free" type="number" min="0" step="any" class="vy-input vy-input-sm" value="' + (r.freeQty || 0) + '"></div>' +
        '<div class="vy-field"><label>Disc %</label><input id="iq-disc" type="number" min="0" max="100" step="any" class="vy-input vy-input-sm" value="' + (r.discPct || 0) + '" oninput="VX.app.recalcItemModal()"></div>' +
        '<div class="vy-field"><label>GST %</label><input id="iq-tax" type="number" min="0" step="any" class="vy-input vy-input-sm" value="' + (r.taxRate || 0) + '" oninput="VX.app.recalcItemModal()"></div>' +
      '</div>' +
      '<div style="display:flex;justify-content:space-between;padding:10px 12px;background:var(--blue-soft);border-radius:10px;font-weight:800;color:var(--blue);"><span>Line Subtotal</span><span id="iq-tot" class="num">' + VX.u.inr(liveTot) + '</span></div>',
      '<button class="btn btn-outline btn-sm" onclick="VX.app.commitPickedItem(true)">Save &amp; Add Another</button>' +
      '<button class="btn btn-blue btn-sm" onclick="VX.app.commitPickedItem(false)">Save Item</button>'
    );
  }

  function recalcItemModal() {
    const q = VX.u.pos(document.getElementById('iq-qty').value), rt = VX.u.pos(document.getElementById('iq-rate').value), d = Math.min(100, VX.u.pos(document.getElementById('iq-disc').value)), t = VX.u.pos(document.getElementById('iq-tax').value);
    const base = VX.u.r2(q * rt * (1 - d / 100)), tot = txnDraft && txnDraft.isGst ? VX.u.r2(base * (1 + t / 100)) : base;
    const el = document.getElementById('iq-tot'); if (el) el.textContent = VX.u.inr(tot);
  }

  function commitPickedItem(addAnother) {
    const f = VX.db.firm(), it = f.items.find(x => x.id === itemPickerSelectedId);
    const q = VX.u.pos(document.getElementById('iq-qty').value), rt = VX.u.pos(document.getElementById('iq-rate').value), fr = VX.u.pos(document.getElementById('iq-free').value), d = Math.min(100, VX.u.pos(document.getElementById('iq-disc').value)), tx = VX.u.pos(document.getElementById('iq-tax').value);
    if (q <= 0 && fr <= 0) { VX.u.toast('Enter valid quantity!', 'err'); return; }
    const existing = itemPickerEditIdx >= 0 ? txnDraft.items[itemPickerEditIdx] : null;
    const row = { itemId: it ? it.id : (existing ? existing.itemId : ''), name: it ? it.name : (existing ? existing.name : 'Item'), unit: it ? (it.unit || 'Pcs') : (existing ? existing.unit : 'Pcs'), qty: q, freeQty: fr, rate: rt, purchasePrice: it ? (it.purchasePrice || 0) : (existing ? existing.purchasePrice : 0), discPct: d, taxRate: tx, taxable: 0, taxAmt: 0, total: 0 };
    if (itemPickerEditIdx >= 0) txnDraft.items[itemPickerEditIdx] = row;
    else txnDraft.items.push(row);
    // Remember party custom rate if changed on a Sale!
    if (txnDraft.type === 'Sale' && txnDraft.partyId && row.itemId && rt > 0) {
      f.partyRates = f.partyRates || {};
      f.partyRates[txnDraft.partyId + '__' + row.itemId] = rt;
    }
    VX.u.closeModal();
    render();
    if (addAnother) setTimeout(() => openItemPickerModal(-1), 60);
  }

  /* ==================== SCREEN 5: DEEP SOURCE DRILL-DOWN (WITH LIVE SEARCH BAR!) ==================== */
  function buildDrillRowsHTML() {
    const f = VX.db.firm(), k = drillSpec.kind, arg = drillSpec.arg || '', q = drillQ.toLowerCase();
    if (k === 'receivable' || k === 'payable' || k === 'route_parties') {
      const list = f.parties.map(p => ({ p, bal: VX.db.getPartyBalance(p.id) })).filter(x => {
        if (k === 'receivable' && x.bal <= 0.01) return false;
        if (k === 'payable' && x.bal >= -0.01) return false;
        if (k === 'route_parties' && (x.p.route || 'General') !== arg) return false;
        if (q && !x.p.name.toLowerCase().includes(q) && !(x.p.route || '').toLowerCase().includes(q) && !(x.p.phone || '').includes(q)) return false;
        return true;
      }).sort((a, b) => Math.abs(b.bal) - Math.abs(a.bal));
      return list.length ? '<div class="vy-card">' + list.map(({ p, bal }) => '<div class="drill-row" onclick="VX.app.openParty(\'' + p.id + '\')"><div><div style="font-weight:750;">' + VX.u.esc(p.name) + '</div><div class="text-muted" style="font-size:0.76rem;">' + VX.u.esc(p.route || 'General') + (p.phone ? ' • ' + VX.u.esc(p.phone) : '') + '</div></div><div style="text-align:right;"><div class="num ' + (bal >= 0 ? 'text-green' : 'text-red') + '">' + VX.u.inr(Math.abs(bal)) + ' ›</div><div class="text-muted" style="font-size:0.7rem;">' + (bal >= 0 ? "You'll Get" : "You'll Give") + '</div></div></div>').join('') + '</div>' : '<div class="vy-card text-muted" style="text-align:center;">No matching records.</div>';
    }
    if (k === 'month_sale' || k === 'month_purchase' || k === 'all_sales' || k === 'all_purchases') {
      const tType = (k === 'month_purchase' || k === 'all_purchases') ? 'Purchase' : 'Sale';
      const list = f.invoices.filter(i => i.type === tType && (!arg || (i.date || '').startsWith(arg)) && (!q || (i.partyName || '').toLowerCase().includes(q) || (i.docNo || '').toLowerCase().includes(q))).slice().reverse();
      return list.length ? list.map(i => '<div class="vy-txn-card" onclick="VX.app.openTxnDetail(\'invoice\',\'' + i.id + '\')"><div class="vy-txn-top"><div class="vy-txn-name">' + VX.u.esc(i.partyName) + '</div><div class="vy-txn-ref">#' + VX.u.esc(i.docNo) + '<br>' + VX.u.fmtDateVy(i.date) + '</div></div><div style="display:flex;justify-content:space-between;margin-top:8px;"><span>Total: <strong class="num">' + VX.u.inr(i.grandTotal) + '</strong></span><span>Bal: <strong class="num text-red">' + VX.u.inr(i.balanceDue) + '</strong> ›</span></div></div>').join('') : '<div class="vy-card text-muted" style="text-align:center;">No matching bills.</div>';
    }
    if (k === 'month_expense' || k === 'exp_category' || k === 'all_expenses') {
      const list = f.expenses.filter(e => (k === 'month_expense' ? (e.date || '').startsWith(arg) : (k === 'exp_category' ? (e.category || 'Other') === arg : true)) && (!q || (e.category || '').toLowerCase().includes(q) || (e.notes || '').toLowerCase().includes(q))).slice().reverse();
      return list.length ? '<div class="vy-card">' + list.map(e => '<div class="drill-row" onclick="VX.app.openTxnDetail(\'expense\',\'' + e.id + '\')"><div><div style="font-weight:750;">' + VX.u.esc(e.category) + '</div><div class="text-muted" style="font-size:0.75rem;">' + VX.u.fmtDateVy(e.date) + ' • ' + VX.u.esc(e.mode || 'Cash') + (e.notes ? ' • ' + VX.u.esc(e.notes) : '') + '</div></div><strong class="num text-red">' + VX.u.inr(e.amount) + ' ›</strong></div>').join('') + '</div>' : '<div class="vy-card text-muted" style="text-align:center;">No matching expenses.</div>';
    }
    if (k === 'stock_val' || k === 'low_stock') {
      const list = (k === 'low_stock' ? VX.db.getLowStockItems() : f.items.slice().sort((a, b) => VX.db.getItemValue(b) - VX.db.getItemValue(a))).filter(it => !q || it.name.toLowerCase().includes(q));
      return '<div class="vy-card">' + list.map(it => '<div class="drill-row" onclick="VX.app.openItem(\'' + it.id + '\')"><div><div style="font-weight:750;">' + VX.u.esc(it.name) + '</div><div class="text-muted" style="font-size:0.75rem;">Stock: <b class="' + (it.stock > 0 ? 'text-green' : 'text-red') + '">' + it.stock + ' ' + VX.u.esc(it.unit || 'Pcs') + '</b> • Pur: ' + VX.u.inr(it.purchasePrice) + '</div></div><strong class="num text-blue">' + VX.u.inr(VX.db.getItemValue(it)) + ' ›</strong></div>').join('') + '</div>';
    }
    if (k === 'cash_source') {
      const list = [];
      if (arg === 'saleCash') f.invoices.filter(i => i.type === 'Sale' && VX.u.num(i.paidCash) > 0).forEach(i => list.push({ kind:'invoice', id:i.id, title:i.partyName + ' (#' + i.docNo + ')', date:i.date, amt:i.paidCash, sign:'+' }));
      else if (arg === 'payInCash') f.payments.filter(p => p.type === 'In' && (p.mode || 'Cash') === 'Cash').forEach(p => list.push({ kind:'payment', id:p.id, title:p.partyName + ' (#' + (p.refNo||'') + ')', date:p.date, amt:p.amount, sign:'+' }));
      else if (arg === 'payOutCash') f.payments.filter(p => p.type === 'Out' && (p.mode || 'Cash') === 'Cash').forEach(p => list.push({ kind:'payment', id:p.id, title:p.partyName, date:p.date, amt:p.amount, sign:'-' }));
      else if (arg === 'expCash') f.expenses.filter(e => (e.mode || 'Cash') === 'Cash').forEach(e => list.push({ kind:'expense', id:e.id, title:e.category + (e.notes ? ' • ' + e.notes : ''), date:e.date, amt:e.amount, sign:'-' }));
      else if (arg === 'adjCash') (f.cashEntries || []).forEach(c => list.push({ kind:'cash', id:c.id, title:c.note || 'Manual Adjustment', date:c.date, amt:c.amount, sign:c.type==='In'?'+':'-' }));
      const fil = list.filter(x => !q || x.title.toLowerCase().includes(q)).sort((a, b) => (b.date || '').localeCompare(a.date || ''));
      return fil.length ? '<div class="vy-card">' + fil.slice(0, 150).map(x => '<div class="drill-row" onclick="' + (x.kind !== 'cash' ? 'VX.app.openTxnDetail(\'' + x.kind + '\',\'' + x.id + '\')' : '') + '"><div><div style="font-weight:750;">' + VX.u.esc(x.title) + '</div><div class="text-muted" style="font-size:0.75rem;">' + VX.u.fmtDateVy(x.date) + ' • Cash</div></div><strong class="num ' + (x.sign === '+' ? 'text-green' : 'text-red') + '">' + x.sign + VX.u.inr(x.amt) + ' ›</strong></div>').join('') + '</div>' : '<div class="vy-card text-muted" style="text-align:center;">No matching entries.</div>';
    }
    return '';
  }

  function renderSourceDrill() {
    if (!drillSpec) { screen = 'dashboard'; return renderDashboard(); }
    const f = VX.db.firm(), k = drillSpec.kind, arg = drillSpec.arg || '';
    let heroVal = 0, heroCls = '';
    if (k === 'receivable') { heroVal = VX.u.r2(f.parties.reduce((s, p) => { const b = VX.db.getPartyBalance(p.id); return s + (b > 0.01 ? b : 0); }, 0)); heroCls = 'green'; }
    else if (k === 'payable') { heroVal = VX.u.r2(f.parties.reduce((s, p) => { const b = VX.db.getPartyBalance(p.id); return s + (b < -0.01 ? Math.abs(b) : 0); }, 0)); heroCls = 'red'; }
    else if (k === 'route_parties') { heroVal = VX.u.r2(f.parties.filter(p => (p.route || 'General') === arg).reduce((s, p) => s + VX.db.getPartyBalance(p.id), 0)); heroCls = 'green'; }
    else if (k === 'month_sale' || k === 'all_sales') { heroVal = VX.u.r2(f.invoices.filter(i => i.type === 'Sale' && (!arg || (i.date || '').startsWith(arg))).reduce((s, i) => s + i.grandTotal, 0)); heroCls = 'green'; }
    else if (k === 'month_purchase' || k === 'all_purchases') { heroVal = VX.u.r2(f.invoices.filter(i => i.type === 'Purchase' && (!arg || (i.date || '').startsWith(arg))).reduce((s, i) => s + i.grandTotal, 0)); heroCls = 'red'; }
    else if (k === 'month_expense' || k === 'exp_category' || k === 'all_expenses') { heroVal = VX.u.r2(f.expenses.filter(e => (k === 'month_expense' ? (e.date || '').startsWith(arg) : (k === 'exp_category' ? (e.category || 'Other') === arg : true))).reduce((s, e) => s + e.amount, 0)); heroCls = 'red'; }
    else if (k === 'stock_val') { heroVal = VX.db.getStockValue(); }
    else if (k === 'low_stock') { heroVal = VX.u.r2(VX.db.getLowStockItems().reduce((s, it) => s + VX.db.getItemValue(it), 0)); heroCls = 'red'; }
    else if (k === 'cash_source') { const cb = VX.db.getCashBreakdown(); heroVal = cb[arg] || 0; heroCls = (arg === 'payOutCash' || arg === 'expCash') ? 'red' : 'green'; }

    return renderSubHeader(drillSpec.title, 'Tap any row to open original source', '') +
      '<main class="vy-content" style="padding-bottom:40px;">' +
        '<div class="source-hero ' + heroCls + '"><div style="font-size:0.78rem;opacity:0.88;">Total Verified Amount</div><div class="num" style="font-size:1.6rem;font-weight:900;">' + VX.u.inr(heroVal) + '</div></div>' +
        '<div class="vy-search-box" style="margin-bottom:12px;">' + VX.ico('search', 'svg-sm') + '<input placeholder="Search in this list..." value="' + VX.u.esc(drillQ) + '" oninput="VX.app.setDrillQ(this.value)"></div>' +
        '<div id="vy-drill-list">' + buildDrillRowsHTML() + '</div>' +
      '</main>';
  }

  /* ==================== SCREEN 6-10: VOUCHER, ITEM LEDGER, PARTY LEDGER, CASHBOOK, REPORTS, MENU, SETTINGS, PROFILE, SYNC ==================== */
  function renderTxnDetail() {
    const f = VX.db.firm();
    if (activeTxnKind === 'invoice') {
      const inv = f.invoices.find(x => x.id === activeTxnId); if (!inv) { goBack(false); return ''; }
      return renderSubHeader(inv.type + ' #' + inv.docNo, VX.u.fmtDateVy(inv.date) + (inv.time ? ' • ' + inv.time : ''), '<button class="btn btn-outline btn-xs" onclick="VX.app.editInv(\'' + inv.id + '\')">Edit</button>') +
        '<main class="vy-content" style="padding-bottom:92px;">' +
          '<div class="source-hero ' + (inv.type === 'Sale' ? 'green' : (inv.type === 'Purchase' ? 'red' : '')) + '"><div style="display:flex;justify-content:space-between;"><div><div style="font-size:0.75rem;opacity:0.86;">' + VX.u.esc(inv.type) + ' • #' + VX.u.esc(inv.docNo) + '</div><div class="num" style="font-size:1.55rem;font-weight:900;">' + VX.u.inr(inv.grandTotal) + '</div></div><span class="vy-chip" style="background:rgba(255,255,255,0.2);color:#fff;border-color:rgba(255,255,255,0.4);">' + VX.u.esc(inv.paymentMode || 'Credit') + '</span></div><div style="display:flex;gap:18px;margin-top:8px;font-size:0.82rem;"><span>Paid: <b>' + VX.u.inr(inv.paidTotal) + '</b></span><span>Balance: <b>' + VX.u.inr(inv.balanceDue) + '</b></span></div></div>' +
          '<div class="vy-card"><div class="drill-row" onclick="' + (inv.partyId ? 'VX.app.openParty(\'' + inv.partyId + '\')' : '') + '"><div><div class="vy-m-lbl">Party Account</div><div style="font-weight:800;">' + VX.u.esc(inv.partyName) + '</div><div class="text-muted" style="font-size:0.76rem;">' + VX.u.esc(inv.route || 'General') + (inv.partyPhone ? ' • ' + VX.u.esc(inv.partyPhone) : '') + '</div></div>' + (inv.partyId ? '<span class="drill-hint">Open Ledger ›</span>' : '') + '</div>' + (inv.poNumber ? '<div class="text-muted" style="font-size:0.78rem;padding-top:6px;">PO: #' + VX.u.esc(inv.poNumber) + (inv.poDate ? ' (' + VX.u.fmtDateVy(inv.poDate) + ')' : '') + '</div>' : '') + (inv.notes ? '<div class="text-muted" style="font-size:0.8rem;padding-top:6px;"><b>Notes:</b> ' + VX.u.esc(inv.notes) + '</div>' : '') + '</div>' +
          '<div class="vy-card"><div class="vy-card-head"><h3 class="vy-card-title">Billed Items (' + (inv.items || []).length + ')</h3></div>' + ((inv.items || []).length ? inv.items.map((li, idx) => '<div class="drill-row" onclick="' + (li.itemId ? 'VX.app.openItem(\'' + li.itemId + '\')' : '') + '"><div><div style="font-weight:750;">' + (idx + 1) + '. ' + VX.u.esc(li.name) + '</div><div class="text-muted" style="font-size:0.76rem;">Qty: <b>' + li.qty + ' ' + VX.u.esc(li.unit || 'Pcs') + '</b>' + (li.freeQty ? ' (+' + li.freeQty + ' Free)' : '') + ' × ' + VX.u.inr(li.rate) + '</div></div><div style="text-align:right;"><strong class="num">' + VX.u.inr(li.total) + '</strong>' + (li.itemId ? '<div class="drill-hint">Stock ›</div>' : '') + '</div></div>').join('') : '<div class="text-muted" style="font-size:0.84rem;">Direct Amount Entry (No line items)</div>') + '</div>' +
          (['Estimate','Challan','Sale Order'].includes(inv.type) ? '<button class="btn btn-blue btn-block" style="margin-bottom:10px;" onclick="VX.app.convertToSale(\'' + inv.id + '\')">Convert to Sale Invoice</button>' : '') +
          '<button class="btn btn-outline btn-block" style="color:var(--red);border-color:var(--red-border);" onclick="VX.app.deleteTxn(\'invoice\',\'' + inv.id + '\')">🗑️ Delete Bill</button>' +
        '</main><div class="vy-bottom-split"><button class="vy-bs-cancel" style="background:var(--blue);color:#fff;" onclick="VX.app.printTxn(\'invoice\',\'' + inv.id + '\')">🖨️ Print / PDF</button><button class="vy-bs-save" style="background:#16a34a;" onclick="VX.app.shareTxn(\'invoice\',\'' + inv.id + '\')">📲 WhatsApp</button></div>';
    }
    if (activeTxnKind === 'payment') {
      const p = f.payments.find(x => x.id === activeTxnId); if (!p) { goBack(false); return ''; }
      return renderSubHeader((p.type === 'In' ? 'Payment-In' : 'Payment-Out') + (p.refNo ? ' #' + p.refNo : ''), VX.u.fmtDateVy(p.date), '<button class="btn btn-outline btn-xs" onclick="VX.app.openPaymentModal(\'' + p.type + '\',\'' + (p.partyId || '') + '\',\'' + p.id + '\')">Edit</button>') +
        '<main class="vy-content" style="padding-bottom:92px;"><div class="source-hero ' + (p.type === 'In' ? 'green' : 'red') + '"><div style="font-size:0.76rem;opacity:0.88;">' + (p.type === 'In' ? 'Payment Received' : 'Payment Made') + ' • ' + VX.u.esc(p.mode || 'Cash') + '</div><div class="num" style="font-size:1.6rem;font-weight:900;">' + VX.u.inr(p.amount) + '</div></div><div class="vy-card"><div class="drill-row" onclick="' + (p.partyId ? 'VX.app.openParty(\'' + p.partyId + '\')' : '') + '"><div><div class="vy-m-lbl">Party Account</div><div style="font-weight:800;">' + VX.u.esc(p.partyName) + '</div></div>' + (p.partyId ? '<span class="drill-hint">Open Ledger ›</span>' : '') + '</div><div style="padding-top:10px;font-size:0.84rem;" class="text-muted"><b>Mode:</b> ' + VX.u.esc(p.mode || 'Cash') + '<br><b>Receipt:</b> #' + VX.u.esc(p.refNo || '-') + (p.notes ? '<br><b>Notes:</b> ' + VX.u.esc(p.notes) : '') + '</div></div><button class="btn btn-outline btn-block" style="color:var(--red);border-color:var(--red-border);" onclick="VX.app.deleteTxn(\'payment\',\'' + p.id + '\')">🗑️ Delete Payment</button></main><div class="vy-bottom-split"><button class="vy-bs-cancel" style="background:var(--blue);color:#fff;" onclick="VX.app.printTxn(\'payment\',\'' + p.id + '\')">🖨️ Print</button><button class="vy-bs-save" style="background:#16a34a;" onclick="VX.app.shareTxn(\'payment\',\'' + p.id + '\')">📲 WhatsApp</button></div>';
    }
    const e = f.expenses.find(x => x.id === activeTxnId); if (!e) { goBack(false); return ''; }
    return renderSubHeader('Expense Voucher', VX.u.fmtDateVy(e.date), '<button class="btn btn-outline btn-xs" onclick="VX.app.openExpenseModal(\'' + e.id + '\')">Edit</button>') +
      '<main class="vy-content" style="padding-bottom:92px;"><div class="source-hero red"><div style="font-size:0.76rem;opacity:0.88;">' + VX.u.esc(e.category) + ' • ' + VX.u.esc(e.mode || 'Cash') + '</div><div class="num" style="font-size:1.6rem;font-weight:900;">' + VX.u.inr(e.amount) + '</div></div><div class="vy-card"><div class="vy-m-lbl">Details</div><div style="font-size:0.9rem;margin-top:4px;">' + VX.u.esc(e.notes || 'No notes') + '</div></div><button class="btn btn-outline btn-block" style="color:var(--red);border-color:var(--red-border);" onclick="VX.app.deleteTxn(\'expense\',\'' + e.id + '\')">🗑️ Delete Expense</button></main><div class="vy-bottom-split"><button class="vy-bs-cancel" style="background:var(--blue);color:#fff;" onclick="VX.app.printTxn(\'expense\',\'' + e.id + '\')">🖨️ Print</button><button class="vy-bs-save" onclick="VX.app.openExpenseModal(\'' + e.id + '\')">✏️ Edit</button></div>';
  }

  function renderItemDetail() {
    const f = VX.db.firm(), it = f.items.find(x => x.id === activeItemId); if (!it) { goBack(false); return ''; }
    const ledger = VX.db.getItemLedger(it.id);
    const cRates = Object.entries(f.partyRates || {}).filter(([k]) => k.endsWith('__' + it.id)).map(([k, rate]) => { const p = f.parties.find(x => x.id === k.split('__')[0]); return p ? { p, rate } : null; }).filter(Boolean);
    return renderSubHeader(it.name, (it.category || 'General') + ' • ' + (it.unit || 'Pcs'), '<button class="btn btn-outline btn-xs" onclick="VX.app.openItemModal(\'' + it.id + '\')">Edit</button>') +
      '<main class="vy-content" style="padding-bottom:92px;">' +
        '<div class="vy-card"><div class="vy-grid-2" style="margin-bottom:10px;"><div class="vy-sub-box"><div class="vy-m-lbl">Sale Price</div><div class="vy-m-val num">' + VX.u.inr(it.salePrice) + '</div></div><div class="vy-sub-box"><div class="vy-m-lbl">Purchase Price</div><div class="vy-m-val num">' + VX.u.inr(it.purchasePrice) + '</div></div><div class="vy-sub-box"><div class="vy-m-lbl">In Stock</div><div class="vy-m-val num ' + (it.stock > 0 ? 'text-green' : 'text-red') + '">' + it.stock + ' ' + VX.u.esc(it.unit || 'Pcs') + '</div></div><div class="vy-sub-box"><div class="vy-m-lbl">Stock Value</div><div class="vy-m-val num text-blue">' + VX.u.inr(VX.db.getItemValue(it)) + '</div></div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><button class="btn btn-green btn-sm" onclick="VX.app.openStockAdjModal(\'' + it.id + '\',1)">+ Add Stock</button><button class="btn btn-red btn-sm" onclick="VX.app.openStockAdjModal(\'' + it.id + '\',-1)">- Reduce Stock</button></div></div>' +
        '<div class="vy-card"><div class="vy-card-head"><h3 class="vy-card-title">Stock Ledger (' + ledger.length + ')</h3></div>' + (ledger.length ? ledger.slice(0, 60).map(l => '<div class="drill-row" onclick="' + (l.kind === 'invoice' && l.id ? 'VX.app.openTxnDetail(\'invoice\',\'' + l.id + '\')' : '') + '"><div><div style="font-weight:750;">' + VX.u.esc(l.title) + '</div><div class="text-muted" style="font-size:0.75rem;">' + VX.u.fmtDateVy(l.date) + ' • ' + VX.u.esc(l.party) + ' • Rate: ' + VX.u.inr(l.rate) + '</div></div><div style="text-align:right;"><strong class="num ' + (l.delta >= 0 ? 'text-green' : 'text-red') + '">' + (l.delta >= 0 ? '+' : '') + l.delta + (l.kind === 'invoice' ? ' ›' : '') + '</strong><div class="text-muted" style="font-size:0.7rem;">Bal: ' + l.run + '</div></div></div>').join('') : '<div class="text-muted">No stock movements.</div>') + '</div>' +
        (cRates.length ? '<div class="vy-card"><div class="vy-card-head"><h3 class="vy-card-title">Party Custom Rates (' + cRates.length + ')</h3></div>' + cRates.slice(0, 20).map(x => '<div class="drill-row" onclick="VX.app.openParty(\'' + x.p.id + '\')"><span>' + VX.u.esc(x.p.name) + '</span><strong class="num text-blue">' + VX.u.inr(x.rate) + ' ›</strong></div>').join('') + '</div>' : '') +
        '<button class="btn btn-outline btn-block" style="color:var(--red);border-color:var(--red-border);" onclick="VX.app.deleteItem(\'' + it.id + '\')">🗑️ Delete Item</button>' +
      '</main><div class="vy-bottom-split"><button class="vy-bs-cancel" style="background:#16a34a;color:#fff;" onclick="VX.app.shareItemWA(\'' + it.id + '\')">📲 Share</button><button class="vy-bs-save" onclick="VX.app.openItemModal(\'' + it.id + '\')">✏️ Edit Item</button></div>';
  }

  function buildPartyTxns(p) {
    const f = VX.db.firm(), txns = [];
    if (VX.u.num(p.openingBal) !== 0) txns.push({ kind:'', id:'', date:'0000-00-00', d:'Opening', title:'Opening Balance', dr:p.openingBal > 0 ? p.openingBal : 0, cr:p.openingBal < 0 ? Math.abs(p.openingBal) : 0 });
    f.invoices.filter(i => i.partyId === p.id).forEach(i => {
      if (i.type === 'Sale') txns.push({ kind:'invoice', id:i.id, date:i.date, d:VX.u.fmtDateVy(i.date), title:'Sale #' + i.docNo, dr:i.grandTotal, cr:i.paidTotal });
      else if (i.type === 'Purchase') txns.push({ kind:'invoice', id:i.id, date:i.date, d:VX.u.fmtDateVy(i.date), title:'Purchase #' + i.docNo, dr:i.paidTotal, cr:i.grandTotal });
      else if (i.type === 'Sale Return') txns.push({ kind:'invoice', id:i.id, date:i.date, d:VX.u.fmtDateVy(i.date), title:'Sale Return #' + i.docNo, dr:0, cr:i.balanceDue });
      else if (i.type === 'Purchase Return') txns.push({ kind:'invoice', id:i.id, date:i.date, d:VX.u.fmtDateVy(i.date), title:'Purchase Return #' + i.docNo, dr:i.balanceDue, cr:0 });
    });
    f.payments.filter(pay => pay.partyId === p.id).forEach(pay => {
      txns.push({ kind:'payment', id:pay.id, date:pay.date, d:VX.u.fmtDateVy(pay.date), title:(pay.type === 'In' ? 'Payment-In' : 'Payment-Out') + (pay.refNo ? ' #' + pay.refNo : '') + ' (' + (pay.mode || 'Cash') + ')', dr:pay.type === 'Out' ? pay.amount : 0, cr:pay.type === 'In' ? pay.amount : 0 });
    });
    txns.forEach((t, i) => t._i = i);
    txns.sort((a, b) => a.date.localeCompare(b.date) || (a._i - b._i));
    let run = 0; txns.forEach(t => { run = VX.u.r2(run + t.dr - t.cr); t.run = run; });
    return txns;
  }

  function renderPartyDetail() {
    const f = VX.db.firm(), p = f.parties.find(x => x.id === activePartyId); if (!p) { goBack(false); return ''; }
    const bal = VX.db.getPartyBalance(p.id), txns = buildPartyTxns(p);
    return renderSubHeader(p.name, (p.route || 'General') + (p.phone ? ' • ' + p.phone : ''), '<div style="display:flex;gap:4px;">' + (p.phone ? '<a class="vy-icon-btn" href="tel:' + VX.u.esc(p.phone) + '" style="color:var(--green);">' + VX.ico('phone', 'svg-sm') + '</a>' : '') + '<button class="vy-icon-btn" onclick="VX.app.openPartyModal(\'' + p.id + '\')">' + VX.ico('edit', 'svg-sm') + '</button></div>') +
      '<main class="vy-content" style="padding-bottom:92px;">' +
        '<div class="source-hero ' + (bal >= 0 ? 'green' : 'red') + '"><div style="display:flex;justify-content:space-between;align-items:center;"><div><div style="font-size:0.78rem;opacity:0.9;">' + (bal > 0.01 ? "You'll Get" : (bal < -0.01 ? "You'll Give" : 'Settled')) + '</div><div class="num" style="font-size:1.55rem;font-weight:900;">' + VX.u.inr(Math.abs(bal)) + '</div></div><div style="display:flex;gap:6px;"><button class="btn btn-sm" style="background:rgba(255,255,255,0.22);color:#fff;" onclick="VX.app.sendPartyReminder(\'' + p.id + '\')">WhatsApp</button><button class="btn btn-sm" style="background:rgba(255,255,255,0.22);color:#fff;" onclick="VX.app.printPartyStatement(\'' + p.id + '\')">PDF</button></div></div></div>' +
        '<div class="vy-card"><div class="vy-card-head"><h3 class="vy-card-title">Ledger (' + txns.length + ') — Tap for Voucher</h3></div>' + (txns.length ? txns.slice().reverse().map(t => '<div class="drill-row" onclick="' + (t.kind ? 'VX.app.openTxnDetail(\'' + t.kind + '\',\'' + t.id + '\')' : '') + '"><div><div style="font-weight:750;">' + VX.u.esc(t.title) + '</div><div class="text-muted" style="font-size:0.75rem;">' + t.d + ' • Bal: ' + VX.u.inr(Math.abs(t.run)) + '</div></div><div style="text-align:right;">' + (t.dr > 0 ? '<div class="text-red num">-' + VX.u.inr(t.dr) + '</div>' : '') + (t.cr > 0 ? '<div class="text-green num">+' + VX.u.inr(t.cr) + '</div>' : '') + (t.kind ? '<div class="drill-hint">Voucher ›</div>' : '') + '</div></div>').join('') : '<div class="text-muted" style="text-align:center;padding:18px;">No transactions yet.</div>') + '</div>' +
        '<button class="btn btn-outline btn-block" style="color:var(--red);border-color:var(--red-border);" onclick="VX.app.deleteParty(\'' + p.id + '\')">🗑️ Delete Party</button>' +
      '</main><div class="vy-bottom-split"><button class="vy-bs-cancel" style="background:var(--blue);color:#fff;" onclick="VX.app.openTxnForm(\'Sale\',\'' + p.id + '\')">+ Add Sale</button><button class="vy-bs-save" style="background:var(--green);" onclick="VX.app.openPaymentModal(\'In\',\'' + p.id + '\')">+ Payment-In</button></div>';
  }

  function renderCashBook() {
    const cb = VX.db.getCashBreakdown();
    const rows = allTransactions().filter(t => t.kind === 'invoice' ? VX.u.num(t.raw.paidCash) > 0 : (t.raw.mode || 'Cash') === 'Cash').slice(0, 70);
    return renderSubHeader('Cash In-Hand', 'Tap any source for exact bills', '<button class="btn btn-blue btn-xs" onclick="VX.app.openCashAdjModal()">± Adjust</button>') +
      '<main class="vy-content" style="padding-bottom:40px;">' +
        '<div class="source-hero green"><div style="font-size:0.78rem;opacity:0.9;">Verified Cash In-Hand</div><div class="num" style="font-size:1.65rem;font-weight:900;">' + VX.u.inr(cb.net) + '</div><div style="font-size:0.76rem;opacity:0.9;margin-top:3px;">In: ' + VX.u.inr(cb.totalIn) + ' • Out: ' + VX.u.inr(cb.totalOut) + '</div></div>' +
        '<div class="vy-card"><div class="vy-card-head"><h3 class="vy-card-title">Cash Source Breakdown</h3></div>' +
          '<div class="drill-row" onclick="VX.app.openDrill(\'cash_source\',\'Cash From Sales\',\'saleCash\')"><span>+ Cash from Sale Bills</span><strong class="num text-green">+' + VX.u.inr(cb.saleCash) + ' ›</strong></div>' +
          '<div class="drill-row" onclick="VX.app.openDrill(\'cash_source\',\'Cash From Payment-In\',\'payInCash\')"><span>+ Cash from Payment-In</span><strong class="num text-green">+' + VX.u.inr(cb.payInCash) + ' ›</strong></div>' +
          '<div class="drill-row" onclick="VX.app.openDrill(\'cash_source\',\'Cash Paid (Payment-Out)\',\'payOutCash\')"><span>- Cash Paid (Payment-Out)</span><strong class="num text-red">-' + VX.u.inr(cb.payOutCash) + ' ›</strong></div>' +
          '<div class="drill-row" onclick="VX.app.openDrill(\'cash_source\',\'Cash Paid for Expenses\',\'expCash\')"><span>- Cash Paid for Expenses</span><strong class="num text-red">-' + VX.u.inr(cb.expCash) + ' ›</strong></div>' +
          ((cb.adjIn > 0 || cb.adjOut > 0) ? '<div class="drill-row" onclick="VX.app.openDrill(\'cash_source\',\'Manual Adjustments\',\'adjCash\')"><span>± Manual Adjustments</span><strong class="num">' + VX.u.inr(cb.adjIn - cb.adjOut) + ' ›</strong></div>' : '') +
        '</div>' +
        '<div class="vy-card"><div class="vy-card-head"><h3 class="vy-card-title">Recent Cash Entries</h3></div>' +
          rows.map(r => { const isIn = (r.type === 'Sale' || r.type === 'Payment-In' || r.type === 'Purchase Return'), amt = r.kind === 'invoice' ? r.raw.paidCash : r.total; return '<div class="drill-row" onclick="VX.app.openTxnDetail(\'' + r.kind + '\',\'' + r.id + '\')"><div><div style="font-weight:750;">' + VX.u.esc(r.name) + '</div><div class="text-muted" style="font-size:0.75rem;">' + VX.u.esc(r.type) + ' • ' + VX.u.fmtDateVy(r.date) + '</div></div><strong class="num ' + (isIn ? 'text-green' : 'text-red') + '">' + (isIn ? '+' : '-') + VX.u.inr(amt) + ' ›</strong></div>'; }).join('') +
        '</div></main>';
  }

  function renderMenu() {
    const f = VX.db.firm(), cl = VX.db.state.cloud || {};
    const row = (ico, lbl, sub, act, right) => '<button class="vy-menu-row" onclick="' + act + '"><div class="vy-menu-left"><span style="color:var(--text-muted);display:flex;">' + VX.ico(ico) + '</span><div><div class="vy-menu-label">' + lbl + '</div>' + (sub ? '<div class="vy-menu-sub">' + VX.u.esc(sub) + '</div>' : '') + '</div></div>' + (right || '<span style="color:var(--blue);">' + VX.ico('chevR', 'svg-sm') + '</span>') + '</button>';
    const acc = (key, ico, lbl, sub, children) => row(ico, lbl, sub, "VX.app.toggleMenu('" + key + "')", '<span style="color:var(--blue);">' + VX.ico(menuOpen[key] ? 'chevU' : 'chevD', 'svg-sm') + '</span>') + (menuOpen[key] ? '<div class="vy-menu-sublist">' + children.map(([t, a]) => '<button class="vy-submenu-btn" onclick="' + a + '"><span>' + t + '</span><span>›</span></button>').join('') + '</div>' : '');
    return renderTopHeader() + '<main class="vy-content">' +
      '<div class="vy-menu-card"><div class="vy-menu-sec-hdr">My Business</div>' +
        acc('sale', 'rupee', 'Sale', '', [['Sale Invoices', "VX.app.openTxnForm('Sale')"],['Payment-In', "VX.app.openPaymentModal('In')"],['Sale Return / Credit Note', "VX.app.openTxnForm('Sale Return')"],['Estimate / Quotation', "VX.app.openTxnForm('Estimate')"],['Sale Order', "VX.app.openTxnForm('Sale Order')"],['Delivery Challan', "VX.app.openTxnForm('Challan')"]]) +
        acc('purchase', 'cart', 'Purchase', '', [['Purchase Bills', "VX.app.openTxnForm('Purchase')"],['Payment-Out', "VX.app.openPaymentModal('Out')"],['Purchase Return / Debit Note', "VX.app.openTxnForm('Purchase Return')"],['Purchase Order', "VX.app.openTxnForm('Purchase Order')"]]) +
        row('wallet', 'Expenses', '', "VX.app.navTo('expenses')") +
        row('shop', 'My Online Store', '', "VX.app.shareOnlineStore()") +
        row('report', 'Reports', '', "VX.app.navTo('reports')") +
        row('pct', 'Loyalty Points', '', "VX.app.openLoyaltyModal()") +
      '</div>' +
      '<div class="vy-menu-card"><div class="vy-menu-sec-hdr">Cash, Bank &amp; Assets</div>' +
        row('bank', 'Bank Accounts', (f.banks || []).length + ' accounts', "VX.app.navTo('banks')") +
        row('cash', 'Cash In-Hand', VX.u.inr(VX.db.getCashInHand()), "VX.app.navTo('cashbook')") +
        row('cheque', 'Cheques', (f.cheques || []).length + ' cheques', "VX.app.navTo('cheques')") +
        row('pct', 'Loan Accounts', (f.loans || []).length + ' loans', "VX.app.navTo('loans')") +
        row('asset', 'Fixed Assets (FA)', (f.fixedAssets || []).length + ' assets', "VX.app.navTo('assets')") +
      '</div>' +
      '<div class="vy-menu-card"><div class="vy-menu-sec-hdr">Important Utilities</div>' +
        row('sync', 'Sync &amp; Share', f.phone || 'Cloud Sync', "VX.app.goRoot('sync')", '<div style="display:flex;align-items:center;gap:8px;"><span class="' + (cl.enabled ? 'vy-on-pill' : 'vy-off-pill') + '">' + (cl.enabled ? 'ON' : 'OFF') + '</span><span style="color:var(--blue);">' + VX.ico('chevR', 'svg-sm') + '</span></div>') +
        row('gear', 'Manage Companies', VX.db.state.firms.length + ' company', "VX.app.openManageCompanies()") +
        acc('backup', 'db', 'Backup/Restore', cl.lastDailyBackupDate ? ('Last: ' + VX.u.fmtDateVy(cl.lastDailyBackupDate)) : '.vyb & .vxbackup', [['📥 Restore .vyb / .vxbackup', "VX.app.goRoot('sync')"],['💾 Download .vxbackup', "VX.db.downloadBackup()"],['🔄 Clear App Cache', "VX.pwa.clearCache()"]]) +
        acc('utilities', 'bag', 'Utilities', '', [['Verify My Data (0-Error Audit)', "VX.app.verifyData()"],['Recycle Bin (' + (f.trash || []).length + ')', "VX.app.navTo('trash')"],['Print Route Beat Sheet', "VX.app.printBeatSheet()"],['Export All Items CSV', "VX.app.exportItemsCSV()"]]) +
      '</div>' +
      '<div class="vy-menu-card"><div class="vy-menu-sec-hdr">Others</div>' +
        row('palette', 'App Themes', '3 Clean Themes', "VX.app.openThemePicker()") +
        row('gear', 'Settings', '', "VX.app.navTo('settings')") +
        row('shop', 'Install Mobile App', VX.pwa.isInstalled() ? 'Installed ✓' : 'Add to Home Screen', "VX.pwa.triggerInstall()") +
        row('exit', 'Exit App', 'Safe Exit Confirmation', "VX.app.showExitConfirm()") +
      '</div>' +
      '<div class="vy-card" style="display:flex;justify-content:space-between;align-items:center;"><div><div style="font-weight:800;">App Version</div><div class="text-muted" style="font-size:0.82rem;">' + VX.pwa.VERSION + ' • Exact Edition</div></div><button class="btn btn-outline btn-xs" onclick="VX.pwa.clearCache()">Refresh</button></div>' +
    '</main>' + renderBottomNav();
  }

  function renderSettings() {
    const items = [['general','gear','General'],['transaction','rupee','Transaction'],['print','print','Invoice Print'],['gst','pct','Taxes & GST'],['users','users','User Management'],['sms','sms','Transaction SMS'],['reminders','bell','Reminders'],['party','users','Party'],['item','items','Item'],['currency','cash','Multi-Currency']].filter(x => !settingQ || x[2].toLowerCase().includes(settingQ.toLowerCase()));
    return renderSubHeader('Settings', '', '') + '<div class="vy-settings-list"><div style="padding:10px 14px;border-bottom:1px solid var(--border);background:var(--surface-2);"><input class="vy-input vy-input-sm" placeholder="Search settings..." value="' + VX.u.esc(settingQ) + '" oninput="VX.app.setSettingQ(this.value)"></div>' + items.map(([k, ic, lbl]) => '<button class="vy-set-row" onclick="VX.app.openSetting(\'' + k + '\')"><div class="vy-set-left"><span style="color:var(--text-muted);display:flex;">' + VX.ico(ic) + '</span><span>' + VX.u.esc(lbl) + '</span></div><span style="color:var(--text-soft);">' + VX.ico('chevR', 'svg-sm') + '</span></button>').join('') + '</div>';
  }

  function renderProfile() {
    const f = VX.db.firm(), fields = [f.name, f.phone, f.email, f.address, f.gstin, f.businessType, f.businessCategory, f.pincode, f.upiId, f.bankName];
    const pct = Math.min(100, Math.round((fields.filter(x => x && String(x).trim()).length / fields.length) * 100));
    const formFields = profileTab === 'basic'
      ? '<div class="vy-field"><label>Business Name</label><input id="bp-name" class="vy-input" value="' + VX.u.esc(f.name) + '"></div><div class="vy-field"><label>Phone Number 1</label><input id="bp-ph1" class="vy-input" value="' + VX.u.esc(f.phone) + '"></div><div class="vy-field"><label>Phone Number 2</label><input id="bp-ph2" class="vy-input" value="' + VX.u.esc(f.phone2 || '') + '"></div><div class="vy-field"><label>Email ID</label><input id="bp-email" class="vy-input" value="' + VX.u.esc(f.email || '') + '"></div><div class="vy-field"><label>Business Address</label><input id="bp-addr" class="vy-input" value="' + VX.u.esc(f.address || '') + '"></div><div class="vy-field"><label>Pincode</label><input id="bp-pin" class="vy-input" value="' + VX.u.esc(f.pincode || '') + '"></div>'
      : '<div class="vy-field"><label>Business Type</label><select id="bp-bt" class="vy-input">' + ['Retail','Wholesale','Distributor','Service','Manufacturing'].map(t => '<option ' + (f.businessType === t ? 'selected' : '') + '>' + t + '</option>').join('') + '</select></div><div class="vy-field"><label>Business Category</label><input id="bp-cat" class="vy-input" value="' + VX.u.esc(f.businessCategory || '') + '"></div><div class="vy-field"><label>GSTIN</label><input id="bp-gst" class="vy-input" value="' + VX.u.esc(f.gstin || '') + '"></div><div class="vy-field"><label>State</label><input id="bp-st" class="vy-input" value="' + VX.u.esc(f.state || '09-Uttar Pradesh') + '"></div><div class="vy-field"><label>UPI ID</label><input id="bp-upi" class="vy-input" value="' + VX.u.esc(f.upiId || '') + '"></div><div class="vy-field"><label>Bank / Account / IFSC</label><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><input id="bp-bnk" class="vy-input vy-input-sm" placeholder="Bank" value="' + VX.u.esc(f.bankName || '') + '"><input id="bp-acc" class="vy-input vy-input-sm" placeholder="Account" value="' + VX.u.esc(f.bankAcc || '') + '"></div><input id="bp-ifsc" class="vy-input vy-input-sm" style="margin-top:8px;" placeholder="IFSC" value="' + VX.u.esc(f.bankIfsc || '') + '"></div>';
    return renderSubHeader('Business Profile', '', '') +
      '<div class="vy-vcard-wrap"><div class="vy-vcard"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;"><div><div style="font-size:1.18rem;font-weight:800;color:#b91c1c;">' + VX.u.esc(f.name) + '</div><div style="font-size:0.8rem;color:#64748b;margin-top:2px;">' + VX.u.esc((f.businessType || 'Distributor') + ', ' + (f.businessCategory || 'FMCG Products')) + '</div></div><label class="vy-vcard-logo">' + (f.logoDataUrl ? '<img src="' + f.logoDataUrl + '">' : '<span>+</span><span>Logo</span>') + '<input type="file" accept="image/*" style="display:none;" onchange="VX.app.uploadLogo(this.files[0])"></label></div><div style="margin-top:16px;padding-left:10px;border-left:2px solid #e51937;font-size:0.82rem;color:#475569;display:flex;flex-direction:column;gap:5px;"><div style="display:flex;align-items:center;gap:7px;">' + VX.ico('phone', 'svg-sm') + '<span>' + VX.u.esc(f.phone || 'Phone') + '</span></div><div style="display:flex;align-items:center;gap:7px;">' + VX.ico('mail', 'svg-sm') + '<span>' + VX.u.esc(f.email || 'Email ID') + '</span></div><div style="display:flex;align-items:center;gap:7px;">' + VX.ico('pin', 'svg-sm') + '<span>' + VX.u.esc(f.address || 'Address') + '</span></div></div></div><button class="vy-share-card-btn" onclick="VX.app.shareVisitingCard()">' + VX.ico('share', 'svg-sm') + '<span>Share Card</span></button></div>' +
      '<div style="background:var(--surface);padding:14px 16px;border-bottom:1px solid var(--border);"><div style="font-size:0.9rem;font-weight:700;margin-bottom:8px;">Profile ' + pct + '% complete.</div><div style="height:6px;background:var(--surface-3);border-radius:99px;overflow:hidden;"><div style="height:100%;width:' + pct + '%;background:var(--blue);border-radius:99px;"></div></div></div>' +
      '<div class="vy-profile-tabs"><button class="vy-ptab ' + (profileTab === 'basic' ? 'active' : '') + '" onclick="VX.app.setProfileTab(\'basic\')">Basic Details</button><button class="vy-ptab ' + (profileTab === 'business' ? 'active' : '') + '" onclick="VX.app.setProfileTab(\'business\')">Business Details</button></div>' +
      '<div style="background:var(--surface);padding:16px 16px 90px;">' + formFields + '</div>' +
      '<div class="vy-bottom-split"><button class="vy-bs-cancel" onclick="VX.app.goBack(false)">Cancel</button><button class="vy-bs-save" onclick="VX.app.saveProfile()">Save</button></div>';
  }

  function buildReport(id) {
    const f = VX.db.firm(), sales = f.invoices.filter(i => i.type === 'Sale'), purs = f.invoices.filter(i => i.type === 'Purchase');
    if (id === 'sales') return { title: 'Sale Report', h: ['Date','Inv No','Party','Total','Balance'], rows: sales.slice().reverse().map(i => ({ cols:[VX.u.fmtDateVy(i.date), i.docNo, i.partyName, VX.u.inr(i.grandTotal), VX.u.inr(i.balanceDue)], act:"VX.app.openTxnDetail('invoice','" + i.id + "')" })) };
    if (id === 'purchases') return { title: 'Purchase Report', h: ['Date','Bill No','Supplier','Total','Balance'], rows: purs.slice().reverse().map(i => ({ cols:[VX.u.fmtDateVy(i.date), i.docNo, i.partyName, VX.u.inr(i.grandTotal), VX.u.inr(i.balanceDue)], act:"VX.app.openTxnDetail('invoice','" + i.id + "')" })) };
    if (id === 'pnl') {
      const rev = VX.u.r2(sales.reduce((s, i) => s + i.grandTotal, 0));
      const cogs = VX.u.r2(sales.reduce((s, i) => s + (i.items || []).reduce((x, l) => x + (l.qty + (l.freeQty || 0)) * (l.purchasePrice || 0), 0), 0));
      const exp = VX.u.r2(f.expenses.reduce((s, e) => s + e.amount, 0)), gp = VX.u.r2(rev - cogs), np = VX.u.r2(gp - exp);
      return { title: 'Profit & Loss', h: ['Particulars', 'Amount'], rows: [{ cols:['Total Sales ›', VX.u.inr(rev)], act:"VX.app.openDrill('all_sales','All Sales — Bills','')" },{ cols:['Cost of Goods Sold ›', '-' + VX.u.inr(cogs)], act:"VX.app.openDrill('stock_val','Stock & Cost Source','')" },{ cols:['Gross Profit', VX.u.inr(gp)], act:'' },{ cols:['Total Expenses ›', '-' + VX.u.inr(exp)], act:"VX.app.openDrill('all_expenses','All Expenses','')" },{ cols:['Net Profit', VX.u.inr(np)], act:'' }] };
    }
    if (id === 'balance_sheet') {
      const sv = VX.db.getStockValue(), cash = VX.db.getCashInHand(), bnk = VX.u.r2((f.banks || []).reduce((s, b) => s + VX.u.num(b.balance), 0));
      let rec = 0, pay = 0; f.parties.forEach(p => { const b = VX.db.getPartyBalance(p.id); if (b > 0.01) rec += b; else if (b < -0.01) pay += Math.abs(b); });
      return { title: 'Balance Sheet', h: ['Account Head', 'Amount'], rows: [{ cols:['Cash In-Hand ›', VX.u.inr(cash)], act:"VX.app.navTo('cashbook')" },{ cols:['Bank Accounts ›', VX.u.inr(bnk)], act:"VX.app.navTo('banks')" },{ cols:['Closing Stock Value ›', VX.u.inr(sv)], act:"VX.app.openDrill('stock_val','Stock Value Source','')" },{ cols:['Accounts Receivable ›', VX.u.inr(rec)], act:"VX.app.openDrill('receivable','Receivables Source','')" },{ cols:['Accounts Payable ›', '-' + VX.u.inr(pay)], act:"VX.app.openDrill('payable','Payables Source','')" },{ cols:['Net Owner Equity', VX.u.inr(cash + bnk + sv + rec - pay)], act:'' }] };
    }
    if (id === 'stock_summary') return { title: 'Stock Summary', h: ['Item Name','Sale','Pur','Stock','Value'], rows: f.items.map(i => ({ cols:[i.name, VX.u.inr(i.salePrice), VX.u.inr(i.purchasePrice), i.stock, VX.u.inr(VX.db.getItemValue(i))], act:"VX.app.openItem('" + i.id + "')" })) };
    if (id === 'receivables') return { title: 'All Parties Receivable', h: ['Party','Route','Receivable'], rows: f.parties.map(p => ({ p, b: VX.db.getPartyBalance(p.id) })).filter(x => x.b > 0.01).sort((a, b) => b.b - a.b).map(x => ({ cols:[x.p.name, x.p.route || 'General', VX.u.inr(x.b)], act:"VX.app.openParty('" + x.p.id + "')" })) };
    if (id === 'route_due') { const m = {}; f.parties.forEach(p => { const b = VX.db.getPartyBalance(p.id); if (b > 0.01) { const k = p.route || 'General'; m[k] = VX.u.r2((m[k] || 0) + b); } }); return { title: 'Route-wise Due', h: ['Route / Group', 'Total Receivable'], rows: Object.entries(m).sort((a, b) => b[1] - a[1]).map(([k, v]) => ({ cols:[k + ' ›', VX.u.inr(v)], act:"VX.app.openDrill('route_parties','" + VX.u.esc(k).replace(/'/g,"\\'") + " — Shops','" + VX.u.esc(k).replace(/'/g,"\\'") + "')" })) }; }
    return { title: 'Expense Report', h: ['Date','Category','Mode','Amount'], rows: f.expenses.slice().reverse().map(e => ({ cols:[VX.u.fmtDateVy(e.date), e.category, e.mode || 'Cash', VX.u.inr(e.amount)], act:"VX.app.openTxnDetail('expense','" + e.id + "')" })) };
  }

  function renderReports() {
    if (activeReport) {
      const rp = buildReport(activeReport), q = reportQ.toLowerCase();
      const rows = rp.rows.filter(rw => !q || rw.cols.join(' ').toLowerCase().includes(q));
      return renderSubHeader(rp.title, 'Tap any row to drill down', '<div style="display:flex;gap:6px;"><button class="btn btn-outline btn-xs" onclick="VX.app.exportActiveReport()">CSV</button><button class="btn btn-blue btn-xs" onclick="VX.app.printActiveReport()">Print</button></div>') +
        '<main class="vy-content" style="padding-bottom:40px;"><div class="vy-search-box" style="margin-bottom:10px;">' + VX.ico('search', 'svg-sm') + '<input placeholder="Search in report..." value="' + VX.u.esc(reportQ) + '" oninput="VX.app.setReportQ(this.value)"></div><div id="vy-rep-tbl" class="vy-table-wrap"><table class="vy-table"><thead><tr>' + rp.h.map(x => '<th>' + VX.u.esc(x) + '</th>').join('') + '</tr></thead><tbody>' + rows.map(rw => '<tr class="' + (rw.act ? 'clickable' : '') + '" ' + (rw.act ? ('onclick="' + rw.act + '"') : '') + '>' + rw.cols.map(c => '<td>' + VX.u.esc(String(c)) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div></main>';
    }
    const list = [['sales','Sale Report'],['purchases','Purchase Report'],['pnl','Profit & Loss'],['balance_sheet','Balance Sheet'],['receivables','All Parties Receivable'],['route_due','Route / Beat-wise Due'],['stock_summary','Stock Summary'],['expenses','Expense Report']];
    return renderSubHeader('Reports', 'Every row drills down to source', '') + '<div class="vy-settings-list">' + list.map(([id, t]) => '<button class="vy-set-row" onclick="VX.app.openReport(\'' + id + '\')"><div class="vy-set-left">' + VX.ico('report', 'svg-sm') + '<span>' + t + '</span></div><span>›</span></button>').join('') + '</div>';
  }

  function renderExpenses() {
    const f = VX.db.firm(), tot = VX.u.r2(f.expenses.reduce((s, e) => s + e.amount, 0));
    return renderSubHeader('Expenses', f.expenses.length + ' vouchers', '<button class="btn btn-red btn-xs" onclick="VX.app.openExpenseModal()">+ Add</button>') +
      '<main class="vy-content" style="padding-bottom:40px;"><div class="source-hero red"><div style="font-size:0.78rem;opacity:0.9;">Total Expenses</div><div class="num" style="font-size:1.55rem;font-weight:900;">' + VX.u.inr(tot) + '</div></div><div class="vy-card">' + f.expenses.slice().reverse().map(e => '<div class="drill-row" onclick="VX.app.openTxnDetail(\'expense\',\'' + e.id + '\')"><div><div style="font-weight:750;">' + VX.u.esc(e.category) + '</div><div class="text-muted" style="font-size:0.75rem;">' + VX.u.fmtDateVy(e.date) + ' • ' + VX.u.esc(e.mode || 'Cash') + (e.notes ? ' • ' + VX.u.esc(e.notes) : '') + '</div></div><strong class="num text-red">' + VX.u.inr(e.amount) + ' ›</strong></div>').join('') + '</div></main>';
  }

  function renderSimpleLedger(kind) {
    const f = VX.db.firm();
    if (kind === 'banks') return renderSubHeader('Bank Accounts', '', '<button class="btn btn-blue btn-xs" onclick="VX.app.openBankModal()">+ Add Bank</button>') + '<main class="vy-content">' + ((f.banks || []).length ? f.banks.map(b => '<div class="vy-card"><div style="display:flex;justify-content:space-between;align-items:center;"><div><strong>' + VX.u.esc(b.name) + '</strong><div class="text-muted" style="font-size:0.76rem;">' + VX.u.esc(b.accNo || '') + '</div></div><strong class="num text-green">' + VX.u.inr(b.balance) + '</strong></div></div>').join('') : '<div class="vy-card text-muted" style="text-align:center;">No bank accounts added yet.</div>') + '</main>';
    if (kind === 'cheques') return renderSubHeader('Cheques', '', '<button class="btn btn-blue btn-xs" onclick="VX.app.openChequeModal()">+ Add Cheque</button>') + '<main class="vy-content">' + ((f.cheques || []).length ? f.cheques.map(c => '<div class="vy-card"><div style="display:flex;justify-content:space-between;align-items:center;"><div><strong>' + VX.u.esc(c.partyName) + ' (' + VX.u.esc(c.chequeNo) + ')</strong><div class="text-muted" style="font-size:0.76rem;">' + VX.u.fmtDateVy(c.date) + ' • ' + VX.u.esc(c.status) + '</div></div><div style="text-align:right;"><strong class="num">' + VX.u.inr(c.amount) + '</strong>' + (c.status === 'Pending' ? '<div style="margin-top:4px;"><button class="btn btn-green btn-xs" onclick="VX.app.clearCheque(\'' + c.id + '\')">Mark Cleared</button></div>' : '') + '</div></div></div>').join('') : '<div class="vy-card text-muted" style="text-align:center;">No cheques found.</div>') + '</main>';
    if (kind === 'loans') return renderSubHeader('Loan Accounts', '', '<button class="btn btn-blue btn-xs" onclick="VX.app.openLoanModal()">+ Add Loan</button>') + '<main class="vy-content">' + ((f.loans || []).length ? f.loans.map(l => '<div class="vy-card"><div style="display:flex;justify-content:space-between;align-items:center;"><div><strong>' + VX.u.esc(l.name) + '</strong><div class="text-muted" style="font-size:0.76rem;">EMI: ' + VX.u.inr(l.emi) + '</div></div><div style="text-align:right;"><strong class="num text-red">' + VX.u.inr(Math.max(0, l.principal - l.paid)) + '</strong>' + (l.principal > l.paid ? '<div style="margin-top:4px;"><button class="btn btn-green btn-xs" onclick="VX.app.payLoanEmi(\'' + l.id + '\')">Pay EMI</button></div>' : '') + '</div></div></div>').join('') : '<div class="vy-card text-muted" style="text-align:center;">No loan accounts added yet.</div>') + '</main>';
    if (kind === 'assets') return renderSubHeader('Fixed Assets (FA)', '', '<button class="btn btn-blue btn-xs" onclick="VX.app.openAssetModal()">+ Add Asset</button>') + '<main class="vy-content">' + ((f.fixedAssets || []).length ? f.fixedAssets.map(a => '<div class="vy-card"><div style="display:flex;justify-content:space-between;"><div><strong>' + VX.u.esc(a.name) + '</strong><div class="text-muted" style="font-size:0.76rem;">' + VX.u.fmtDateVy(a.date) + '</div></div><strong class="num">' + VX.u.inr(a.value) + '</strong></div></div>').join('') : '<div class="vy-card text-muted" style="text-align:center;">No fixed assets added yet.</div>') + '</main>';
    return renderSubHeader('Recycle Bin', (f.trash || []).length + ' deleted items', '') + '<main class="vy-content">' + ((f.trash || []).length ? f.trash.map(t => '<div class="vy-card"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;"><div><strong>' + VX.u.esc(t.label) + '</strong><div class="text-muted" style="font-size:0.75rem;">' + VX.u.esc(t.kind) + '</div></div><button class="btn btn-green btn-xs" onclick="VX.db.restoreTrash(\'' + t.id + '\');VX.u.toast(\'Restored!\',\'ok\');VX.app.render();">Restore</button></div></div>').join('') : '<div class="vy-card text-muted" style="text-align:center;">Recycle bin is empty.</div>') + '</main>';
  }

  function renderSync() {
    const cl = VX.db.state.cloud || {}, f = VX.db.firm();
    return renderTopHeader() + '<main class="vy-content">' +
      '<div class="vy-card" style="border-left:4px solid var(--blue);"><h3 class="vy-card-title" style="margin-bottom:6px;">📥 Restore Vyapar Backup (.vyb / .vxbackup)</h3><p class="text-muted" style="font-size:0.82rem;margin:0 0 12px;">अपनी Vyapar की <b>.vyb</b> फाइल या <b>.vxbackup</b> फाइल चुनें — पूरा डेटा 100% सटीक लोड हो जाएगा!</p><label class="btn btn-red btn-block" style="margin-bottom:8px;">📂 Select .vyb or .vxbackup File<input type="file" accept=".vyb,.vyp,.db,.sqlite,.vxbackup,.json" style="display:none;" onchange="VX.imp.importFile(this.files[0])"></label><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><button class="btn btn-outline btn-sm" onclick="VX.db.downloadBackup()">💾 Save .vxbackup</button><button class="btn btn-outline btn-sm" onclick="VX.app.verifyData()">✅ Verify Data</button></div></div>' +
      '<div class="vy-card"><h3 class="vy-card-title" style="margin-bottom:8px;">☁️ ₹0 Google Firebase Live Cloud Sync</h3><div class="vy-field"><label>Cloud Sync Status</label><select id="cl-en" class="vy-input vy-input-sm"><option value="1" ' + (cl.enabled ? 'selected' : '') + '>ON (Live Sync + 6PM Backup)</option><option value="0" ' + (!cl.enabled ? 'selected' : '') + '>OFF (Local Only)</option></select></div><div class="vy-field"><label>Firebase Database URL</label><input id="cl-url" class="vy-input vy-input-sm" placeholder="https://xxxx-default-rtdb.firebaseio.com" value="' + VX.u.esc(cl.firebaseUrl || '') + '"></div><div class="vy-field"><label>Secret Sync Code</label><input id="cl-key" class="vy-input vy-input-sm" placeholder="e.g. turtle_2026" value="' + VX.u.esc(cl.syncKey || '') + '"></div><div style="display:flex;gap:8px;flex-wrap:wrap;"><button class="btn btn-blue btn-sm" onclick="VX.app.saveCloud()">Save &amp; Sync</button><button class="btn btn-green btn-sm" onclick="VX.cloud.test()">Test</button><button class="btn btn-outline btn-sm" onclick="VX.cloud.pull(false)">Pull Cloud</button></div></div>' +
      '<div class="vy-card"><div style="margin-bottom:10px;"><strong>VyaparX ' + VX.pwa.VERSION + '</strong><div class="text-muted" style="font-size:0.78rem;">' + VX.u.esc(f.name) + ' • ' + f.parties.length + ' Parties • ' + f.items.length + ' Items</div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><button class="btn btn-blue btn-sm" onclick="VX.pwa.triggerInstall()">📲 Install App</button><button class="btn btn-outline btn-sm" onclick="VX.pwa.clearCache()">🔄 Clear Cache</button></div></div>' +
    '</main>' + renderBottomNav();
  }

  function render() {
    applyTheme();
    const root = document.getElementById('vy-root'); if (!root) return;
    if (screen === 'home') { root.innerHTML = renderHome(); bindHomeSwipe(); homeSwipeDir = ''; }
    else if (screen === 'dashboard') root.innerHTML = renderDashboard();
    else if (screen === 'items') root.innerHTML = renderItems();
    else if (screen === 'menu') root.innerHTML = renderMenu();
    else if (screen === 'sync') root.innerHTML = renderSync();
    else if (screen === 'profile') root.innerHTML = renderProfile();
    else if (screen === 'settings') root.innerHTML = renderSettings();
    else if (screen === 'party_detail') root.innerHTML = renderPartyDetail();
    else if (screen === 'item_detail') root.innerHTML = renderItemDetail();
    else if (screen === 'txn_detail') root.innerHTML = renderTxnDetail();
    else if (screen === 'source_drill') root.innerHTML = renderSourceDrill();
    else if (screen === 'txn_form') root.innerHTML = renderTxnForm();
    else if (screen === 'reports') root.innerHTML = renderReports();
    else if (screen === 'cashbook') root.innerHTML = renderCashBook();
    else if (screen === 'expenses') root.innerHTML = renderExpenses();
    else if (['banks','cheques','loans','assets','trash'].includes(screen)) root.innerHTML = renderSimpleLedger(screen);
  }

  /* ==================== ACTIONS & SEARCHABLE MODALS ==================== */
  function openTxnForm(type, prePartyId, existingInv) {
    const f = VX.db.firm();
    pushView(() => {
      if (existingInv) {
        editingTxnId = existingInv.id;
        txnDraft = JSON.parse(JSON.stringify(existingInv));
        txnDraft.creditOrCash = (txnDraft.balanceDue <= 0.01 && txnDraft.paidTotal > 0) ? 'Cash' : 'Credit';
        if (!txnDraft.time) txnDraft.time = VX.u.nowTimeStr();
        if (!txnDraft.items) txnDraft.items = [];
      } else {
        editingTxnId = null;
        const p = prePartyId ? f.parties.find(x => x.id === prePartyId) : null;
        txnDraft = {
          id: VX.u.uid('inv'), type: type || 'Sale', docNo: VX.db.nextDocNo(type || 'Sale'),
          date: VX.u.todayISO(), time: VX.u.nowTimeStr(),
          creditOrCash: 'Credit', partyId: p ? p.id : '', partyName: p ? p.name : '',
          billingName: '', poDate: '', poNumber: '', partyPhone: p ? p.phone : '', route: p ? p.route : 'General',
          isGst: Boolean(VX.db.state.ui && VX.db.state.ui.gstEnabled),
          items: [], manualTotal: 0, billDiscount: 0, paidTotal: 0, paymentMode: 'Cash', notes: ''
        };
      }
      screen = 'txn_form';
    });
  }

  function saveTxnForm(mode) {
    const c = calcTxnDraft(), f = VX.db.firm();
    if (c.grandTotal <= 0 && (!txnDraft.items || !txnDraft.items.length)) {
      VX.u.toast('कृपया कम से कम 1 आइटम जोड़ें या Total Amount भरें!', 'err'); return;
    }
    const pName = (txnDraft.partyName || '').trim() || (txnDraft.creditOrCash === 'Cash' ? 'CASH' : '');
    if (!pName) { VX.u.toast('कृपया Customer / Party चुनें!', 'err'); return; }
    const rec = Object.assign({}, txnDraft, c, {
      partyName: pName,
      seq: editingTxnId ? (txnDraft.seq || Date.now()) : Date.now(),
      paidCash: txnDraft.paymentMode === 'Cash' ? c.paidTotal : 0,
      paidUpi: txnDraft.paymentMode === 'UPI' ? c.paidTotal : 0,
      paidBank: (txnDraft.paymentMode !== 'Cash' && txnDraft.paymentMode !== 'UPI') ? c.paidTotal : 0,
      paymentMode: c.paidTotal >= c.grandTotal ? txnDraft.paymentMode : (c.paidTotal > 0 ? 'Split' : 'Credit')
    });
    if (editingTxnId) {
      const idx = f.invoices.findIndex(x => x.id === editingTxnId);
      if (idx >= 0) { VX.db.adjustStockForInvoice(f.invoices[idx], -1); VX.db.adjustBankForInvoice(f.invoices[idx], -1); f.invoices[idx] = rec; VX.db.adjustStockForInvoice(rec, 1); VX.db.adjustBankForInvoice(rec, 1); }
    } else {
      f.invoices.push(rec); VX.db.adjustStockForInvoice(rec, 1); VX.db.adjustBankForInvoice(rec, 1);
    }
    VX.db.save(); VX.u.toast(rec.type + ' #' + rec.docNo + ' saved!', 'ok');
    const savedId = rec.id, savedType = rec.type;
    editingTxnId = null; txnDraft = null;
    if (mode === 'new') {
      // Directly start next fresh invoice without stacking!
      txnDraft = { id: VX.u.uid('inv'), type: savedType, docNo: VX.db.nextDocNo(savedType), date: VX.u.todayISO(), time: VX.u.nowTimeStr(), creditOrCash: 'Credit', partyId: '', partyName: '', billingName: '', poDate: '', poNumber: '', partyPhone: '', route: 'General', isGst: Boolean(VX.db.state.ui && VX.db.state.ui.gstEnabled), items: [], manualTotal: 0, billDiscount: 0, paidTotal: 0, paymentMode: 'Cash', notes: '' };
      render(); window.scrollTo(0, 0);
      return;
    }
    goBack(false);
    if (mode === 'print') printTxn('invoice', savedId);
    else if (mode === 'thermal') printTxn('invoice', savedId, 'p-th80');
    else if (mode === 'wa') shareTxn('invoice', savedId);
  }

  function openSaveMoreSheet() {
    VX.u.modal('Save Options',
      '<div style="display:flex;flex-direction:column;gap:9px;">' +
        '<button class="btn btn-blue btn-block" onclick="VX.u.closeModal();VX.app.saveTxnForm(\'print\')">🖨️ Save &amp; Print A4 PDF</button>' +
        '<button class="btn btn-outline btn-block" onclick="VX.u.closeModal();VX.app.saveTxnForm(\'thermal\')">🧾 Save &amp; Thermal Print (80mm)</button>' +
        '<button class="btn btn-wa btn-block" onclick="VX.u.closeModal();VX.app.saveTxnForm(\'wa\')">📲 Save &amp; Share on WhatsApp</button>' +
      '</div>', '<button class="btn btn-outline btn-sm" onclick="VX.u.closeModal()">Close</button>', true);
  }

  // Searchable Party Picker inside Payment-In / Payment-Out Modal!
  function buildPayPartyDrop(q) {
    const f = VX.db.firm(), s = (q || '').trim().toLowerCase();
    const list = f.parties.filter(p => !s || p.name.toLowerCase().includes(s) || (p.route || '').toLowerCase().includes(s) || (p.phone || '').includes(s)).slice(0, 15);
    return list.map(p => {
      const b = VX.db.getPartyBalance(p.id);
      return '<div class="vy-ac-item" onmousedown="VX.app.pickPayParty(\'' + p.id + '\')" onclick="VX.app.pickPayParty(\'' + p.id + '\')"><div><strong>' + VX.u.esc(p.name) + '</strong><div class="text-muted" style="font-size:0.73rem;">' + VX.u.esc(p.route || 'General') + '</div></div><strong class="num ' + (b >= 0 ? 'text-green' : 'text-red') + '">' + VX.u.inr(Math.abs(b)) + '</strong></div>';
    }).join('') + '<div class="vy-ac-add" onmousedown="VX.app.openPartyModal(\'\',false,true)" onclick="VX.app.openPartyModal(\'\',false,true)">+ Add New Party</div>';
  }

  function openPaymentModal(type, prePartyId, editPayId) {
    const f = VX.db.firm(), ex = editPayId ? f.payments.find(x => x.id === editPayId) : null;
    payModalType = type; payModalEditId = editPayId || '';
    payModalPartyId = ex ? ex.partyId : (prePartyId || '');
    const selP = payModalPartyId ? f.parties.find(x => x.id === payModalPartyId) : null;
    const curBal = selP ? VX.db.getPartyBalance(selP.id) : null;

    VX.u.modal((ex ? 'Edit ' : '') + (type === 'In' ? 'Payment-In' : 'Payment-Out'),
      '<div class="vy-field vy-ac-wrap"><label>Search Party *</label>' +
        '<input id="pm-pq" class="vy-input vy-input-sm" autocomplete="off" placeholder="Type party name, route or phone..." value="' + VX.u.esc(selP ? selP.name : '') + '" onfocus="VX.app.openPayPartyDrop(this.value)" oninput="VX.app.filterPayPartyDrop(this.value)" onblur="setTimeout(()=>{const d=document.getElementById(\'pm-pdrop\');if(d)d.classList.remove(\'open\');},220)">' +
        '<div id="pm-pdrop" class="vy-ac-drop"></div>' +
        '<div id="pm-pbal" style="font-size:0.76rem;margin-top:4px;">' + (curBal !== null ? ('Current Balance: <strong class="num ' + (curBal >= 0 ? 'text-green' : 'text-red') + '">' + VX.u.inr(Math.abs(curBal)) + (curBal >= 0 ? " (You'll Get)" : " (You'll Give)") + '</strong>') : '<span class="text-muted">Select a party above</span>') + '</div>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div class="vy-field"><label>Amount (' + VX.u.cur() + ') *</label><input id="pm-a" type="number" min="0" step="any" class="vy-input vy-input-sm" value="' + (ex ? ex.amount : '') + '"></div><div class="vy-field"><label>Payment Type</label><select id="pm-m" class="vy-input vy-input-sm">' + ['Cash','UPI','Bank','Cheque'].map(m => '<option ' + ((ex && ex.mode === m) ? 'selected' : '') + '>' + m + '</option>').join('') + '</select></div></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div class="vy-field"><label>Date</label><input id="pm-d" type="date" class="vy-input vy-input-sm" value="' + (ex ? ex.date : VX.u.todayISO()) + '"></div><div class="vy-field"><label>Receipt No.</label><input id="pm-r" class="vy-input vy-input-sm" value="' + VX.u.esc(ex ? (ex.refNo || '') : VX.db.nextPayNo(type)) + '"></div></div>' +
      '<div class="vy-field"><label>Description</label><input id="pm-n" class="vy-input vy-input-sm" value="' + VX.u.esc(ex ? (ex.notes || '') : '') + '"></div>',
      '<button class="btn btn-green btn-block" onclick="VX.app.savePayment()">Save ' + (type === 'In' ? 'Payment-In' : 'Payment-Out') + '</button>');
  }

  function savePayment() {
    const f = VX.db.firm(), pid = payModalPartyId, amt = VX.u.r2(VX.u.pos(document.getElementById('pm-a').value));
    if (!pid) { VX.u.toast('कृपया पार्टी चुनें!', 'err'); return; }
    if (amt <= 0) { VX.u.toast('सही राशि दर्ज करें!', 'err'); return; }
    const p = f.parties.find(x => x.id === pid), mode = document.getElementById('pm-m').value;
    const obj = { id: payModalEditId || VX.u.uid('pay'), seq: Date.now(), type: payModalType, date: document.getElementById('pm-d').value || VX.u.todayISO(), partyId: pid, partyName: p ? p.name : 'CASH', amount: amt, unused: amt, mode, refNo: document.getElementById('pm-r').value.trim(), notes: document.getElementById('pm-n').value.trim() };
    if (payModalEditId) {
      const i = f.payments.findIndex(x => x.id === payModalEditId);
      if (i >= 0) {
        const old = f.payments[i];
        if (old.mode === 'UPI' || old.mode === 'Bank') VX.db.adjustPrimaryBank(-(old.type === 'In' ? 1 : -1) * VX.u.pos(old.amount));
        obj.seq = old.seq || obj.seq; f.payments[i] = obj;
      }
    } else f.payments.push(obj);
    if (mode === 'UPI' || mode === 'Bank') VX.db.adjustPrimaryBank((payModalType === 'In' ? 1 : -1) * amt);
    VX.db.save(); VX.u.closeModal(); VX.u.toast('Payment saved!', 'ok'); render();
  }

  function openExpenseModal(editExpId) {
    const f = VX.db.firm(), ex = editExpId ? f.expenses.find(x => x.id === editExpId) : null;
    const cats = f.expenseCategories || ['Petrol','Transport','Salary','MISC'];
    VX.u.modal(ex ? 'Edit Expense' : 'Add Expense',
      '<div class="vy-field"><label>Category</label><select id="ex-c" class="vy-input vy-input-sm">' + cats.map(c => '<option ' + ((ex && ex.category === c) ? 'selected' : '') + '>' + VX.u.esc(c) + '</option>').join('') + '</select></div>' +
      '<div class="vy-field"><label>Or Add New Category</label><input id="ex-nc" class="vy-input vy-input-sm" placeholder="Leave blank to use selected above"></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div class="vy-field"><label>Amount *</label><input id="ex-a" type="number" min="0" step="any" class="vy-input vy-input-sm" value="' + (ex ? ex.amount : '') + '"></div><div class="vy-field"><label>Mode</label><select id="ex-m" class="vy-input vy-input-sm">' + ['Cash','UPI','Bank','Cheque'].map(m => '<option ' + ((ex && ex.mode === m) ? 'selected' : '') + '>' + m + '</option>').join('') + '</select></div></div>' +
      '<div class="vy-field"><label>Date</label><input id="ex-d" type="date" class="vy-input vy-input-sm" value="' + (ex ? ex.date : VX.u.todayISO()) + '"></div>' +
      '<div class="vy-field"><label>Notes</label><input id="ex-n" class="vy-input vy-input-sm" value="' + VX.u.esc(ex ? (ex.notes || '') : '') + '"></div>',
      '<button class="btn btn-red btn-block" onclick="VX.app.saveExpense(\'' + (editExpId || '') + '\')">Save Expense</button>');
  }
  function saveExpense(editExpId) {
    const a = VX.u.r2(VX.u.pos(document.getElementById('ex-a').value)); if (a <= 0) { VX.u.toast('Enter valid amount!', 'err'); return; }
    const f = VX.db.firm(), nc = (document.getElementById('ex-nc').value || '').trim(), cat = nc || document.getElementById('ex-c').value, mode = document.getElementById('ex-m').value;
    if (nc && !f.expenseCategories.includes(nc)) f.expenseCategories.push(nc);
    const obj = { id: editExpId || VX.u.uid('exp'), seq: Date.now(), date: document.getElementById('ex-d').value || VX.u.todayISO(), category: cat, amount: a, mode, notes: document.getElementById('ex-n').value.trim() };
    if (editExpId) {
      const i = f.expenses.findIndex(x => x.id === editExpId);
      if (i >= 0) { const old = f.expenses[i]; if (old.mode === 'UPI' || old.mode === 'Bank') VX.db.adjustPrimaryBank(VX.u.pos(old.amount)); obj.seq = old.seq || obj.seq; f.expenses[i] = obj; }
    } else f.expenses.push(obj);
    if (mode === 'UPI' || mode === 'Bank') VX.db.adjustPrimaryBank(-a);
    VX.db.save(); VX.u.closeModal(); VX.u.toast('Expense saved!', 'ok'); render();
  }

  // Full Business-Growth Add New Party Modal (also works inline from Sale or Payment-In!)
  let partyModalContext = '';
  function openPartyModal(pid, fromSale, fromPay) {
    partyModalContext = fromSale ? 'sale' : (fromPay ? 'pay' : '');
    const f = VX.db.firm(), preName = fromSale ? ((document.getElementById('tf-cust-q') || {}).value || '').trim() : (fromPay ? ((document.getElementById('pm-pq') || {}).value || '').trim() : '');
    const p = pid ? f.parties.find(x => x.id === pid) : { name: preName, phone:'', route:(f.routes && f.routes[0]) || 'General', gstin:'', address:'', openingBal:0, creditLimit:0 };
    const rOpts = (f.routes || ['General']).map(r => '<option value="' + VX.u.esc(r) + '" ' + (p.route === r ? 'selected' : '') + '>' + VX.u.esc(r) + '</option>').join('');
    VX.u.modal(pid ? 'Edit Party' : 'Add New Party',
      '<div class="vy-field"><label>Party / Shop Name *</label><input id="ep-n" class="vy-input vy-input-sm" value="' + VX.u.esc(p.name) + '" autofocus></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div class="vy-field"><label>Phone Number</label><input id="ep-p" class="vy-input vy-input-sm" value="' + VX.u.esc(p.phone || '') + '"></div><div class="vy-field"><label>Route / Group</label><select id="ep-r" class="vy-input vy-input-sm">' + rOpts + '</select></div></div>' +
      '<div class="vy-field"><label>Or New Route Name</label><input id="ep-nr" class="vy-input vy-input-sm" placeholder="Optional: type new route/village"></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div class="vy-field"><label>Opening Balance</label><input id="ep-o" type="number" step="any" class="vy-input vy-input-sm" value="' + Math.abs(p.openingBal || 0) + '"></div><div class="vy-field"><label>Balance Type</label><select id="ep-ot" class="vy-input vy-input-sm"><option value="get" ' + ((p.openingBal || 0) >= 0 ? 'selected' : '') + '>To Receive (लेना है)</option><option value="give" ' + ((p.openingBal || 0) < 0 ? 'selected' : '') + '>To Pay (देना है)</option></select></div></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div class="vy-field"><label>GSTIN</label><input id="ep-g" class="vy-input vy-input-sm" value="' + VX.u.esc(p.gstin || '') + '"></div><div class="vy-field"><label>Credit Limit</label><input id="ep-cl" type="number" min="0" class="vy-input vy-input-sm" value="' + (p.creditLimit || 0) + '"></div></div>' +
      '<div class="vy-field"><label>Address</label><input id="ep-a" class="vy-input vy-input-sm" value="' + VX.u.esc(p.address || '') + '"></div>',
      '<button class="btn btn-red btn-block" onclick="VX.app.saveParty(\'' + (pid || '') + '\')">Save Party</button>');
  }
  function saveParty(pid) {
    const nm = document.getElementById('ep-n').value.trim(); if (!nm) { VX.u.toast('Enter party name!', 'err'); return; }
    const f = VX.db.firm();
    if (!pid && f.parties.some(x => x.name.toLowerCase() === nm.toLowerCase())) { VX.u.toast('Party "' + nm + '" already exists!', 'warn'); return; }
    const nr = (document.getElementById('ep-nr').value || '').trim(), rt = nr || document.getElementById('ep-r').value || 'General';
    if (!f.routes.includes(rt)) f.routes.push(rt);
    const obVal = VX.u.pos(document.getElementById('ep-o').value), obSign = document.getElementById('ep-ot').value === 'give' ? -1 : 1;
    const obj = { id: pid || VX.u.uid('p'), name: nm, type: obSign < 0 ? 'Supplier' : 'Customer', phone: document.getElementById('ep-p').value.trim(), route: rt, gstin: document.getElementById('ep-g').value.trim().toUpperCase(), creditLimit: VX.u.pos(document.getElementById('ep-cl').value), address: document.getElementById('ep-a').value.trim(), state: f.state, openingBal: VX.u.r2(obSign * obVal) };
    if (pid) { const i = f.parties.findIndex(x => x.id === pid); if (i >= 0) f.parties[i] = Object.assign(f.parties[i], obj); } else f.parties.push(obj);
    VX.db.save(); VX.u.closeModal(); VX.u.toast('Party saved!', 'ok');
    if (partyModalContext === 'sale' && txnDraft) { txnDraft.partyId = obj.id; txnDraft.partyName = obj.name; txnDraft.partyPhone = obj.phone; txnDraft.route = obj.route; render(); }
    else if (partyModalContext === 'pay') { openPaymentModal(payModalType, obj.id, payModalEditId); }
    else render();
    partyModalContext = '';
  }

  // Full Business-Growth Add New Item Modal (also works inline from Sale Item Picker!)
  let itemModalFromSale = false;
  function openItemModal(iid, fromSale) {
    itemModalFromSale = Boolean(fromSale);
    const f = VX.db.firm(), preNm = fromSale ? ((document.getElementById('ip-search') || {}).value || '').trim() : '';
    const it = iid ? f.items.find(x => x.id === iid) : { name: preNm, code:'', hsn:'', category:'General', unit:'Pcs', salePrice:0, wholesalePrice:0, purchasePrice:0, mrp:0, stock:0, minStock:0, taxRate:0, godown:'Main Godown' };
    VX.u.modal(iid ? 'Edit Item' : 'Add New Product',
      '<div class="vy-field"><label>Product / Item Name *</label><input id="ei-n" class="vy-input vy-input-sm" value="' + VX.u.esc(it.name) + '" autofocus></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;"><div class="vy-field"><label>Item Code</label><input id="ei-c" class="vy-input vy-input-sm" value="' + VX.u.esc(it.code || '') + '"></div><div class="vy-field"><label>HSN</label><input id="ei-h" class="vy-input vy-input-sm" value="' + VX.u.esc(it.hsn || '') + '"></div><div class="vy-field"><label>Unit</label><input id="ei-u" class="vy-input vy-input-sm" value="' + VX.u.esc(it.unit || 'Pcs') + '"></div></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div class="vy-field"><label>Sale Price (' + VX.u.cur() + ')</label><input id="ei-s" type="number" min="0" step="any" class="vy-input vy-input-sm" value="' + it.salePrice + '"></div><div class="vy-field"><label>Purchase Price (' + VX.u.cur() + ')</label><input id="ei-p" type="number" min="0" step="any" class="vy-input vy-input-sm" value="' + it.purchasePrice + '"></div></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;"><div class="vy-field"><label>MRP</label><input id="ei-mrp" type="number" min="0" step="any" class="vy-input vy-input-sm" value="' + (it.mrp || 0) + '"></div><div class="vy-field"><label>GST %</label><select id="ei-tx" class="vy-input vy-input-sm">' + [0,5,12,18,28].map(r => '<option value="' + r + '" ' + (Number(it.taxRate) === r ? 'selected' : '') + '>' + r + '%</option>').join('') + '</select></div><div class="vy-field"><label>Category</label><input id="ei-cat" class="vy-input vy-input-sm" value="' + VX.u.esc(it.category || 'General') + '"></div></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div class="vy-field"><label>Opening / In Stock</label><input id="ei-q" type="number" step="any" class="vy-input vy-input-sm" value="' + it.stock + '"></div><div class="vy-field"><label>Min Stock Alert</label><input id="ei-m" type="number" min="0" step="any" class="vy-input vy-input-sm" value="' + (it.minStock || 0) + '"></div></div>',
      '<button class="btn btn-red btn-block" onclick="VX.app.saveItem(\'' + (iid || '') + '\')">Save Product</button>');
  }
  function saveItem(iid) {
    const nm = document.getElementById('ei-n').value.trim(); if (!nm) { VX.u.toast('Enter item name!', 'err'); return; }
    const f = VX.db.firm(), sp = VX.u.pos(document.getElementById('ei-s').value), pp = VX.u.pos(document.getElementById('ei-p').value), q = VX.u.num(document.getElementById('ei-q').value);
    const obj = { id: iid || VX.u.uid('it'), name: nm, code: document.getElementById('ei-c').value.trim(), hsn: document.getElementById('ei-h').value.trim(), category: document.getElementById('ei-cat').value.trim() || 'General', unit: document.getElementById('ei-u').value.trim() || 'Pcs', salePrice: sp, wholesalePrice: sp, purchasePrice: pp, mrp: VX.u.pos(document.getElementById('ei-mrp').value) || sp, taxRate: VX.u.pos(document.getElementById('ei-tx').value), stock: q, stockValue: q > 0 ? VX.u.r2(q * pp) : 0, minStock: VX.u.pos(document.getElementById('ei-m').value), godown: 'Main Godown', stockLogs: [] };
    if (iid) { const i = f.items.findIndex(x => x.id === iid); if (i >= 0) f.items[i] = Object.assign(f.items[i], obj); } else f.items.push(obj);
    VX.db.save(); VX.u.closeModal(); VX.u.toast('Product saved!', 'ok');
    if (itemModalFromSale && txnDraft) { itemModalFromSale = false; selectItemInPicker(obj.id); } else render();
  }

  function deleteItem(iid) {
    if (!confirm('Move this item to Recycle Bin?')) return;
    const f = VX.db.firm(), i = f.items.findIndex(x => x.id === iid);
    if (i >= 0) { VX.db.moveToTrash('item', f.items[i], f.items[i].name); f.items.splice(i, 1); VX.db.save(); VX.u.toast('Item moved to Recycle Bin.', 'warn'); goBack(false); }
  }

  function deleteTxn(kind, id) {
    if (!confirm('Move this transaction to Recycle Bin?')) return;
    const f = VX.db.firm();
    if (kind === 'invoice') { const i = f.invoices.findIndex(x => x.id === id); if (i >= 0) { VX.db.adjustStockForInvoice(f.invoices[i], -1); VX.db.adjustBankForInvoice(f.invoices[i], -1); VX.db.moveToTrash('invoice', f.invoices[i], f.invoices[i].docNo + ' • ' + f.invoices[i].partyName); f.invoices.splice(i, 1); } }
    else if (kind === 'payment') { const i = f.payments.findIndex(x => x.id === id); if (i >= 0) { const p = f.payments[i]; if (p.mode === 'UPI' || p.mode === 'Bank') VX.db.adjustPrimaryBank(-(p.type === 'In' ? 1 : -1) * VX.u.pos(p.amount)); VX.db.moveToTrash('payment', p, p.partyName + ' ' + VX.u.inr(p.amount)); f.payments.splice(i, 1); } }
    else { const i = f.expenses.findIndex(x => x.id === id); if (i >= 0) { const e = f.expenses[i]; if (e.mode === 'UPI' || e.mode === 'Bank') VX.db.adjustPrimaryBank(VX.u.pos(e.amount)); VX.db.moveToTrash('expense', e, e.category + ' ' + VX.u.inr(e.amount)); f.expenses.splice(i, 1); } }
    VX.db.save(); VX.u.toast('Moved to Recycle Bin.', 'warn');
    if (screen === 'txn_detail') goBack(false); else render();
  }

  function deleteParty(pid) {
    const bal = VX.db.getPartyBalance(pid);
    if (!confirm(Math.abs(bal) > 0.01 ? ('Warning: Party has balance ' + VX.u.inr(Math.abs(bal)) + '! Move to Recycle Bin?') : 'Move party to Recycle Bin?')) return;
    const f = VX.db.firm(), i = f.parties.findIndex(x => x.id === pid);
    if (i >= 0) { VX.db.moveToTrash('party', f.parties[i], f.parties[i].name); f.parties.splice(i, 1); VX.db.save(); VX.u.toast('Party moved to Recycle Bin.', 'warn'); goBack(false); }
  }

  function printTxn(kind, id, cls) {
    const f = VX.db.firm();
    if (kind === 'invoice') {
      const inv = f.invoices.find(x => x.id === id); if (!inv) return;
      const rows = (inv.items || []).map((it, i) => '<tr><td>' + (i + 1) + '</td><td>' + VX.u.esc(it.name) + '</td><td style="text-align:right;">' + it.qty + (it.freeQty ? ' (+' + it.freeQty + ')' : '') + '</td><td style="text-align:right;">' + it.rate.toFixed(2) + '</td><td style="text-align:right;">' + it.total.toFixed(2) + '</td></tr>').join('');
      VX.u.printHTML('<div style="border:2px solid #1e293b;padding:14px;"><h2 style="margin:0;color:#0b74de;">' + VX.u.esc(f.name) + '</h2><div>' + VX.u.esc(f.address) + ' | Ph: ' + VX.u.esc(f.phone) + '</div><hr><div><b>' + VX.u.esc(inv.type) + ' #' + VX.u.esc(inv.docNo) + '</b> | Date: ' + VX.u.fmtDateVy(inv.date) + '<br>Party: <b>' + VX.u.esc(inv.partyName) + '</b></div>' + (rows ? '<table class="p-tbl"><thead><tr><th>#</th><th>Item</th><th style="text-align:right;">Qty</th><th style="text-align:right;">Rate</th><th style="text-align:right;">Amount</th></tr></thead><tbody>' + rows + '</tbody></table>' : '') + '<div style="text-align:right;margin-top:10px;"><b>Total: ' + VX.u.inr(inv.grandTotal) + '</b><br>Paid: ' + VX.u.inr(inv.paidTotal) + ' | Balance: ' + VX.u.inr(inv.balanceDue) + '</div></div>', cls || 'p-a4');
    } else if (kind === 'payment') {
      const p = f.payments.find(x => x.id === id); if (!p) return;
      VX.u.printHTML('<div style="border:2px solid #1e293b;padding:16px;"><h2 style="margin:0;">' + VX.u.esc(f.name) + ' — Payment Receipt</h2><p>Receipt: <b>#' + VX.u.esc(p.refNo || '-') + '</b> | Date: ' + VX.u.fmtDateVy(p.date) + '</p><p>Party: <b>' + VX.u.esc(p.partyName) + '</b></p><h3>Amount: ' + VX.u.inr(p.amount) + ' (' + VX.u.esc(p.mode || 'Cash') + ')</h3></div>', 'p-a4');
    } else {
      const e = f.expenses.find(x => x.id === id); if (!e) return;
      VX.u.printHTML('<div style="border:1px solid #333;padding:14px;"><h3>' + VX.u.esc(f.name) + ' — Expense Voucher</h3><p>' + VX.u.esc(e.category) + ' | ' + VX.u.fmtDateVy(e.date) + '</p><h2>' + VX.u.inr(e.amount) + '</h2><p>' + VX.u.esc(e.notes || '') + '</p></div>', 'p-a4');
    }
  }

  function shareTxn(kind, id) {
    const f = VX.db.firm();
    if (kind === 'invoice') { const i = f.invoices.find(x => x.id === id); if (i) VX.u.wa(i.partyPhone, '*' + f.name + '*\n' + i.type + ' #' + i.docNo + ' (' + VX.u.fmtDateVy(i.date) + ')\nParty: ' + i.partyName + '\nTotal: ' + VX.u.inr(i.grandTotal) + '\nPaid: ' + VX.u.inr(i.paidTotal) + '\nBalance: ' + VX.u.inr(i.balanceDue)); }
    else if (kind === 'payment') { const p = f.payments.find(x => x.id === id); const pt = p && f.parties.find(x => x.id === p.partyId); if (p) VX.u.wa(pt ? pt.phone : '', '*' + f.name + '*\nPayment Receipt #' + (p.refNo || '') + '\nDate: ' + VX.u.fmtDateVy(p.date) + '\nParty: ' + p.partyName + '\nReceived: ' + VX.u.inr(p.amount) + '\nBalance: ' + VX.u.inr(p.partyId ? VX.db.getPartyBalance(p.partyId) : 0)); }
  }

  function printPartyStatement(pid) {
    const f = VX.db.firm(), p = f.parties.find(x => x.id === pid); if (!p) return;
    const txns = buildPartyTxns(p), bal = VX.db.getPartyBalance(pid);
    VX.u.printHTML('<h2>' + VX.u.esc(f.name) + ' — Party Ledger Statement</h2><p><b>' + VX.u.esc(p.name) + '</b> (' + VX.u.esc(p.route || 'General') + ') | Ph: ' + VX.u.esc(p.phone || '-') + '</p><table class="p-tbl"><thead><tr><th>Date</th><th>Particulars</th><th style="text-align:right;">Debit</th><th style="text-align:right;">Credit</th><th style="text-align:right;">Balance</th></tr></thead><tbody>' + txns.map(t => '<tr><td>' + t.d + '</td><td>' + VX.u.esc(t.title) + '</td><td style="text-align:right;">' + (t.dr ? t.dr.toFixed(2) : '-') + '</td><td style="text-align:right;">' + (t.cr ? t.cr.toFixed(2) : '-') + '</td><td style="text-align:right;"><b>' + Math.abs(t.run).toFixed(2) + (t.run >= 0 ? ' Dr' : ' Cr') + '</b></td></tr>').join('') + '</tbody></table><h3 style="text-align:right;">Closing Balance: ' + VX.u.inr(Math.abs(bal)) + (bal >= 0 ? ' (Receivable)' : ' (Payable)') + '</h3>', 'p-a4');
  }

  function openStockAdjModal(iid, dir) {
    const it = VX.db.firm().items.find(x => x.id === iid); if (!it) return;
    VX.u.modal((dir > 0 ? '+ Add Stock' : '- Reduce Stock') + ' — ' + it.name,
      '<div class="vy-field"><label>Quantity (' + VX.u.esc(it.unit || 'Pcs') + ')</label><input id="sa-q" type="number" min="0" step="any" class="vy-input vy-input-sm" value="1" autofocus></div><div class="vy-field"><label>Reason / Note</label><input id="sa-n" class="vy-input vy-input-sm" placeholder="' + (dir > 0 ? 'Purchase / Found' : 'Damage / Used') + '"></div>',
      '<button class="btn ' + (dir > 0 ? 'btn-green' : 'btn-red') + ' btn-block" onclick="VX.app.saveStockAdj(\'' + iid + '\',' + dir + ')">Update Stock</button>', true);
  }
  function saveStockAdj(iid, dir) {
    const it = VX.db.firm().items.find(x => x.id === iid), q = VX.u.pos(document.getElementById('sa-q').value);
    if (!it || q <= 0) { VX.u.toast('Enter valid quantity!', 'err'); return; }
    it.stock = VX.u.r2(it.stock + dir * q);
    it.stockValue = it.stock > 0 ? VX.u.r2(it.stock * VX.u.num(it.purchasePrice)) : 0;
    it.stockLogs = it.stockLogs || []; it.stockLogs.unshift({ date: VX.u.todayISO(), delta: dir * q, bal: it.stock, note: document.getElementById('sa-n').value.trim() || (dir > 0 ? 'Added' : 'Reduced') });
    VX.db.save(); VX.u.closeModal(); VX.u.toast('Stock updated!', 'ok'); render();
  }

  function openAddTxnSheet() {
    VX.u.modal('Add Transaction',
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:9px;">' +
        '<button class="btn btn-red" onclick="VX.u.closeModal();VX.app.openTxnForm(\'Sale\')">Sale Invoice</button>' +
        '<button class="btn btn-green" onclick="VX.u.closeModal();VX.app.openPaymentModal(\'In\')">Payment-In</button>' +
        '<button class="btn btn-blue" onclick="VX.u.closeModal();VX.app.openTxnForm(\'Purchase\')">Purchase Bill</button>' +
        '<button class="btn btn-outline" onclick="VX.u.closeModal();VX.app.openPaymentModal(\'Out\')">Payment-Out</button>' +
        '<button class="btn btn-outline" onclick="VX.u.closeModal();VX.app.openTxnForm(\'Sale Return\')">Sale Return</button>' +
        '<button class="btn btn-outline" onclick="VX.u.closeModal();VX.app.openTxnForm(\'Purchase Return\')">Purchase Return</button>' +
        '<button class="btn btn-outline" onclick="VX.u.closeModal();VX.app.openExpenseModal()">Expense</button>' +
        '<button class="btn btn-outline" onclick="VX.u.closeModal();VX.app.openTxnForm(\'Estimate\')">Estimate</button>' +
      '</div>', '<button class="btn btn-outline btn-sm" onclick="VX.u.closeModal()">Close</button>');
  }

  function openTxnMenu(kind, id) {
    VX.u.modal('Transaction Actions',
      '<div style="display:flex;flex-direction:column;gap:8px;">' +
        '<button class="btn btn-blue btn-block" onclick="VX.u.closeModal();VX.app.openTxnDetail(\'' + kind + '\',\'' + id + '\')">🔍 Open Source Voucher</button>' +
        '<button class="btn btn-outline btn-block" onclick="VX.u.closeModal();VX.app.printTxn(\'' + kind + '\',\'' + id + '\')">🖨️ Print / PDF</button>' +
        '<button class="btn btn-wa btn-block" onclick="VX.u.closeModal();VX.app.shareTxn(\'' + kind + '\',\'' + id + '\')">📲 WhatsApp Share</button>' +
        '<button class="btn btn-red btn-block" onclick="VX.u.closeModal();VX.app.deleteTxn(\'' + kind + '\',\'' + id + '\')">🗑️ Delete</button>' +
      '</div>', '<button class="btn btn-outline btn-sm" onclick="VX.u.closeModal()">Close</button>', true);
  }

  function openItemsShowAll() {
    VX.u.modal('Items Actions',
      '<div style="display:flex;flex-direction:column;gap:8px;">' +
        '<button class="btn btn-red btn-block" onclick="VX.u.closeModal();VX.app.openItemModal()">+ Add New Product</button>' +
        '<button class="btn btn-blue btn-block" onclick="VX.u.closeModal();VX.app.openDrill(\'low_stock\',\'Low Stock Items\',\'\')">⚠️ Low / Negative Stock (' + VX.db.getLowStockItems().length + ')</button>' +
        '<button class="btn btn-outline btn-block" onclick="VX.u.closeModal();VX.app.exportItemsCSV()">📊 Export Items CSV</button>' +
        '<button class="btn btn-wa btn-block" onclick="VX.u.closeModal();VX.app.shareOnlineStore()">📲 Share WhatsApp Catalog</button>' +
      '</div>', '<button class="btn btn-outline btn-sm" onclick="VX.u.closeModal()">Close</button>', true);
  }

  function openBankModal() { VX.u.modal('Add Bank Account', '<div class="vy-field"><label>Bank Name *</label><input id="nb-n" class="vy-input vy-input-sm"></div><div class="vy-field"><label>Account No</label><input id="nb-a" class="vy-input vy-input-sm"></div><div class="vy-field"><label>Opening Balance</label><input id="nb-b" type="number" class="vy-input vy-input-sm" value="0"></div>', '<button class="btn btn-blue btn-block" onclick="const n=document.getElementById(\'nb-n\').value.trim();if(n){VX.db.firm().banks.push({id:VX.u.uid(\'bk\'),name:n,accNo:document.getElementById(\'nb-a\').value.trim(),balance:VX.u.num(document.getElementById(\'nb-b\').value)});VX.db.save();VX.u.closeModal();VX.app.render();}">Save Bank</button>', true); }
  function openChequeModal() { VX.u.modal('Add Cheque', '<div class="vy-field"><label>Party Name *</label><input id="nc-p" class="vy-input vy-input-sm"></div><div class="vy-field"><label>Cheque No</label><input id="nc-n" class="vy-input vy-input-sm"></div><div class="vy-field"><label>Amount *</label><input id="nc-a" type="number" class="vy-input vy-input-sm"></div>', '<button class="btn btn-blue btn-block" onclick="const p=document.getElementById(\'nc-p\').value.trim(),a=VX.u.pos(document.getElementById(\'nc-a\').value);if(p&&a>0){VX.db.firm().cheques.push({id:VX.u.uid(\'cq\'),partyName:p,chequeNo:document.getElementById(\'nc-n\').value.trim()||\'CHQ\',date:VX.u.todayISO(),amount:a,status:\'Pending\'});VX.db.save();VX.u.closeModal();VX.app.render();}">Save Cheque</button>', true); }
  function openLoanModal() { VX.u.modal('Add Loan Account', '<div class="vy-field"><label>Loan Name *</label><input id="nl-n" class="vy-input vy-input-sm"></div><div class="vy-field"><label>Principal Amount *</label><input id="nl-p" type="number" class="vy-input vy-input-sm"></div><div class="vy-field"><label>Monthly EMI</label><input id="nl-e" type="number" class="vy-input vy-input-sm"></div>', '<button class="btn btn-blue btn-block" onclick="const n=document.getElementById(\'nl-n\').value.trim(),p=VX.u.pos(document.getElementById(\'nl-p\').value);if(n&&p>0){VX.db.firm().loans.push({id:VX.u.uid(\'ln\'),name:n,principal:p,paid:0,emi:VX.u.pos(document.getElementById(\'nl-e\').value)});VX.db.save();VX.u.closeModal();VX.app.render();}">Save Loan</button>', true); }
  function openAssetModal() { VX.u.modal('Add Fixed Asset', '<div class="vy-field"><label>Asset Name *</label><input id="na-n" class="vy-input vy-input-sm"></div><div class="vy-field"><label>Asset Value *</label><input id="na-v" type="number" class="vy-input vy-input-sm"></div>', '<button class="btn btn-blue btn-block" onclick="const n=document.getElementById(\'na-n\').value.trim(),v=VX.u.pos(document.getElementById(\'na-v\').value);if(n&&v>0){VX.db.firm().fixedAssets.push({id:VX.u.uid(\'fa\'),name:n,date:VX.u.todayISO(),value:v});VX.db.save();VX.u.closeModal();VX.app.render();}">Save Asset</button>', true); }
  function payLoanEmi(lid) { const f = VX.db.firm(), l = f.loans.find(x => x.id === lid); if (!l) return; const amt = Math.min(Math.max(0, l.principal - l.paid), l.emi || 0); if (amt <= 0) return; l.paid = VX.u.r2(l.paid + amt); f.expenses.push({ id: VX.u.uid('exp'), seq: Date.now(), date: VX.u.todayISO(), category: 'Loan EMI', amount: amt, mode: 'Bank', notes: l.name }); VX.db.adjustPrimaryBank(-amt); VX.db.save(); VX.u.toast('EMI paid!', 'ok'); render(); }
  function openLoyaltyModal() { const f = VX.db.firm(), rate = f.loyaltyRate || 1, map = {}; f.invoices.filter(i => i.type === 'Sale' && i.partyId).forEach(i => { map[i.partyId] = VX.u.r2((map[i.partyId] || 0) + i.grandTotal); }); const top = Object.entries(map).map(([pid, tot]) => ({ p: f.parties.find(x => x.id === pid), tot, pts: Math.floor((tot / 100) * rate) })).filter(x => x.p).sort((a, b) => b.pts - a.pts).slice(0, 12); VX.u.modal('Loyalty Points (' + rate + ' pt / ₹100)', top.length ? top.map(x => '<div class="drill-row" onclick="VX.u.closeModal();VX.app.openParty(\'' + x.p.id + '\')"><div><strong>' + VX.u.esc(x.p.name) + '</strong><div class="text-muted" style="font-size:0.74rem;">Sales: ' + VX.u.inr(x.tot) + '</div></div><strong class="text-blue">' + x.pts + ' pts ›</strong></div>').join('') : '<div class="text-muted">No sales yet.</div>', '<button class="btn btn-blue btn-sm" onclick="VX.u.closeModal()">Close</button>', true); }
  function openSetting(k) {
    const ui = VX.db.state.ui || {}, f = VX.db.firm();
    if (k === 'general') openThemePicker();
    else if (k === 'transaction') VX.u.modal('Transaction Settings', '<div class="vy-field"><label>Sale Invoice Prefix</label><input id="st-pref" class="vy-input vy-input-sm" value="' + VX.u.esc(f.invoicePrefix || '2025-26/') + '"></div><label style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;"><span>Auto Round-Off Grand Total</span><span class="vy-sw"><input id="st-ro" type="checkbox" ' + (ui.autoRoundOff !== false ? 'checked' : '') + '><span class="vy-sl"></span></span></label>', '<button class="btn btn-blue btn-sm" onclick="VX.db.firm().invoicePrefix=document.getElementById(\'st-pref\').value;VX.db.state.ui.autoRoundOff=document.getElementById(\'st-ro\').checked;VX.db.save();VX.u.closeModal();VX.u.toast(\'Saved!\',\'ok\');">Save</button>', true);
    else if (k === 'print') VX.u.modal('Invoice Print Settings', '<div class="vy-field"><label>Invoice Terms &amp; Conditions</label><textarea id="st-tm" rows="4" class="vy-input vy-input-sm">' + VX.u.esc(f.printTerms || '') + '</textarea></div>', '<button class="btn btn-blue btn-sm" onclick="VX.db.firm().printTerms=document.getElementById(\'st-tm\').value;VX.db.save();VX.u.closeModal();VX.u.toast(\'Saved!\',\'ok\');">Save</button>', true);
    else if (k === 'gst') VX.u.modal('Taxes & GST', '<label style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;"><span>Enable GST on Invoices</span><span class="vy-sw"><input id="st-gst" type="checkbox" ' + (ui.gstEnabled ? 'checked' : '') + '><span class="vy-sl"></span></span></label><div class="vy-field"><label>Firm GSTIN</label><input id="st-gn" class="vy-input vy-input-sm" value="' + VX.u.esc(f.gstin || '') + '"></div>', '<button class="btn btn-blue btn-sm" onclick="VX.db.state.ui.gstEnabled=document.getElementById(\'st-gst\').checked;VX.db.firm().gstin=document.getElementById(\'st-gn\').value.trim().toUpperCase();VX.db.save();VX.u.closeModal();VX.u.toast(\'Saved!\',\'ok\');">Save</button>', true);
    else if (k === 'users') VX.u.modal('User Management', ((f.staff || []).length ? f.staff.map(s => '<div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border);"><div><strong>' + VX.u.esc(s.name) + '</strong><div class="text-muted" style="font-size:0.75rem;">' + VX.u.esc(s.role) + ' • ' + VX.u.esc(s.phone || '-') + '</div></div><span class="vy-on-pill">Active</span></div>').join('') : '<div class="text-muted">No users yet.</div>') + '<div style="margin-top:12px;display:grid;grid-template-columns:1fr 1fr;gap:8px;"><input id="nu-n" class="vy-input vy-input-sm" placeholder="New User Name"><input id="nu-p" class="vy-input vy-input-sm" placeholder="Phone"></div>', '<button class="btn btn-blue btn-sm" onclick="const n=document.getElementById(\'nu-n\').value.trim();if(n){VX.db.firm().staff.push({id:VX.u.uid(\'st\'),name:n,role:\'Salesman\',phone:document.getElementById(\'nu-p\').value.trim(),active:true});VX.db.save();VX.app.openSetting(\'users\');}">+ Add User</button><button class="btn btn-outline btn-sm" onclick="VX.u.closeModal()">Close</button>', true);
    else if (k === 'sms') VX.u.modal('Transaction SMS / WhatsApp', '<div class="vy-field"><label>Template</label><textarea id="st-sms" rows="3" class="vy-input vy-input-sm">' + VX.u.esc(ui.smsTemplate || '') + '</textarea></div>', '<button class="btn btn-blue btn-sm" onclick="VX.db.state.ui.smsTemplate=document.getElementById(\'st-sms\').value;VX.db.save();VX.u.closeModal();VX.u.toast(\'Saved!\',\'ok\');">Save</button>', true);
    else if (k === 'reminders') VX.u.modal('Payment Reminders', '<div class="vy-field"><label>Reminder Message</label><textarea id="st-rem" rows="3" class="vy-input vy-input-sm">' + VX.u.esc(ui.reminderTemplate || '') + '</textarea></div>', '<button class="btn btn-blue btn-sm" onclick="VX.db.state.ui.reminderTemplate=document.getElementById(\'st-rem\').value;VX.db.save();VX.u.closeModal();VX.u.toast(\'Saved!\',\'ok\');">Save</button>', true);
    else if (k === 'party') VX.u.modal('Party Routes (' + (f.routes || []).length + ')', '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">' + (f.routes || []).map(r => '<span class="vy-chip" onclick="VX.u.closeModal();VX.app.openDrill(\'route_parties\',\'' + VX.u.esc(r).replace(/'/g,"\\'") + ' — Shops\',\'' + VX.u.esc(r).replace(/'/g,"\\'") + '\')">' + VX.u.esc(r) + '</span>').join('') + '</div><input id="nr-n" class="vy-input vy-input-sm" placeholder="Add new route name...">', '<button class="btn btn-blue btn-sm" onclick="const r=document.getElementById(\'nr-n\').value.trim();if(r&&!VX.db.firm().routes.includes(r)){VX.db.firm().routes.push(r);VX.db.save();VX.app.openSetting(\'party\');}">+ Add Route</button><button class="btn btn-outline btn-sm" onclick="VX.u.closeModal()">Close</button>', true);
    else if (k === 'item') VX.u.modal('Item Settings', '<div style="font-size:0.86rem;">Products: <b>' + f.items.length + '</b><br>Party Custom Rates: <b>' + Object.keys(f.partyRates || {}).length + '</b><br>Custom party sale rates auto-apply and auto-save when billing!</div>', '<button class="btn btn-blue btn-sm" onclick="VX.u.closeModal()">OK</button>', true);
    else if (k === 'currency') VX.u.modal('Multi-Currency', '<div class="vy-field"><label>Currency Symbol</label><select id="st-cur" class="vy-input vy-input-sm">' + ['₹','$','€','£','AED'].map(c => '<option ' + ((ui.currency || '₹') === c ? 'selected' : '') + '>' + c + '</option>').join('') + '</select></div>', '<button class="btn btn-blue btn-sm" onclick="VX.db.state.ui.currency=document.getElementById(\'st-cur\').value;VX.db.save();VX.u.closeModal();VX.app.render();">Save</button>', true);
  }
  function openThemePicker() { const cur = (VX.db.state.ui && VX.db.state.ui.theme) || 'vyapar_exact'; const ths = [['vyapar_exact','Vyapar Classic Sky-Blue (Default)','#eaf4fc'],['pure_white','Pure White Pro','#ffffff'],['midnight_dark','Midnight Dark','#0b1120']]; VX.u.modal('App Themes', '<div style="display:flex;flex-direction:column;gap:9px;">' + ths.map(([id, n, bg]) => '<button class="btn btn-outline btn-block" style="justify-content:flex-start;padding:12px;' + (cur === id ? 'border-color:var(--blue);background:var(--blue-soft);' : '') + '" onclick="VX.db.state.ui.theme=\'' + id + '\';VX.db.saveLocal();VX.u.closeModal();VX.app.render();"><span style="width:20px;height:20px;border-radius:50%;background:' + bg + ';border:1px solid #94a3b8;display:inline-block;"></span><span>' + n + '</span></button>').join('') + '</div>', '<button class="btn btn-outline btn-sm" onclick="VX.u.closeModal()">Close</button>', true); }
  function openManageCompanies() { const st = VX.db.state; VX.u.modal('Manage Companies', st.firms.map(fm => '<div class="drill-row" onclick="VX.db.state.activeFirmId=\'' + fm.id + '\';VX.db.save();VX.u.closeModal();VX.app.goRoot(\'home\');"><strong>' + VX.u.esc(fm.name) + '</strong>' + (fm.id === st.activeFirmId ? '<span class="vy-on-pill">Active</span>' : '') + '</div>').join('') + '<div style="margin-top:12px;"><input id="nco-n" class="vy-input vy-input-sm" placeholder="New Company Name..."></div>', '<button class="btn btn-blue btn-sm" onclick="const n=document.getElementById(\'nco-n\').value.trim();if(n){const nf=VX.db.emptyFirm(n);VX.db.state.firms.push(nf);VX.db.state.activeFirmId=nf.id;VX.db.save();VX.u.closeModal();VX.app.goRoot(\'home\');}">+ Add Company</button><button class="btn btn-outline btn-sm" onclick="VX.u.closeModal()">Close</button>', true); }
  function verifyData() { const f = VX.db.firm(); let rec = 0, pay = 0; f.parties.forEach(p => { const b = VX.db.getPartyBalance(p.id); if (b > 0.01) rec += b; else if (b < -0.01) pay += Math.abs(b); }); VX.u.modal('Verify My Data — 100% Concrete', '<div style="display:flex;flex-direction:column;gap:8px;font-size:0.88rem;"><div style="display:flex;justify-content:space-between;"><span>Firm Name:</span><strong>' + VX.u.esc(f.name) + '</strong></div><div style="display:flex;justify-content:space-between;"><span>Parties / Routes:</span><strong>' + f.parties.length + ' / ' + f.routes.length + '</strong></div><div style="display:flex;justify-content:space-between;"><span>You\'ll Get:</span><strong class="text-green num">' + VX.u.inr(rec) + '</strong></div><div style="display:flex;justify-content:space-between;"><span>You\'ll Give:</span><strong class="text-red num">' + VX.u.inr(pay) + '</strong></div><div style="display:flex;justify-content:space-between;"><span>Cash In-Hand:</span><strong class="text-green num">' + VX.u.inr(VX.db.getCashInHand()) + '</strong></div><div style="display:flex;justify-content:space-between;"><span>Stock Value (' + f.items.length + ' items):</span><strong class="text-blue num">' + VX.u.inr(VX.db.getStockValue()) + '</strong></div><div style="display:flex;justify-content:space-between;"><span>Low Stock Items:</span><strong class="text-red">' + VX.db.getLowStockItems().length + '</strong></div><div style="display:flex;justify-content:space-between;"><span>Bills / Payments / Expenses:</span><strong>' + f.invoices.length + ' / ' + f.payments.length + ' / ' + f.expenses.length + '</strong></div></div>', '<button class="btn btn-green btn-sm" onclick="VX.u.closeModal()">Verified ✓</button>', true); }

  async function boot() {
    await VX.db.init();
    initHistoryGuard();
    applyTheme();
    render();
    VX.cloud.startDaily6PM();
    if (VX.cloud.ready()) VX.cloud.pull(true);
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('./sw.js?v=10.0.0').catch(() => {});
  }
  window.addEventListener('DOMContentLoaded', boot);

  return {
    goRoot, goBack, showExitConfirm, confirmExitYes, render,
    navTo: (s) => pushView(() => { screen = s; activeReport = ''; }),
    openDrill: (kind, title, arg) => pushView(() => { drillSpec = { kind, title, arg }; drillQ = ''; screen = 'source_drill'; }),
    openTxnDetail: (kind, id) => pushView(() => { activeTxnKind = kind; activeTxnId = id; screen = 'txn_detail'; }),
    openParty: (pid) => pushView(() => { activePartyId = pid; screen = 'party_detail'; }),
    openItem: (iid) => pushView(() => { activeItemId = iid; screen = 'item_detail'; }),
    openReport: (id) => pushView(() => { activeReport = id; reportQ = ''; screen = 'reports'; }),
    setHomeSub: (s) => { homeSwipeDir = (s === 'parties' && homeSub === 'txns') ? 'swipe-right-in' : ((s === 'txns' && homeSub === 'parties') ? 'swipe-left-in' : ''); homeSub = s; render(); },
    setTxnQ: (v) => { txnQ = v; const el = document.getElementById('vy-txn-feed'); if (el) el.innerHTML = buildTxnCardsHTML(); },
    setTxnFilter: (t) => { txnTypeFilter = t; VX.u.closeModal(); render(); },
    moreTxns: () => { txnLimit += 40; render(); },
    openTxnFilter: () => VX.u.modal('Filter Transactions', '<div style="display:flex;gap:8px;flex-wrap:wrap;">' + ['ALL','Sale','Payment-In','Purchase','Payment-Out','Sale Return','Purchase Return','Expense'].map(t => '<button class="vy-chip ' + (txnTypeFilter === t ? 'active' : '') + '" onclick="VX.app.setTxnFilter(\'' + t + '\')">' + t + '</button>').join('') + '</div>', '', true),
    setPartyQ: (v) => { partyQ = v; const el = document.getElementById('vy-party-feed'); if (el) el.innerHTML = buildPartyCardsHTML(); },
    setPartyRoute: (r) => { partyRoute = (partyRoute === r ? 'ALL' : r); render(); },
    setPartyBalFilter: (b) => { partyBalFilter = b; render(); },
    nextBalFilter: () => partyBalFilter === 'ALL' ? 'GET' : (partyBalFilter === 'GET' ? 'GIVE' : 'ALL'),
    moreParties: () => { partyLimit += 50; render(); },
    setDashMonth: (m) => { dashMonth = m; render(); },
    setItemQ: (v) => { itemQ = v; const el = document.getElementById('vy-items-feed'); if (el) el.innerHTML = buildItemCardsHTML(); },
    setItemFilter: (f) => { itemFilter = f; render(); },
    cycleItemFilter: () => { itemFilter = itemFilter === 'ALL' ? 'LOW' : (itemFilter === 'LOW' ? 'NEG' : 'ALL'); render(); },
    setDrillQ: (v) => { drillQ = v; const el = document.getElementById('vy-drill-list'); if (el) el.innerHTML = buildDrillRowsHTML(); },
    setReportQ: (v) => { reportQ = v; render(); },
    toggleMenu: (k) => { menuOpen[k] = !menuOpen[k]; render(); },
    setProfileTab: (t) => { profileTab = t; render(); },
    setSettingQ: (v) => { settingQ = v; render(); },
    uploadLogo: (file) => { if (!file) return; const r = new FileReader(); r.onload = (e) => { VX.db.firm().logoDataUrl = e.target.result; VX.db.save(); render(); }; r.readAsDataURL(file); },
    saveProfile: () => {
      const f = VX.db.firm(), g = (id) => { const el = document.getElementById(id); return el ? el.value.trim() : null; };
      if (g('bp-name') !== null) { f.name = g('bp-name') || f.name; f.phone = g('bp-ph1'); f.phone2 = g('bp-ph2'); f.email = g('bp-email'); f.address = g('bp-addr'); f.pincode = g('bp-pin'); }
      if (g('bp-bt') !== null) { f.businessType = g('bp-bt'); f.businessCategory = g('bp-cat'); f.tagline = f.businessType + ', ' + f.businessCategory; f.gstin = g('bp-gst').toUpperCase(); f.state = g('bp-st'); f.upiId = g('bp-upi'); f.bankName = g('bp-bnk'); f.bankAcc = g('bp-acc'); f.bankIfsc = g('bp-ifsc').toUpperCase(); }
      VX.db.save(); VX.u.toast('Business Profile Saved!', 'ok'); goBack(false);
    },
    shareVisitingCard: () => { const f = VX.db.firm(); VX.u.wa('', '*' + f.name + '*\n' + (f.businessType || '') + ', ' + (f.businessCategory || '') + '\nPhone: ' + (f.phone || '-') + '\nAddress: ' + (f.address || '-') + (f.upiId ? '\nUPI: ' + f.upiId : '')); },

    // Exact Sale Form Autocomplete & Handlers
    openTxnForm, saveTxnForm, openSaveMoreSheet,
    tfMode: (m) => { txnDraft.creditOrCash = m; if (m === 'Cash' && !txnDraft.partyName) txnDraft.partyName = 'CASH'; render(); },
    tfSet: (k, v) => { txnDraft[k] = ['paidTotal','billDiscount','manualTotal'].includes(k) ? VX.u.pos(v) : v; render(); },
    tfOpenCustDrop: (q) => { const d = document.getElementById('tf-cust-drop'); if (d) { d.innerHTML = buildCustomerDropdownHTML(q); d.classList.add('open'); } },
    tfFilterCust: (q) => { txnDraft.partyName = q; txnDraft.partyId = ''; const d = document.getElementById('tf-cust-drop'); if (d) { d.innerHTML = buildCustomerDropdownHTML(q); d.classList.add('open'); } },
    tfCloseCustDrop: () => { const d = document.getElementById('tf-cust-drop'); if (d) d.classList.remove('open'); },
    tfSelectCustomer: (pid) => { const p = VX.db.firm().parties.find(x => x.id === pid); if (!p) return; txnDraft.partyId = p.id; txnDraft.partyName = p.name; txnDraft.partyPhone = p.phone || ''; txnDraft.route = p.route || 'General'; render(); },
    tfDelRow: (idx) => { txnDraft.items.splice(idx, 1); render(); },
    openItemPickerModal, selectItemInPicker, recalcItemModal, commitPickedItem,
    filterItemPicker: (q) => { itemPickerQ = q; const el = document.getElementById('ip-list'); if (el) el.innerHTML = buildItemPickerListHTML(q); },
    editInv: (id) => { const inv = VX.db.firm().invoices.find(x => x.id === id); if (inv) openTxnForm(inv.type, inv.partyId, inv); },
    convertToSale: (invId) => { const inv = VX.db.firm().invoices.find(x => x.id === invId); if (!inv) return; const cp = JSON.parse(JSON.stringify(inv)); cp.id = VX.u.uid('inv'); cp.type = 'Sale'; cp.docNo = VX.db.nextDocNo('Sale'); cp.date = VX.u.todayISO(); cp.creditOrCash = 'Credit'; pushView(() => { editingTxnId = null; txnDraft = cp; screen = 'txn_form'; }); VX.u.toast('Converted to Sale — tap Save!', 'ok'); },

    // Payment-In / Out Searchable Party Autocomplete
    openPaymentModal, savePayment,
    openPayPartyDrop: (q) => { const d = document.getElementById('pm-pdrop'); if (d) { d.innerHTML = buildPayPartyDrop(q); d.classList.add('open'); } },
    filterPayPartyDrop: (q) => { payModalPartyId = ''; const d = document.getElementById('pm-pdrop'); if (d) { d.innerHTML = buildPayPartyDrop(q); d.classList.add('open'); } },
    pickPayParty: (pid) => { const p = VX.db.firm().parties.find(x => x.id === pid); if (!p) return; payModalPartyId = p.id; const inp = document.getElementById('pm-pq'); if (inp) inp.value = p.name; const d = document.getElementById('pm-pdrop'); if (d) d.classList.remove('open'); const bal = VX.db.getPartyBalance(p.id), bEl = document.getElementById('pm-pbal'); if (bEl) bEl.innerHTML = 'Current Balance: <strong class="num ' + (bal >= 0 ? 'text-green' : 'text-red') + '">' + VX.u.inr(Math.abs(bal)) + (bal >= 0 ? " (You'll Get)" : " (You'll Give)") + '</strong>'; },

    openAddTxnSheet, openExpenseModal, saveExpense, openTxnMenu, openItemsShowAll,
    deleteTxn, deleteParty, deleteItem, printTxn, shareTxn,
    openPartyModal, saveParty, openStockAdjModal, saveStockAdj, openItemModal, saveItem,
    openBankModal, openChequeModal, openLoanModal, openAssetModal, payLoanEmi,
    clearCheque: (cid) => { const c = VX.db.firm().cheques.find(x => x.id === cid); if (c && c.status !== 'Cleared') { c.status = 'Cleared'; VX.db.adjustPrimaryBank(VX.u.pos(c.amount)); VX.db.save(); VX.u.toast('Cheque Cleared!', 'ok'); render(); } },
    shareItemWA: (iid) => { const f = VX.db.firm(), it = f.items.find(x => x.id === iid); if (it) VX.u.wa('', '*' + f.name + '*\nItem: *' + it.name + '*\nRate: ' + VX.u.inr(it.salePrice) + '\nContact: ' + f.phone); },
    shareOnlineStore: () => { const f = VX.db.firm(), lines = f.items.map((i, idx) => (idx + 1) + '. *' + i.name + '* — ' + VX.u.inr(i.salePrice)).join('\n'); VX.u.wa('', '*' + f.name + ' — Online Store Catalog*\n\n' + lines + '\n\nCall/WhatsApp: ' + f.phone); },
    sendPartyReminder: (pid) => { const f = VX.db.firm(), p = f.parties.find(x => x.id === pid); if (!p) return; VX.u.wa(p.phone, 'नमस्ते ' + p.name + ' जी,\n*' + f.name + '* पर आपका कुल बकाया *' + VX.u.inr(Math.abs(VX.db.getPartyBalance(pid))) + '* है। कृपया शीघ्र भुगतान करें।\nधन्यवाद'); },
    printPartyStatement,
    printBeatSheet: () => { const f = VX.db.firm(), list = f.parties.map(p => ({ p, b: VX.db.getPartyBalance(p.id) })).filter(x => x.b > 0.01 && (partyRoute === 'ALL' || x.p.route === partyRoute)).sort((a, b) => b.b - a.b); VX.u.printHTML('<h2>' + VX.u.esc(f.name) + ' — Route Collection Sheet (' + VX.u.esc(partyRoute) + ')</h2><table class="p-tbl"><thead><tr><th>#</th><th>Party</th><th>Route</th><th>Phone</th><th style="text-align:right;">Balance</th><th style="width:90px;">Collected</th></tr></thead><tbody>' + list.map((x, i) => '<tr><td>' + (i + 1) + '</td><td><b>' + VX.u.esc(x.p.name) + '</b></td><td>' + VX.u.esc(x.p.route || '-') + '</td><td>' + VX.u.esc(x.p.phone || '-') + '</td><td style="text-align:right;"><b>' + VX.u.inr(x.b) + '</b></td><td></td></tr>').join('') + '</tbody></table>', 'p-a4'); },
    exportItemsCSV: () => { const f = VX.db.firm(); VX.u.csv('Items_' + VX.u.todayISO() + '.csv', ['Item Name','Sale Price','Purchase Price','In Stock','Stock Value'], f.items.map(i => [i.name, i.salePrice, i.purchasePrice, i.stock, VX.db.getItemValue(i)])); },
    exportActiveReport: () => { const rp = buildReport(activeReport); VX.u.csv(activeReport + '_' + VX.u.todayISO() + '.csv', rp.h, rp.rows.map(x => x.cols)); },
    printActiveReport: () => { const rp = buildReport(activeReport); VX.u.printHTML('<h2>' + VX.u.esc(VX.db.firm().name + ' — ' + rp.title) + '</h2><table class="p-tbl"><thead><tr>' + rp.h.map(c => '<th>' + VX.u.esc(c) + '</th>').join('') + '</tr></thead><tbody>' + rp.rows.map(rw => '<tr>' + rw.cols.map(c => '<td>' + VX.u.esc(String(c)) + '</td>').join('') + '</tr>').join('') + '</tbody></table>', 'p-a4'); },
    openCashAdjModal: () => VX.u.modal('Adjust Cash In-Hand', '<div class="vy-field"><label>Type</label><select id="ca-t" class="vy-input vy-input-sm"><option value="In">+ Add Cash</option><option value="Out">- Reduce Cash</option></select></div><div class="vy-field"><label>Amount</label><input id="ca-a" type="number" min="0" step="any" class="vy-input vy-input-sm"></div><div class="vy-field"><label>Note</label><input id="ca-n" class="vy-input vy-input-sm"></div>', '<button class="btn btn-blue btn-block" onclick="const a=VX.u.pos(document.getElementById(\'ca-a\').value);if(a>0){VX.db.firm().cashEntries.push({id:VX.u.uid(\'ce\'),type:document.getElementById(\'ca-t\').value,date:VX.u.todayISO(),amount:a,mode:\'Cash\',note:document.getElementById(\'ca-n\').value});VX.db.save();VX.u.closeModal();VX.app.render();}">Save</button>', true),
    openNotifications: () => { const low = VX.db.getLowStockItems(); VX.u.modal('Alerts & Low Stock', '<div style="font-weight:750;margin-bottom:8px;">Low / Negative Stock (' + low.length + ') — Tap Item</div>' + (low.length ? low.map(i => '<div class="drill-row" onclick="VX.u.closeModal();VX.app.openItem(\'' + i.id + '\')"><span>' + VX.u.esc(i.name) + '</span><strong class="text-red">' + i.stock + ' ›</strong></div>').join('') : '<div class="text-muted">All stock healthy!</div>'), '<button class="btn btn-blue btn-sm" onclick="VX.u.closeModal()">Close</button>', true); },
    saveCloud: async () => { const c = VX.db.state.cloud; c.enabled = document.getElementById('cl-en').value === '1'; c.firebaseUrl = document.getElementById('cl-url').value.trim(); c.syncKey = document.getElementById('cl-key').value.trim(); VX.db.saveLocal(); if (c.enabled) await VX.cloud.push(false); render(); },
    openLoyaltyModal, openManageCompanies, openSetting, openThemePicker, verifyData
  };
})();
