import React from 'react';

const I = {
  home:'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  list:'M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01',
  pie:'M21 12A9 9 0 1 1 12 3v9zM15 3.5A9 9 0 0 1 20.5 9H15z',
  wallet:'M3 7a2 2 0 0 1 2-2h13v4M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2zM16 14.5h.01',
  plus:'M12 5v14M5 12h14',
  eye:'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  eyeoff:'M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6C3.8 8.4 2 12 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2',
  search:'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5',
  up:'M7 17 17 7M8 7h9v9', down:'M17 7 7 17M16 17H7V8',
  close:'M6 6l12 12M18 6 6 18', back:'M15 5l-7 7 7 7', check:'M5 12.5l4.5 4.5L19 7.5', chev:'M9 6l6 6-6 6',
  tag:'M3 12V4h8l10 10-8 8zM7.5 7.5h.01',
  trend:'M4 19h16M6 15l4-4 3 3 5-6M14 8h4v4',
  card:'M3 6h18v12H3zM3 10h18M7 15h4',
  bulb:'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z',
  alert:'M12 9v4M12 17h.01M10.3 3.9 2 18a2 2 0 0 0 1.7 3h16.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',
  cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
  logout:'M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 16l4-4-4-4M14 12H4',
  download:'M12 3v12M7 10l5 5 5-5M4 20h16',
  bell:'M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0',
  edit:'M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4',
  repeat:'M17 2l3 3-3 3M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3M20 13v2a4 4 0 0 1-4 4H4',
  imp:'M12 3v11M7.5 9.5 12 14l4.5-4.5M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4',
  cart:'M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2M10 21h.01M18 21h.01',
  food:'M4 3v8a3 3 0 0 0 3 3v7M7 3v6M10 3v8a3 3 0 0 1-3 3M18 21V3c-2 1-3 4-3 8h3',
  car:'M3 13l2-6h14l2 6v4H3zM5 17v2M19 17v2M7 14h.01M17 14h.01',
  fun:'M6 4h12l-1 7a5 5 0 0 1-10 0zM12 16v5M8 21h8',
  health:'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',
  subs:'M3 5h18v14H3zM10 9l5 3-5 3z',
  shop:'M6 7h12l1 13H5zM9 7a3 3 0 0 1 6 0',
  salary:'M3 7h18v10H3zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM6 10v4M18 10v4',
  free:'M4 7h16v12H4zM9 7V5h6v2M4 12h16',
  bank:'M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18',
  stocks:'M4 20V12M10 20V5M16 20v-6M2 20h20',
  crypto:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 8h3.5a2 2 0 0 1 0 4H9.5zm0 4h4a2 2 0 0 1 0 4h-4zM9.5 8v8M11.5 6.5V8M11.5 16v1.5',
  transfer:'M7 7h13l-4-4M17 17H4l4 4',
  filter:'M4 6h16M7 12h10M10 18h4'
};

/* ---------- datas: d = dias antes de hoje (negativo = futuro) ---------- */
const NOW = new Date();
const BASE_UTC = Date.UTC(NOW.getFullYear(), NOW.getMonth(), NOW.getDate());
const BASEKEY = NOW.getFullYear() * 12 + NOW.getMonth();
const MES = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const MESF = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const ymd = (d) => { const x = new Date(BASE_UTC - d * 864e5); return { y:x.getUTCFullYear(), m:x.getUTCMonth(), day:x.getUTCDate() }; };
const dOf = (y, m, day) => Math.round((BASE_UTC - Date.UTC(y, m, day)) / 864e5);
const mkey = (d) => { const t = ymd(d); return t.y * 12 + t.m; };
const dim = (y, m) => new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
const addMonths = (d, i) => { const t = ymd(d); const k = t.y * 12 + t.m + i; const y = Math.floor(k / 12), m = k % 12; return dOf(y, m, Math.min(t.day, dim(y, m))); };
const DL = (d) => { if (d === 0) return 'Hoje'; if (d === 1) return 'Ontem'; if (d === -1) return 'Amanhã'; const t = ymd(d); return t.day + ' de ' + MES[t.m] + (t.y !== NOW.getFullYear() ? ' ' + t.y : ''); };
const keyLabel = (k, long) => { const y = Math.floor(k / 12), m = k % 12; return long ? MESF[m] + ' ' + y : MES[m].charAt(0).toUpperCase() + MES[m].slice(1) + ' ' + y; };
const money = (str) => parseFloat(String(str || '0').replace(/\./g, '').replace(',', '.')) || 0;
const fmtIn = (v) => v.toFixed(2).replace('.', ',');
const F = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

/* ---------- cartão: ciclo da fatura (fatura K = mês em que ela FECHA) ---------- */
const kYM = (K) => [Math.floor(K / 12), K % 12];
const closeD = (c, K) => { const [y, m] = kYM(K); return dOf(y, m, Math.min(c.close, dim(y, m))); };
const dueD = (c, K) => { const [y, m] = kYM(c.due > c.close ? K : K + 1); return dOf(y, m, Math.min(c.due, dim(y, m))); };
const billKeyOf = (d, c) => { const t = ymd(d); const k = t.y * 12 + t.m; return t.day <= Math.min(c.close, dim(t.y, t.m)) ? k : k + 1; };
const billInfo = (c, K, tx) => {
  const items = tx.filter((t) => t.acc === c.id && (t.type === 'expense' || t.type === 'income') && billKeyOf(t.d, c) === K);
  const total = items.reduce((a, t) => a + (t.type === 'income' ? -t.amt : t.amt), 0);
  const paid = tx.filter((t) => t.type === 'billpay' && t.to === c.id && t.bk === K).reduce((a, t) => a + t.amt, 0);
  const cd = closeD(c, K), dd = dueD(c, K);
  return { K, items:items.length, total, paid, rem:Math.max(0, total - paid), closed:cd > 0, closeDay:ymd(cd), dueDay:ymd(dd), dueIn:-dd };
};
const LOGO_BASE = import.meta.env.BASE_URL + 'logos/';
const LOGOS = {
  nubank:{ bg:'#820AD1', img:LOGO_BASE + 'nubank-w.png' }, xp:{ bg:'#000000', img:LOGO_BASE + 'xp-w.png' },
  inter:{ bg:'#FF7A00', img:LOGO_BASE + 'inter-w.png' }, sofisa:{ bg:'#FFFFFF', img:LOGO_BASE + 'sofisa.png' },
  c6:{ bg:'#1A1A1A', img:LOGO_BASE + 'c6-w.png' }
};
const isInv = (a) => a.kind === 'Investimentos';
// reconhece o banco pelo nome para mostrar a logo
const bankOf = (name) => { const u = String(name).toLowerCase(); return /nubank|^nu\b/.test(u) ? 'nubank' : /\bxp\b/.test(u) ? 'xp' : /inter\b/.test(u) ? 'inter' : /sofisa/.test(u) ? 'sofisa' : /\bc6\b/.test(u) ? 'c6' : undefined; };

/* ---------- importação ---------- */
const KW = { mercado:['PAO DE ACUCAR','CARREFOUR','ATACADAO','ASSAI','MERCADO','EXTRA','SUPER'], alim:['IFOOD','RESTAURANTE','RAPPI','BURGER','PADARIA','LANCH','PIZZ','CAFE'],
  transp:['UBER','99 ','99APP','POSTO','SHELL','IPIRANGA','COMBUST','ESTACION','PEDAGIO','SEM PARAR'], saude:['DROGA','FARMA','RAIA','PANVEL','CLINICA','LABORAT'],
  assin:['NETFLIX','SPOTIFY','PRIME','DISNEY','YOUTUBE','APPLE.COM','GOOGLE','HBO','MAX'], compras:['AMAZON','MERCADOLIVRE','MERCADO LIVRE','SHOPEE','MAGALU','SHEIN','RENNER'],
  lazer:['CINEMA','INGRESSO','BAR ','SHOW','STEAM'], moradia:['ALUGUEL','CONDOMINIO','ENEL','COPEL','SABESP','LUZ','AGUA','INTERNET','VIVO','CLARO','TIM'],
  salario:['SALARIO','FOLHA','PAGTO SAL'], rend:['RENDIMENTO','JUROS','DIVIDENDO'] };
const guessCat = (desc, type, cats) => {
  const u = desc.toUpperCase(), has = (id) => cats.some((c) => c.id === id && c.type === type);
  for (const k in KW) { const isInc = k === 'salario' || k === 'rend'; if ((type === 'income') === isInc && KW[k].some((w) => u.includes(w)) && has(k)) return k; }
  const f = (type === 'income' && cats.find((c) => c.id === 'freela')) || cats.find((c) => c.type === type && c.id !== 'salario') || cats.find((c) => c.type === type); return f ? f.id : null;
};
const pretty = (t) => t.replace(/\s+/g, ' ').trim().toLowerCase().replace(/(^|\s|\*|-)([a-zà-ú])/g, (m, a, b) => a + b.toUpperCase());
const parseOFX = (txt) => txt.split(/<STMTTRN>/i).slice(1).map((p) => {
  const g = (t) => { const m = p.match(new RegExp('<' + t + '>([^<\\r\\n]*)', 'i')); return m ? m[1].trim() : ''; };
  const ds = g('DTPOSTED');
  return { desc: pretty(g('MEMO') || g('NAME') || 'Transação'), amt: parseFloat(g('TRNAMT').replace(',', '.')), d: dOf(+ds.slice(0, 4), +ds.slice(4, 6) - 1, +ds.slice(6, 8)) };
}).filter((x) => !isNaN(x.amt) && x.amt !== 0 && !isNaN(x.d));
const DEMO = [['PAO DE ACUCAR 1234',-342.18,0],['IFOOD *RESTAURANTE',-48.9,0],['PAGAMENTO FATURA NUBANK',-2145.9,1],['UBER *TRIP',-27.4,2],['PIX RECEBIDO - JOAO SILVA',350,2],
  ['DROGASIL 0451',-64.3,3],['POSTO SHELL',-210,5],['TRANSF RECEBIDA ITAU MESMA TITULARIDADE',1000,6],['AMAZON MARKETPLACE',-159.9,6],['CARREFOUR',-298.7,17]]
  .map((x) => ({ desc: pretty(x[0]), amt: x[1], d: x[2] }));

/* ---------- dados de exemplo ---------- */
const CATS = [
  { id:'mercado', name:'Mercado', type:'expense', icon:I.cart, color:'#5B4CF5', budget:1400 },
  { id:'alim', name:'Alimentação', type:'expense', icon:I.food, color:'#E2702A', budget:600 },
  { id:'transp', name:'Transporte', type:'expense', icon:I.car, color:'#1F7AE0', budget:450 },
  { id:'moradia', name:'Moradia', type:'expense', icon:I.home, color:'#2A2B31', budget:3600 },
  { id:'lazer', name:'Lazer', type:'expense', icon:I.fun, color:'#C93A8B', budget:300 },
  { id:'saude', name:'Saúde', type:'expense', icon:I.health, color:'#D13438', budget:300 },
  { id:'assin', name:'Assinaturas', type:'expense', icon:I.subs, color:'#7A5AF8', budget:120 },
  { id:'compras', name:'Compras', type:'expense', icon:I.shop, color:'#0E8074', budget:900 },
  { id:'salario', name:'Salário', type:'income', icon:I.salary, color:'#1A7F4B' },
  { id:'freela', name:'Freelance', type:'income', icon:I.free, color:'#3E7E2F' },
  { id:'rend', name:'Rendimentos', type:'income', icon:I.trend, color:'#0E8074' },
  { id:'rf', name:'Renda fixa', type:'invest', icon:I.bank, color:'#5B4CF5' },
  { id:'acoes', name:'Ações', type:'invest', icon:I.stocks, color:'#1F7AE0' },
  { id:'cripto', name:'Cripto', type:'invest', icon:I.crypto, color:'#E2702A' }
];
const HIST = {};
const BANKS = [
  { k:'nubank', name:'Nubank', short:'nu', color:'#820AD1' }, { k:'inter', name:'Inter', short:'inter', color:'#FF7A00' },
  { k:'c6', name:'C6 Bank', short:'c6', color:'#1A1A1A' }, { k:'sofisa', name:'Sofisa Direto', short:'sof', color:'#00A992', inv:true },
  { k:'xp', name:'XP Investimentos', short:'XP', color:'#000000', inv:true }, { k:'itau', name:'Itaú', short:'itaú', color:'#EC7000' },
  { k:'bradesco', name:'Bradesco', short:'brad', color:'#CC092F' }, { k:'bb', name:'Banco do Brasil', short:'bb', color:'#24519E' },
  { k:'caixa', name:'Caixa', short:'caixa', color:'#005CA9' }, { k:'santander', name:'Santander', short:'sant', color:'#C40000' }
];

const DCLogic = React.Component;

export class Component extends DCLogic {
  constructor(...a) {
    super(...a);
    this.state = {
      tab:'home', prev:'home', vm:BASEKEY, sheet:false, type:'expense', cents:'', cat:'mercado', acc:'nucc', day:0, desc:'', descF:false,
      last:{ expense:['mercado','nucc'], income:['salario','inter'], invest:['rf','inter'], transfer:[null,'inter'] }, to:'nu', invTo:'xp',
      tx:[], accs:[], cards:[], cats:[], hide:false, filter:'all', fAcc:'all', fCat:'all', q:'', toast:'',
      editId:null, bp:null, resumeSheet:false, imp:null, impAcc:'nu', impFilter:'all', cal:false, calTarget:'tx', calM:BASEKEY,
      parcSheet:false, pDesc:'', pCat:'compras', pCard:'nucc', pN:10, pVal:'', pDay:0,
      accForm:null, afName:'', afKind:'Conta corrente', afBal:'', afColor:'#820AD1', logoutAsk:false, loggedOut:false,
      cardForm:null, cfName:'', cfColor:'#4B0A7A', cfLimit:'', cfClose:'3', cfDue:'10', cfRemindD:3, paySheet:null, payK:null, payAcc:'inter', payVal:'',
      edit:null, editName:'', editBud:'', catType:'expense', newCat:'', newColor:'#5B4CF5',
      ob:0, obBanks:[], obBal:{}, obCards:{}, obCats:CATS.map((c) => c.id)
    };
  }
  flash(msg) {
    clearTimeout(this._t);
    this.setState({ toast: msg });
    this._t = setTimeout(() => this.setState({ toast: '' }), 2200);
  }
  open(type) {
    const l = this.state.last[type];
    this.setState({ sheet:true, cal:false, editId:null, descF:false, type, cat:l[0], acc:l[1], cents:'', desc:'', day:0 });
  }
  openEdit(t) {
    if (t.type === 'billpay') { this.setState({ bp:t.id }); return; }
    const l = this.state.last[t.type];
    this.setState({ sheet:true, cal:false, descF:false, editId:t.id, type:t.type, cat:t.cat || l[0], acc:t.acc, to:t.type === 'transfer' ? t.to : this.state.to, invTo:t.type === 'invest' ? (t.to || 'xp') : this.state.invTo,
      cents:String(Math.round(t.amt * 100)), desc:t.desc, day:t.d });
  }
  /* aplica (k=1) ou desfaz (k=-1) o efeito de um lançamento nos saldos; futuros (d<0) ainda não afetam saldo */
  effect(accs, cards, t, k) {
    if (t.d < 0) return [accs, cards];
    const a = t.amt * k, isCard = cards.some((c) => c.id === t.acc);
    if (t.type === 'transfer') return [accs.map((x) => (x.id === t.acc ? { ...x, bal:x.bal - a } : x.id === t.to ? { ...x, bal:x.bal + a } : x)), cards];
    if (t.type === 'billpay') return [accs.map((x) => (x.id === t.acc ? { ...x, bal:x.bal - a } : x)), cards];
    if (isCard) return [accs, cards];
    if (t.type === 'invest') return [accs.map((x) => (x.id === t.acc ? { ...x, bal:x.bal - a } : x.id === (t.to || 'xp') ? { ...x, bal:x.bal + a } : x)), cards];
    const sign = t.type === 'income' ? 1 : -1;
    return [accs.map((x) => (x.id === t.acc ? { ...x, bal:x.bal + sign * a } : x)), cards];
  }
  applyAll(list, k) {
    let accs = this.state.accs, cards = this.state.cards;
    list.forEach((t) => { [accs, cards] = this.effect(accs, cards, t, k); });
    return [accs, cards];
  }
  removeTx(id) {
    const s = this.state, t = s.tx.find((x) => x.id === id);
    if (!t) return;
    const [accs, cards] = this.applyAll([t], -1);
    this.setState({ tx:s.tx.filter((x) => x.id !== id), accs, cards, sheet:false, editId:null, bp:null });
    this.flash(t.type === 'billpay' ? 'Pagamento desfeito · fatura em aberto de novo' : 'Lançamento excluído');
  }
  cutSeries(t) {
    const s = this.state, key = t.pg ? 'pg' : 'rg';
    const gone = s.tx.filter((x) => x[key] === t[key] && x.d < t.d);
    const [accs, cards] = this.applyAll(gone, -1);
    this.setState({ tx:s.tx.filter((x) => !gone.includes(x)), accs, cards, sheet:false, editId:null });
    this.flash(gone.length ? (t.pg ? gone.length + ' parcelas futuras canceladas' : 'Repetição encerrada · ' + gone.length + ' meses removidos') : 'Não há lançamentos futuros nessa série');
  }
  save(again) {
    const s = this.state;
    const amt = parseInt(s.cents || '0', 10) / 100;
    if (!amt) { this.flash('Digite um valor'); return; }
    const tr = s.type === 'transfer';
    if (tr && s.acc === s.to) { this.flash('Escolha contas diferentes'); return; }
    const c = tr ? null : s.cats.find((x) => x.id === s.cat);
    const old = s.editId ? s.tx.find((x) => x.id === s.editId) : null;
    const base = { ...(old || {}), type:s.type, cat:tr ? null : s.cat, acc:s.acc, to:tr ? s.to : s.type === 'invest' ? s.invTo : undefined, amt, desc:s.desc.trim() || (tr ? 'Transferência' : c ? c.name : 'Lançamento'), d:s.day };
    let tx, news;
    if (old) { news = [base]; tx = s.tx.map((x) => (x.id === old.id ? base : x)); }
    else { news = [{ ...base, id:'t' + Date.now() }]; tx = [...news, ...s.tx]; }
    let [accs, cards] = old ? this.applyAll([old], -1) : [s.accs, s.cards];
    news.forEach((t) => { [accs, cards] = this.effect(accs, cards, t, 1); });
    const last = { ...s.last, [s.type]:[tr ? null : s.cat, s.acc] };
    this.setState({ tx, accs, cards, last, sheet:!old && again, editId:null, cents:'', desc:'', descF:false });
    this.flash(old ? 'Lançamento atualizado' : tr ? 'Transferência registrada' : again ? 'Salvo! Próximo lançamento' : 'Lançamento salvo');
  }
  saveParc() {
    const s = this.state, val = money(s.pVal);
    if (!val) { this.flash('Informe o valor da parcela'); return; }
    if (!s.cards.length) { this.flash('Cadastre um cartão no Perfil primeiro'); return; }
    const desc = s.pDesc.trim() || (s.cats.find((c) => c.id === s.pCat) || { name:'Compra' }).name;
    const pg = 'p' + Date.now();
    const news = Array.from({ length:s.pN }, (_, i) => ({ id:pg + '-' + (i + 1), type:'expense', cat:s.pCat, acc:s.pCard, amt:val, desc:desc + ' (' + (i + 1) + '/' + s.pN + ')', d:addMonths(s.pDay, i), pg, pi:i + 1, pn:s.pN }));
    const [accs, cards] = this.applyAll(news, 1);
    this.setState({ tx:[...news, ...s.tx], accs, cards, parcSheet:false, pDesc:'', pVal:'' });
    this.flash(s.pN + 'x de ' + F(val) + ' · uma parcela em cada fatura');
  }
  saveAcc() {
    const s = this.state, name = s.afName.trim();
    if (!name) { this.flash('Dê um nome à conta'); return; }
    const bal = money(s.afBal);
    const short = name.split(' ')[0].toLowerCase().slice(0, 4);
    const accs = s.accForm === 'new' ? [...s.accs, { id:'ac' + Date.now(), bank:bankOf(name), name, short, kind:s.afKind, bal, color:s.afColor }]
      : s.accs.map((a) => (a.id === s.accForm ? { ...a, bank:bankOf(name) || a.bank, name, short, kind:s.afKind, bal, color:s.afColor } : a));
    this.setState({ accs, accForm:null });
    this.flash(s.accForm === 'new' ? 'Conta cadastrada' : 'Conta atualizada');
  }
  saveCard() {
    const s = this.state, name = s.cfName.trim();
    if (!name) { this.flash('Dê um nome ao cartão'); return; }
    const data = { bank:bankOf(name) || (s.cards.find((c) => c.id === s.cardForm) || {}).bank, name, color:s.cfColor, limit:money(s.cfLimit), close:+s.cfClose, due:+s.cfDue, remind:s.cfRemindD, short:name.split(' ')[0].toLowerCase().slice(0, 5) };
    const cards = s.cardForm === 'new' ? [...s.cards, { id:'cc' + Date.now(), ...data }] : s.cards.map((c) => (c.id === s.cardForm ? { ...c, ...data } : c));
    this.setState({ cards, cardForm:null });
    this.flash(s.cardForm === 'new' ? 'Cartão cadastrado' : 'Cartão atualizado');
  }
  payBill(withTx) {
    const s = this.state, c = s.cards.find((x) => x.id === s.paySheet);
    if (!c) return;
    const b = billInfo(c, s.payK, s.tx);
    const v = withTx ? money(s.payVal) : b.rem;
    if (!v) { this.flash(withTx ? 'Informe o valor pago' : 'Essa fatura já está paga'); return; }
    const t = { id:'b' + Date.now(), type:'billpay', cat:null, acc:withTx ? s.payAcc : null, to:c.id, bk:s.payK, amt:v, desc:(withTx ? 'Pagamento fatura ' : 'Fatura paga por fora · ') + c.name.split(' ')[0], d:0 };
    const [accs, cards] = this.applyAll([t], 1);
    this.setState({ tx:[t, ...s.tx], accs, cards, paySheet:null });
    this.flash(v + 0.005 >= b.rem ? 'Fatura de ' + MES[s.payK % 12] + ' paga' : 'Pagamento parcial · restam ' + F(b.rem - v));
  }
  loadImport(rows) {
    const s = this.state, isCard = s.cards.some((c) => c.id === s.impAcc);
    const bankAccs = s.accs.filter((a) => !isInv(a) && a.id !== s.impAcc);
    const findBy = (list, u) => list.find((a) => u.includes(a.name.split(' ')[0].toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, '')));
    const imp = rows.map((r, i) => {
      const amt = Math.abs(r.amt), u = r.desc.toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
      let type = r.amt < 0 ? 'expense' : 'income', target = null;
      if (isCard) { if (r.amt > 0 && /PAGAMENTO|PGTO|PAG /.test(u)) type = 'ignore'; }
      else if (r.amt < 0 && /FATURA|PGTO CART|PAG CART|PAGAMENTO CART/.test(u)) { type = 'billpay'; target = (findBy(s.cards, u) || s.cards[0] || {}).id || null; }
      else if (/TRANSF|TED |DOC |MESMA TITULARIDADE|ENTRE CONTAS/.test(u)) { type = 'transfer'; target = (findBy(bankAccs, u) || bankAccs[0] || {}).id || null; }
      const same = (t) => Math.abs(t.amt - amt) < 0.005 && t.d >= 0;
      let m = s.tx.find((t) => same(t) && t.d === r.d), status = 'dup';
      if (!m) { m = s.tx.find((t) => same(t) && Math.abs(t.d - r.d) <= 3); status = m ? 'maybe' : 'new'; }
      if (type === 'ignore') status = 'ignore';
      return { key:i, desc:r.desc, amt, sign:r.amt < 0 ? -1 : 1, type, target, d:r.d, cat:guessCat(r.desc, type === 'income' ? 'income' : 'expense', s.cats), status,
        on:status === 'new', match:m && status !== 'ignore' ? m.desc + ' · ' + DL(m.d) + ' · ' + F(m.amt) : '' };
    });
    this.setState({ imp, impFilter:'all' });
  }
  confirmImport() {
    const s = this.state, sel = (s.imp || []).filter((x) => x.on && x.type !== 'ignore');
    if (!sel.length) { this.flash('Nenhum lançamento selecionado'); return; }
    const now = Date.now();
    const news = sel.map((x, i) => {
      const id = 'i' + now + '-' + i;
      if (x.type === 'transfer') return { id, type:'transfer', cat:null, acc:x.sign < 0 ? s.impAcc : x.target, to:x.sign < 0 ? x.target : s.impAcc, amt:x.amt, desc:x.desc, d:x.d };
      if (x.type === 'billpay') { const c = s.cards.find((k) => k.id === x.target); return { id, type:'billpay', cat:null, acc:s.impAcc, to:x.target, bk:c ? billKeyOf(x.d + 7, c) : null, amt:x.amt, desc:x.desc, d:x.d }; }
      return { id, type:x.type, cat:x.cat, acc:s.impAcc, amt:x.amt, desc:x.desc, d:x.d };
    });
    const [accs, cards] = this.applyAll(news, 1);
    this.setState({ tx:[...news, ...s.tx], accs, cards, imp:null, tab:'tx', filter:'all', fAcc:'all', fCat:'all' });
    this.flash(sel.length + (sel.length > 1 ? ' lançamentos importados' : ' lançamento importado'));
  }
  finishOnboarding() {
    const s = this.state;
    const banks = BANKS.filter((b) => s.obBanks.includes(b.k));
    let accs = [...banks.filter((b) => !b.inv).map((b) => ({ id:'a_' + b.k, bank:LOGOS[b.k] ? b.k : undefined, name:b.name, short:b.short, kind:'Conta corrente', bal:money(s.obBal[b.k]), color:b.color })),
      { id:'cart', name:'Carteira', short:'R$', kind:'Dinheiro', bal:money(s.obBal.cart), color:'#2A2B31' }];
    const invs = banks.filter((b) => b.inv).map((b, i) => ({ id:i === 0 ? 'xp' : 'i_' + b.k, bank:LOGOS[b.k] ? b.k : undefined, name:b.name, short:b.short, kind:'Investimentos', bal:money(s.obBal[b.k]), color:b.color }));
    accs = [...accs, ...(invs.length ? invs : [{ id:'xp', name:'Investimentos', short:'inv', kind:'Investimentos', bal:0, color:'#111214' }])];
    const cards = BANKS.filter((b) => s.obCards[b.k]).map((b) => { const o = s.obCards[b.k];
      return { id:'c_' + b.k, bank:LOGOS[b.k] ? b.k : undefined, name:b.name + ' crédito', short:b.short, limit:money(o.limit), due:+o.due, close:+o.close, remind:3, color:b.k === 'nubank' ? '#4B0A7A' : b.color }; });
    const cats = CATS.filter((c) => s.obCats.includes(c.id));
    const fc = (t) => (cats.find((c) => c.type === t) || { id:null }).id;
    const bankList = accs.filter((a) => !isInv(a));
    const a0 = bankList[0].id;
    this.setState({ ob:0, accs, cards, cats, tx:[], tab:'home', vm:BASEKEY, to:(bankList[1] || bankList[0]).id, invTo:'xp', impAcc:a0, payAcc:a0, pCard:cards[0] ? cards[0].id : null, pCat:fc('expense') || 'compras',
      last:{ expense:[fc('expense'), cards[0] ? cards[0].id : a0], income:[fc('income'), a0], invest:[fc('invest'), a0], transfer:[null, a0] }, fAcc:'all', fCat:'all', filter:'all' });
    this.flash('Tudo pronto! Toque no + para o primeiro lançamento');
  }
  renderVals() {
    const s = this.state, set = (o) => this.setState(o);
    const accent = this.props.accent ?? '#D4F466';
    const H = (v) => (s.hide ? 'R$ ••••' : F(v));
    const cat = (id) => s.cats.find((c) => c.id === id) || { name:'Sem categoria', color:'#5F6168', icon:I.tag };
    const all = [...s.accs, ...s.cards];
    const accN = (id) => (all.find((a) => a.id === id) || { name:'—' }).name;
    const go = (k) => () => set({ tab:k });
    const bankAccs = s.accs.filter((a) => !isInv(a)), invAccs = s.accs.filter(isInv);
    const logoOf = (a) => (a && a.bank && LOGOS[a.bank]) || null;
    const curBill = (c) => { for (let K = BASEKEY - 3; K <= BASEKEY + 1; K++) { const b = billInfo(c, K, s.tx); if (b.closed && b.rem > 0.005) return b; } return billInfo(c, billKeyOf(0, c), s.tx); };

    /* mês em foco */
    const vm = s.vm, mLbl = MES[vm % 12];
    const mtx = s.tx.filter((x) => mkey(x.d) === vm);
    const sumT = (list, t) => list.filter((x) => x.type === t).reduce((a, x) => a + x.amt, 0);
    const inc = sumT(mtx, 'income'), exp = sumT(mtx, 'expense'), inv = sumT(mtx, 'invest');
    const monthTot = (k) => { if (HIST[k] && !s.tx.some((x) => mkey(x.d) === k && !x.pg)) return HIST[k]; const l = s.tx.filter((x) => mkey(x.d) === k); return [sumT(l, 'income'), sumT(l, 'expense')]; };

    const tv = (t) => {
      const fut = t.d < 0 ? (t.pg ? ' · parcela futura' : ' · previsto') : '';
      if (t.type === 'transfer') return { ...t, color:'#1F6FD1', icon:I.transfer, sub:accN(t.acc) + ' → ' + accN(t.to) + fut, dayLabel:DL(t.d), amtStr:H(t.amt), amtColor:'#5F6168', edit:() => this.openEdit(t) };
      if (t.type === 'billpay') return { ...t, color:'#1A7F4B', icon:I.card, sub:(t.acc ? accN(t.acc) : 'Pago por fora') + ' → ' + accN(t.to) + (t.bk != null ? ' (fatura de ' + MES[t.bk % 12] + ')' : '') + fut, dayLabel:DL(t.d), amtStr:H(t.amt), amtColor:'#5F6168', edit:() => this.openEdit(t) };
      const c = cat(t.cat);
      return { ...t, color:c.color, icon:c.icon, sub:c.name + ' · ' + accN(t.acc) + (t.type === 'invest' ? ' → ' + accN(t.to || 'xp') : '') + fut, dayLabel:DL(t.d),
        amtStr:(t.type === 'expense' ? '− ' : t.type === 'income' ? '+ ' : '') + H(t.amt),
        amtColor:t.d < 0 ? '#8A8C93' : t.type === 'income' ? '#1A7F4B' : t.type === 'invest' ? '#5B4CF5' : '#111214', edit:() => this.openEdit(t) };
    };
    const contas = bankAccs.reduce((a, x) => a + x.bal, 0);
    const xp = invAccs.reduce((a, x) => a + x.bal, 0);
    const bills = s.cards.reduce((a, c) => a + curBill(c).rem, 0);

    /* orçamento */
    const expCats = s.cats.filter((c) => c.type === 'expense').map((c) => ({ ...c, spent:mtx.filter((t) => t.type === 'expense' && t.cat === c.id).reduce((a, t) => a + t.amt, 0) }));
    const budgets = expCats.filter((c) => c.budget).map((c) => {
      const p = (c.spent / c.budget) * 100;
      return { name:c.name, color:c.color, icon:c.icon, p, spentStr:H(c.spent), budStr:'de ' + H(c.budget), pct:Math.min(p, 100).toFixed(1),
        barColor:p > 100 ? '#D13438' : p > 85 ? '#E2702A' : c.color, note:p > 100 ? 'Passou ' + H(c.spent - c.budget) : 'Restam ' + H(c.budget - c.spent), noteColor:p > 100 ? '#D13438' : '#5F6168' };
    }).sort((a, b) => b.p - a.p);
    const budTot = expCats.reduce((a, c) => a + (c.budget || 0), 0);
    const budSp = expCats.filter((c) => c.budget).reduce((a, c) => a + c.spent, 0);

    /* rosca */
    const C = 2 * Math.PI * 52;
    const byCat = expCats.filter((c) => c.spent > 0).sort((a, b) => b.spent - a.spent);
    let off = 0;
    const segs = byCat.map((c) => { const len = (c.spent / exp) * C; const g = { color:c.color, dash:Math.max(len - 2, 0.1) + ' ' + C, off:-off }; off += len; return g; });
    const legend = byCat.slice(0, 6).map((c) => ({ name:c.name, color:c.color, pct:Math.round((c.spent / exp) * 100) + '%' }));

    /* 6 meses até o mês em foco */
    const mk = Array.from({ length:6 }, (_, i) => vm - 5 + i), tots = mk.map(monthTot);
    const mx = Math.max(...tots.flat(), 1);
    const months = mk.map((k, i) => ({ l:MES[k % 12].charAt(0).toUpperCase() + MES[k % 12].slice(1), hi:Math.round((tots[i][0] / mx) * 106), he:Math.round((tots[i][1] / mx) * 106),
      ci:i === 5 ? '#111214' : '#8E8F96', lc:i === 5 ? '#111214' : '#5F6168', fw:i === 5 ? 700 : 500 }));

    const sobra = inc - exp;
    const rate = inc ? Math.max(0, (sobra / inc) * 100) : 0;
    const over = budgets.filter((b) => b.p > 100).length;
    const top = byCat[0];
    const days = vm === BASEKEY ? ymd(0).day : dim(Math.floor(vm / 12), vm % 12);
    const insights = [
      top ? { icon:I.bulb, bg:'#EDEBFF', text:top.name + ' é sua maior despesa: ' + Math.round((top.spent / exp) * 100) + '% do que saiu no mês.' } : null,
      budTot ? { icon:I.alert, bg:over ? '#FFE3E1' : '#E3F5EA', text:over ? over + (over > 1 ? ' categorias passaram' : ' categoria passou') + ' do orçamento.' : 'Todas as categorias estão dentro do orçamento.' } : null,
      vm > BASEKEY ? { icon:I.cal, bg:'#FFF1D6', text:'Mês futuro: aparecem só as parcelas já lançadas no cartão (' + H(exp) + ').' }
        : exp ? { icon:I.cal, bg:'#FFF1D6', text:vm === BASEKEY ? 'Média de ' + H(exp / days) + ' por dia. Mantendo o ritmo, o mês fecha em ' + H((exp / days) * 30) + ' de despesas.' : 'Média de ' + H(exp / days) + ' por dia neste mês.' } : null
    ].filter(Boolean);

    /* lista de lançamentos */
    const q = s.q.trim().toLowerCase();
    const fl = mtx.filter((t) => (s.filter === 'all' || t.type === s.filter || (s.filter === 'transfer' && t.type === 'billpay'))
      && (s.fAcc === 'all' || t.acc === s.fAcc || t.to === s.fAcc) && (s.fCat === 'all' || t.cat === s.fCat)
      && (!q || t.desc.toLowerCase().includes(q) || cat(t.cat).name.toLowerCase().includes(q))).sort((a, b) => a.d - b.d);
    const gm = {}, groups = [];
    fl.forEach((t) => { if (!gm[t.d]) { gm[t.d] = { label:DL(t.d), items:[], net:0 }; groups.push(gm[t.d]); } gm[t.d].items.push(tv(t)); gm[t.d].net += t.type === 'income' ? t.amt : t.type === 'expense' || t.type === 'invest' ? -t.amt : 0; });
    groups.forEach((g) => { g.netStr = (g.net >= 0 ? '+ ' : '− ') + H(Math.abs(g.net)); });

    /* lançamento rápido */
    const accentBy = { expense:'#D13438', income:'#1A7F4B', invest:'#5B4CF5', transfer:'#1F6FD1' };
    const amount = parseInt(s.cents || '0', 10) / 100;
    const pickAccs = s.type === 'expense' ? [...s.cards, ...bankAccs] : s.type === 'income' ? s.accs : bankAccs;
    const press = (k) => () => { let c = s.cents; if (k === 'del') c = c.slice(0, -1); else if (c.length < 9) c = (c + k).replace(/^0+/, ''); set({ cents:c }); };
    const curAcc = all.find((a) => a.id === s.acc);
    const hint = s.type === 'transfer' ? accN(s.acc) + ' → ' + accN(s.to) + ' · não conta como despesa nem receita'
      : s.type === 'invest' ? 'Sai de ' + accN(s.acc) + ' → ' + accN(s.invTo)
      : curAcc && curAcc.limit !== undefined ? (() => { const K = billKeyOf(s.day, curAcc); return curAcc.name + ' · entra na fatura de ' + MES[K % 12] + ' (fecha dia ' + curAcc.close + ')'; })()
      : (s.type === 'income' ? 'Entra em ' : 'Sai de ') + accN(s.acc);
    const accBtn = (a, sel, pick) => { const card = a.limit !== undefined, lg = logoOf(a); return { hasLogo:!!lg, noLogo:!lg, logo:lg ? lg.img : '', lbg:lg ? lg.bg : a.color, bd:lg && lg.bg === '#FFFFFF' ? '1px solid #E4E2DA' : '0', name:card ? a.name + ' (crédito)' : a.name, short:a.short, color:lg ? lg.bg : a.color, isCard:card, isAcc:!card,
      w:card ? 64 : 46, h:card ? 42 : 46, r:card ? 8 : 14, ol:sel ? '2.5px solid #111214' : 'none', pick }; };
    const edT = s.editId ? s.tx.find((x) => x.id === s.editId) : null;
    const editSeries = edT && (edT.pg || edT.rg);
    const seriesLeft = editSeries ? s.tx.filter((x) => (edT.pg ? x.pg === edT.pg : x.rg === edT.rg) && x.d < edT.d).length : 0;

    /* calendário */
    const calY = Math.floor(s.calM / 12), calMo = s.calM % 12, first = new Date(Date.UTC(calY, calMo, 1)).getUTCDay();
    const target = s.calTarget === 'parc' ? s.pDay : s.day;
    const calCells = [...Array.from({ length:first }, () => ({ empty:true, isDay:false })),
      ...Array.from({ length:dim(calY, calMo) }, (_, i) => {
        const n = i + 1, d = dOf(calY, calMo, n), sel = target === d;
        return { empty:false, isDay:true, n, bg:sel ? '#111214' : 'transparent', fg:sel ? '#fff' : d < 0 ? '#B0B1B6' : '#111214',
          fw:d === 0 || sel ? 700 : 500, ol:d === 0 && !sel ? '1.5px solid #111214' : 'none',
          pick:() => { if (d < 0) { this.flash('Datas futuras só entram como parcelas'); return; } set(s.calTarget === 'parc' ? { pDay:d, cal:false } : { day:d, cal:false }); } };
      })];

    /* cartões */
    const billSt = (c, b) => {
      const dd = b.dueDay.day + ' de ' + MES[b.dueDay.m], cdl = b.closeDay.day + ' de ' + MES[b.closeDay.m];
      if (!b.closed) return { label:'Aberta · fecha ' + cdl, bg:'rgba(255,255,255,.16)', fg:'#fff', open:true };
      if (b.total <= 0.005) return { label:'Fechada · sem gastos', bg:'rgba(255,255,255,.16)', fg:'#fff', paid:true };
      if (b.rem <= 0.005) return { label:'✓ Fechada e paga', bg:'#E3F5EA', fg:'#1A7F4B', paid:true };
      const n = b.dueIn;
      if (n < 0) return { label:'Vencida há ' + -n + (n < -1 ? ' dias' : ' dia'), bg:'#FFE3E1', fg:'#B4232A', alert:true, n };
      if (n === 0) return { label:'Fechada · vence hoje', bg:'#FFE3E1', fg:'#B4232A', alert:c.remind >= 0, n };
      if (c.remind >= 0 && n <= c.remind) return { label:'Fechada · vence em ' + n + (n > 1 ? ' dias' : ' dia'), bg:'#FFF1D6', fg:'#8A5300', alert:true, n };
      return { label:'Fechada · vence ' + dd, bg:'rgba(255,255,255,.16)', fg:'#fff', n };
    };
    const openPay = (c, b) => set({ paySheet:c.id, payK:b.K, payVal:fmtIn(b.rem) });
    const cardUsed = (c) => s.tx.filter((t) => t.acc === c.id).reduce((a, t) => a + (t.type === 'expense' ? t.amt : t.type === 'income' ? -t.amt : 0), 0)
      - s.tx.filter((t) => t.type === 'billpay' && t.to === c.id).reduce((a, t) => a + t.amt, 0);
    const parcGroups = (cid) => {
      const g = {};
      s.tx.filter((t) => t.acc === cid && t.pg).forEach((t) => { (g[t.pg] = g[t.pg] || []).push(t); });
      return Object.values(g).map((l) => ({ desc:l[0].desc.replace(/\s*\(\d+\/\d+\)$/, ''), n:l[0].pn, cur:l.filter((t) => t.d >= 0).length, val:l[0].amt, fut:l.filter((t) => t.d < 0).reduce((a, t) => a + t.amt, 0) }))
        .filter((p) => p.fut > 0);
    };
    const openCardForm = (c) => set(c ? { cardForm:c.id, cfName:c.name, cfColor:c.color, cfLimit:fmtIn(c.limit || 0), cfClose:String(c.close), cfDue:String(c.due), cfRemindD:c.remind }
      : { cardForm:'new', cfName:'', cfColor:'#4B0A7A', cfLimit:'', cfClose:'3', cfDue:'10', cfRemindD:3 });
    const openAccForm = (a) => set(a ? { accForm:a.id, afName:a.name, afKind:a.kind, afBal:fmtIn(a.bal), afColor:a.color }
      : { accForm:'new', afName:'', afKind:'Conta corrente', afBal:'', afColor:'#820AD1' });
    const nav = (k, label, icon) => ({ label, icon, cls:'nav' + (s.tab === k ? ' on' : ''), go:go(k) });
    const ini = (n) => n.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();
    const recentL = s.tx.filter((t) => t.d >= 0).sort((a, b) => a.d - b.d).slice(0, 5);

    return {
      accent, ic:I, isHome:s.tab === 'home', isTx:s.tab === 'tx', isReport:s.tab === 'report', isWallet:s.tab === 'wallet', isCats:s.tab === 'cats',
      navL:[nav('home','Início',I.home), nav('tx','Lançamentos',I.list)], navR:[nav('report','Resumo',I.pie), nav('wallet','Carteira',I.wallet)],
      goTx:go('tx'), goWallet:go('wallet'), goMAccs:go('mAccs'), goMCards:go('mCards'),
      goBack:() => set({ tab:s.prev, sheet:s.resumeSheet, resumeSheet:false }), resumeSheet:s.resumeSheet,
      toggleHide:() => set({ hide:!s.hide }), eyeIcon:s.hide ? I.eyeoff : I.eye,
      monthLabel:keyLabel(vm), prevM:() => set({ vm:Math.max(BASEKEY - 23, vm - 1) }), nextM:() => set({ vm:Math.min(BASEKEY + 12, vm + 1) }),
      incLabel:'Receitas de ' + mLbl, expLabel:'Despesas de ' + mLbl,
      saldoContas:H(contas), incStr:H(inc), expStr:H(exp), invStr:H(inv), billsStr:H(bills), xpStr:H(xp), netStr:H(contas + xp - bills),
      quick:[
        { label:'Despesa', icon:I.up, bg:'#FFE3E1', fg:'#B4232A', go:() => this.open('expense') },
        { label:'Receita', icon:I.down, bg:'#E3F5EA', fg:'#1A7F4B', go:() => this.open('income') },
        { label:'Investir', icon:I.trend, bg:'#EDEBFF', fg:'#5B4CF5', go:() => this.open('invest') },
        { label:'Transferir', icon:I.transfer, bg:'#E1EDFC', fg:'#1F6FD1', go:() => this.open('transfer') }
      ],
      homeAccs:[...bankAccs.map((a) => { const lg = logoOf(a); return { name:a.name, kind:a.kind === 'Dinheiro' ? 'Dinheiro' : 'Conta', val:H(a.bal), valColor:'#111214', color:lg ? lg.bg : a.color, ini:ini(a.name), hasLogo:!!lg, noLogo:!lg, logo:lg ? lg.img : '', bd:lg && lg.bg === '#FFFFFF' ? '1px solid #E4E2DA' : '0' }; }),
        ...s.cards.map((c) => { const b = curBill(c), lg = logoOf(c); return { name:c.name, kind:b.closed ? 'Fatura fechada' : 'Fatura aberta', val:H(b.closed ? b.rem : b.total), valColor:'#D13438', color:lg ? lg.bg : c.color, ini:ini(c.name), hasLogo:!!lg, noLogo:!lg, logo:lg ? lg.img : '', bd:'0' }; })],
      budPct:budTot ? Math.min((budSp / budTot) * 100, 100).toFixed(1) : 0, budPctStr:budTot ? Math.round((budSp / budTot) * 100) + '%' : '0%', budSpent:H(budSp), budTotal:H(budTot),
      topBudgets:budgets.slice(0, 3), goBudgets:() => set({ tab:'cats', prev:s.tab, catType:'expense' }),
      recent:recentL.map(tv), noRecent:recentL.length === 0,
      q:s.q, onQ:(e) => set({ q:e.target.value }),
      filters:[['all','Todos'],['expense','Despesas'],['income','Receitas'],['invest','Investimentos'],['transfer','Transferências']].map(([k, l]) => ({ label:l, cls:'chip t' + (s.filter === k ? ' on' : ''), pick:() => set({ filter:k }) })),
      showFilters:!!s.showF, filtersAria:s.showF ? 'true' : 'false',
      filtersLabel:'Filtros' + ((s.fAcc !== 'all') + (s.fCat !== 'all') ? ' · ' + ((s.fAcc !== 'all') + (s.fCat !== 'all')) : ''),
      filtersBg:(s.fAcc !== 'all' || s.fCat !== 'all') ? '#111214' : '#fff', filtersFg:(s.fAcc !== 'all' || s.fCat !== 'all') ? '#fff' : '#111214',
      toggleFilters:() => set({ showF:!s.showF }), clearFilters:() => set({ fAcc:'all', fCat:'all', filter:'all', q:'' }),
      fAcc:s.fAcc, onFAcc:(e) => set({ fAcc:e.target.value }), fAccOpts:[{ id:'all', name:'Todas as contas' }, ...all.map((a) => ({ id:a.id, name:a.name }))],
      fCat:s.fCat, onFCat:(e) => set({ fCat:e.target.value }), fCatOpts:[{ id:'all', name:'Todas as categorias' }, ...s.cats.map((c) => ({ id:c.id, name:c.name }))],
      groups, noResults:groups.length === 0,
      sobraStr:H(sobra), sobraSub:inv > 0 ? H(inv) + ' já foram para investimentos' : 'nenhum aporte no mês', saveRate:rate.toFixed(1), saveRateStr:Math.round(rate) + '%',
      expShort:s.hide ? '••••' : 'R$ ' + (exp / 1000).toFixed(1).replace('.', ',') + ' mil',
      segs, legend, months, budgets, insights,
      invRows:invAccs.map((a) => { const lg = logoOf(a); return { name:a.name, kind:a.kind, bal:H(a.bal), color:lg ? lg.bg : a.color, ini:ini(a.name), hasLogo:!!lg, noLogo:!lg, logo:lg ? lg.img : '', bd:lg && lg.bg === '#FFFFFF' ? '1px solid #E4E2DA' : '0' }; }),
      accRows:bankAccs.map((a) => { const lg = logoOf(a); return { name:a.name, kind:a.kind, bal:H(a.bal), color:lg ? lg.bg : a.color, ini:ini(a.name), hasLogo:!!lg, noLogo:!lg, logo:lg ? lg.img : '', bd:lg && lg.bg === '#FFFFFF' ? '1px solid #E4E2DA' : '0' }; }),
      walletBillLabel:'Faturas de ' + MESF[vm % 12].toLowerCase(),
      cardRows:s.cards.map((c) => {
        const b = billInfo(c, vm, s.tx), st = billSt(c, b), cp = parcGroups(c.id), fut = cp.reduce((a, p) => a + p.fut, 0), used = cardUsed(c), lg = logoOf(c);
        return { name:c.name, color:c.color, hasLogo:!!lg, noLogo:!lg, logo:lg ? lg.img : '', lbg:lg ? lg.bg : 'transparent',
          billTitle:'Fatura de ' + MESF[vm % 12].toLowerCase(), bill:H(b.total),
          paidLine:b.paid > 0.005 && b.rem > 0.005 ? 'Pago ' + H(b.paid) + ' · restam ' + H(b.rem) : b.items + (b.items === 1 ? ' lançamento' : ' lançamentos'),
          avail:'Disponível ' + H(Math.max(0, c.limit - used)), limit:'Limite ' + H(c.limit),
          pct:Math.min((Math.max(0, used) / (c.limit || 1)) * 100, 100).toFixed(1), info:'Fecha dia ' + c.close + ' · vence dia ' + c.due,
          hasNext:false, nextLine:'',
          stLabel:st.label, stBg:st.bg, stFg:st.fg, canPay:!st.paid && b.rem > 0.005, pay:() => openPay(c, b),
          hasParcs:cp.length > 0, future:'Próximas faturas: ' + H(fut), parcs:cp.map((p) => ({ desc:p.desc, prog:p.cur + '/' + p.n, val:H(p.val) })) };
      }),
      reminders:s.cards.map((c) => { const b = curBill(c); return { c, b, st:billSt(c, b) }; }).filter((x) => x.st.alert).map(({ c, b, st }) => ({
        title:'Fatura ' + c.name + (st.n < 0 ? ' venceu' : st.n === 0 ? ' vence hoje' : ' vence em ' + st.n + (st.n > 1 ? ' dias' : ' dia')),
        sub:F(b.rem) + ' · fatura de ' + MES[b.K % 12] + ' · vence ' + b.dueDay.day + '/' + (b.dueDay.m + 1),
        bg:st.n <= 0 ? '#FFE3E1' : '#FFF1D6', fg:st.fg, pay:() => openPay(c, b) })),

      /* perfil e gestão */
      isProfile:s.tab === 'profile', isManage:s.tab === 'mAccs' || s.tab === 'mCards', manageAccs:s.tab === 'mAccs', manageCards:s.tab === 'mCards',
      manageTitle:s.tab === 'mCards' ? 'Cartões de crédito' : 'Contas bancárias',
      goProfile:() => set({ tab:'profile' }), goHome:go('home'), goProfileBack:go('profile'),
      profSections:[
        { title:'Gestão', items:[
          { label:'Contas bancárias', sub:s.accs.length + ' contas · saldos', icon:I.bank, bg:'#EDEBFF', fg:'#5B4CF5', go:go('mAccs') },
          { label:'Cartões de crédito', sub:s.cards.length + ' cartões · vencimento e lembretes', icon:I.card, bg:'#F2F1EC', fg:'#111214', go:go('mCards') },
          { label:'Categorias e orçamentos', sub:s.cats.length + ' categorias', icon:I.tag, bg:'#FFF1D6', fg:'#8A5300', go:() => set({ tab:'cats', prev:'profile', catType:'expense' }) } ] },
        { title:'Dados', items:[
          { label:'Importar extrato OFX', sub:'Com checagem de duplicados', icon:I.imp, bg:'#E1EDFC', fg:'#1F6FD1', go:() => set({ tab:'import' }) },
          { label:'Exportar dados', sub:'Planilha com todos os lançamentos', icon:I.download, bg:'#E3F5EA', fg:'#1A7F4B', go:() => this.flash('Exportação na versão funcional') } ] }
      ],
      hideAria:s.hide ? 'true' : 'false', swBg:s.hide ? '#111214' : '#8E8F96', swLeft:s.hide ? 23 : 3,
      askLogout:() => set({ logoutAsk:true }), cancelLogout:() => set({ logoutAsk:false }),
      logoutAsk:s.logoutAsk, loggedOut:s.loggedOut, doLogout:() => set({ logoutAsk:false, loggedOut:true }), doLogin:() => set({ loggedOut:false, tab:'home' }),
      mAccRows:s.accs.map((a) => { const lg = logoOf(a); return { name:a.name, short:a.short, color:lg ? lg.bg : a.color, kind:a.kind, bal:H(a.bal), edit:() => openAccForm(a), hasLogo:!!lg, noLogo:!lg, logo:lg ? lg.img : '', bd:lg && lg.bg === '#FFFFFF' ? '1px solid #E4E2DA' : '0' }; }),
      mCardRows:s.cards.map((c) => ({ hasLogo:!!logoOf(c), logo:logoOf(c) ? logoOf(c).img : '', name:c.name, color:c.color, sub:'Fecha dia ' + c.close + ' · vence dia ' + c.due + (c.remind >= 0 ? ' · lembrete ligado' : ''), edit:() => openCardForm(c) })),
      newAcc:() => openAccForm(null), accForm:!!s.accForm, closeAccForm:() => set({ accForm:null }),
      afTitle:s.accForm === 'new' ? 'Nova conta' : 'Editar conta', afName:s.afName, onAfName:(e) => set({ afName:e.target.value }),
      afShort:(s.afName.split(' ')[0] || '').toLowerCase().slice(0, 4), afColor:s.afColor,
      afKinds:['Conta corrente','Poupança','Dinheiro','Investimentos'].map((k) => ({ label:k, cls:'chip t' + (s.afKind === k ? ' on' : ''), pick:() => set({ afKind:k }) })),
      afBal:s.afBal, onAfBal:(e) => set({ afBal:e.target.value.replace(/[^0-9,.-]/g, '') }),
      afSwatches:['#820AD1','#EC7000','#0B4C8C','#0E8074','#B4232A','#2A2B31','#8A6D1F'].map((c, i) => ({ color:c, label:'Cor ' + (i + 1), ol:s.afColor === c ? '2px solid #111214' : 'none', pick:() => set({ afColor:c }) })),
      saveAcc:() => this.saveAcc(),

      /* categorias */
      catTypes:[['expense','Despesas'],['income','Receitas'],['invest','Investimentos']].map(([k, l]) => ({ label:l, cls:'seg' + (s.catType === k ? ' on' : ''), pick:() => set({ catType:k }) })),
      catRows:s.cats.filter((c) => c.type === s.catType).map((c) => {
        const n = s.tx.filter((t) => t.cat === c.id && t.d >= 0).length;
        return { edit:() => set({ edit:c.id, editName:c.name, editBud:c.budget ? fmtIn(c.budget) : '' }), name:c.name, color:c.color, icon:c.icon,
          meta:(c.type === 'expense' ? (c.budget ? 'Orçamento ' + F(c.budget) : 'Sem orçamento') + ' · ' : '') + n + (n === 1 ? ' lançamento' : ' lançamentos') };
      }),
      newCat:s.newCat, onNewCat:(e) => set({ newCat:e.target.value }),
      swatches:['#5B4CF5','#E2702A','#1F7AE0','#C93A8B','#0E8074','#D13438','#2A2B31'].map((c, i) => ({ color:c, label:'Cor ' + (i + 1), ol:s.newColor === c ? '2px solid #111214' : 'none', pick:() => set({ newColor:c }) })),
      addCat:() => {
        const name = s.newCat.trim();
        if (!name) { this.flash('Dê um nome à categoria'); return; }
        const id = 'c' + Date.now();
        const cats = [...s.cats, { id, name, type:s.catType, icon:I.tag, color:s.newColor, budget:0 }];
        if (s.resumeSheet) { set({ cats, newCat:'', cat:s.catType === s.type ? id : s.cat, sheet:true, tab:s.prev, resumeSheet:false }); this.flash('Categoria criada e selecionada'); }
        else { set({ cats, newCat:'' }); this.flash('Categoria criada'); }
      },
      ...(() => {
        const c = s.cats.find((x) => x.id === s.edit);
        if (!c) return { editing:false, ed:{}, budPresets:[], editName:'', editBud:'', onEditName:() => {}, onEditBud:() => {}, closeEdit:() => {}, saveEdit:() => {}, deleteCat:() => {} };
        const spent = mtx.filter((t) => t.type === 'expense' && t.cat === c.id).reduce((a, t) => a + t.amt, 0);
        const prev3 = [1, 2, 3].map((i) => s.tx.filter((t) => mkey(t.d) === vm - i && t.type === 'expense' && t.cat === c.id).reduce((a, t) => a + t.amt, 0));
        const avg = Math.round(prev3.reduce((a, b) => a + b, 0) / 3 / 10) * 10;
        return {
          editing:true, editName:s.editName, editBud:s.editBud,
          onEditName:(e) => set({ editName:e.target.value }), onEditBud:(e) => set({ editBud:e.target.value.replace(/[^0-9,.]/g, '') }),
          ed:{ color:c.color, icon:c.icon, isExpense:c.type === 'expense', spent:F(spent), avg:avg ? F(avg) : 'sem histórico',
            typeLabel:{ expense:'Categoria de despesa', income:'Categoria de receita', invest:'Categoria de investimento' }[c.type] },
          budPresets:[
            ...(avg ? [{ label:'Usar média (' + F(avg) + ')', pick:() => set({ editBud:fmtIn(avg) }) }] : []),
            { label:'Gasto deste mês', pick:() => set({ editBud:fmtIn(Math.ceil(spent / 10) * 10) }) },
            { label:'Sem limite', pick:() => set({ editBud:'' }) }
          ],
          closeEdit:() => set({ edit:null }),
          saveEdit:() => {
            const name = s.editName.trim() || c.name;
            set({ cats:s.cats.map((x) => (x.id === c.id ? { ...x, name, budget:c.type === 'expense' ? money(s.editBud) : x.budget } : x)), edit:null });
            this.flash(c.type === 'expense' ? 'Orçamento atualizado' : 'Categoria atualizada');
          },
          deleteCat:() => { set({ cats:s.cats.filter((x) => x.id !== c.id), edit:null }); this.flash('Categoria excluída · lançamentos ficam "Sem categoria"'); }
        };
      })(),

      /* importação */
      goImport:() => set({ tab:'import' }), isImport:s.tab === 'import', closeImport:() => set({ tab:'tx', imp:null }),
      ...(() => {
        const imp = s.imp || [];
        const isCard = s.cards.some((c) => c.id === s.impAcc);
        const cnt = (st) => imp.filter((x) => x.status === st).length;
        const selN = imp.filter((x) => x.on && x.type !== 'ignore').length;
        const stat = (k, label, n, bg, fg) => ({ label, n, bg, fg, ol:s.impFilter === k ? '2px solid ' + fg : 'none', pick:() => set({ impFilter:s.impFilter === k ? 'all' : k }) });
        const upd = (key, o) => set({ imp:imp.map((x) => (x.key === key ? { ...x, ...o } : x)) });
        const BAD = { new:['Novo','#E3F5EA','#1A7F4B','#E4E2DA'], dup:['Duplicado','#FFE3E1','#B4232A','#F2B8B5'], maybe:['Possível duplicado','#FFF1D6','#8A5300','#F2D49B'], ignore:['Pagamento da fatura · ignorado','#F2F1EC','#5F6168','#E4E2DA'] };
        const TYPES = isCard ? [['expense','Despesa'],['income','Estorno'],['ignore','Ignorar']] : [['expense','Despesa'],['income','Receita'],['transfer','Transferência'],['billpay','Pag. de fatura'],['ignore','Ignorar']];
        const others = bankAccs.filter((a) => a.id !== s.impAcc);
        const iacc = all.find((a) => a.id === s.impAcc);
        return {
          impAccs:[...s.cards, ...bankAccs].map((a) => accBtn(a, s.impAcc === a.id, () => set({ impAcc:a.id, imp:null }))),
          impAccName:iacc ? iacc.name + (iacc.limit !== undefined ? ' · fatura do cartão' : ' · extrato da conta') : '',
          noImport:!s.imp, hasImport:!!s.imp, impBottom:s.imp ? 86 : 0,
          onFile:(e) => {
            const f = e.target.files && e.target.files[0];
            if (!f) return;
            f.text().then((txt) => { const rows = parseOFX(txt); if (!rows.length) { this.flash('Nenhuma transação encontrada no arquivo'); return; } this.loadImport(rows); });
            e.target.value = '';
          },
          useDemo:() => this.loadImport(DEMO), resetImport:() => set({ imp:null }), confirmImport:() => this.confirmImport(),
          impStats:[stat('new','Novos',cnt('new'),'#E3F5EA','#1A7F4B'), stat('dup','Duplicados',cnt('dup'),'#FFE3E1','#B4232A'), stat('maybe','Possíveis',cnt('maybe'),'#FFF1D6','#8A5300')],
          impBtn:selN ? 'Importar ' + selN + (selN > 1 ? ' lançamentos' : ' lançamento') : 'Selecione o que importar',
          impItems:imp.filter((x) => s.impFilter === 'all' || x.status === s.impFilter).map((x) => {
            const b = BAD[x.status], ign = x.type === 'ignore';
            const opts = x.type === 'transfer' ? others.map((a) => ({ id:a.id, name:(x.sign < 0 ? 'Para ' : 'De ') + a.name }))
              : x.type === 'billpay' ? s.cards.map((c) => ({ id:c.id, name:c.name }))
              : ign ? [{ id:'-', name:'—' }] : s.cats.filter((c) => c.type === x.type).map((c) => ({ id:c.id, name:c.name }));
            return { desc:x.desc, date:DL(x.d), amtStr:(x.sign > 0 ? '+ ' : '− ') + F(x.amt), amtColor:ign ? '#8A8C93' : x.sign > 0 ? '#1A7F4B' : '#111214',
              badge:b[0], badgeBg:b[1], badgeFg:b[2], border:x.on && !ign ? '#111214' : b[3], hasMatch:!!x.match, match:x.match,
              cbBg:x.on && !ign ? '#111214' : '#fff', cbBorder:x.on && !ign ? '#111214' : '#C9C7BE', cbOp:x.on && !ign ? 1 : 0, aria:x.on ? 'Desmarcar' : 'Marcar para importar',
              toggle:() => { if (ign) { this.flash('Mude o tipo para importar este item'); return; } upd(x.key, { on:!x.on }); },
              type:x.type, typeId:'ty-' + x.key, typeOpts:TYPES.map(([id, name]) => ({ id, name })),
              onType:(e) => { const t = e.target.value; upd(x.key, { type:t, on:t !== 'ignore' && x.status !== 'dup', cat:guessCat(x.desc, t === 'income' ? 'income' : 'expense', s.cats),
                target:t === 'transfer' ? (others[0] || {}).id : t === 'billpay' ? (s.cards[0] || {}).id : null }); },
              selId:'sel-' + x.key, selLabel:x.type === 'transfer' ? 'Outra conta' : x.type === 'billpay' ? 'Cartão' : 'Categoria',
              selVal:x.type === 'transfer' || x.type === 'billpay' ? x.target : x.cat || '-', opts,
              onSel:(e) => upd(x.key, x.type === 'transfer' || x.type === 'billpay' ? { target:e.target.value } : { cat:e.target.value }) };
          })
        };
      })(),

      /* lançamento rápido */
      sheet:s.sheet, openExpense:() => this.open('expense'), closeSheet:() => set({ sheet:false, descF:false }),
      isEditTx:!!s.editId, notEditTx:!s.editId, deleteTx:() => this.removeTx(s.editId),
      hasEditInfo:!!editSeries,
      editInfo:edT && edT.pg ? 'Parcela ' + edT.pi + '/' + edT.pn + ' · ' + F(edT.amt) + '/mês' : edT && edT.rg ? 'Série mensal · ' + seriesLeft + ' meses à frente' : '',
      editActionLabel:edT && edT.pg ? 'Cancelar futuras (' + seriesLeft + ')' : 'Parar de repetir', editAction:() => edT && this.cutSeries(edT),
      types:[['expense','Despesa'],['income','Receita'],['invest','Investir'],['transfer','Transferir']].map(([k, l]) => ({ label:l, cls:'seg' + (s.type === k ? ' on' : ''),
        pick:() => { const lt = s.last[k]; const ok = (k === 'expense' ? [...s.cards, ...bankAccs] : k === 'income' ? s.accs : bankAccs).some((a) => a.id === lt[1]); set({ type:k, cat:lt[0], acc:ok ? lt[1] : bankAccs[0].id }); } })),
      sAccent:accentBy[s.type], amtStr:F(amount), sheetHint:hint,
      sheetCats:s.cats.filter((c) => c.type === s.type).map((c) => ({ name:c.name, color:c.color, icon:c.icon, cls:'chip' + (s.cat === c.id ? ' on' : ''), pick:() => set({ cat:c.id }) })),
      newCatFromSheet:() => set({ tab:'cats', prev:s.tab, sheet:false, resumeSheet:true, catType:s.type === 'transfer' ? 'expense' : s.type, descF:false }),
      accLabel:s.type === 'income' ? 'Recebido em' : s.type === 'invest' ? 'Saindo de' : s.type === 'transfer' ? 'De' : 'Pago com',
      sheetAccs:pickAccs.map((a) => accBtn(a, s.acc === a.id, () => set({ acc:a.id }))),
      sheetTo:s.type === 'invest' ? invAccs.map((a) => accBtn(a, s.invTo === a.id, () => set({ invTo:a.id }))) : bankAccs.map((a) => accBtn(a, s.to === a.id, () => set({ to:a.id }))),
      isTransfer:s.type === 'transfer' || s.type === 'invest', notTransfer:s.type !== 'transfer', toLabel:s.type === 'invest' ? 'Para o investimento' : 'Para',
      todayCls:'chip t' + (s.day === 0 ? ' on' : ''), otherCls:'chip t' + (s.day !== 0 ? ' on' : ''),
      otherLabel:s.day === 0 ? 'Outra data' : DL(s.day), pickToday:() => set({ day:0 }),
      desc:s.desc, onDesc:(e) => set({ desc:e.target.value }), descOn:() => set({ descF:true }), descOff:() => set({ descF:false }), keypadOn:!s.descF,
      keys:['1','2','3','4','5','6','7','8','9','00','0','del'].map((k) => ({ label:k === 'del' ? '⌫' : k, aria:k === 'del' ? 'Apagar' : k, press:press(k) })),
      save:() => this.save(false), saveAgain:() => this.save(true),
      saveLabel:s.editId ? 'Salvar alterações' : { expense:'Salvar despesa', income:'Salvar receita', invest:'Investir', transfer:'Transferir' }[s.type],

      /* calendário */
      cal:s.cal, calCells, calLabel:keyLabel(s.calM, true), calPrev:() => set({ calM:s.calM - 1 }), calNext:() => set({ calM:s.calM + 1 }),
      openCal:() => set({ cal:true, calTarget:'tx', calM:mkey(s.day) }), closeCal:() => set({ cal:false }),

      /* pagamento de fatura (detalhe) */
      ...(() => {
        const t = s.tx.find((x) => x.id === s.bp);
        return { bpOpen:!!t, bpAmt:t ? F(t.amt) : '', bpInfo:t ? accN(t.acc) + ' → fatura ' + accN(t.to) + ' · ' + DL(t.d) : '', bpClose:() => set({ bp:null }), bpDelete:() => t && this.removeTx(t.id) };
      })(),

      /* compra parcelada */
      openParc:() => set({ parcSheet:true, pDay:0, pCard:s.cards.some((c) => c.id === s.pCard) ? s.pCard : (s.cards[0] || {}).id }), closeParc:() => set({ parcSheet:false }), parcSheet:s.parcSheet,
      pDesc:s.pDesc, onPDesc:(e) => set({ pDesc:e.target.value }), pVal:s.pVal, onPVal:(e) => set({ pVal:e.target.value.replace(/[^0-9,.]/g, '') }),
      parcCards:s.cards.map((a) => accBtn(a, s.pCard === a.id, () => set({ pCard:a.id }))),
      pNStr:s.pN + 'x', pMinus:() => set({ pN:Math.max(2, s.pN - 1) }), pPlus:() => set({ pN:Math.min(48, s.pN + 1) }),
      pQuick:[2, 3, 4, 6, 10, 12].map((n) => ({ label:n + 'x', cls:'chip t' + (s.pN === n ? ' on' : ''), pick:() => set({ pN:n }) })),
      parcCats:s.cats.filter((c) => c.type === 'expense').map((c) => ({ name:c.name, color:c.color, icon:c.icon, cls:'chip' + (s.pCat === c.id ? ' on' : ''), pick:() => set({ pCat:c.id }) })),
      pTodayCls:'chip t' + (s.pDay === 0 ? ' on' : ''), pOtherCls:'chip t' + (s.pDay !== 0 ? ' on' : ''), pOtherLabel:s.pDay === 0 ? 'Outra data' : DL(s.pDay),
      pToday:() => set({ pDay:0 }), pOpenCal:() => set({ cal:true, calTarget:'parc', calM:mkey(s.pDay) }),
      ...(() => {
        const v = money(s.pVal), c = s.cards.find((x) => x.id === s.pCard), end = ymd(addMonths(s.pDay, s.pN - 1));
        return { pSum1:s.pN + 'x de ' + F(v) + ' = ' + F(v * s.pN), pSum2:(c ? c.name + ' · ' : '') + 'última parcela em ' + MES[end.m] + '/' + end.y, saveParc:() => this.saveParc() };
      })(),

      /* cadastro de cartão */
      newCard:() => openCardForm(null), cardForm:!!s.cardForm, closeCardForm:() => set({ cardForm:null }),
      cfTitle:s.cardForm === 'new' ? 'Novo cartão' : 'Editar cartão', cfName:s.cfName, onCfName:(e) => set({ cfName:e.target.value }),
      cfColor:s.cfColor, cfPreviewName:s.cfName || 'Nome do cartão', cfShort:(s.cfName.split(' ')[0] || '').toLowerCase().slice(0, 5),
      cfSwatches:['#4B0A7A','#1E1F24','#EC7000','#0B4C8C','#0E8074','#B4232A','#8A6D1F'].map((c, i) => ({ color:c, label:'Cor ' + (i + 1), ol:s.cfColor === c ? '2px solid #111214' : 'none', pick:() => set({ cfColor:c }) })),
      cfLimit:s.cfLimit, onCfLimit:(e) => set({ cfLimit:e.target.value.replace(/[^0-9,.]/g, '') }),
      monthDays:Array.from({ length:31 }, (_, i) => ({ v:String(i + 1) })), cfClose:s.cfClose, cfDue:s.cfDue,
      onCfClose:(e) => set({ cfClose:e.target.value }), onCfDue:(e) => set({ cfDue:e.target.value }),
      cfRemind:[[-1,'Desligado'],[0,'No dia'],[1,'1 dia antes'],[3,'3 dias antes'],[5,'5 dias antes']].map(([v, l]) => ({ label:l, cls:'chip t' + (s.cfRemindD === v ? ' on' : ''), pick:() => set({ cfRemindD:v }) })),
      saveCard:() => this.saveCard(),

      /* pagar fatura */
      ...(() => {
        const c = s.cards.find((x) => x.id === s.paySheet), v = money(s.payVal), b = c ? billInfo(c, s.payK, s.tx) : null;
        return { paySheet:!!c, closePay:() => set({ paySheet:null }), payName:c ? c.name : '', payColor:c ? c.color : '#111214',
          payInfo:b ? 'Fatura de ' + MESF[b.K % 12].toLowerCase() + ' · vence ' + b.dueDay.day + '/' + (b.dueDay.m + 1) : '', payAmt:b ? F(b.rem) : '',
          payVal:s.payVal, onPayVal:(e) => set({ payVal:e.target.value.replace(/[^0-9,.]/g, '') }),
          payNote:!b ? '' : !v ? 'Informe o valor pago' : v + 0.005 >= b.rem ? 'Quita a fatura inteira' : 'Pagamento parcial · restam ' + F(b.rem - v),
          payNoteColor:b && v && v + 0.005 < b.rem ? '#8A5300' : '#5F6168',
          payAccs:bankAccs.map((a) => accBtn(a, s.payAcc === a.id, () => set({ payAcc:a.id }))),
          confirmPay:() => this.payBill(true), markPaidOnly:() => this.payBill(false) };
      })(),

      /* primeiro acesso */
      startOnboarding:() => set({ loggedOut:false, ob:1, obBanks:[], obBal:{}, obCards:{}, obCats:CATS.map((c) => c.id) }),
      ...(() => {
        const st = s.ob;
        const copy = { 1:['Passo 1 de 3', 'Suas contas e saldos', 'Toque nos bancos em que você tem conta ou investimento e informe quanto tem hoje em cada um.'],
          2:['Passo 2 de 3', 'Cartões de crédito', 'Marque seus cartões e informe limite, dia de fechamento e de vencimento. É isso que separa as faturas por mês.'],
          3:['Passo 3 de 3', 'Categorias para começar', 'Deixamos as mais comuns marcadas. Dá para criar outras quando quiser.'] }[st] || ['', '', ''];
        return {
          obOpen:st > 0, obStepLabel:copy[0], obTitle:copy[1], obSub:copy[2], obIsBanks:st === 1, obIsCards:st === 2, obIsCats:st === 3,
          obDots:[1, 2, 3].map((i) => ({ bg:i <= st ? '#111214' : '#D9D7CF' })),
          obBankOpts:BANKS.map((b) => { const on = s.obBanks.includes(b.k), lg = LOGOS[b.k]; return { ...b, hasLogo:!!lg, noLogo:!lg, logo:lg ? lg.img : '', color:lg ? lg.bg : b.color, bd:lg && lg.bg === '#FFFFFF' ? '1px solid #E4E2DA' : '0',
            aria:on ? 'true' : 'false', ol:on ? '2px solid #111214' : 'none', pick:() => set({ obBanks:on ? s.obBanks.filter((x) => x !== b.k) : [...s.obBanks, b.k] }) }; }),
          obBalRows:[...BANKS.filter((b) => s.obBanks.includes(b.k)), { k:'cart', name:'Dinheiro na carteira' }].map((b) => ({ name:b.name, id:'obb-' + b.k, val:s.obBal[b.k] || '',
            on:(e) => set({ obBal:{ ...s.obBal, [b.k]:e.target.value.replace(/[^0-9,.-]/g, '') } }) })),
          hasObBal:s.obBanks.length > 0,
          obCardOpts:BANKS.filter((b) => !b.inv).sort((a, b) => s.obBanks.includes(b.k) - s.obBanks.includes(a.k)).map((b) => {
            const o = s.obCards[b.k], on = !!o, lg = LOGOS[b.k];
            const setF = (f) => (e) => set({ obCards:{ ...s.obCards, [b.k]:{ ...o, [f]:f === 'limit' ? e.target.value.replace(/[^0-9,.]/g, '') : e.target.value } } });
            return { name:b.name, color:b.k === 'nubank' ? '#4B0A7A' : b.color, hasLogo:!!lg, logo:lg ? lg.img : '', on, aria:on ? 'true' : 'false', ol:on ? '2px solid #111214' : 'none', k:b.k,
              limit:o ? o.limit : '', close:o ? o.close : '3', due:o ? o.due : '10', onLimit:setF('limit'), onClose:setF('close'), onDue:setF('due'),
              pick:() => { const n = { ...s.obCards }; if (on) delete n[b.k]; else n[b.k] = { limit:'', close:'3', due:'10' }; set({ obCards:n }); } };
          }),
          obCatOpts:CATS.map((c) => { const on = s.obCats.includes(c.id); return { name:c.name, color:c.color, icon:c.icon, cls:'chip' + (on ? ' on' : ''), aria:on ? 'true' : 'false',
            pick:() => set({ obCats:on ? s.obCats.filter((x) => x !== c.id) : [...s.obCats, c.id] }) }; }),
          obBackLabel:st === 1 ? 'Voltar' : 'Anterior', obNextLabel:st === 3 ? 'Começar a usar' : st === 2 && !Object.keys(s.obCards).length ? 'Não tenho cartão' : 'Continuar',
          obBack:() => (st === 1 ? set({ ob:0, loggedOut:true }) : set({ ob:st - 1 })),
          obNext:() => {
            if (st === 1 && !s.obBanks.length) { this.flash('Escolha pelo menos um banco'); return; }
            if (st === 3) { if (!['expense', 'income'].every((t) => CATS.some((c) => c.type === t && s.obCats.includes(c.id)))) { this.flash('Deixe ao menos uma categoria de despesa e uma de receita'); return; } this.finishOnboarding(); return; }
            set({ ob:st + 1 });
          }
        };
      })(),

      soon:() => this.flash('Disponível na versão funcional'),
      hasToast:!!s.toast, toast:s.toast
    };
  }
}

export { CATS, BANKS, LOGOS, I, ymd, dOf, BASEKEY, isInv };
