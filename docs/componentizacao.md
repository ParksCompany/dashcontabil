# Regras de componentização

## Estrutura

Todo o código fica dentro de `src/app`.

```text
src/app/
├── components/
│   ├── ui/          componentes do shadcn/ui (base)
│   ├── layout/      estrutura comum: menu, cabeçalho, casca da aplicação
│   └── <domínio>/   componentes de cada área (ex.: dashboard, solicitacoes)
├── hooks/           hooks reutilizáveis
├── lib/             utilitários e integrações (ex.: supabase)
├── <rota>/page.tsx  páginas
├── layout.tsx
└── page.tsx
```

## Regras

1. Nenhuma pasta de código fora de `src/app`.
2. `page.tsx` e `layout.tsx` apenas montam componentes. Blocos de interface ficam em `components/`.
3. Cada componente tem o seu próprio arquivo, em `kebab-case`, com export nomeado em `PascalCase`.
4. Componente usado por uma única área fica na pasta do domínio. Usado em toda a aplicação, em `layout/`.
5. `components/ui/` é reservado ao shadcn/ui. Componentes novos do projeto não entram ali.
6. `components/`, `hooks/` e `lib/` não podem ter `page.tsx` nem `route.ts`, para não virarem rotas.
7. Imports entre pastas usam o alias `@/app/...`.
8. Server Component é o padrão. `"use client"` só onde houver estado, efeito ou evento no navegador.
9. Espaçamento com flexbox e `gap`.
