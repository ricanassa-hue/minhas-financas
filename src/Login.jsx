import React, { useState } from 'react';
import { supabase } from './lib/supabase';
import './login.css';

const P = {
  wallet: 'M3 7a2 2 0 0 1 2-2h13v4M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2zM16 14.5h.01',
  bolt: 'M13 3 4 14h7l-1 7 9-11h-7z',
  card: 'M3 6h18v12H3zM3 10h18M7 15h4',
  pie: 'M21 12A9 9 0 1 1 12 3v9zM15 3.5A9 9 0 0 1 20.5 9H15z',
  lock: 'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4',
};
const Ic = ({ d, size = 20, sw }) => (
  <svg className="ic" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={sw ? { strokeWidth: sw } : undefined}><path d={d} /></svg>
);

export default function Login() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const signIn = async () => {
    setBusy(true);
    setError('');
    const { error: err } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin + window.location.pathname, queryParams: { prompt: 'select_account' } },
    });
    if (err) { setError(err.message); setBusy(false); }
  };

  return (
    <div className="login-wrap">
      {/* apresentação (só no computador) */}
      <section className="login-art" aria-hidden="true">
        <div className="la-brand"><span><Ic d={P.wallet} size={20} sw={2.2} /></span><b className="h">Finanças</b></div>
        <div className="la-body">
          <h2 className="h">Seu dinheiro,<br />sob controle.</h2>
          <ul>
            <li><span><Ic d={P.bolt} size={18} /></span><div><b>Lançamento em 3 toques</b><small>Valor, categoria e pronto. O app lembra da última conta usada.</small></div></li>
            <li><span><Ic d={P.card} size={18} /></span><div><b>Faturas organizadas por mês</b><small>Cada compra cai na fatura certa, com aviso antes do vencimento.</small></div></li>
            <li><span><Ic d={P.pie} size={18} /></span><div><b>Resumo e orçamento</b><small>Veja para onde foi o dinheiro e quanto sobra no mês.</small></div></li>
          </ul>
          <div className="la-mock">
            <div className="lm-main">
              <small>Saldo atual em contas</small>
              <div className="lm-val h">R$ ••••••</div>
              <div className="lm-row"><span><i className="up" />Receitas</span><span><i className="down" />Despesas</span></div>
            </div>
            <div className="lm-side">
              <div className="lm-card"><small>Fatura de dezembro</small><b className="h">Aberta</b><em /></div>
              <div className="lm-bars">{[46, 62, 38, 70, 54, 84].map((h, i) => <i key={i} style={{ height: h }} />)}</div>
            </div>
          </div>
        </div>
        <small className="la-foot">Uso pessoal · seus dados ficam só com você</small>
      </section>

      {/* entrada */}
      <section className="login-panel">
        <div className="lp-inner">
          <span className="lp-logo"><Ic d={P.wallet} size={30} sw={2.2} /></span>
          <h1 className="h lp-title-m">Seu dinheiro,<br />sob controle.</h1>
          <h1 className="h lp-title-d">Entrar</h1>
          <p className="lp-sub-m">Lançamentos rápidos, faturas organizadas e saldos sempre em dia.</p>
          <p className="lp-sub-d">Use sua conta Google para acessar suas finanças.</p>
          <button className="lp-btn" onClick={signIn} disabled={busy}>
            <GoogleIcon />
            {busy ? 'Abrindo o Google…' : 'Entrar com Google'}
          </button>
          {error && <p role="alert" className="lp-err">{error}</p>}
          <p className="lp-note"><Ic d={P.lock} size={14} />Seus dados ficam protegidos e só você tem acesso a eles.</p>
        </div>
      </section>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}
