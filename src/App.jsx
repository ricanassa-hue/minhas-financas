import React from 'react';
import View from './View';
import DesktopView from './DesktopView';
import './desktop.css';
import { Component, isInv } from './logic';
import { supabase } from './lib/supabase';
import { loadAll, syncCollection } from './lib/data';

const KEYS = ['accs', 'cards', 'cats', 'tx'];
const DESK_QUERY = '(min-width: 1024px)';
const isDeskNow = () => typeof window !== 'undefined' && window.matchMedia && window.matchMedia(DESK_QUERY).matches;
const readHide = () => { try { return localStorage.getItem('fin.hide') === '1'; } catch { return false; } };

export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = { ...this.state, loading: true, loadError: '', hide: readHide(), desk: isDeskNow() };
    this.synced = { accs: [], cards: [], cats: [], tx: [] };
    this.queue = Promise.resolve();
  }

  async componentDidMount() {
    if (window.matchMedia) {
      this.mq = window.matchMedia(DESK_QUERY);
      this.onMq = () => this.setState({ desk: this.mq.matches });
      this.mq.addEventListener('change', this.onMq);
    }
    window.addEventListener('keydown', this.onKey);
    try {
      const data = await loadAll();
      this.synced = data;
      const banks = data.accs.filter((a) => !isInv(a));
      const firstCat = (t) => (data.cats.find((c) => c.type === t) || { id: null }).id;
      const a0 = banks[0] ? banks[0].id : null;
      const c0 = data.cards[0] ? data.cards[0].id : null;
      const inv0 = (data.accs.find(isInv) || { id: 'xp' }).id;
      this.setState({
        ...data, loading: false, ob: data.accs.length ? 0 : 1,
        last: { expense: [firstCat('expense'), c0 || a0], income: [firstCat('income'), a0], invest: [firstCat('invest'), a0], transfer: [null, a0] },
        to: (banks[1] || banks[0] || {}).id, invTo: inv0, payAcc: a0, impAcc: a0, pCard: c0, pCat: firstCat('expense'),
      });
    } catch (e) {
      this.setState({ loading: false, loadError: e.message || String(e) });
    }
  }

  componentWillUnmount() {
    if (this.mq) this.mq.removeEventListener('change', this.onMq);
    window.removeEventListener('keydown', this.onKey);
  }

  // no computador, o valor do lançamento rápido pode ser digitado direto no teclado
  onKey = (e) => {
    const s = this.state;
    if (!s.desk || !s.sheet || s.cal) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
    if (/^[0-9]$/.test(e.key)) {
      e.preventDefault();
      if (s.cents.length < 9) this.setState({ cents:(s.cents + e.key).replace(/^0+/, '') });
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      this.setState({ cents:s.cents.slice(0, -1) });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      this.save(false);
    } else if (e.key === 'Escape') {
      this.setState({ sheet:false });
    }
  };

  componentDidUpdate() {
    if (this.state.loading || this.state.loadError) return;
    for (const key of KEYS) {
      const next = this.state[key];
      if (next === this.synced[key]) continue;
      const prev = this.synced[key];
      this.synced[key] = next;
      this.queue = this.queue
        .then(() => syncCollection(key, prev, next, this.props.userId))
        .catch((e) => this.flash('Não consegui salvar: ' + (e.message || e)));
    }
    try { localStorage.setItem('fin.hide', this.state.hide ? '1' : '0'); } catch { /* sem storage */ }
  }

  renderVals() {
    const v = super.renderVals();
    const signOut = () => supabase.auth.signOut();
    return {
      ...v,
      userName: this.props.userName, userEmail: this.props.userEmail, userFirst: String(this.props.userName || '').split(/[\s@]/)[0],
      deskAmt: this.state.desk,
      amtInput: this.state.cents ? (parseInt(this.state.cents, 10) / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '',
      onAmtInput: (e) => this.setState({ cents: e.target.value.replace(/\D/g, '').replace(/^0+/, '').slice(0, 11) }),
      onAmtKey: (e) => { if (e.key === 'Enter') { e.preventDefault(); this.save(false); } else if (e.key === 'Escape') this.setState({ sheet: false }); },
      loggedOut: false, doLogout: signOut,
      ...(this.state.ob === 1 ? { obBack: signOut, obBackLabel: 'Sair' } : {}),
    };
  }

  render() {
    if (this.state.loading) return <Splash text="Carregando suas finanças…" />;
    if (this.state.loadError) return <Splash text={'Erro ao carregar os dados: ' + this.state.loadError} />;
    const v = this.renderVals();
    if (!this.state.desk) return <View v={v} />;
    const overlay = v.sheet || v.parcSheet || v.paySheet || v.cardForm || v.accForm || v.editing || v.cal || v.bpOpen || v.logoutAsk || v.obOpen || v.isImport;
    return (
      <>
        <DesktopView v={v} />
        {overlay ? <div className="overlay-host" onClick={(e) => { if (e.target === e.currentTarget) closeTop(v); }}><View v={v} />{v.sheet && !v.cal && <div className="kbd-hint"><b>Enter</b> salva · <b>Esc</b> fecha</div>}</div> : v.hasToast && <div className="desk-toast" role="status">{v.toast}</div>}
      </>
    );
  }
}

// clique fora da janela (no computador) fecha o que estiver aberto por cima
function closeTop(v) {
  if (v.cal) return v.closeCal();
  if (v.logoutAsk) return v.cancelLogout();
  if (v.bpOpen) return v.bpClose();
  if (v.editing) return v.closeEdit();
  if (v.paySheet) return v.closePay();
  if (v.cardForm) return v.closeCardForm();
  if (v.accForm) return v.closeAccForm();
  if (v.parcSheet) return v.closeParc();
  if (v.sheet) return v.closeSheet();
  return undefined;
}

export function Splash({ text }) {
  return (
    <div style={{ minHeight: '100dvh', display: 'grid', placeItems: 'center', padding: 24, textAlign: 'center', color: '#5F6168', fontSize: 15 }}>
      {text}
    </div>
  );
}
