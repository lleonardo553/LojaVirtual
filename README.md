# ESCALA — Loja Virtual de Infoprodutos

Loja virtual completa de vendas de infoprodutos, construída com HTML, CSS e JavaScript puro (sem frameworks ou build). Demonstra um fluxo de e-commerce realista de ponta a ponta: catálogo, favoritos, carrinho, cupons de desconto, afiliados e checkout com confirmação.

**Feito em português (pt-BR) · Ambiente de demonstração — sem pagamentos reais.**

## Funcionalidades

| Funcionalidade | Detalhes |
|---|---|
| Catálogo completo | 9 infoprodutos em 9 categorias, busca por texto, filtro por categoria e ordenação (relevância, preço, avaliação) |
| Página de produto | Destaques, lista de benefícios, avaliação, reviews reais, preço em parcelas e "Você também pode gostar" |
| Carrinho de compras | Drawer lateral deslizante, adicionar/remover, stepper de quantidade, totais recalculados |
| Favoritos | Curta/descurta produtos com animação, página exclusiva, badge no header, persistência em `localStorage` |
| Cupons de desconto | Validação em tempo real — `PROMO10` (10%), `DESC20` (20%), `VIVAA25` (25%) — no carrinho e no checkout |
| Programa de afiliados | Página dedicada: link exclusivo clicável para copiar, comissão de 30%, stats, como funciona, FAQ |
| Checkout | Validação de formulário (nome/e-mail), Pix (com "copia e cola" simulado) e cartão, resumo do pedido, finalização simulada |
| Confirmação de pedido | Tela de sucesso com código de pedido único, confetti animado e favoritos preservados |
| Animações | Confetti em canvas, countdown da oferta de lançamento, marquee de anúncios, cards com hover, toasts de feedback |
| Responsivo | Mobile-first com menu hamburger, grids adaptativos, drawer móvel |

## Cupons de teste

Use no carrinho ou no checkout (botões de teste estão disponíveis diretamente na interface):

- `PROMO10` — 10% de desconto
- `DESC20` — 20% de desconto
- `VIVAA25` — 25% de desconto

## Como executar

```bash
# qualquer servidor estático serve — o projeto não precisa de build
npm start
# ou: python3 -m http.server 8080
```

Depois abra `http://localhost:8080`.

> As fontes (Sora + Inter variable) estão em `fonts/`, já incluídas no repositório. Nenhuma dependência externa é carregada no navegador.

## Estrutura

```
├── index.html          # shell da aplicação (header, promo, footer, drawers)
├── css/main.css       # design system completo (tema dark premium)
├── js/data.js         # catálogo de produtos, cupons, depoimentos, avaliações
├── js/app.js          # estado, roteamento por hash, views, ações
├── images/produtos/   # capas dos produtos (geradas)
├── fonts/             # fontes Sora + Inter variáveis (woff2)
├── test/smoke.mjs     # smoke test com jsdom (opcional)
└── README.md
```

## Arquitetura

- **SPA em hash-based routing** — sem servidor, sem build: `#/`, `#/loja`, `#/produto/:id`, `#/favoritos`, `#/afiliados`, `#/checkout`, `#/obrigado`.
- **Estado persistente** — carrinho, favoritos e cupom ficam em `localStorage` (`escala:cart`, `escala:favs`, `escala:coupon`).
- **Sem dependência de backend** — pagamentos, cupons e afiliados são simulados em ambiente de demonstração.
- **Ícones** — SVG inline no estilo Lucide, sem dependências externas.

## Testes

```bash
npm install   # instala apenas jsdom (devDependency)
node test/smoke.mjs
```

O smoke test cobre: render da home, adicionar ao carrinho, favoritar, aplicar cupom válido/inválido, checkout completo e página de confirmação.

## Aviso

Este é um projeto de demonstração. Preços, avaliações, comissões e números são fictícios e existem apenas para ilustrar a interface. Nenhuma cobrança ou transação real é realizada.
