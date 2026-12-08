# DashContábil

Sistema de contabilidade para MEI. O cliente solicita um serviço pelo sistema, o contador recebe o pedido, executa e entrega o resultado no próprio sistema.

> **Situação atual:** protótipo navegável. As telas e o fluxo funcionam, mas ainda não há banco de dados nem login. Veja [O que ainda é provisório](#o-que-ainda-é-provisório).

## Como funciona

1. O cliente faz o cadastro da empresa (nome, CNPJ, e-mail, WhatsApp e cidade).
2. Escolhe um serviço e preenche as informações pedidas. O CNPJ já vai junto.
3. O contador vê o pedido na fila e inicia o atendimento.
4. O contador entrega com uma mensagem e, se houver, um arquivo.
5. O cliente acompanha a linha do tempo e baixa a entrega.

O prazo de atendimento informado ao cliente é de **até 48 horas** (`src/app/lib/deadline.ts`).

## Telas

| Rota | Quem usa | O que faz |
|---|---|---|
| `/` | Todos | Escolha do perfil (cliente ou contador) |
| `/cliente` | Cliente | Catálogo de serviços com busca e filtro |
| `/cliente/solicitacoes` | Cliente | Andamento dos pedidos e entregas |
| `/cliente/faturamento` | Cliente | Relatório anual de faturamento |
| `/cliente/cadastro` | Cliente | Dados da empresa |
| `/contador` | Contador | Fila de atendimento, indicadores e entrega |

## Serviços

| Categoria | Serviços |
|---|---|
| Guias e declarações | Guia mensal do MEI, recálculo da guia mensal, declaração anual |
| Notas fiscais | Nota de serviço, nota avulsa de comércio, cancelamento de nota |
| Inscrições | Inscrição municipal, inscrição estadual |
| Parcelamentos e dívidas | Parcelamento na Receita, parcelamento na Dívida Ativa, recálculo de parcelamento, adesão ao perdão da dívida |

O catálogo e os campos de cada formulário ficam em `src/app/lib/services.ts`.

## Regras do relatório de faturamento

- Entram as notas de serviço e de comércio **entregues pelo sistema**, no mês da entrega.
- Nota com cancelamento concluído (mesmo tipo e número) sai da soma.
- O valor informado na declaração anual aparece ao lado, para comparação.
- O ano corrente é exibido como prévia. O relatório fechado vale a partir de janeiro do ano seguinte.

## Stack

- Next.js 16 (App Router), React 19 e TypeScript
- Tailwind CSS 4, com espaçamentos em flexbox e `gap`
- shadcn/ui (todos os componentes instalados)
- Supabase (bibliotecas instaladas, integração pendente)

## Como rodar

Requer Node.js 22 ou superior.

```bash
npm install
npm run dev
```

Acesse http://localhost:3000.

| Comando | Função |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run lint` | Verificação do código |
| `npm run build` | Build de produção |
| `npm start` | Executa o build de produção |

### Para demonstrar

- Em `/contador`, com a fila vazia, o botão **Carregar exemplos** cria pedidos fictícios.
- Em `/cliente/faturamento`, depois do cadastro, o mesmo botão cria notas fictícias quando o ano não tem nenhuma.

Para limpar os dados, apague o armazenamento local do site no navegador.

## Publicação

Cada push na `main` publica o site no GitHub Pages (`.github/workflows/pages.yml`), em https://parkscompany.github.io/dashcontabil/. Em **Settings > Pages**, a origem (Source) precisa estar em **GitHub Actions**.

O Pages serve apenas arquivos estáticos. Quando houver código no servidor (como o login com cookies), a hospedagem precisará mudar.

## Organização

Todo o código fica em `src/app`:

```text
src/app/
├── cliente/, contador/   páginas
├── components/           interface, separada por área (ui é o shadcn/ui)
├── hooks/                leitura de cadastro e solicitações
└── lib/                  serviços, regras e armazenamento
```

As regras para criar componentes estão em [docs/componentizacao.md](docs/componentizacao.md).

## O que ainda é provisório

- **Dados no navegador.** Cadastro e solicitações ficam no armazenamento local (`src/app/lib/requests/store.ts` e `src/app/lib/profile/store.ts`). Cliente e contador precisam usar o mesmo navegador.
- **Arquivos entregues** ficam apenas em memória e deixam de ser baixáveis ao recarregar a página.
- **Sem login.** Qualquer pessoa acessa os dois perfis. Não use com dados reais.
- **WhatsApp manual.** O botão "Avisar no WhatsApp" abre a conversa com a mensagem pronta; o envio é feito pelo contador.
- **Textos e campos dos serviços** ainda precisam ser validados com o contador.

## Próximos passos

1. Banco de dados no Supabase, com login e perfis separados.
2. Armazenamento dos arquivos entregues.
3. WhatsApp automático, para o cliente pedir e receber a guia pela conversa (depende da API do WhatsApp Business).

### Em aberto

- As notas emitidas fora do sistema devem ser importadas para o relatório?
- Qual é o volume esperado de clientes e pedidos?
- De onde virá a base de CNPJs já existente?

## Supabase

Quando o projeto existir, copie `.env.example` para `.env.local` e preencha a URL e a chave publicável. Hoje o sistema funciona sem essas variáveis.
