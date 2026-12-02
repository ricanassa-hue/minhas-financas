# Finanças Pessoais

App de gestão financeira pessoal: lançamentos rápidos, contas, cartões com fatura por mês, compras parceladas, categorias com orçamento e resumo mensal. Login com Google, dados no Supabase.

**Stack:** React 18 + Vite · Supabase (Auth + Postgres com RLS) · deploy no GitHub Pages.

## Estrutura

```
src/
  main.jsx          sessão: tela de login ou app
  Login.jsx         tela de entrada (Google)
  App.jsx           carrega e salva os dados no Supabase
  logic.js          regras do app (saldos, faturas, parcelas, resumo)
  View.jsx          telas (geradas a partir do protótipo)
  lib/supabase.js   cliente Supabase
  lib/data.js       conversão app ⇄ tabelas e sincronização
supabase/schema.sql tabelas + Row Level Security
tools/dc2jsx.py     conversor protótipo → View.jsx
```

## Configuração (uma vez)

### 1. Supabase
Projeto: `iwzzjwywciqxjdvkjwvs` (região São Paulo). As tabelas de `supabase/schema.sql` já foram criadas.
A URL e a chave publicável estão em `src/lib/supabase.js`.

### 2. Login com Google
1. No [Google Cloud Console](https://console.cloud.google.com/apis/credentials), crie (ou escolha) um projeto.
2. Configure a **Tela de consentimento OAuth** (tipo *Externo*, nome do app, seu e-mail).
3. Em **Credenciais → Criar credenciais → ID do cliente OAuth → Aplicativo da Web**:
   - **URIs de redirecionamento autorizados:** `https://iwzzjwywciqxjdvkjwvs.supabase.co/auth/v1/callback`
4. Copie o **Client ID** e o **Client Secret**.
5. No Supabase, em **Authentication → Sign In / Providers → Google**, ative e cole o Client ID e o Secret.
6. No Supabase, em **Authentication → URL Configuration**:
   - **Site URL:** `https://ricanassa-hue.github.io/minhas-financas/`
   - **Redirect URLs:** adicione `https://ricanassa-hue.github.io/minhas-financas/` e `http://localhost:5173/`

### 3. GitHub Pages
1. No repositório: **Settings → Pages → Source: GitHub Actions**.
2. Todo push na branch `main` publica o app em `https://ricanassa-hue.github.io/minhas-financas/`.
3. (Opcional) para apontar para outro projeto Supabase, crie as variáveis `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` em **Settings → Secrets and variables → Actions → Variables**.

## Rodar localmente

```bash
cp .env.example .env   # preencha URL e anon key
npm install
npm run dev            # http://localhost:5173
```

## Como os dados funcionam
- Cada usuário só enxerga as próprias linhas (políticas RLS em todas as tabelas).
- Compras no crédito entram na fatura pelo **dia de fechamento** do cartão; a fatura de um mês é a que **fecha** naquele mês.
- Compras parceladas criam uma despesa por mês, cada uma na sua fatura.
- O saldo das contas é sempre o atual; os meses servem para ver receitas, despesas e faturas.

## Próximos passos
- Importação de OFX (a tela já existe e ainda vai ser revisada).
- Notificação no celular para vencimento de fatura.
