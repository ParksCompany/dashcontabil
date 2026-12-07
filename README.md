# DashContábil

Sistema de contabilidade com solicitação de serviços por dentro do próprio sistema.

## Stack

- Next.js (App Router), React, TypeScript e Node.js
- Tailwind CSS (espaçamentos com flexbox e `gap`)
- shadcn/ui
- Supabase (banco de dados)

## Como rodar

```bash
npm install
npm run dev
```

Acesse http://localhost:3000.

## Supabase

Copie `.env.example` para `.env.local` e preencha a URL do projeto e a chave publicável. Enquanto o banco não existe, as solicitações ficam salvas no próprio navegador (`src/app/lib/requests/store.ts`) e o sistema funciona sem essas variáveis.

## Organização

Todo o código fica em `src/app`. Veja as [regras de componentização](docs/componentizacao.md).
