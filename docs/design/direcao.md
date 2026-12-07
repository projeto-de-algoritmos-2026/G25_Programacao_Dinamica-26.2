# Direcao visual: Balada neon

Fundo roxo quase preto, cores neon como luz de balada. Cada cor tem um papel fixo:

| Token | Cor | Papel | Contraste no fundo |
|---|---|---|---|
| --cor-fundo | #120a1f | fundo da pagina | |
| --cor-superficie | #1d1230 | cartoes, tabela | |
| --cor-texto | #f4eefc | texto principal | 16.97 |
| --cor-texto-suave | #b9a8d6 | texto secundario | 8.85 |
| --cor-magenta | #ff3ea5 | titulos, marca | 5.95 |
| --cor-ciano | #2de2e6 | festa sendo analisada (j) | 12.06 |
| --cor-amarelo | #ffe14d | celula M ativa / p(j) | 14.81 |
| --cor-verde | #5cf29b | festa escolhida | 13.43 |
| --cor-vermelho | #ff6b6b | festa descartada / erro | 6.95 |

Todos acima de 4.5:1 (WCAG 2.2 AA). Estado nunca so por cor: sempre com rotulo textual ("escolhida", "descartada").

Tipografia: titulos em fonte display pesada e condensada (stack do sistema com fallback), numeros em monoespacada para alinhar a tabela.
Movimento: brilho suave na celula ativa; desligado com `prefers-reduced-motion`.
