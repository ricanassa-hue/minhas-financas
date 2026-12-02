import React from 'react';

/* Versão para computador: mesmas regras e dados (v = renderVals do app), layout com menu lateral e painéis. */

const Ic = ({ d, size = 20, sw }) => (
  <svg className="ic" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={sw ? { strokeWidth: sw } : undefined}><path d={d} /></svg>
);

const Tile = ({ a, size = 40, radius = 12, text }) => (
  <span className="tile" style={{ width: size, height: size, borderRadius: radius, background: a.color, border: a.bd && a.bd !== '0' ? a.bd : 'none' }}>
    {a.hasLogo ? <img src={a.logo} alt="" /> : <b>{text || a.ini || a.short}</b>}
  </span>
);

const MonthSwitch = ({ v }) => (
  <div className="month">
    <button onClick={v.prevM} aria-label="Mês anterior"><Ic d={v.ic.back} size={16} /></button>
    <span>{v.monthLabel}</span>
    <button onClick={v.nextM} aria-label="Próximo mês"><Ic d={v.ic.chev} size={16} /></button>
  </div>
);

const Donut = ({ v, size = 168 }) => (
  <div className="donut" style={{ width: size, height: size }}>
    <svg width={size} height={size} viewBox="0 0 128 128" role="img" aria-label="Despesas por categoria">
      <circle cx="64" cy="64" r="52" fill="none" stroke="#EEEDE7" strokeWidth="14" />
      {v.segs.map((g, i) => (
        <circle key={i} cx="64" cy="64" r="52" fill="none" strokeWidth="14" transform="rotate(-90 64 64)" style={{ stroke: g.color, strokeDasharray: g.dash, strokeDashoffset: g.off }} />
      ))}
    </svg>
    <div className="donut-c"><small>Despesas</small><b className="h">{v.expShort}</b></div>
  </div>
);

const Bars = ({ v, h = 180 }) => {
  const k = h / 110;
  return (
    <div className="bars" style={{ height: h + 28 }}>
      {v.months.map((m, i) => (
        <div key={i} className="bar-col">
          <div className="bar-pair" style={{ height: h }}>
            <i style={{ height: m.hi * k, background: m.ci }} title="Receitas" />
            <i style={{ height: m.he * k, background: '#C9C7BE' }} title="Despesas" />
          </div>
          <span style={{ color: m.lc, fontWeight: m.fw }}>{m.l}</span>
        </div>
      ))}
    </div>
  );
};

const Progress = ({ pct, color, h = 8, track = '#EEEDE7' }) => (
  <div className="prog" style={{ height: h, background: track }}><div style={{ width: pct + '%', background: color }} /></div>
);

const TxRow = ({ t, showDate }) => {
  const route = t.type === 'transfer' || t.type === 'billpay';
  const parts = String(t.sub).split(' · ');
  const catName = route ? (t.type === 'transfer' ? 'Transferência' : 'Pagamento de fatura') : parts[0];
  const accName = route ? parts[0] : parts[1];
  const rest = route ? parts.slice(1) : parts.slice(2);
  return (
    <button className="trow" onClick={t.edit}>
      <span className="tcell desc"><span className="dot" style={{ background: t.color }}><Ic d={t.icon} size={17} /></span><span><b>{t.desc}</b>{rest.length ? <small>{rest.join(' · ')}</small> : null}</span></span>
      {showDate && <span className="tcell muted">{t.dayLabel}</span>}
      <span className="tcell muted">{catName}</span>
      <span className="tcell muted">{accName}</span>
      <span className="tcell amt" style={{ color: t.amtColor }}>{t.amtStr}</span>
    </button>
  );
};

function Sidebar({ v, page }) {
  const items = [
    ['home', 'Início', v.ic.home, v.navL[0].go],
    ['tx', 'Lançamentos', v.ic.list, v.navL[1].go],
    ['report', 'Resumo', v.ic.pie, v.navR[0].go],
    ['wallet', 'Carteira', v.ic.wallet, v.navR[1].go],
    ['settings', 'Configurações', v.ic.tag, v.goProfile],
  ];
  return (
    <aside className="side">
      <div className="brand"><span style={{ background: v.accent }}><Ic d={v.ic.wallet} size={20} sw={2.2} /></span><b className="h">Finanças</b></div>
      <button className="new-btn" onClick={v.openExpense} style={{ background: v.accent }}><Ic d={v.ic.plus} size={18} sw={2.4} />Novo lançamento</button>
      <nav aria-label="Principal">
        {items.map(([k, label, icon, go]) => (
          <button key={k} className={'nav-i' + (page === k ? ' on' : '')} onClick={go} aria-current={page === k ? 'page' : undefined}>
            <Ic d={icon} />{label}
          </button>
        ))}
      </nav>
      <div className="side-sub">
        <span className="side-lbl">Atalhos</span>
        <button onClick={v.openParc}><Ic d={v.ic.card} size={18} />Compra parcelada</button>
        <button onClick={v.quick[3].go}><Ic d={v.quick[3].icon} size={18} />Transferir</button>
        <button onClick={v.quick[2].go}><Ic d={v.quick[2].icon} size={18} />Investir</button>
        <button onClick={v.goImport}><Ic d={v.ic.imp} size={18} />Importar OFX</button>
      </div>
      <div className="me">
        <span className="me-av" style={{ color: v.accent }}><Ic d={v.ic.user} size={18} /></span>
        <span className="me-t"><b>{v.userName}</b><small>{v.userEmail}</small></span>
        <button onClick={v.askLogout} aria-label="Sair da conta" title="Sair"><Ic d={v.ic.logout} size={18} /></button>
      </div>
    </aside>
  );
}

function Top({ v, title, sub, children }) {
  return (
    <header className="top">
      <div><h1 className="h">{title}</h1>{sub && <p>{sub}</p>}</div>
      <div className="top-r">
        {children}
        <button className="icon-btn" onClick={v.toggleHide} aria-label="Mostrar ou ocultar valores" title="Mostrar/ocultar valores"><Ic d={v.eyeIcon} /></button>
      </div>
    </header>
  );
}

function Home({ v }) {
  const first = String(v.userName || '').split(' ')[0];
  return (
    <>
      <Top v={v} title={first ? 'Olá, ' + first : 'Olá'} sub="Aqui está o resumo do seu dinheiro."><MonthSwitch v={v} /></Top>
      {v.reminders.map((m, i) => (
        <div key={i} className="remind" style={{ background: m.bg }}>
          <span className="remind-ic" style={{ color: m.fg }}><Ic d={v.ic.bell} /></span>
          <div><b style={{ color: m.fg }}>{m.title}</b><small>{m.sub}</small></div>
          <button className="btn-dark" onClick={m.pay}>Já paguei</button>
        </div>
      ))}
      <div className="grid g-hero">
        <section className="hero">
          <div className="hero-glow" style={{ background: v.accent }} />
          <div className="hero-top"><span>Saldo atual em contas</span></div>
          <div className="hero-val h">{v.saldoContas}</div>
          <div className="hero-stats">
            <div><small><i style={{ background: v.accent }}><Ic d={v.ic.down} size={12} /></i>{v.incLabel}</small><b>{v.incStr}</b></div>
            <div><small><i style={{ background: '#FF8A80' }}><Ic d={v.ic.up} size={12} /></i>{v.expLabel}</small><b>{v.expStr}</b></div>
            <div><small>Faturas</small><b>{v.billsStr}</b></div>
            <div><small>Patrimônio investido</small><b style={{ color: v.accent }}>{v.xpStr}</b></div>
          </div>
          <div className="hero-actions">
            {v.quick.map((q, i) => (
              <button key={i} onClick={q.go}><span style={{ background: q.bg, color: q.fg }}><Ic d={q.icon} size={16} /></span>{q.label}</button>
            ))}
            <button onClick={v.openParc}><span style={{ background: '#2A2B31', color: v.accent }}><Ic d={v.ic.card} size={16} /></span>Parcelada</button>
          </div>
        </section>
        <section className="card">
          <div className="card-h"><h2 className="h">Balanço do mês</h2><button className="link" onClick={v.navR[0].go}>Ver resumo</button></div>
          <div className="donut-row">
            <Donut v={v} size={150} />
            <div className="legend">
              {v.legend.length ? v.legend.slice(0, 5).map((l, i) => (
                <div key={i}><i style={{ background: l.color }} /><span>{l.name}</span><b>{l.pct}</b></div>
              )) : <p className="muted">Sem despesas neste mês.</p>}
            </div>
          </div>
          <div className="save">
            <div><small>Sobrou no mês</small><b className="h">{v.sobraStr}</b></div>
            <div style={{ flex: 1 }}><small>Taxa de poupança · {v.saveRateStr}</small><Progress pct={v.saveRate} color="#111214" /></div>
          </div>
        </section>
      </div>

      <div className="grid g3">
        <section className="card">
          <div className="card-h"><h2 className="h">Contas e cartões</h2><button className="link" onClick={v.goWallet}>Carteira</button></div>
          <div className="list">
            {v.homeAccs.map((a, i) => (
              <div key={i} className="li">
                <Tile a={a} size={38} radius={11} />
                <span className="li-t"><b>{a.name}</b><small>{a.kind}</small></span>
                <b className="h" style={{ color: a.valColor }}>{a.val}</b>
              </div>
            ))}
          </div>
        </section>
        <section className="card">
          <div className="card-h"><h2 className="h">Orçamento do mês</h2><button className="link" onClick={v.goBudgets}>Ajustar</button></div>
          <p className="muted" style={{ margin: '0 0 8px' }}><b style={{ color: '#111214' }}>{v.budSpent}</b> de {v.budTotal} · {v.budPctStr} usado</p>
          <Progress pct={v.budPct} color="#111214" h={10} />
          <div className="list" style={{ marginTop: 14 }}>
            {v.topBudgets.map((b, i) => (
              <div key={i} className="bud">
                <span className="mini" style={{ background: b.color }}><Ic d={b.icon} size={14} /></span>
                <div style={{ flex: 1 }}>
                  <div className="bud-h"><b>{b.name}</b><span style={{ color: b.noteColor }}>{b.note}</span></div>
                  <Progress pct={b.pct} color={b.barColor} h={6} />
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="card">
          <div className="card-h"><h2 className="h">Últimos lançamentos</h2><button className="link" onClick={v.goTx}>Ver todos</button></div>
          <div className="list">
            {v.recent.map((t, i) => (
              <button key={i} className="li li-btn" onClick={t.edit}>
                <span className="dot" style={{ background: t.color }}><Ic d={t.icon} size={16} /></span>
                <span className="li-t"><b>{t.desc}</b><small>{t.dayLabel} · {String(t.sub).split(' · ')[0]}</small></span>
                <b style={{ color: t.amtColor, whiteSpace: 'nowrap' }}>{t.amtStr}</b>
              </button>
            ))}
            {v.noRecent && <p className="muted">Nenhum lançamento ainda. Use “Novo lançamento”.</p>}
          </div>
        </section>
      </div>
    </>
  );
}

function Lancamentos({ v }) {
  return (
    <>
      <Top v={v} title="Lançamentos" sub="Clique em um lançamento para editar.">
        <MonthSwitch v={v} />
        <button className="btn-light" onClick={v.goImport}><Ic d={v.ic.imp} size={18} />Importar OFX</button>
      </Top>
      <div className="kpis k3">
        <div className="kpi"><small>Entradas</small><b className="h" style={{ color: '#1A7F4B' }}>{v.incStr}</b></div>
        <div className="kpi"><small>Saídas</small><b className="h">{v.expStr}</b></div>
        <div className="kpi"><small>Aportes</small><b className="h" style={{ color: '#5B4CF5' }}>{v.invStr}</b></div>
      </div>
      <section className="card">
        <div className="toolbar">
          <div className="search"><Ic d={v.ic.search} size={18} /><label htmlFor="dq" className="sr">Buscar</label><input id="dq" placeholder="Buscar por descrição ou categoria" value={v.q} onChange={v.onQ} /></div>
          <label htmlFor="dfa" className="sr">Conta</label>
          <select id="dfa" className="sel" value={v.fAcc} onChange={v.onFAcc}>{v.fAccOpts.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}</select>
          <label htmlFor="dfc" className="sr">Categoria</label>
          <select id="dfc" className="sel" value={v.fCat} onChange={v.onFCat}>{v.fCatOpts.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}</select>
          <div className="chips" style={{ flexBasis: '100%' }}>{v.filters.map((f, i) => <button key={i} className={f.cls} onClick={f.pick}>{f.label}</button>)}</div>
        </div>
        <div className="table">
          <div className="thead"><span>Descrição</span><span>Categoria</span><span>Conta</span><span style={{ textAlign: 'right' }}>Valor</span></div>
          {v.groups.map((g, i) => (
            <React.Fragment key={i}>
              <div className="tgroup"><b>{g.label}</b><span>{g.netStr}</span></div>
              {g.items.map((t, j) => <TxRow key={j} t={t} />)}
            </React.Fragment>
          ))}
          {v.noResults && <p className="muted empty">Nada encontrado neste mês com esses filtros.</p>}
        </div>
      </section>
    </>
  );
}

function Resumo({ v }) {
  return (
    <>
      <Top v={v} title="Resumo" sub="Como o mês está indo."><MonthSwitch v={v} /></Top>
      <div className="kpis k4">
        <div className="kpi dark"><small>Sobrou no mês</small><b className="h" style={{ color: v.accent }}>{v.sobraStr}</b><span>{v.sobraSub}</span></div>
        <div className="kpi"><small>Receitas</small><b className="h" style={{ color: '#1A7F4B' }}>{v.incStr}</b></div>
        <div className="kpi"><small>Despesas</small><b className="h">{v.expStr}</b></div>
        <div className="kpi"><small>Taxa de poupança</small><b className="h">{v.saveRateStr}</b><Progress pct={v.saveRate} color="#111214" /></div>
      </div>
      <div className="grid g-75">
        <section className="card">
          <div className="card-h"><h2 className="h">Para onde foi o dinheiro</h2></div>
          <div className="donut-row big">
            <Donut v={v} size={200} />
            <div className="legend">
              {v.legend.length ? v.legend.map((l, i) => (<div key={i}><i style={{ background: l.color }} /><span>{l.name}</span><b>{l.pct}</b></div>)) : <p className="muted">Sem despesas neste mês.</p>}
            </div>
          </div>
        </section>
        <section className="card">
          <div className="card-h"><h2 className="h">Últimos 6 meses</h2>
            <div className="leg-inline"><span><i style={{ background: '#111214' }} />Receitas</span><span><i style={{ background: '#C9C7BE' }} />Despesas</span></div>
          </div>
          <Bars v={v} h={200} />
        </section>
      </div>
      <div className="grid g-75b">
        <section className="card">
          <div className="card-h"><h2 className="h">Orçamento por categoria</h2><button className="link" onClick={v.goBudgets}>Ajustar</button></div>
          <div className="bud-grid">
            {v.budgets.map((b, i) => (
              <div key={i} className="bud">
                <span className="dot" style={{ background: b.color }}><Ic d={b.icon} size={16} /></span>
                <div style={{ flex: 1 }}>
                  <div className="bud-h"><b>{b.name}</b><span><b>{b.spentStr}</b> <span className="muted">{b.budStr}</span></span></div>
                  <Progress pct={b.pct} color={b.barColor} />
                  <small style={{ color: b.noteColor }}>{b.note}</small>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="card">
          <div className="card-h"><h2 className="h">Insights</h2></div>
          <div className="list">
            {v.insights.map((n, i) => (
              <div key={i} className="insight"><span style={{ background: n.bg }}><Ic d={n.icon} size={17} /></span><p>{n.text}</p></div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

function Carteira({ v }) {
  return (
    <>
      <Top v={v} title="Carteira" sub="Saldos atuais e faturas dos cartões." />
      <div className="kpis k4">
        <div className="kpi dark"><small>Patrimônio líquido</small><b className="h" style={{ color: v.accent }}>{v.netStr}</b></div>
        <div className="kpi"><small>Em contas</small><b className="h">{v.saldoContas}</b></div>
        <div className="kpi"><small>Investimentos</small><b className="h" style={{ color: '#5B4CF5' }}>{v.xpStr}</b></div>
        <div className="kpi"><small>Faturas</small><b className="h" style={{ color: '#D13438' }}>{v.billsStr}</b></div>
      </div>
      <div className="grid g-wallet">
        <section className="card">
          <div className="card-h"><h2 className="h">Contas</h2><button className="link" onClick={v.goMAccs}>Gerenciar</button></div>
          <div className="acc-grid">
            {v.accRows.map((a, i) => (
              <div key={i} className="acc"><Tile a={a} size={44} radius={13} /><small>{a.kind}</small><b>{a.name}</b><b className="h big">{a.bal}</b></div>
            ))}
          </div>
          <div className="card-h" style={{ marginTop: 22 }}><h2 className="h">Investimentos</h2></div>
          <div className="acc-grid">
            {v.invRows.map((a, i) => (
              <div key={i} className="acc"><Tile a={a} size={44} radius={13} /><small>{a.kind}</small><b>{a.name}</b><b className="h big" style={{ color: '#5B4CF5' }}>{a.bal}</b></div>
            ))}
          </div>
        </section>
        <section>
          <div className="card-h pad"><h2 className="h">Cartões de crédito</h2><div className="row-gap"><span className="muted">{v.walletBillLabel}</span><MonthSwitch v={v} /><button className="link" onClick={v.goMCards}>Gerenciar</button></div></div>
          <div className="cc-grid">
            {v.cardRows.map((c, i) => (
              <div key={i} className="cc" style={{ background: c.color }}>
                <div className="cc-h"><b>{c.name}</b>{c.hasLogo ? <img src={c.logo} alt="" /> : <Ic d={v.ic.card} size={22} />}</div>
                <span className="pill" style={{ background: c.stBg, color: c.stFg }}>{c.stLabel}</span>
                <small>{c.billTitle}</small>
                <div className="h cc-val">{c.bill}</div>
                <small>{c.paidLine}</small>
                <Progress pct={c.pct} color={v.accent} h={6} track="rgba(255,255,255,.2)" />
                <div className="cc-f"><span>{c.avail}</span><span>{c.limit}</span></div>
                <div className="cc-f"><span>{c.info}</span>{c.canPay && <button className="btn-white" onClick={c.pay}>Pagar fatura</button>}</div>
                {c.hasParcs && (
                  <div className="cc-parc">
                    <div className="cc-f"><span>Parcelamentos</span><span>{c.future}</span></div>
                    {c.parcs.map((p, j) => <div key={j} className="cc-f strong"><span>{p.desc} <em>{p.prog}</em></span><b>{p.val}</b></div>)}
                  </div>
                )}
              </div>
            ))}
            {!v.cardRows.length && <div className="card muted">Nenhum cartão cadastrado. <button className="link" onClick={v.newCard}>Cadastrar cartão</button></div>}
          </div>
        </section>
      </div>
    </>
  );
}

function Configuracoes({ v }) {
  const exportItem = (v.profSections[1] || { items: [] }).items[1];
  return (
    <>
      <Top v={v} title="Configurações" sub="Contas, cartões, categorias e preferências." />
      <div className="grid g3">
        <section className="card">
          <div className="card-h"><h2 className="h">Contas</h2><button className="link" onClick={v.newAcc}>+ Nova conta</button></div>
          <div className="list">
            {v.mAccRows.map((a, i) => (
              <button key={i} className="li li-btn" onClick={a.edit}>
                <Tile a={a} size={38} radius={11} text={a.short} />
                <span className="li-t"><b>{a.name}</b><small>{a.kind} · {a.bal}</small></span>
                <Ic d={v.ic.chev} size={16} />
              </button>
            ))}
          </div>
          <div className="card-h" style={{ marginTop: 20 }}><h2 className="h">Cartões</h2><button className="link" onClick={v.newCard}>+ Novo cartão</button></div>
          <div className="list">
            {v.mCardRows.map((c, i) => (
              <button key={i} className="li li-btn" onClick={c.edit}>
                <span className="mini-card" style={{ background: c.color }}><i />{c.hasLogo && <img src={c.logo} alt="" />}</span>
                <span className="li-t"><b>{c.name}</b><small>{c.sub}</small></span>
                <Ic d={v.ic.chev} size={16} />
              </button>
            ))}
          </div>
        </section>
        <section className="card">
          <div className="card-h"><h2 className="h">Categorias e orçamentos</h2></div>
          {v.resumeSheet && <p className="note">Crie a categoria abaixo; você volta para o lançamento com o valor preservado.</p>}
          <div className="seg-row">{v.catTypes.map((k, i) => <button key={i} className={k.cls} onClick={k.pick}>{k.label}</button>)}</div>
          <div className="list">
            {v.catRows.map((c, i) => (
              <button key={i} className="li li-btn" onClick={c.edit}>
                <span className="dot" style={{ background: c.color }}><Ic d={c.icon} size={16} /></span>
                <span className="li-t"><b>{c.name}</b><small>{c.meta}</small></span>
                <Ic d={v.ic.edit} size={16} />
              </button>
            ))}
          </div>
          <div className="newcat">
            <label htmlFor="dnc" className="lbl">Nova categoria</label>
            <div className="row-gap">
              <input id="dnc" className="inp" placeholder="Ex.: Pets, Educação" value={v.newCat} onChange={v.onNewCat} />
              <button className="btn-dark" onClick={v.addCat}>Adicionar</button>
            </div>
            <div className="sw">{v.swatches.map((w, i) => <button key={i} aria-label={w.label} onClick={w.pick} style={{ background: w.color, outline: w.ol, outlineOffset: 3 }} />)}</div>
          </div>
        </section>
        <section className="card">
          <div className="card-h"><h2 className="h">Preferências</h2></div>
          <div className="li">
            <span className="dot" style={{ background: '#F2F1EC', color: '#111214' }}><Ic d={v.ic.eyeoff} size={16} /></span>
            <span className="li-t"><b>Ocultar valores</b><small>Esconde saldos e valores na tela</small></span>
            <button role="switch" aria-checked={v.hideAria} aria-label="Ocultar valores" onClick={v.toggleHide} className="switch" style={{ background: v.swBg }}><i style={{ left: v.swLeft }} /></button>
          </div>
          <button className="li li-btn" onClick={v.goImport}><span className="dot" style={{ background: '#E1EDFC', color: '#1F6FD1' }}><Ic d={v.ic.imp} size={16} /></span><span className="li-t"><b>Importar extrato OFX</b><small>Com checagem de duplicados</small></span><Ic d={v.ic.chev} size={16} /></button>
          {exportItem && <button className="li li-btn" onClick={exportItem.go}><span className="dot" style={{ background: '#E3F5EA', color: '#1A7F4B' }}><Ic d={v.ic.download} size={16} /></span><span className="li-t"><b>{exportItem.label}</b><small>{exportItem.sub}</small></span><Ic d={v.ic.chev} size={16} /></button>}
          <div className="profile">
            <span className="me-av" style={{ color: v.accent }}><Ic d={v.ic.user} size={20} /></span>
            <span className="li-t"><b>{v.userName}</b><small>{v.userEmail}</small></span>
          </div>
          <button className="btn-danger" onClick={v.askLogout}><Ic d={v.ic.logout} size={18} />Sair da conta</button>
        </section>
      </div>
    </>
  );
}

export default function DesktopView({ v }) {
  const page = v.isHome ? 'home' : v.isTx || v.isImport ? 'tx' : v.isReport ? 'report' : v.isWallet ? 'wallet' : 'settings';
  return (
    <div className="desk">
      <Sidebar v={v} page={page} />
      <main className="main">
        {page === 'home' && <Home v={v} />}
        {page === 'tx' && <Lancamentos v={v} />}
        {page === 'report' && <Resumo v={v} />}
        {page === 'wallet' && <Carteira v={v} />}
        {page === 'settings' && <Configuracoes v={v} />}
      </main>
    </div>
  );
}
