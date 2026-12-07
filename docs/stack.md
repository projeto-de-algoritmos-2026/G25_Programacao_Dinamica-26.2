# Stack

| Camada | Escolha | Motivo |
|---|---|---|
| Framework | Next.js (App Router) com `output: 'export'` | Pedido do usuario; export estatico dispensa servidor |
| Linguagem | TypeScript | Tipos para o modelo Festa e os passos do algoritmo |
| Estilo | CSS Modules + variaveis CSS (`tokens.css`) | Sem dependencia extra, pagina pequena |
| Testes | Vitest (unidade) | Rapido, cobre o algoritmo contra forca bruta |
| Hospedagem | Vercel Hobby ou GitHub Pages | Custo zero, estatico, sem cold start; uso academico (nao comercial) |

Alternativa descartada: Vite + React (mais leve, mas o pedido foi Next.js).
