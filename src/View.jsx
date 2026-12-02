import React from "react";

export default function View({ v }) {
  return (
<><div className="app-root" style={{ width: '100%', maxWidth: '480px', height: '100dvh', margin: '0 auto', position: 'relative', overflow: 'hidden', background: '#F2F1EC', fontFamily: 'Inter, system-ui, sans-serif', color: '#111214' }}>

{/* ============ INÍCIO ============ */}
{(v.isHome) && (<>
<div className="scr">
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
    <div>
      <div style={{ fontSize: '14px', color: '#5F6168' }}>Bem-vindo</div>
      <div className="h" style={{ fontSize: '26px', fontWeight: '700', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '190px' }}>{v.userFirst}</div>
    </div>
    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
      <div style={{ height: '40px', borderRadius: '999px', background: '#fff', display: 'flex', alignItems: 'center', flex: 'none' }}><button onClick={v.prevM} aria-label="Mês anterior" style={{ width: '34px', height: '40px', display: 'grid', placeItems: 'center' }}><svg className="ic" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.back} /></svg></button><span style={{ fontSize: '13px', fontWeight: '700', minWidth: '62px', textAlign: 'center' }}>{v.monthLabel}</span><button onClick={v.nextM} aria-label="Próximo mês" style={{ width: '34px', height: '40px', display: 'grid', placeItems: 'center' }}><svg className="ic" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.chev} /></svg></button></div>
      <button onClick={v.goProfile} aria-label="Perfil e configurações" style={{ width: '44px', height: '44px', borderRadius: '999px', background: '#111214', color: v.accent, display: 'grid', placeItems: 'center' }}><svg className="ic" width="21" height="21" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.user} /></svg></button>
    </div>
  </div>

  {(v.reminders || []).map((m, $index) => (<React.Fragment key={$index}>
    <div style={{ background: m.bg, borderRadius: '20px', padding: '14px', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
      <span className="mini" style={{ width: '38px', height: '38px', background: '#fff', color: m.fg }}><svg className="ic" width="19" height="19" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.bell} /></svg></span>
      <div style={{ flex: '1', minWidth: '0' }}><div style={{ fontSize: '14px', fontWeight: '700', color: m.fg }}>{m.title}</div><div style={{ fontSize: '13px', color: '#3F4147' }}>{m.sub}</div></div>
      <button onClick={m.pay} style={{ flex: 'none', height: '40px', padding: '0 14px', borderRadius: '999px', background: '#111214', color: '#fff', fontSize: '13px', fontWeight: '600' }}>Já paguei</button>
    </div>
  </React.Fragment>))}
  <div style={{ background: '#111214', color: '#fff', borderRadius: '28px', padding: '22px', position: 'relative', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', right: '-40px', top: '-40px', width: '160px', height: '160px', borderRadius: '999px', background: v.accent, opacity: '0.14', pointerEvents: 'none' }}></div>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div style={{ fontSize: '14px', color: '#B9BAC0' }}>Saldo atual em contas</div>
      <button onClick={v.toggleHide} aria-label="Mostrar ou ocultar saldos" style={{ width: '44px', height: '36px', display: 'grid', placeItems: 'center', color: '#fff' }}><svg className="ic" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d={v.eyeIcon} /></svg></button>
    </div>
    <div className="h" style={{ fontSize: '38px', fontWeight: '700', margin: '2px 0 18px' }}>{v.saldoContas}</div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '10px' }}>
      <div style={{ background: '#1E1F24', borderRadius: '16px', padding: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#B9BAC0' }}><span className="mini" style={{ width: '20px', height: '20px', background: v.accent, color: '#111214' }}><svg className="ic" width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.down} /></svg></span>{v.incLabel}</div>
        <div style={{ fontSize: '17px', fontWeight: '600', marginTop: '6px' }}>{v.incStr}</div>
      </div>
      <div style={{ background: '#1E1F24', borderRadius: '16px', padding: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#B9BAC0' }}><span className="mini" style={{ width: '20px', height: '20px', background: '#FF8A80', color: '#111214' }}><svg className="ic" width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.up} /></svg></span>{v.expLabel}</div>
        <div style={{ fontSize: '17px', fontWeight: '600', marginTop: '6px' }}>{v.expStr}</div>
      </div>
    </div>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '14px', fontSize: '13px', color: '#B9BAC0' }}>
      <span>Faturas <b style={{ color: '#fff' }}>{v.billsStr}</b></span>
      <span>Patrimônio investido <b style={{ color: v.accent }}>{v.xpStr}</b></span>
    </div>
  </div>

  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '8px', margin: '16px 0 8px' }}>
    {(v.quick || []).map((q, $index) => (<React.Fragment key={$index}>
      <button onClick={q.go} style={{ background: '#fff', borderRadius: '18px', height: '84px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '12px', fontWeight: '600' }}>
        <span className="dot" style={{ background: q.bg, color: q.fg, width: '36px', height: '36px' }}><svg className="ic" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={q.icon} /></svg></span>{q.label}
      </button>
    </React.Fragment>))}
  </div>
  <button onClick={v.openParc} style={{ width: '100%', background: '#fff', borderRadius: '18px', height: '64px', display: 'flex', alignItems: 'center', gap: '12px', padding: '0 16px', boxSizing: 'border-box', textAlign: 'left', marginBottom: '24px' }}>
    <span style={{ width: '44px', height: '30px', borderRadius: '6px', background: '#111214', position: 'relative', flex: 'none' }}><span style={{ position: 'absolute', left: '6px', top: '6px', width: '9px', height: '7px', borderRadius: '2px', background: '#E6D38C' }}></span><span style={{ position: 'absolute', right: '5px', bottom: '3px', fontSize: '10px', fontWeight: '700', color: v.accent }}>12x</span></span>
    <span style={{ flex: '1' }}><span style={{ display: 'block', fontSize: '15px', fontWeight: '600' }}>Compra parcelada</span><span style={{ display: 'block', fontSize: '12px', color: '#5F6168' }}>Cartão, parcelas e valor em um só lançamento</span></span>
    <svg className="ic" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style={{ color: '#9A9CA3' }}><path d={v.ic.chev} /></svg>
  </button>

  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
    <div className="h" style={{ fontSize: '19px', fontWeight: '600' }}>Contas e cartões</div>
    <button className="link" onClick={v.goWallet}>Ver tudo</button>
  </div>
  <div className="row" style={{ margin: '0 -20px 24px', paddingLeft: '20px', paddingRight: '20px' }}>
    {(v.homeAccs || []).map((a, $index) => (<React.Fragment key={$index}>
      <div style={{ flex: 'none', width: '148px', background: '#fff', borderRadius: '20px', padding: '14px', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><span className="mini" style={{ background: a.color, fontSize: '12px', fontWeight: '700', position: 'relative', overflow: 'hidden', border: a.bd, boxSizing: 'border-box' }}>{(a.hasLogo) && (<><img src={a.logo} alt="" style={{ position: 'absolute', left: '22%', top: '22%', width: '56%', height: '56%', objectFit: 'contain' }} /></>)}{(a.noLogo) && (<>{a.ini}</>)}</span><span style={{ fontSize: '13px', color: '#5F6168' }}>{a.kind}</span></div>
        <div style={{ fontSize: '14px', fontWeight: '600', marginTop: '12px' }}>{a.name}</div>
        <div className="h" style={{ fontSize: '18px', fontWeight: '600', marginTop: '2px', color: a.valColor }}>{a.val}</div>
      </div>
    </React.Fragment>))}
  </div>

  <div className="card" style={{ marginBottom: '24px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
      <div className="h" style={{ fontSize: '17px', fontWeight: '600' }}>Orçamento do mês</div>
      <button className="link" onClick={v.goBudgets}>Ajustar</button>
    </div>
    <div style={{ fontSize: '14px', color: '#5F6168', margin: '4px 0 10px' }}><b style={{ color: '#111214' }}>{v.budSpent}</b> de {v.budTotal} · {v.budPctStr} usado</div>
    <div className="bar" style={{ height: '10px' }}><div style={{ height: '100%', borderRadius: '99px', width: `${v.budPct}%`, background: '#111214' }}></div></div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '14px' }}>
      {(v.topBudgets || []).map((b, $index) => (<React.Fragment key={$index}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="mini" style={{ background: b.color }}><svg className="ic" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d={b.icon} /></svg></span>
          <div style={{ flex: '1' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '5px' }}><span style={{ fontWeight: '600' }}>{b.name}</span><span style={{ color: b.noteColor }}>{b.note}</span></div>
            <div className="bar" style={{ height: '6px' }}><div style={{ height: '100%', borderRadius: '99px', width: `${b.pct}%`, background: b.barColor }}></div></div>
          </div>
        </div>
      </React.Fragment>))}
    </div>
  </div>

  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
    <div className="h" style={{ fontSize: '19px', fontWeight: '600' }}>Últimos lançamentos</div>
    <button className="link" onClick={v.goTx}>Ver todos</button>
  </div>
  <div className="card" style={{ padding: '6px 16px' }}>
    {(v.recent || []).map((t, $index) => (<React.Fragment key={$index}>
      <button className="tx" onClick={t.edit} style={{ width: '100%', textAlign: 'left' }}>
        <div className="dot" style={{ background: t.color }}><svg className="ic" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={t.icon} /></svg></div>
        <div style={{ flex: '1', minWidth: '0' }}><div style={{ fontSize: '15px', fontWeight: '600', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.desc}</div><div style={{ fontSize: '13px', color: '#5F6168' }}>{t.sub}</div></div>
        <div style={{ textAlign: 'right' }}><div style={{ fontWeight: '600', fontSize: '15px', color: t.amtColor }}>{t.amtStr}</div><div style={{ fontSize: '12px', color: '#5F6168' }}>{t.dayLabel}</div></div>
      </button>
    </React.Fragment>))}
    {(v.noRecent) && (<><div style={{ padding: '22px 4px', textAlign: 'center', fontSize: '14px', color: '#5F6168' }}>Nenhum lançamento ainda. Toque no <b style={{ color: '#111214' }}>+</b> para registrar o primeiro.</div></>)}
  </div>
</div>
</>)}

{/* ============ LANÇAMENTOS ============ */}
{(v.isTx) && (<>
<div className="scr">
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
    <div className="h" style={{ fontSize: '26px', fontWeight: '700' }}>Lançamentos</div>
    <button onClick={v.goImport} aria-label="Importar arquivo OFX" style={{ height: '44px', padding: '0 14px 0 12px', borderRadius: '999px', background: '#fff', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: '600' }}><svg className="ic" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.imp} /></svg>Importar OFX</button>
  </div>
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
    <div style={{ height: '40px', borderRadius: '999px', background: '#fff', display: 'flex', alignItems: 'center', flex: 'none' }}><button onClick={v.prevM} aria-label="Mês anterior" style={{ width: '34px', height: '40px', display: 'grid', placeItems: 'center' }}><svg className="ic" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.back} /></svg></button><span style={{ fontSize: '13px', fontWeight: '700', minWidth: '62px', textAlign: 'center' }}>{v.monthLabel}</span><button onClick={v.nextM} aria-label="Próximo mês" style={{ width: '34px', height: '40px', display: 'grid', placeItems: 'center' }}><svg className="ic" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.chev} /></svg></button></div>
    <button onClick={v.toggleFilters} aria-expanded={v.filtersAria} style={{ height: '40px', padding: '0 14px', borderRadius: '999px', background: v.filtersBg, color: v.filtersFg, display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: '600' }}><svg className="ic" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.filter} /></svg>{v.filtersLabel}</button>
  </div>
  {(v.showFilters) && (<>
    <div className="card" style={{ marginBottom: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <div>
        <label htmlFor="fAcc" className="lbl">Conta ou cartão</label>
        <select id="fAcc" className="inp" style={{ marginTop: '6px' }} value={v.fAcc} onChange={v.onFAcc}>{(v.fAccOpts || []).map((o, $index) => (<React.Fragment key={$index}><option value={o.id}>{o.name}</option></React.Fragment>))}</select>
      </div>
      <div>
        <label htmlFor="fCat" className="lbl">Categoria</label>
        <select id="fCat" className="inp" style={{ marginTop: '6px' }} value={v.fCat} onChange={v.onFCat}>{(v.fCatOpts || []).map((o, $index) => (<React.Fragment key={$index}><option value={o.id}>{o.name}</option></React.Fragment>))}</select>
      </div>
      <button onClick={v.clearFilters} className="link" style={{ alignSelf: 'flex-start' }}>Limpar filtros</button>
    </div>
  </>)}
  <div style={{ position: 'relative', marginBottom: '12px' }}>
    <svg className="ic" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style={{ position: 'absolute', left: '14px', top: '14px', color: '#5F6168' }}><path d={v.ic.search} /></svg>
    <label htmlFor="busca" style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden' }}>Buscar lançamento</label>
    <input id="busca" className="inp" style={{ paddingLeft: '42px' }} placeholder="Buscar por descrição ou categoria" value={v.q} onChange={v.onQ} />
  </div>
  <div className="row" style={{ margin: '0 -20px 8px', paddingLeft: '20px', paddingRight: '20px' }}>
    {(v.filters || []).map((f, $index) => (<React.Fragment key={$index}>
      <button className={f.cls} onClick={f.pick}>{f.label}</button>
    </React.Fragment>))}
  </div>
  {(v.groups || []).map((g, $index) => (<React.Fragment key={$index}>
    <div style={{ display: 'flex', justifyContent: 'space-between', margin: '16px 4px 6px', fontSize: '13px' }}><span style={{ fontWeight: '600' }}>{g.label}</span><span style={{ color: '#5F6168' }}>{g.netStr}</span></div>
    <div className="card" style={{ padding: '4px 16px' }}>
      {(g.items || []).map((t, $index) => (<React.Fragment key={$index}>
        <button className="tx" onClick={t.edit} style={{ width: '100%', textAlign: 'left' }}>
          <div className="dot" style={{ background: t.color }}><svg className="ic" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={t.icon} /></svg></div>
          <div style={{ flex: '1', minWidth: '0' }}><div style={{ fontSize: '15px', fontWeight: '600', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.desc}</div><div style={{ fontSize: '13px', color: '#5F6168' }}>{t.sub}</div></div>
          <div style={{ fontWeight: '600', fontSize: '15px', color: t.amtColor, whiteSpace: 'nowrap' }}>{t.amtStr}</div>
        </button>
      </React.Fragment>))}
    </div>
  </React.Fragment>))}
  {(v.noResults) && (<>
    <div style={{ textAlign: 'center', padding: '48px 20px', color: '#5F6168', fontSize: '15px' }}>Nada encontrado. Tente outro termo ou filtro.</div>
  </>)}
</div>
</>)}

{/* ============ RESUMO ============ */}
{(v.isReport) && (<>
<div className="scr">
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
    <div className="h" style={{ fontSize: '26px', fontWeight: '700' }}>Resumo</div>
    <div style={{ height: '40px', borderRadius: '999px', background: '#fff', display: 'flex', alignItems: 'center', flex: 'none' }}><button onClick={v.prevM} aria-label="Mês anterior" style={{ width: '34px', height: '40px', display: 'grid', placeItems: 'center' }}><svg className="ic" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.back} /></svg></button><span style={{ fontSize: '13px', fontWeight: '700', minWidth: '62px', textAlign: 'center' }}>{v.monthLabel}</span><button onClick={v.nextM} aria-label="Próximo mês" style={{ width: '34px', height: '40px', display: 'grid', placeItems: 'center' }}><svg className="ic" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.chev} /></svg></button></div>
  </div>

  <div style={{ background: '#111214', color: '#fff', borderRadius: '26px', padding: '20px', marginBottom: '12px' }}>
    <div style={{ fontSize: '14px', color: '#B9BAC0' }}>Sobrou no mês</div>
    <div className="h" style={{ fontSize: '34px', fontWeight: '700', margin: '2px 0 2px', color: v.accent }}>{v.sobraStr}</div>
    <div style={{ fontSize: '13px', color: '#B9BAC0', marginBottom: '14px' }}>Receitas − despesas · {v.sobraSub}</div>
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#B9BAC0', marginBottom: '8px' }}><span>Taxa de poupança</span><b style={{ color: '#fff' }}>{v.saveRateStr}</b></div>
    <div style={{ height: '8px', borderRadius: '99px', background: '#2A2B31', overflow: 'hidden' }}><div style={{ height: '100%', borderRadius: '99px', width: `${v.saveRate}%`, background: v.accent }}></div></div>
  </div>

  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '8px', marginBottom: '12px' }}>
    <div className="card" style={{ padding: '12px', borderRadius: '18px' }}><div style={{ fontSize: '12px', color: '#5F6168' }}>Receitas</div><div style={{ fontSize: '14px', fontWeight: '700', color: '#1A7F4B', marginTop: '4px' }}>{v.incStr}</div></div>
    <div className="card" style={{ padding: '12px', borderRadius: '18px' }}><div style={{ fontSize: '12px', color: '#5F6168' }}>Despesas</div><div style={{ fontSize: '14px', fontWeight: '700', marginTop: '4px' }}>{v.expStr}</div></div>
    <div className="card" style={{ padding: '12px', borderRadius: '18px' }}><div style={{ fontSize: '12px', color: '#5F6168' }}>Aportes</div><div style={{ fontSize: '14px', fontWeight: '700', color: '#5B4CF5', marginTop: '4px' }}>{v.invStr}</div></div>
  </div>

  <div className="card" style={{ marginBottom: '12px' }}>
    <div className="h" style={{ fontSize: '17px', fontWeight: '600', marginBottom: '12px' }}>Para onde foi o dinheiro</div>
    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
      <div style={{ position: 'relative', width: '128px', height: '128px', flex: 'none' }}>
        <svg width="128" height="128" viewBox="0 0 128 128" role="img" aria-label="Despesas por categoria">
          <circle cx="64" cy="64" r="52" fill="none" stroke="#EEEDE7" strokeWidth="16" />
          {(v.segs || []).map((g, $index) => (<React.Fragment key={$index}>
            <circle cx="64" cy="64" r="52" fill="none" strokeWidth="16" transform="rotate(-90 64 64)" style={{ stroke: g.color, strokeDasharray: g.dash, strokeDashoffset: g.off }} />
          </React.Fragment>))}
        </svg>
        <div style={{ position: 'absolute', inset: '0', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}><div style={{ fontSize: '11px', color: '#5F6168' }}>Despesas</div><div className="h" style={{ fontSize: '14px', fontWeight: '700' }}>{v.expShort}</div></div>
      </div>
      <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '7px', minWidth: '0' }}>
        {(v.legend || []).map((l, $index) => (<React.Fragment key={$index}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}><span style={{ width: '10px', height: '10px', borderRadius: '3px', background: l.color, flex: 'none' }}></span><span style={{ flex: '1', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{l.name}</span><b>{l.pct}</b></div>
        </React.Fragment>))}
      </div>
    </div>
  </div>

  <div className="card" style={{ marginBottom: '12px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '14px' }}>
      <div className="h" style={{ fontSize: '17px', fontWeight: '600' }}>Últimos 6 meses</div>
      <div style={{ display: 'flex', gap: '10px', fontSize: '12px', color: '#5F6168' }}><span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: '8px', height: '8px', borderRadius: '2px', background: '#111214' }}></span>Receitas</span><span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: '8px', height: '8px', borderRadius: '2px', background: '#C9C7BE' }}></span>Despesas</span></div>
    </div>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', height: '130px', gap: '6px' }}>
      {(v.months || []).map((m, $index) => (<React.Fragment key={$index}>
        <div style={{ flex: '1', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '3px', height: '110px' }}>
            <div style={{ width: '12px', borderRadius: '6px', height: `${m.hi}px`, background: m.ci }}></div>
            <div style={{ width: '12px', borderRadius: '6px', height: `${m.he}px`, background: '#C9C7BE' }}></div>
          </div>
          <div style={{ fontSize: '12px', color: m.lc, fontWeight: m.fw }}>{m.l}</div>
        </div>
      </React.Fragment>))}
    </div>
  </div>

  <div className="card" style={{ marginBottom: '12px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}><div className="h" style={{ fontSize: '17px', fontWeight: '600' }}>Orçamento por categoria</div><button className="link" onClick={v.goBudgets}>Ajustar</button></div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      {(v.budgets || []).map((b, $index) => (<React.Fragment key={$index}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="dot" style={{ background: b.color, width: '34px', height: '34px', borderRadius: '11px' }}><svg className="ic" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d={b.icon} /></svg></span>
          <div style={{ flex: '1' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}><span style={{ fontWeight: '600' }}>{b.name}</span><span><b>{b.spentStr}</b> <span style={{ color: '#5F6168' }}>{b.budStr}</span></span></div>
            <div className="bar" style={{ margin: '6px 0 4px' }}><div style={{ height: '100%', borderRadius: '99px', width: `${b.pct}%`, background: b.barColor }}></div></div>
            <div style={{ fontSize: '12px', color: b.noteColor }}>{b.note}</div>
          </div>
        </div>
      </React.Fragment>))}
    </div>
  </div>

  <div className="h" style={{ fontSize: '17px', fontWeight: '600', margin: '18px 0 10px' }}>Insights</div>
  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
    {(v.insights || []).map((n, $index) => (<React.Fragment key={$index}>
      <div className="card" style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', padding: '14px' }}>
        <span className="mini" style={{ width: '34px', height: '34px', background: n.bg, color: '#111214' }}><svg className="ic" width="17" height="17" viewBox="0 0 24 24" aria-hidden="true"><path d={n.icon} /></svg></span>
        <div style={{ fontSize: '14px', lineHeight: '1.45' }}>{n.text}</div>
      </div>
    </React.Fragment>))}
  </div>
</div>
</>)}

{/* ============ CARTEIRA ============ */}
{(v.isWallet) && (<>
<div className="scr">
  <div className="h" style={{ fontSize: '26px', fontWeight: '700', marginBottom: '14px' }}>Carteira</div>
  <div className="card" style={{ marginBottom: '20px' }}>
    <div style={{ fontSize: '14px', color: '#5F6168' }}>Patrimônio líquido</div>
    <div className="h" style={{ fontSize: '32px', fontWeight: '700', margin: '2px 0 12px' }}>{v.netStr}</div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '8px', fontSize: '12px', color: '#5F6168' }}>
      <div>Em contas<div style={{ fontSize: '14px', fontWeight: '600', color: '#111214', marginTop: '2px' }}>{v.saldoContas}</div></div>
      <div>Investimentos<div style={{ fontSize: '14px', fontWeight: '600', color: '#5B4CF5', marginTop: '2px' }}>{v.xpStr}</div></div>
      <div>Faturas<div style={{ fontSize: '14px', fontWeight: '600', color: '#D13438', marginTop: '2px' }}>{v.billsStr}</div></div>
    </div>
  </div>

  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
    <div className="h" style={{ fontSize: '19px', fontWeight: '600' }}>Contas</div>
    <button className="link" onClick={v.goMAccs}>Gerenciar</button>
  </div>
  <div className="card" style={{ padding: '4px 16px', marginBottom: '20px' }}>
    {(v.accRows || []).map((a, $index) => (<React.Fragment key={$index}>
      <div className="tx">
        <span className="dot" style={{ background: a.color, fontWeight: '700', fontSize: '15px', position: 'relative', overflow: 'hidden', border: a.bd, boxSizing: 'border-box' }}>{(a.hasLogo) && (<><img src={a.logo} alt="" style={{ position: 'absolute', left: '22%', top: '22%', width: '56%', height: '56%', objectFit: 'contain' }} /></>)}{(a.noLogo) && (<>{a.ini}</>)}</span>
        <div style={{ flex: '1' }}><div style={{ fontSize: '15px', fontWeight: '600' }}>{a.name}</div><div style={{ fontSize: '13px', color: '#5F6168' }}>{a.kind}</div></div>
        <div className="h" style={{ fontSize: '16px', fontWeight: '600' }}>{a.bal}</div>
      </div>
    </React.Fragment>))}
  </div>

  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
    <div className="h" style={{ fontSize: '19px', fontWeight: '600' }}>Cartões de crédito</div>
    <button className="link" onClick={v.goMCards}>Gerenciar</button>
  </div>
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '12px' }}>
    <span style={{ fontSize: '13px', color: '#5F6168' }}>{v.walletBillLabel}</span>
    <div style={{ height: '40px', borderRadius: '999px', background: '#fff', display: 'flex', alignItems: 'center', flex: 'none' }}><button onClick={v.prevM} aria-label="Mês anterior" style={{ width: '34px', height: '40px', display: 'grid', placeItems: 'center' }}><svg className="ic" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.back} /></svg></button><span style={{ fontSize: '13px', fontWeight: '700', minWidth: '62px', textAlign: 'center' }}>{v.monthLabel}</span><button onClick={v.nextM} aria-label="Próximo mês" style={{ width: '34px', height: '40px', display: 'grid', placeItems: 'center' }}><svg className="ic" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.chev} /></svg></button></div>
  </div>
  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
    {(v.cardRows || []).map((c, $index) => (<React.Fragment key={$index}>
      <div style={{ background: c.color, color: '#fff', borderRadius: '24px', padding: '18px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><span style={{ fontSize: '15px', fontWeight: '600' }}>{c.name}</span>{(c.hasLogo) && (<><img src={c.logo} alt="" style={{ height: '18px', maxWidth: '48px', objectFit: 'contain' }} /></>)}{(c.noLogo) && (<><svg className="ic" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.card} /></svg></>)}</div>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', marginTop: '10px', height: '26px', padding: '0 10px', borderRadius: '999px', background: c.stBg, color: c.stFg, fontSize: '12px', fontWeight: '700' }}>{c.stLabel}</span>
        <div style={{ fontSize: '12px', color: 'rgba(255,255,255,.75)', marginTop: '10px' }}>{c.billTitle}</div>
        <div className="h" style={{ fontSize: '28px', fontWeight: '700' }}>{c.bill}</div>
        <div style={{ fontSize: '12px', color: 'rgba(255,255,255,.8)' }}>{c.paidLine}</div>
        <div style={{ height: '6px', borderRadius: '99px', background: 'rgba(255,255,255,.2)', overflow: 'hidden', margin: '12px 0 8px' }}><div style={{ height: '100%', borderRadius: '99px', width: `${c.pct}%`, background: v.accent }}></div></div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'rgba(255,255,255,.8)' }}><span>{c.avail}</span><span>{c.limit}</span></div>
        {(c.hasNext) && (<><div style={{ fontSize: '12px', color: 'rgba(255,255,255,.8)', marginTop: '6px' }}>{c.nextLine}</div></>)}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '14px' }}>
          <span style={{ fontSize: '12px', color: 'rgba(255,255,255,.8)' }}>{c.info}</span>
          {(c.canPay) && (<><button onClick={c.pay} style={{ height: '36px', padding: '0 14px', borderRadius: '999px', background: '#fff', color: '#111214', fontSize: '13px', fontWeight: '600' }}>Pagar fatura</button></>)}
        </div>
        {(c.hasParcs) && (<>
          <div style={{ marginTop: '14px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,.15)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'rgba(255,255,255,.75)', marginBottom: '6px' }}><span>Parcelamentos</span><span>{c.future}</span></div>
            {(c.parcs || []).map((pp, $index) => (<React.Fragment key={$index}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', padding: '3px 0' }}><span>{pp.desc} <span style={{ color: 'rgba(255,255,255,.65)' }}>{pp.prog}</span></span><b>{pp.val}</b></div>
            </React.Fragment>))}
          </div>
        </>)}
      </div>
    </React.Fragment>))}
  </div>

  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '24px 0 8px' }}>
    <div className="h" style={{ fontSize: '19px', fontWeight: '600' }}>Investimentos</div>
    <button className="link" onClick={v.goMAccs}>Gerenciar</button>
  </div>
  <div className="card" style={{ padding: '4px 16px' }}>
    {(v.invRows || []).map((a, $index) => (<React.Fragment key={$index}>
      <div className="tx">
        <span className="dot" style={{ background: a.color, fontWeight: '700', fontSize: '15px', position: 'relative', overflow: 'hidden', border: a.bd, boxSizing: 'border-box' }}>{(a.hasLogo) && (<><img src={a.logo} alt="" style={{ position: 'absolute', left: '22%', top: '22%', width: '56%', height: '56%', objectFit: 'contain' }} /></>)}{(a.noLogo) && (<>{a.ini}</>)}</span>
        <div style={{ flex: '1' }}><div style={{ fontSize: '15px', fontWeight: '600' }}>{a.name}</div><div style={{ fontSize: '13px', color: '#5F6168' }}>{a.kind}</div></div>
        <div className="h" style={{ fontSize: '16px', fontWeight: '600', color: '#5B4CF5' }}>{a.bal}</div>
      </div>
    </React.Fragment>))}
  </div>
</div>
</>)}

{/* ============ PERFIL ============ */}
{(v.isProfile) && (<>
<div className="scr">
  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
    <button onClick={v.goHome} aria-label="Voltar" style={{ width: '44px', height: '44px', borderRadius: '999px', background: '#fff', display: 'grid', placeItems: 'center' }}><svg className="ic" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.back} /></svg></button>
    <div className="h" style={{ fontSize: '24px', fontWeight: '700' }}>Perfil</div>
  </div>
  <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '20px' }}>
    <span style={{ width: '56px', height: '56px', borderRadius: '999px', background: '#111214', color: v.accent, display: 'grid', placeItems: 'center', flex: 'none' }}><svg className="ic" width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.user} /></svg></span>
    <div style={{ flex: '1', minWidth: '0' }}><div className="h" style={{ fontSize: '18px', fontWeight: '700' }}>{v.userName}</div><div style={{ fontSize: '13px', color: '#5F6168' }}>{v.userEmail}</div></div>
  </div>
  {(v.profSections || []).map((sec, $index) => (<React.Fragment key={$index}>
    <div className="lbl" style={{ margin: '0 0 8px 4px' }}>{sec.title}</div>
    <div className="card" style={{ padding: '2px 16px', marginBottom: '18px' }}>
      {(sec.items || []).map((it, $index) => (<React.Fragment key={$index}>
          <button onClick={it.go} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0', textAlign: 'left' }}>
            <span className="dot" style={{ width: '36px', height: '36px', borderRadius: '11px', background: it.bg, color: it.fg }}><svg className="ic" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={it.icon} /></svg></span>
            <span style={{ flex: '1' }}><span style={{ display: 'block', fontSize: '15px', fontWeight: '600' }}>{it.label}</span><span style={{ display: 'block', fontSize: '13px', color: '#5F6168' }}>{it.sub}</span></span>
            <svg className="ic" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style={{ color: '#9A9CA3' }}><path d={v.ic.chev} /></svg>
          </button>
      </React.Fragment>))}
    </div>
  </React.Fragment>))}
  <div className="card" style={{ padding: '2px 16px', marginBottom: '18px' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0' }}>
      <span className="dot" style={{ width: '36px', height: '36px', borderRadius: '11px', background: '#F2F1EC', color: '#111214' }}><svg className="ic" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.eyeoff} /></svg></span>
      <span style={{ flex: '1' }}><span style={{ display: 'block', fontSize: '15px', fontWeight: '600' }}>Ocultar saldos</span><span style={{ display: 'block', fontSize: '13px', color: '#5F6168' }}>Esconde os valores ao abrir o app</span></span>
      <button onClick={v.toggleHide} role="switch" aria-checked={v.hideAria} aria-label="Ocultar saldos" style={{ width: '52px', height: '32px', borderRadius: '999px', background: v.swBg, position: 'relative', flex: 'none' }}><span style={{ position: 'absolute', top: '3px', left: `${v.swLeft}px`, width: '26px', height: '26px', borderRadius: '999px', background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,.2)' }}></span></button>
    </div>
  </div>
  <button onClick={v.askLogout} style={{ width: '100%', height: '54px', borderRadius: '16px', background: '#fff', color: '#D13438', fontSize: '15px', fontWeight: '600', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}><svg className="ic" width="19" height="19" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.logout} /></svg>Sair da conta</button>
  <div style={{ textAlign: 'center', fontSize: '12px', color: '#5F6168', marginTop: '14px' }}>Versão 0.1 · protótipo</div>
</div>
</>)}

{/* ============ CONTAS E CARTÕES (GESTÃO) ============ */}
{(v.isManage) && (<>
<div className="scr">
  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
    <button onClick={v.goProfileBack} aria-label="Voltar" style={{ width: '44px', height: '44px', borderRadius: '999px', background: '#fff', display: 'grid', placeItems: 'center' }}><svg className="ic" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.back} /></svg></button>
    <div className="h" style={{ fontSize: '24px', fontWeight: '700' }}>{v.manageTitle}</div>
  </div>
  {(v.manageAccs) && (<>
    <div className="card" style={{ padding: '2px 16px', marginBottom: '12px' }}>
      {(v.mAccRows || []).map((a, $index) => (<React.Fragment key={$index}>
        <button onClick={a.edit} className="tx" style={{ width: '100%', textAlign: 'left' }}>
          <span className="dot" style={{ background: a.color, fontFamily: '\'Space Grotesk\', sans-serif', fontWeight: '700', fontSize: '13px', position: 'relative', overflow: 'hidden', border: a.bd, boxSizing: 'border-box' }}>{(a.hasLogo) && (<><img src={a.logo} alt="" style={{ position: 'absolute', left: '22%', top: '22%', width: '56%', height: '56%', objectFit: 'contain' }} /></>)}{(a.noLogo) && (<>{a.short}</>)}</span>
          <div style={{ flex: '1' }}><div style={{ fontSize: '15px', fontWeight: '600' }}>{a.name}</div><div style={{ fontSize: '13px', color: '#5F6168' }}>{a.kind} · {a.bal}</div></div>
          <svg className="ic" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style={{ color: '#9A9CA3' }}><path d={v.ic.chev} /></svg>
        </button>
      </React.Fragment>))}
    </div>
    <button onClick={v.newAcc} style={{ width: '100%', height: '52px', borderRadius: '16px', border: '1.5px dashed #C9C7BE', fontSize: '15px', fontWeight: '600' }}>+ Nova conta</button>
  </>)}
  {(v.manageCards) && (<>
    <div className="card" style={{ padding: '2px 16px', marginBottom: '12px' }}>
      {(v.mCardRows || []).map((c, $index) => (<React.Fragment key={$index}>
        <button onClick={c.edit} className="tx" style={{ width: '100%', textAlign: 'left' }}>
          <span style={{ width: '52px', height: '34px', borderRadius: '7px', background: c.color, position: 'relative', flex: 'none' }}><span style={{ position: 'absolute', left: '6px', top: '6px', width: '10px', height: '7px', borderRadius: '2px', background: '#E6D38C' }}></span>{(c.hasLogo) && (<><img src={c.logo} alt="" style={{ position: 'absolute', right: '7px', bottom: '6px', height: '12px', maxWidth: '30px', objectFit: 'contain' }} /></>)}</span>
          <div style={{ flex: '1' }}><div style={{ fontSize: '15px', fontWeight: '600' }}>{c.name}</div><div style={{ fontSize: '13px', color: '#5F6168' }}>{c.sub}</div></div>
          <svg className="ic" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style={{ color: '#9A9CA3' }}><path d={v.ic.chev} /></svg>
        </button>
      </React.Fragment>))}
    </div>
    <button onClick={v.newCard} style={{ width: '100%', height: '52px', borderRadius: '16px', border: '1.5px dashed #C9C7BE', fontSize: '15px', fontWeight: '600' }}>+ Novo cartão</button>
  </>)}
</div>
</>)}

{/* ============ CATEGORIAS ============ */}
{(v.isCats) && (<>
<div className="scr">
  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
    <button onClick={v.goBack} aria-label="Voltar" style={{ width: '44px', height: '44px', borderRadius: '999px', background: '#fff', display: 'grid', placeItems: 'center' }}><svg className="ic" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.back} /></svg></button>
    <div className="h" style={{ fontSize: '24px', fontWeight: '700' }}>Categorias</div>
  </div>
  <div style={{ fontSize: '13px', color: '#5F6168', margin: '-6px 0 12px 4px' }}>Toque numa categoria para editar o nome e o orçamento mensal.</div>
  {(v.resumeSheet) && (<><div style={{ background: '#EDEBFF', color: '#3A2DB8', borderRadius: '14px', padding: '10px 12px', fontSize: '13px', fontWeight: '600', marginBottom: '12px' }}>Crie a categoria abaixo. Você volta direto para o lançamento, com o valor preservado.</div></>)}
  <div style={{ display: 'flex', gap: '4px', background: '#E7E5DE', padding: '4px', borderRadius: '14px', marginBottom: '14px' }}>
    {(v.catTypes || []).map((k, $index) => (<React.Fragment key={$index}>
      <button className={k.cls} onClick={k.pick}>{k.label}</button>
    </React.Fragment>))}
  </div>
  <div className="card" style={{ padding: '4px 16px', marginBottom: '16px' }}>
    {(v.catRows || []).map((c, $index) => (<React.Fragment key={$index}>
      <button className="tx" onClick={c.edit} style={{ width: '100%', textAlign: 'left' }}>
        <span className="dot" style={{ background: c.color }}><svg className="ic" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={c.icon} /></svg></span>
        <div style={{ flex: '1' }}><div style={{ fontSize: '15px', fontWeight: '600' }}>{c.name}</div><div style={{ fontSize: '13px', color: '#5F6168' }}>{c.meta}</div></div>
        <svg className="ic" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style={{ color: '#9A9CA3' }}><path d={v.ic.chev} /></svg>
      </button>
    </React.Fragment>))}
  </div>
  <div className="card">
    <div className="h" style={{ fontSize: '16px', fontWeight: '600', marginBottom: '10px' }}>Nova categoria</div>
    <label htmlFor="novacat" className="lbl">Nome</label>
    <input id="novacat" className="inp" style={{ margin: '6px 0 12px' }} placeholder="Ex.: Pets, Educação, Viagem" value={v.newCat} onChange={v.onNewCat} />
    <div className="lbl" style={{ marginBottom: '8px' }}>Cor</div>
    <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
      {(v.swatches || []).map((w, $index) => (<React.Fragment key={$index}>
        <button onClick={w.pick} aria-label={w.label} style={{ width: '32px', height: '32px', borderRadius: '999px', background: w.color, outline: w.ol, outlineOffset: '3px' }}></button>
      </React.Fragment>))}
    </div>
    <button onClick={v.addCat} style={{ width: '100%', height: '50px', borderRadius: '16px', background: '#111214', color: '#fff', fontSize: '15px', fontWeight: '600' }}>Adicionar categoria</button>
  </div>
</div>
</>)}

{/* ============ NAV ============ */}
<div className="nav-bar" style={{ position: 'absolute', left: '0', right: '0', bottom: '0', height: '84px', background: '#fff', borderTop: '1px solid #E4E2DA', display: 'flex', alignItems: 'flex-start', padding: '6px 8px 0', boxSizing: 'border-box' }}>
  {(v.navL || []).map((n, $index) => (<React.Fragment key={$index}>
    <button className={n.cls} onClick={n.go}><svg className="ic" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d={n.icon} /></svg>{n.label}</button>
  </React.Fragment>))}
  <div style={{ flex: '1', display: 'flex', justifyContent: 'center' }}>
    <button onClick={v.openExpense} aria-label="Novo lançamento" style={{ width: '60px', height: '60px', borderRadius: '22px', background: '#111214', color: v.accent, display: 'grid', placeItems: 'center', marginTop: '-26px', boxShadow: '0 8px 20px rgba(17,18,20,.25)' }}><svg className="ic" width="28" height="28" viewBox="0 0 24 24" aria-hidden="true" style={{ strokeWidth: '2.4' }}><path d={v.ic.plus} /></svg></button>
  </div>
  {(v.navR || []).map((n, $index) => (<React.Fragment key={$index}>
    <button className={n.cls} onClick={n.go}><svg className="ic" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d={n.icon} /></svg>{n.label}</button>
  </React.Fragment>))}
</div>

{/* ============ LANÇAMENTO RÁPIDO ============ */}
{(v.sheet) && (<>
<div style={{ position: 'absolute', inset: '0', background: 'rgba(17,18,20,.45)' }}>
  <button onClick={v.closeSheet} aria-label="Fechar" style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}></button>
  <div style={{ position: 'absolute', left: '0', right: '0', bottom: '0', background: '#fff', borderRadius: '28px 28px 0 0', padding: '10px 18px 18px', boxSizing: 'border-box' }}>
    <div style={{ width: '40px', height: '5px', borderRadius: '99px', background: '#E4E2DA', margin: '0 auto 10px' }}></div>
    {(v.isEditTx) && (<>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}><div className="h" style={{ fontSize: '17px', fontWeight: '600' }}>Editar lançamento</div><button className="link" onClick={v.deleteTx} style={{ color: '#D13438' }}>Excluir</button></div>
      {(v.hasEditInfo) && (<><div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#F2F1EC', borderRadius: '12px', padding: '6px 6px 6px 12px', marginBottom: '8px', fontSize: '13px' }}><span style={{ fontWeight: '600' }}>{v.editInfo}</span><button onClick={v.editAction} style={{ height: '32px', padding: '0 10px', borderRadius: '9px', background: '#fff', fontSize: '12px', fontWeight: '700', color: '#B4232A' }}>{v.editActionLabel}</button></div></>)}
    </>)}
    <div style={{ display: 'flex', gap: '4px', background: '#F2F1EC', padding: '4px', borderRadius: '14px' }}>
      {(v.types || []).map((k, $index) => (<React.Fragment key={$index}>
        <button className={k.cls} onClick={k.pick}>{k.label}</button>
      </React.Fragment>))}
    </div>
    <div style={{ textAlign: 'center', margin: '10px 0 8px' }}>
      {v.deskAmt ? (<div className="amt-field" style={{ color: v.sAccent }}><span className="h">R$</span><input className="h" aria-label="Valor" inputMode="numeric" autoFocus placeholder="0,00" value={v.amtInput} onChange={v.onAmtInput} onKeyDown={v.onAmtKey} style={{ color: v.sAccent }} /></div>) : (<div className="h" style={{ fontSize: '40px', fontWeight: '700', color: v.sAccent }}>{v.amtStr}</div>)}
      <div style={{ fontSize: '12px', color: '#5F6168' }}>{v.sheetHint}</div>
    </div>
    {(v.notTransfer) && (<>
    <div className="lbl" style={{ marginBottom: '6px' }}>Categoria</div>
    <div style={{ position: 'relative', margin: '0 -18px 10px' }}>
    <div className="row" style={{ paddingLeft: '18px', paddingRight: '40px' }}>
      {(v.sheetCats || []).map((c, $index) => (<React.Fragment key={$index}>
        <button className={c.cls} onClick={c.pick}><span className="mini" style={{ background: c.color }}><svg className="ic" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d={c.icon} /></svg></span>{c.name}</button>
      </React.Fragment>))}
      <button className="chip t" onClick={v.newCatFromSheet} style={{ borderStyle: 'dashed' }}>+ Nova</button>
    </div>
    <div style={{ position: 'absolute', right: '0', top: '0', bottom: '2px', width: '36px', pointerEvents: 'none', background: 'linear-gradient(to right, rgba(255,255,255,0), #fff)' }}></div>
    </div>
    </>)}
    <div className="lbl" style={{ marginBottom: '6px' }}>{v.accLabel}</div>
    <div className="row" style={{ margin: '0 -18px 10px', padding: '4px 18px', alignItems: 'center', gap: '12px' }}>
      {(v.sheetAccs || []).map((a, $index) => (<React.Fragment key={$index}>
        <button onClick={a.pick} aria-label={a.name} style={{ flex: 'none', position: 'relative', width: `${a.w}px`, height: `${a.h}px`, borderRadius: `${a.r}px`, background: a.color, border: a.bd, overflow: 'hidden', boxSizing: 'border-box', color: '#fff', outline: a.ol, outlineOffset: '3px', fontFamily: '\'Space Grotesk\', sans-serif', fontWeight: '700' }}>
          {(a.isCard) && (<>
            <span style={{ position: 'absolute', left: '8px', top: '8px', width: '11px', height: '8px', borderRadius: '2px', background: '#E6D38C' }}></span>
            {(a.hasLogo) && (<><img src={a.logo} alt="" style={{ position: 'absolute', right: '7px', bottom: '6px', height: '12px', maxWidth: '30px', objectFit: 'contain' }} /></>)}{(a.noLogo) && (<><span style={{ position: 'absolute', right: '8px', bottom: '5px', fontSize: '12px' }}>{a.short}</span></>)}
          </>)}
          {(a.isAcc) && (<>{(a.hasLogo) && (<><img src={a.logo} alt="" style={{ position: 'absolute', left: '22%', top: '22%', width: '56%', height: '56%', objectFit: 'contain' }} /></>)}{(a.noLogo) && (<><span style={{ fontSize: '14px' }}>{a.short}</span></>)}</>)}
        </button>
      </React.Fragment>))}
    </div>
    {(v.isTransfer) && (<>
    <div className="lbl" style={{ marginBottom: '6px' }}>{v.toLabel}</div>
    <div className="row" style={{ margin: '0 -18px 10px', padding: '4px 18px', alignItems: 'center', gap: '12px' }}>
      {(v.sheetTo || []).map((a, $index) => (<React.Fragment key={$index}>
        <button onClick={a.pick} aria-label={a.name} style={{ flex: 'none', position: 'relative', width: `${a.w}px`, height: `${a.h}px`, borderRadius: `${a.r}px`, background: a.color, border: a.bd, overflow: 'hidden', boxSizing: 'border-box', color: '#fff', outline: a.ol, outlineOffset: '3px', fontFamily: '\'Space Grotesk\', sans-serif', fontWeight: '700' }}>
          {(a.isCard) && (<>
            <span style={{ position: 'absolute', left: '8px', top: '8px', width: '11px', height: '8px', borderRadius: '2px', background: '#E6D38C' }}></span>
            {(a.hasLogo) && (<><img src={a.logo} alt="" style={{ position: 'absolute', right: '7px', bottom: '6px', height: '12px', maxWidth: '30px', objectFit: 'contain' }} /></>)}{(a.noLogo) && (<><span style={{ position: 'absolute', right: '8px', bottom: '5px', fontSize: '12px' }}>{a.short}</span></>)}
          </>)}
          {(a.isAcc) && (<>{(a.hasLogo) && (<><img src={a.logo} alt="" style={{ position: 'absolute', left: '22%', top: '22%', width: '56%', height: '56%', objectFit: 'contain' }} /></>)}{(a.noLogo) && (<><span style={{ fontSize: '14px' }}>{a.short}</span></>)}</>)}
        </button>
      </React.Fragment>))}
    </div>
    </>)}
    <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
      <button className={v.todayCls} onClick={v.pickToday} style={{ height: '36px' }}>Hoje</button>
      <button className={v.otherCls} onClick={v.openCal} style={{ height: '36px', gap: '6px' }}><svg className="ic" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.cal} /></svg>{v.otherLabel}</button>
    </div>
    <label htmlFor="desc" style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden' }}>Descrição</label>
    <input id="desc" className="inp" style={{ marginBottom: '10px', height: '42px' }} placeholder="Descrição (opcional)" value={v.desc} onChange={v.onDesc} onFocus={v.descOn} onBlur={v.descOff} />
    {(v.keypadOn) && (<>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '6px', marginBottom: '10px' }}>
      {(v.keys || []).map((k, $index) => (<React.Fragment key={$index}>
        <button className="key" onClick={k.press} aria-label={k.aria}>{k.label}</button>
      </React.Fragment>))}
    </div>
    </>)}
    <div style={{ display: 'flex', gap: '8px' }}>
      {(v.notEditTx) && (<><button onClick={v.saveAgain} style={{ flex: 'none', height: '54px', padding: '0 16px', borderRadius: '16px', background: '#F2F1EC', fontSize: '14px', fontWeight: '600' }}>Salvar + novo</button></>)}
      <button onClick={v.save} style={{ flex: '1', height: '54px', borderRadius: '16px', background: v.sAccent, color: '#fff', fontSize: '16px', fontWeight: '600', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}><svg className="ic" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.check} /></svg>{v.saveLabel}</button>
    </div>
  </div>
</div>
</>)}

{/* ============ COMPRA PARCELADA ============ */}
{(v.parcSheet) && (<>
<div style={{ position: 'absolute', inset: '0', background: 'rgba(17,18,20,.45)' }}>
  <button onClick={v.closeParc} aria-label="Fechar" style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}></button>
  <div style={{ position: 'absolute', left: '0', right: '0', bottom: '0', maxHeight: '800px', overflowY: 'auto', background: '#fff', borderRadius: '28px 28px 0 0', padding: '10px 20px 22px', boxSizing: 'border-box', scrollbarWidth: 'none' }}>
    <div style={{ width: '40px', height: '5px', borderRadius: '99px', background: '#E4E2DA', margin: '0 auto 12px' }}></div>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
      <div className="h" style={{ fontSize: '20px', fontWeight: '700' }}>Compra parcelada</div>
      <button onClick={v.closeParc} aria-label="Fechar" style={{ width: '40px', height: '40px', borderRadius: '999px', background: '#F2F1EC', display: 'grid', placeItems: 'center' }}><svg className="ic" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.close} /></svg></button>
    </div>
    <label htmlFor="pdesc" className="lbl">O que você comprou</label>
    <input id="pdesc" className="inp" style={{ margin: '6px 0 14px' }} placeholder="Ex.: Notebook, Geladeira, Passagem" value={v.pDesc} onChange={v.onPDesc} />
    <div className="lbl" style={{ marginBottom: '6px' }}>Cartão</div>
    <div className="row" style={{ padding: '4px 2px 12px', alignItems: 'center', gap: '12px' }}>
      {(v.parcCards || []).map((a, $index) => (<React.Fragment key={$index}>
        <button onClick={a.pick} aria-label={a.name} style={{ flex: 'none', position: 'relative', width: `${a.w}px`, height: `${a.h}px`, borderRadius: `${a.r}px`, background: a.color, border: a.bd, overflow: 'hidden', boxSizing: 'border-box', color: '#fff', outline: a.ol, outlineOffset: '3px', fontFamily: '\'Space Grotesk\', sans-serif', fontWeight: '700' }}>
          {(a.isCard) && (<>
            <span style={{ position: 'absolute', left: '8px', top: '8px', width: '11px', height: '8px', borderRadius: '2px', background: '#E6D38C' }}></span>
            {(a.hasLogo) && (<><img src={a.logo} alt="" style={{ position: 'absolute', right: '7px', bottom: '6px', height: '12px', maxWidth: '30px', objectFit: 'contain' }} /></>)}{(a.noLogo) && (<><span style={{ position: 'absolute', right: '8px', bottom: '5px', fontSize: '12px' }}>{a.short}</span></>)}
          </>)}
          {(a.isAcc) && (<>{(a.hasLogo) && (<><img src={a.logo} alt="" style={{ position: 'absolute', left: '22%', top: '22%', width: '56%', height: '56%', objectFit: 'contain' }} /></>)}{(a.noLogo) && (<><span style={{ fontSize: '14px' }}>{a.short}</span></>)}</>)}
        </button>
      </React.Fragment>))}
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '10px', marginBottom: '8px' }}>
      <div>
        <div className="lbl" style={{ marginBottom: '6px' }}>Parcelas</div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '50px', borderRadius: '14px', border: '1.5px solid #E4E2DA', padding: '0 4px' }}>
          <button onClick={v.pMinus} aria-label="Menos parcelas" style={{ width: '40px', height: '40px', borderRadius: '11px', background: '#F2F1EC', fontSize: '20px', fontWeight: '600' }}>−</button>
          <span className="h" style={{ fontSize: '20px', fontWeight: '700' }}>{v.pNStr}</span>
          <button onClick={v.pPlus} aria-label="Mais parcelas" style={{ width: '40px', height: '40px', borderRadius: '11px', background: '#F2F1EC', fontSize: '20px', fontWeight: '600' }}>+</button>
        </div>
      </div>
      <div>
        <label htmlFor="pval" className="lbl">Valor da parcela</label>
        <div style={{ position: 'relative', marginTop: '6px' }}>
          <span style={{ position: 'absolute', left: '12px', top: '15px', fontSize: '15px', fontWeight: '600', color: '#5F6168' }}>R$</span>
          <input id="pval" className="inp h" inputMode="decimal" style={{ height: '50px', paddingLeft: '40px', fontSize: '18px', fontWeight: '600' }} placeholder="0,00" value={v.pVal} onChange={v.onPVal} />
        </div>
      </div>
    </div>
    <div className="row" style={{ marginBottom: '14px' }}>
      {(v.pQuick || []).map((q, $index) => (<React.Fragment key={$index}>
        <button className={q.cls} onClick={q.pick} style={{ height: '34px', fontSize: '13px' }}>{q.label}</button>
      </React.Fragment>))}
    </div>
    <div className="lbl" style={{ marginBottom: '6px' }}>Categoria</div>
    <div className="row" style={{ margin: '0 -20px 14px', paddingLeft: '20px', paddingRight: '20px' }}>
      {(v.parcCats || []).map((c, $index) => (<React.Fragment key={$index}>
        <button className={c.cls} onClick={c.pick}><span className="mini" style={{ background: c.color }}><svg className="ic" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d={c.icon} /></svg></span>{c.name}</button>
      </React.Fragment>))}
    </div>
    <div className="lbl" style={{ marginBottom: '6px' }}>Data da compra (1ª parcela)</div>
    <div style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
      <button className={v.pTodayCls} onClick={v.pToday} style={{ height: '36px' }}>Hoje</button>
      <button className={v.pOtherCls} onClick={v.pOpenCal} style={{ height: '36px', gap: '6px' }}><svg className="ic" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.cal} /></svg>{v.pOtherLabel}</button>
    </div>
    <div style={{ background: '#F2F1EC', borderRadius: '16px', padding: '14px', marginBottom: '14px' }}>
      <div className="h" style={{ fontSize: '18px', fontWeight: '700' }}>{v.pSum1}</div>
      <div style={{ fontSize: '13px', color: '#5F6168', marginTop: '2px' }}>{v.pSum2}</div>
    </div>
    <button onClick={v.saveParc} style={{ width: '100%', height: '54px', borderRadius: '16px', background: '#111214', color: '#fff', fontSize: '16px', fontWeight: '600' }}>Lançar parcelamento</button>
  </div>
</div>
</>)}
{/* ============ CADASTRO DE CARTÃO ============ */}
{(v.cardForm) && (<>
<div style={{ position: 'absolute', inset: '0', background: 'rgba(17,18,20,.45)' }}>
  <button onClick={v.closeCardForm} aria-label="Fechar" style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}></button>
  <div style={{ position: 'absolute', left: '0', right: '0', bottom: '0', maxHeight: '800px', overflowY: 'auto', background: '#fff', borderRadius: '28px 28px 0 0', padding: '10px 20px 22px', boxSizing: 'border-box', scrollbarWidth: 'none' }}>
    <div style={{ width: '40px', height: '5px', borderRadius: '99px', background: '#E4E2DA', margin: '0 auto 12px' }}></div>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
      <div className="h" style={{ fontSize: '20px', fontWeight: '700' }}>{v.cfTitle}</div>
      <button onClick={v.closeCardForm} aria-label="Fechar" style={{ width: '40px', height: '40px', borderRadius: '999px', background: '#F2F1EC', display: 'grid', placeItems: 'center' }}><svg className="ic" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.close} /></svg></button>
    </div>
    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
      <div style={{ width: '200px', height: '122px', borderRadius: '16px', background: v.cfColor, color: '#fff', position: 'relative', boxShadow: '0 10px 24px rgba(0,0,0,.18)' }}>
        <span style={{ position: 'absolute', left: '16px', top: '18px', width: '26px', height: '19px', borderRadius: '4px', background: '#E6D38C' }}></span>
        <span style={{ position: 'absolute', left: '16px', bottom: '14px', fontSize: '13px', fontWeight: '600' }}>{v.cfPreviewName}</span>
        <span className="h" style={{ position: 'absolute', right: '16px', top: '14px', fontSize: '16px', fontWeight: '700' }}>{v.cfShort}</span>
      </div>
    </div>
    <label htmlFor="cfname" className="lbl">Nome do cartão</label>
    <input id="cfname" className="inp" style={{ margin: '6px 0 12px' }} placeholder="Ex.: Nubank Ultravioleta" value={v.cfName} onChange={v.onCfName} />
    <div className="lbl" style={{ marginBottom: '8px' }}>Cor</div>
    <div style={{ display: 'flex', gap: '10px', marginBottom: '14px' }}>
      {(v.cfSwatches || []).map((w, $index) => (<React.Fragment key={$index}>
        <button onClick={w.pick} aria-label={w.label} style={{ width: '32px', height: '32px', borderRadius: '999px', background: w.color, outline: w.ol, outlineOffset: '3px' }}></button>
      </React.Fragment>))}
    </div>
    <label htmlFor="cflim" className="lbl">Limite</label>
    <div style={{ position: 'relative', margin: '6px 0 12px' }}>
      <span style={{ position: 'absolute', left: '14px', top: '13px', fontSize: '15px', fontWeight: '600', color: '#5F6168' }}>R$</span>
      <input id="cflim" className="inp" inputMode="decimal" style={{ paddingLeft: '42px' }} placeholder="0,00" value={v.cfLimit} onChange={v.onCfLimit} />
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '10px', marginBottom: '14px' }}>
      <div>
        <label htmlFor="cfclose" className="lbl">Fecha dia</label>
        <select id="cfclose" className="inp" style={{ marginTop: '6px' }} value={v.cfClose} onChange={v.onCfClose}>{(v.monthDays || []).map((o, $index) => (<React.Fragment key={$index}><option value={o.v}>{o.v}</option></React.Fragment>))}</select>
      </div>
      <div>
        <label htmlFor="cfdue" className="lbl">Vence dia</label>
        <select id="cfdue" className="inp" style={{ marginTop: '6px' }} value={v.cfDue} onChange={v.onCfDue}>{(v.monthDays || []).map((o, $index) => (<React.Fragment key={$index}><option value={o.v}>{o.v}</option></React.Fragment>))}</select>
      </div>
    </div>
    <div className="lbl" style={{ marginBottom: '4px' }}>Lembrete de pagamento</div>
    <div style={{ fontSize: '13px', color: '#5F6168', marginBottom: '8px' }}>O aviso aparece no Início até você marcar a fatura como paga.</div>
    <div className="row" style={{ marginBottom: '18px' }}>
      {(v.cfRemind || []).map((q, $index) => (<React.Fragment key={$index}>
        <button className={q.cls} onClick={q.pick} style={{ height: '36px', fontSize: '13px' }}>{q.label}</button>
      </React.Fragment>))}
    </div>
    <button onClick={v.saveCard} style={{ width: '100%', height: '54px', borderRadius: '16px', background: '#111214', color: '#fff', fontSize: '16px', fontWeight: '600' }}>Salvar cartão</button>
  </div>
</div>
</>)}
{(v.accForm) && (<>
<div style={{ position: 'absolute', inset: '0', background: 'rgba(17,18,20,.45)' }}>
  <button onClick={v.closeAccForm} aria-label="Fechar" style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}></button>
  <div style={{ position: 'absolute', left: '0', right: '0', bottom: '0', background: '#fff', borderRadius: '28px 28px 0 0', padding: '10px 20px 22px', boxSizing: 'border-box' }}>
    <div style={{ width: '40px', height: '5px', borderRadius: '99px', background: '#E4E2DA', margin: '0 auto 12px' }}></div>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><span className="dot" style={{ width: '44px', height: '44px', borderRadius: '14px', background: v.afColor, fontFamily: '\'Space Grotesk\', sans-serif', fontWeight: '700', fontSize: '14px' }}>{v.afShort}</span><div className="h" style={{ fontSize: '20px', fontWeight: '700' }}>{v.afTitle}</div></div>
      <button onClick={v.closeAccForm} aria-label="Fechar" style={{ width: '40px', height: '40px', borderRadius: '999px', background: '#F2F1EC', display: 'grid', placeItems: 'center' }}><svg className="ic" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.close} /></svg></button>
    </div>
    <label htmlFor="afname" className="lbl">Nome da conta</label>
    <input id="afname" className="inp" style={{ margin: '6px 0 12px' }} placeholder="Ex.: Inter, Caixa, Poupança" value={v.afName} onChange={v.onAfName} />
    <div className="lbl" style={{ marginBottom: '6px' }}>Tipo</div>
    <div className="row" style={{ marginBottom: '12px' }}>
      {(v.afKinds || []).map((k, $index) => (<React.Fragment key={$index}><button className={k.cls} onClick={k.pick} style={{ height: '36px', fontSize: '13px' }}>{k.label}</button></React.Fragment>))}
    </div>
    <label htmlFor="afbal" className="lbl">Saldo atual</label>
    <div style={{ position: 'relative', margin: '6px 0 12px' }}>
      <span style={{ position: 'absolute', left: '14px', top: '13px', fontSize: '15px', fontWeight: '600', color: '#5F6168' }}>R$</span>
      <input id="afbal" className="inp" inputMode="decimal" style={{ paddingLeft: '42px' }} placeholder="0,00" value={v.afBal} onChange={v.onAfBal} />
    </div>
    <div className="lbl" style={{ marginBottom: '8px' }}>Cor</div>
    <div style={{ display: 'flex', gap: '10px', marginBottom: '18px' }}>
      {(v.afSwatches || []).map((w, $index) => (<React.Fragment key={$index}>
        <button onClick={w.pick} aria-label={w.label} style={{ width: '32px', height: '32px', borderRadius: '999px', background: w.color, outline: w.ol, outlineOffset: '3px' }}></button>
      </React.Fragment>))}
    </div>
    <button onClick={v.saveAcc} style={{ width: '100%', height: '54px', borderRadius: '16px', background: '#111214', color: '#fff', fontSize: '16px', fontWeight: '600' }}>Salvar conta</button>
  </div>
</div>
</>)}

{/* ============ PAGAMENTO DE FATURA (DETALHE) ============ */}
{(v.bpOpen) && (<>
<div style={{ position: 'absolute', inset: '0', background: 'rgba(17,18,20,.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
  <div style={{ background: '#fff', borderRadius: '24px', padding: '22px', width: '100%' }}>
    <div className="lbl" style={{ marginBottom: '6px' }}>Pagamento de fatura</div>
    <div className="h" style={{ fontSize: '28px', fontWeight: '700' }}>{v.bpAmt}</div>
    <div style={{ fontSize: '14px', color: '#5F6168', margin: '4px 0 18px' }}>{v.bpInfo}</div>
    <div style={{ display: 'flex', gap: '8px' }}>
      <button onClick={v.bpClose} style={{ flex: '1', height: '50px', borderRadius: '14px', background: '#F2F1EC', fontSize: '15px', fontWeight: '600' }}>Fechar</button>
      <button onClick={v.bpDelete} style={{ flex: '1', height: '50px', borderRadius: '14px', background: '#D13438', color: '#fff', fontSize: '14px', fontWeight: '600' }}>Desfazer pagamento</button>
    </div>
  </div>
</div>
</>)}

{/* ============ PRIMEIRO ACESSO ============ */}
{(v.obOpen) && (<>
<div style={{ position: 'absolute', inset: '0', background: '#F2F1EC', display: 'flex', flexDirection: 'column' }}>
  <div style={{ flex: '1', overflowY: 'auto', padding: '24px 20px', scrollbarWidth: 'none' }}>
    <div style={{ display: 'flex', gap: '6px', marginBottom: '22px' }}>
      {(v.obDots || []).map((d, $index) => (<React.Fragment key={$index}><span style={{ flex: '1', height: '5px', borderRadius: '99px', background: d.bg }}></span></React.Fragment>))}
    </div>
    <div className="lbl" style={{ marginBottom: '6px' }}>{v.obStepLabel}</div>
    <div className="h" style={{ fontSize: '26px', fontWeight: '700', lineHeight: '1.15', marginBottom: '6px' }}>{v.obTitle}</div>
    <div style={{ fontSize: '14px', color: '#5F6168', marginBottom: '18px' }}>{v.obSub}</div>
    {(v.obIsBanks) && (<>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '8px' }}>
        {(v.obBankOpts || []).map((b, $index) => (<React.Fragment key={$index}>
          <button onClick={b.pick} aria-pressed={b.aria} style={{ height: '56px', borderRadius: '16px', background: '#fff', display: 'flex', alignItems: 'center', gap: '10px', padding: '0 12px', outline: b.ol, outlineOffset: '-2px', textAlign: 'left' }}>
            <span className="mini" style={{ width: '32px', height: '32px', borderRadius: '10px', background: b.color, fontSize: '11px', fontWeight: '700', fontFamily: '\'Space Grotesk\', sans-serif', position: 'relative', overflow: 'hidden', border: b.bd, boxSizing: 'border-box' }}>{(b.hasLogo) && (<><img src={b.logo} alt="" style={{ position: 'absolute', left: '22%', top: '22%', width: '56%', height: '56%', objectFit: 'contain' }} /></>)}{(b.noLogo) && (<>{b.short}</>)}</span><span style={{ fontSize: '14px', fontWeight: '600', flex: '1' }}>{b.name}</span>
          </button>
        </React.Fragment>))}
      </div>
      {(v.hasObBal) && (<>
        <div className="lbl" style={{ margin: '20px 0 8px' }}>Quanto tem hoje em cada uma</div>
        <div className="card" style={{ padding: '4px 14px' }}>
          {(v.obBalRows || []).map((r, $index) => (<React.Fragment key={$index}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 0' }}>
              <label htmlFor={r.id} style={{ flex: '1', fontSize: '14px', fontWeight: '600' }}>{r.name}</label>
              <span style={{ fontSize: '14px', color: '#5F6168' }}>R$</span>
              <input id={r.id} className="inp" inputMode="decimal" placeholder="0,00" value={r.val} onChange={r.on} style={{ width: '130px', height: '42px', textAlign: 'right' }} />
            </div>
          </React.Fragment>))}
        </div>
      </>)}
    </>)}
    {(v.obIsCards) && (<>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {(v.obCardOpts || []).map((b, $index) => (<React.Fragment key={$index}>
          <div style={{ background: '#fff', borderRadius: '16px', padding: '8px 12px', outline: b.ol, outlineOffset: '-2px' }}>
            <button onClick={b.pick} aria-pressed={b.aria} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '10px', height: '48px', textAlign: 'left' }}>
              <span style={{ width: '48px', height: '32px', borderRadius: '7px', background: b.color, position: 'relative', flex: 'none' }}><span style={{ position: 'absolute', left: '6px', top: '6px', width: '10px', height: '7px', borderRadius: '2px', background: '#E6D38C' }}></span>{(b.hasLogo) && (<><img src={b.logo} alt="" style={{ position: 'absolute', right: '7px', bottom: '6px', height: '12px', maxWidth: '30px', objectFit: 'contain' }} /></>)}</span>
              <span style={{ fontSize: '14px', fontWeight: '600', flex: '1' }}>{b.name}</span>
            </button>
            {(b.on) && (<>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '8px', padding: '4px 0 6px' }}>
                <div><label htmlFor={`obl-${b.k}`} style={{ fontSize: '12px', color: '#5F6168' }}>Limite</label><input id={`obl-${b.k}`} className="inp" inputMode="decimal" placeholder="R$ 0,00" value={b.limit} onChange={b.onLimit} style={{ height: '40px', marginTop: '4px', padding: '0 8px', fontSize: '14px' }} /></div>
                <div><label htmlFor={`obc-${b.k}`} style={{ fontSize: '12px', color: '#5F6168' }}>Fecha dia</label><select id={`obc-${b.k}`} className="inp" value={b.close} onChange={b.onClose} style={{ height: '40px', marginTop: '4px', padding: '0 6px', fontSize: '14px' }}>{(v.monthDays || []).map((o, $index) => (<React.Fragment key={$index}><option value={o.v}>{o.v}</option></React.Fragment>))}</select></div>
                <div><label htmlFor={`obd-${b.k}`} style={{ fontSize: '12px', color: '#5F6168' }}>Vence dia</label><select id={`obd-${b.k}`} className="inp" value={b.due} onChange={b.onDue} style={{ height: '40px', marginTop: '4px', padding: '0 6px', fontSize: '14px' }}>{(v.monthDays || []).map((o, $index) => (<React.Fragment key={$index}><option value={o.v}>{o.v}</option></React.Fragment>))}</select></div>
              </div>
            </>)}
          </div>
        </React.Fragment>))}
      </div>
    </>)}
    {(v.obIsCats) && (<>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {(v.obCatOpts || []).map((c, $index) => (<React.Fragment key={$index}>
          <button className={c.cls} onClick={c.pick} aria-pressed={c.aria}><span className="mini" style={{ background: c.color }}><svg className="ic" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d={c.icon} /></svg></span>{c.name}</button>
        </React.Fragment>))}
      </div>
    </>)}
  </div>
  <div style={{ padding: '12px 20px 24px', display: 'flex', gap: '8px', background: '#F2F1EC' }}>
    <button onClick={v.obBack} style={{ flex: 'none', height: '54px', padding: '0 18px', borderRadius: '16px', background: '#fff', fontSize: '14px', fontWeight: '600' }}>{v.obBackLabel}</button>
    <button onClick={v.obNext} style={{ flex: '1', height: '54px', borderRadius: '16px', background: '#111214', color: '#fff', fontSize: '16px', fontWeight: '600' }}>{v.obNextLabel}</button>
  </div>
</div>
</>)}

{/* ============ SAIR ============ */}
{(v.logoutAsk) && (<>
<div style={{ position: 'absolute', inset: '0', background: 'rgba(17,18,20,.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
  <div style={{ background: '#fff', borderRadius: '24px', padding: '22px', width: '100%', textAlign: 'center' }}>
    <div className="h" style={{ fontSize: '20px', fontWeight: '700', marginBottom: '6px' }}>Sair da conta?</div>
    <div style={{ fontSize: '14px', color: '#5F6168', marginBottom: '18px' }}>Seus dados ficam salvos. É só entrar de novo para continuar.</div>
    <div style={{ display: 'flex', gap: '8px' }}>
      <button onClick={v.cancelLogout} style={{ flex: '1', height: '50px', borderRadius: '14px', background: '#F2F1EC', fontSize: '15px', fontWeight: '600' }}>Cancelar</button>
      <button onClick={v.doLogout} style={{ flex: '1', height: '50px', borderRadius: '14px', background: '#D13438', color: '#fff', fontSize: '15px', fontWeight: '600' }}>Sair</button>
    </div>
  </div>
</div>
</>)}
{(v.loggedOut) && (<>
<div style={{ position: 'absolute', inset: '0', background: '#111214', color: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '28px 24px 40px', boxSizing: 'border-box' }}>
  <span style={{ width: '64px', height: '64px', borderRadius: '20px', background: v.accent, color: '#111214', display: 'grid', placeItems: 'center', marginBottom: '20px' }}><svg className="ic" width="30" height="30" viewBox="0 0 24 24" aria-hidden="true" style={{ strokeWidth: '2.2' }}><path d={v.ic.wallet} /></svg></span>
  <div className="h" style={{ fontSize: '34px', fontWeight: '700', lineHeight: '1.1', marginBottom: '10px' }}>Seu dinheiro,<br />sob controle.</div>
  <div style={{ fontSize: '15px', color: '#B9BAC0', marginBottom: '28px' }}>Lançamentos rápidos, saldos sempre em dia.</div>
  <button onClick={v.doLogin} style={{ height: '56px', borderRadius: '16px', background: v.accent, color: '#111214', fontSize: '16px', fontWeight: '700', marginBottom: '10px' }}>Entrar</button>
  <button onClick={v.startOnboarding} style={{ height: '48px', borderRadius: '16px', color: '#fff', fontSize: '15px', fontWeight: '600' }}>Criar conta</button>
</div>
</>)}

{/* ============ PAGAR FATURA ============ */}
{(v.paySheet) && (<>
<div style={{ position: 'absolute', inset: '0', background: 'rgba(17,18,20,.45)' }}>
  <button onClick={v.closePay} aria-label="Fechar" style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}></button>
  <div style={{ position: 'absolute', left: '0', right: '0', bottom: '0', maxHeight: '800px', overflowY: 'auto', background: '#fff', borderRadius: '28px 28px 0 0', padding: '10px 20px 22px', boxSizing: 'border-box', scrollbarWidth: 'none' }}>
    <div style={{ width: '40px', height: '5px', borderRadius: '99px', background: '#E4E2DA', margin: '0 auto 12px' }}></div>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
      <div className="h" style={{ fontSize: '20px', fontWeight: '700' }}>Pagar fatura</div>
      <button onClick={v.closePay} aria-label="Fechar" style={{ width: '40px', height: '40px', borderRadius: '999px', background: '#F2F1EC', display: 'grid', placeItems: 'center' }}><svg className="ic" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.close} /></svg></button>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
      <span style={{ width: '56px', height: '38px', borderRadius: '8px', background: v.payColor, position: 'relative', flex: 'none' }}><span style={{ position: 'absolute', left: '7px', top: '7px', width: '11px', height: '8px', borderRadius: '2px', background: '#E6D38C' }}></span></span>
      <div><div style={{ fontSize: '15px', fontWeight: '600' }}>{v.payName}</div><div style={{ fontSize: '13px', color: '#5F6168' }}>{v.payInfo}</div></div>
    </div>
    <div style={{ textAlign: 'center', background: '#F2F1EC', borderRadius: '18px', padding: '16px', marginBottom: '16px' }}>
      <label htmlFor="payval" style={{ fontSize: '13px', color: '#5F6168' }}>Valor pago · fatura de {v.payAmt}</label>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginTop: '4px' }}><span className="h" style={{ fontSize: '24px', fontWeight: '600', color: '#5F6168' }}>R$</span><input id="payval" className="h" inputMode="decimal" value={v.payVal} onChange={v.onPayVal} style={{ width: '180px', border: '0', background: 'transparent', fontSize: '34px', fontWeight: '700', textAlign: 'left', outline: 'none', color: '#111214' }} /></div>
      <div style={{ fontSize: '12px', color: v.payNoteColor, marginTop: '4px' }}>{v.payNote}</div>
    </div>
    <div className="lbl" style={{ marginBottom: '6px' }}>Pago com</div>
    <div className="row" style={{ padding: '4px 2px 16px', alignItems: 'center', gap: '12px' }}>
      {(v.payAccs || []).map((a, $index) => (<React.Fragment key={$index}>
        <button onClick={a.pick} aria-label={a.name} style={{ flex: 'none', position: 'relative', width: `${a.w}px`, height: `${a.h}px`, borderRadius: `${a.r}px`, background: a.color, border: a.bd, overflow: 'hidden', boxSizing: 'border-box', color: '#fff', outline: a.ol, outlineOffset: '3px', fontFamily: '\'Space Grotesk\', sans-serif', fontWeight: '700' }}>
          {(a.isCard) && (<>
            <span style={{ position: 'absolute', left: '8px', top: '8px', width: '11px', height: '8px', borderRadius: '2px', background: '#E6D38C' }}></span>
            {(a.hasLogo) && (<><img src={a.logo} alt="" style={{ position: 'absolute', right: '7px', bottom: '6px', height: '12px', maxWidth: '30px', objectFit: 'contain' }} /></>)}{(a.noLogo) && (<><span style={{ position: 'absolute', right: '8px', bottom: '5px', fontSize: '12px' }}>{a.short}</span></>)}
          </>)}
          {(a.isAcc) && (<>{(a.hasLogo) && (<><img src={a.logo} alt="" style={{ position: 'absolute', left: '22%', top: '22%', width: '56%', height: '56%', objectFit: 'contain' }} /></>)}{(a.noLogo) && (<><span style={{ fontSize: '14px' }}>{a.short}</span></>)}</>)}
        </button>
      </React.Fragment>))}
    </div>
    <button onClick={v.confirmPay} style={{ width: '100%', height: '54px', borderRadius: '16px', background: '#1A7F4B', color: '#fff', fontSize: '16px', fontWeight: '600', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '6px' }}><svg className="ic" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.check} /></svg>Confirmar pagamento</button>
    <button onClick={v.markPaidOnly} style={{ width: '100%', height: '44px', borderRadius: '16px', fontSize: '14px', fontWeight: '600', color: '#5F6168' }}>Só marcar como paga (sem descontar saldo)</button>
  </div>
</div>
</>)}
  {(v.cal) && (<>
    <div style={{ position: 'absolute', inset: '0', background: 'rgba(17,18,20,.35)' }}>
      <button onClick={v.closeCal} aria-label="Fechar calendário" style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}></button>
      <div style={{ position: 'absolute', left: '16px', right: '16px', bottom: '150px', background: '#fff', borderRadius: '24px', padding: '16px 16px 18px', boxShadow: '0 16px 40px rgba(0,0,0,.25)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><button onClick={v.calPrev} aria-label="Mês anterior" style={{ width: '36px', height: '40px', display: 'grid', placeItems: 'center' }}><svg className="ic" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.back} /></svg></button><div className="h" style={{ fontSize: '18px', fontWeight: '600', minWidth: '132px', textAlign: 'center' }}>{v.calLabel}</div><button onClick={v.calNext} aria-label="Próximo mês" style={{ width: '36px', height: '40px', display: 'grid', placeItems: 'center' }}><svg className="ic" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.chev} /></svg></button></div>
          <button onClick={v.closeCal} aria-label="Fechar" style={{ width: '40px', height: '40px', borderRadius: '999px', background: '#F2F1EC', display: 'grid', placeItems: 'center' }}><svg className="ic" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.close} /></svg></button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: '4px', textAlign: 'center', fontSize: '12px', fontWeight: '600', color: '#5F6168', marginBottom: '4px' }}>
          <span>D</span><span>S</span><span>T</span><span>Q</span><span>Q</span><span>S</span><span>S</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: '4px' }}>
          {(v.calCells || []).map((c, $index) => (<React.Fragment key={$index}>
            {(c.empty) && (<><span></span></>)}
            {(c.isDay) && (<>
              <button onClick={c.pick} style={{ height: '40px', borderRadius: '12px', fontSize: '15px', background: c.bg, color: c.fg, fontWeight: c.fw, outline: c.ol, outlineOffset: '-2px' }}>{c.n}</button>
            </>)}
          </React.Fragment>))}
        </div>
      </div>
    </div>
  </>)}

{/* ============ IMPORTAR OFX ============ */}
{(v.isImport) && (<>
<div style={{ position: 'absolute', inset: '0', background: '#F2F1EC' }}>
  <div style={{ position: 'absolute', top: '0', left: '0', right: '0', bottom: `${v.impBottom}px`, overflowY: 'auto', padding: '20px', boxSizing: 'border-box', scrollbarWidth: 'none' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
      <button onClick={v.closeImport} aria-label="Voltar" style={{ width: '44px', height: '44px', borderRadius: '999px', background: '#fff', display: 'grid', placeItems: 'center' }}><svg className="ic" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.back} /></svg></button>
      <div className="h" style={{ fontSize: '24px', fontWeight: '700' }}>Importar extrato</div>
    </div>

    <div className="lbl" style={{ marginBottom: '8px' }}>Conta do extrato</div>
    <div className="row" style={{ padding: '4px 2px 8px', alignItems: 'center', gap: '12px' }}>
      {(v.impAccs || []).map((a, $index) => (<React.Fragment key={$index}>
        <button onClick={a.pick} aria-label={a.name} style={{ flex: 'none', position: 'relative', width: `${a.w}px`, height: `${a.h}px`, borderRadius: `${a.r}px`, background: a.color, border: a.bd, overflow: 'hidden', boxSizing: 'border-box', color: '#fff', outline: a.ol, outlineOffset: '3px', fontFamily: '\'Space Grotesk\', sans-serif', fontWeight: '700' }}>
          {(a.isCard) && (<>
            <span style={{ position: 'absolute', left: '8px', top: '8px', width: '11px', height: '8px', borderRadius: '2px', background: '#E6D38C' }}></span>
            {(a.hasLogo) && (<><img src={a.logo} alt="" style={{ position: 'absolute', right: '7px', bottom: '6px', height: '12px', maxWidth: '30px', objectFit: 'contain' }} /></>)}{(a.noLogo) && (<><span style={{ position: 'absolute', right: '8px', bottom: '5px', fontSize: '12px' }}>{a.short}</span></>)}
          </>)}
          {(a.isAcc) && (<>{(a.hasLogo) && (<><img src={a.logo} alt="" style={{ position: 'absolute', left: '22%', top: '22%', width: '56%', height: '56%', objectFit: 'contain' }} /></>)}{(a.noLogo) && (<><span style={{ fontSize: '14px' }}>{a.short}</span></>)}</>)}
        </button>
      </React.Fragment>))}
    </div>
    <div style={{ fontSize: '13px', color: '#5F6168', marginBottom: '16px' }}>{v.impAccName}</div>

    {(v.noImport) && (<>
      <div className="card" style={{ textAlign: 'center', padding: '28px 20px' }}>
        <span className="dot" style={{ width: '56px', height: '56px', borderRadius: '18px', background: '#EDEBFF', color: '#5B4CF5', margin: '0 auto 14px' }}><svg className="ic" width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.imp} /></svg></span>
        <div className="h" style={{ fontSize: '18px', fontWeight: '600', marginBottom: '6px' }}>Selecione o arquivo .OFX</div>
        <div style={{ fontSize: '14px', color: '#5F6168', lineHeight: '1.45', marginBottom: '18px' }}>Exporte o extrato no app ou site do banco. Antes de importar, você confere cada transação e marca o que já estava lançado.</div>
        <label htmlFor="ofx" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '52px', borderRadius: '16px', background: '#111214', color: '#fff', fontSize: '15px', fontWeight: '600', cursor: 'pointer' }}>Escolher arquivo OFX</label>
        <input id="ofx" type="file" onChange={v.onFile} style={{ position: 'absolute', width: '1px', height: '1px', opacity: '0' }} />
        <button onClick={v.useDemo} className="link" style={{ marginTop: '10px', height: '44px' }}>Testar com um extrato de exemplo</button>
      </div>
    </>)}

    {(v.hasImport) && (<>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '8px', marginBottom: '10px' }}>
        {(v.impStats || []).map((k, $index) => (<React.Fragment key={$index}>
          <button onClick={k.pick} style={{ background: k.bg, borderRadius: '16px', padding: '10px 12px', textAlign: 'left', outline: k.ol, outlineOffset: '-2px' }}>
            <div className="h" style={{ fontSize: '22px', fontWeight: '700', color: k.fg }}>{k.n}</div>
            <div style={{ fontSize: '12px', fontWeight: '600', color: k.fg }}>{k.label}</div>
          </button>
        </React.Fragment>))}
      </div>
      <div style={{ fontSize: '12px', color: '#5F6168', lineHeight: '1.45', marginBottom: '12px' }}>Duplicado: mesmo valor e mesma data de algo já lançado. Possível duplicado: mesmo valor até 3 dias de diferença. Esses vêm desmarcados.</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {(v.impItems || []).map((it, $index) => (<React.Fragment key={$index}>
          <div className="card" style={{ padding: '12px 14px', border: `1.5px solid ${it.border}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <button onClick={it.toggle} aria-label={it.aria} style={{ width: '28px', height: '28px', borderRadius: '9px', flex: 'none', display: 'grid', placeItems: 'center', background: it.cbBg, border: `1.5px solid ${it.cbBorder}`, color: '#fff' }}><svg className="ic" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" style={{ strokeWidth: '2.6', opacity: it.cbOp }}><path d={v.ic.check} /></svg></button>
              <div style={{ flex: '1', minWidth: '0' }}><div style={{ fontSize: '15px', fontWeight: '600', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{it.desc}</div><div style={{ fontSize: '13px', color: '#5F6168' }}>{it.date}</div></div>
              <div style={{ fontWeight: '600', fontSize: '15px', color: it.amtColor, whiteSpace: 'nowrap' }}>{it.amtStr}</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '10px 0 0 40px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '12px', fontWeight: '700', padding: '4px 8px', borderRadius: '8px', background: it.badgeBg, color: it.badgeFg }}>{it.badge}</span>
              <label htmlFor={it.typeId} style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden' }}>Tipo</label>
              <select id={it.typeId} value={it.type} onChange={it.onType} style={{ height: '32px', borderRadius: '10px', border: '1.5px solid #E4E2DA', background: '#fff', font: 'inherit', fontSize: '13px', padding: '0 8px' }}>
                {(it.typeOpts || []).map((o, $index) => (<React.Fragment key={$index}><option value={o.id}>{o.name}</option></React.Fragment>))}
              </select>
              <label htmlFor={it.selId} style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden' }}>{it.selLabel}</label>
              <select id={it.selId} value={it.selVal} onChange={it.onSel} style={{ height: '32px', borderRadius: '10px', border: '1.5px solid #E4E2DA', background: '#fff', font: 'inherit', fontSize: '13px', padding: '0 8px', maxWidth: '150px' }}>
                {(it.opts || []).map((o, $index) => (<React.Fragment key={$index}><option value={o.id}>{o.name}</option></React.Fragment>))}
              </select>
            </div>
            {(it.hasMatch) && (<>
              <div style={{ margin: '8px 0 0 40px', fontSize: '12px', color: '#5F6168', background: '#F2F1EC', borderRadius: '10px', padding: '8px 10px' }}>Já lançado: <b style={{ color: '#111214' }}>{it.match}</b></div>
            </>)}
          </div>
        </React.Fragment>))}
      </div>
    </>)}
  </div>
  {(v.hasImport) && (<>
    <div style={{ position: 'absolute', left: '0', right: '0', bottom: '0', background: '#fff', borderTop: '1px solid #E4E2DA', padding: '12px 20px 20px', display: 'flex', gap: '8px' }}>
      <button onClick={v.resetImport} style={{ flex: 'none', height: '54px', padding: '0 16px', borderRadius: '16px', background: '#F2F1EC', fontSize: '14px', fontWeight: '600' }}>Outro arquivo</button>
      <button onClick={v.confirmImport} style={{ flex: '1', height: '54px', borderRadius: '16px', background: '#111214', color: '#fff', fontSize: '15px', fontWeight: '600' }}>{v.impBtn}</button>
    </div>
  </>)}
</div>
</>)}

{/* ============ EDITAR CATEGORIA ============ */}
{(v.editing) && (<>
<div style={{ position: 'absolute', inset: '0', background: 'rgba(17,18,20,.45)' }}>
  <button onClick={v.closeEdit} aria-label="Fechar" style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}></button>
  <div style={{ position: 'absolute', left: '0', right: '0', bottom: '0', background: '#fff', borderRadius: '28px 28px 0 0', padding: '10px 20px 24px', boxSizing: 'border-box' }}>
    <div style={{ width: '40px', height: '5px', borderRadius: '99px', background: '#E4E2DA', margin: '0 auto 14px' }}></div>
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
      <span className="dot" style={{ background: v.ed.color, width: '44px', height: '44px', borderRadius: '14px' }}><svg className="ic" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ed.icon} /></svg></span>
      <div style={{ flex: '1' }}><div className="h" style={{ fontSize: '20px', fontWeight: '700' }}>Editar categoria</div><div style={{ fontSize: '13px', color: '#5F6168' }}>{v.ed.typeLabel}</div></div>
      <button onClick={v.closeEdit} aria-label="Fechar" style={{ width: '40px', height: '40px', borderRadius: '999px', background: '#F2F1EC', display: 'grid', placeItems: 'center' }}><svg className="ic" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d={v.ic.close} /></svg></button>
    </div>
    <label htmlFor="edname" className="lbl">Nome</label>
    <input id="edname" className="inp" style={{ margin: '6px 0 16px' }} value={v.editName} onChange={v.onEditName} />
    {(v.ed.isExpense) && (<>
      <label htmlFor="edbud" className="lbl">Orçamento mensal</label>
      <div style={{ position: 'relative', margin: '6px 0 8px' }}>
        <span className="h" style={{ position: 'absolute', left: '16px', top: '13px', fontSize: '20px', fontWeight: '600', color: '#5F6168' }}>R$</span>
        <input id="edbud" className="inp h" inputMode="decimal" style={{ height: '56px', paddingLeft: '52px', fontSize: '24px', fontWeight: '600' }} placeholder="0" value={v.editBud} onChange={v.onEditBud} />
      </div>
      <div style={{ fontSize: '13px', color: '#5F6168', marginBottom: '10px' }}>Gasto este mês: <b style={{ color: '#111214' }}>{v.ed.spent}</b> · média dos últimos 3 meses: <b style={{ color: '#111214' }}>{v.ed.avg}</b></div>
      <div className="row" style={{ marginBottom: '18px' }}>
        {(v.budPresets || []).map((b, $index) => (<React.Fragment key={$index}>
          <button className="chip t" onClick={b.pick} style={{ height: '36px', fontSize: '13px' }}>{b.label}</button>
        </React.Fragment>))}
      </div>
    </>)}
    <button onClick={v.saveEdit} style={{ width: '100%', height: '54px', borderRadius: '16px', background: '#111214', color: '#fff', fontSize: '16px', fontWeight: '600', marginBottom: '8px' }}>Salvar alterações</button>
    <button onClick={v.deleteCat} style={{ width: '100%', height: '46px', borderRadius: '16px', color: '#D13438', fontSize: '15px', fontWeight: '600' }}>Excluir categoria</button>
  </div>
</div>
</>)}

{(v.hasToast) && (<>
  <div style={{ position: 'absolute', top: '16px', left: '50%', transform: 'translateX(-50%)', background: '#111214', color: '#fff', borderRadius: '999px', padding: '10px 16px', fontSize: '14px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap', boxShadow: '0 8px 24px rgba(0,0,0,.2)' }}><span className="mini" style={{ width: '22px', height: '22px', background: v.accent, color: '#111214' }}><svg className="ic" width="13" height="13" viewBox="0 0 24 24" aria-hidden="true" style={{ strokeWidth: '2.6' }}><path d={v.ic.check} /></svg></span>{v.toast}</div>
</>)}

</div></>
  );
}
