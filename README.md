# WealthFlow — Finance Dashboard

Dashboard financeiro com gradientes vibrantes, gráficos animados e visualização de carteira de investimentos. Os dados são **simulados (mock)**: a rota de API `/api/prices` varia os preços dos ativos a cada chamada, só para demonstração — nenhuma corretora real está conectada.

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-2-8884D8?logo=recharts&logoColor=white)

## Demonstração

👉 [finance-dashboard-ruan-inits-projects.vercel.app](https://finance-dashboard-ruan-inits-projects.vercel.app)

## Como rodar

```bash
# 1. Instale as dependências
npm install

# 2. Rode em desenvolvimento
npm run dev

# 3. Acesse
# http://localhost:3000
```

Outros comandos:

```bash
npm run build   # gera a versão de produção
npm run start   # serve o build de produção localmente
npm run lint    # roda o ESLint
```

## Features

### Visualizações

- **Gráfico de linha animado** com gradiente (evolução do portfólio em 30 dias)
- **Cards de métricas** com variação em 24h e no total investido
- **Cards de ativos** individuais com barras de alocação
- **Lista de transações** recentes (compra/venda)
- **Ações rápidas** para Buy, Sell, Swap e Analyze

### Extras

- **Tema claro/escuro** (botão no header)
- **Idiomas português e inglês** com alternância
- **Dados simulados** que mudam a cada chamada à rota `/api/prices`

### Design

- **Gradientes vibrantes** (pink → purple → blue → cyan)
- **Glassmorphism** em todos os cards
- **Animações suaves** com Framer Motion (stagger, fade, slide)
- **Hover effects** com glow e scale
- **Background animado** com radial gradients e textura de grão

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** (config customizada com cores neon)
- **Recharts** (gráficos)
- **Framer Motion** (animações)
- **Lucide React** (ícones)
- **date-fns** (formatação de datas)

## Estrutura

```
src/
├── app/
│   ├── layout.tsx       # layout raiz
│   ├── page.tsx         # dashboard principal
│   └── api/prices/      # rota que simula a variação dos preços
│       └── route.ts
├── components/
│   ├── cards/
│   │   ├── StatsCard.tsx        # card de métrica com gradiente
│   │   ├── AssetCard.tsx        # card de ativo individual
│   │   └── TransactionList.tsx  # lista de transações
│   ├── charts/
│   │   └── PortfolioChart.tsx   # gráfico de linha animado
│   ├── layout/
│   │   ├── Header.tsx           # header com logo e ações
│   │   └── QuickActions.tsx     # botões de ação rápida
│   ├── LanguageToggle.tsx       # alternância PT/EN
│   └── ThemeToggle.tsx          # alternância claro/escuro
├── context/
│   └── AppContext.tsx           # estado global (tema, idioma, dados)
├── lib/
│   ├── data.ts          # dados simulados (portfólio, ativos, transações)
│   ├── translations.ts  # textos em PT/EN
│   └── utils.ts         # formatação (moeda, percentual, cores)
└── styles/
    └── globals.css      # CSS global com variáveis e animações
```

## Customização

### Trocar as cores do tema

Edite **`tailwind.config.ts`**, no objeto `colors` (ex.: `'neon-pink': '#FF006E'`).

### Adicionar mais ativos

Edite o array `assets` em **`src/lib/data.ts`**:

```typescript
{
  id: 5,
  name: 'Solana',
  symbol: 'SOL',
  amount: 50,
  value: 10500.00,
  change24h: 4.2,
  color: '#14F195',
  allocation: 7.1
}
```

### Mudar os dados do portfólio

Edite o objeto `portfolioData` em **`src/lib/data.ts`** (ex.: `totalValue`, `dailyChange`).

## Responsividade

O dashboard usa breakpoints do Tailwind: `md:` (tablets, 768px+) e `lg:` (desktops, 1024px+).

## Deploy

```bash
npm run build
```

O deploy atual está na Vercel (link no topo deste README).

> **Nota:** este repositório inclui a pasta `.next/` (artefatos de build do Next.js) commitada, o que deixa o clone bem pesado (~150 MB). Ela não precisaria estar versionada — o `.gitignore` já cobre `node_modules`, e vale adicionar `.next/` nele para os próximos commits.

## Próximos passos

- [x] Alternância de tema claro/escuro
- [x] Suporte a português e inglês
- [ ] Conectar uma API real (Coinbase, Binance, Alpha Vantage)
- [ ] Adicionar mais gráficos (barras, pizza, heatmap)
- [ ] Filtros de data personalizados
- [ ] Página de detalhes por ativo
- [ ] Sistema de alertas de preço
- [ ] Exportar relatórios em PDF
