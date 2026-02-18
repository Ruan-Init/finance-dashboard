# WealthFlow — Finance Dashboard

Dashboard financeiro moderno com gradientes vibrantes, gráficos animados e visualização de carteira de investimentos em tempo real.

---

## Instalação

```bash
# 1. Entre na pasta
cd finance-dashboard

# 2. Instale as dependências
npm install

# 3. Rode em desenvolvimento
npm run dev

# 4. Acesse
# http://localhost:3000
```

---

## Features

### Visualizações

- **Line chart animado** com gradiente (evolução do portfolio 30 dias)
- **Cards de métricas** com mudanças em tempo real (24h, all-time)
- **Cards de ativos** individuais com barras de alocação
- **Lista de transações** recentes (buy/sell)
- **Quick actions** para Buy, Sell, Swap, Analyze

### Design

- **Gradientes vibrantes** (pink → purple → blue → cyan)
- **Glassmorphism** em todos os cards
- **Animações suaves** com Framer Motion (stagger, fade, slide)
- **Hover effects** com glow e scale
- **Background animado** com radial gradients
- **Grain texture** overlay pra profundidade

### Stack Técnica

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** (custom config com cores neon)
- **Recharts** (gráficos)
- **Framer Motion** (animações)
- **Lucide React** (ícones)
- **date-fns** (formatação de datas)

---

## Estrutura

```
src/
├── app/
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Dashboard principal
│
├── components/
│   ├── cards/
│   │   ├── StatsCard.tsx        # Card de métrica com gradiente
│   │   ├── AssetCard.tsx        # Card de ativo individual
│   │   └── TransactionList.tsx  # Lista de transações
│   │
│   ├── charts/
│   │   └── PortfolioChart.tsx   # Gráfico de linha animado
│   │
│   └── layout/
│       ├── Header.tsx           # Header com logo e actions
│       └── QuickActions.tsx     # Botões de ação rápida
│
├── lib/
│   ├── data.ts          # Mock data (portfolio, assets, transactions)
│   └── utils.ts         # Formatação (currency, percent, colors)
│
└── styles/
    └── globals.css      # CSS global com variáveis e animações
```

---

## Customização

### Trocar cores do tema

Edite **`tailwind.config.ts`**:

```typescript
colors: {
  'neon-pink':   '#FF006E',  // sua cor
  'neon-purple': '#8338EC',
  // ...
}
```

### Adicionar mais ativos

Edite **`src/lib/data.ts`** no array `assets`:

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

### Mudar dados do portfolio

Edite **`src/lib/data.ts`** no objeto `portfolioData`:

```typescript
export const portfolioData = {
  totalValue: 200000.0,
  dailyChange: 5000.0,
  // ...
};
```

---

## Gráficos

O dashboard usa **Recharts** para os line charts. Pra adicionar mais tipos:

### Bar Chart

```tsx
import { BarChart, Bar } from "recharts";

<BarChart data={data}>
  <Bar dataKey="value" fill="#FF006E" />
</BarChart>;
```

### Pie Chart

```tsx
import { PieChart, Pie, Cell } from "recharts";

<PieChart>
  <Pie data={data} dataKey="value">
    {data.map((_, i) => (
      <Cell key={i} fill={colors[i]} />
    ))}
  </Pie>
</PieChart>;
```

---

## Animações

Todas as animações usam **Framer Motion**. Exemplos:

### Fade in com delay

```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5, delay: 0.2 }}
>
  Conteúdo
</motion.div>
```

### Hover scale

```tsx
<motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
  Clique aqui
</motion.button>
```

---

## Responsividade

O dashboard é responsivo usando **Tailwind breakpoints**:

- `md:` — tablets (768px+)
- `lg:` — desktops (1024px+)

Para mobile, considere:

- Empilhar cards em coluna única
- Reduzir tamanho de fontes
- Simplificar o gráfico (menos pontos)

---

## Deploy

```bash
# Build para produção
npm run build

# Conecte no GitHub e faça deploy na Vercel
```

---

## Próximos Passos

- [x] Adicionar **dark/light mode toggle**
- [x] Suporte para **idiomas português e inglês** com alternância
- [ ] Conectar API real (Coinbase, Binance, Alpha Vantage)
- [ ] Adicionar mais gráficos (bar, pie, heatmap)
- [ ] Implementar filtros de data customizados
- [ ] Adicionar página de detalhes por ativo
- [ ] Sistema de alertas de preço
- [ ] Export de relatórios em PDF

---
