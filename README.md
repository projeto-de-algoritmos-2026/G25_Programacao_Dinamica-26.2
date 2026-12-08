# G25_Programacao_Dinamica-26.2

- A apresentação do projeto se encontra aqui --> [Link do Youtube](https://youtu.be/a2AW0cUNGH8)

## Rolê Ótimo

Site que ensina o algoritmo **Weighted Interval Scheduling** (programação dinâmica) com um problema de universitário: muitas festas na mesma noite, cada uma com horário de início, horário de fim e um valor. Qual combinação de festas sem conflito de horário soma mais valor?

A página mostra a execução passo a passo:

1. **Entrada**: as festas na ordem em que foram cadastradas.
2. **Ordenação** pelo horário de fim.
3. **Cálculo de p(j)**: a última festa que termina antes da festa j começar (busca binária).
4. **Tabela OPT**: `OPT(j) = max(v(j) + OPT(p(j)), OPT(j-1))`, com a conta completa de cada lado, as duas células consultadas destacadas e o lado que vence.
5. **Reconstrução**: volta de j = n até 1 marcando as festas que entram no rolê.
6. **Resultado**: o roteiro da noite e o valor total.

Dá para adicionar (ícone +) e remover (lixeira) festas, até 20, e restaurar o exemplo original (ícone de recarregar). A noite vai do meio-dia até 11:59 do dia seguinte: horários antes do meio-dia contam como madrugada. Duas festas são compatíveis quando uma termina no mesmo minuto ou antes de a outra começar.

## Como rodar

Requer Node.js 22.

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # testes de unidade (Vitest)
npm run typecheck  # checagem de tipos
npm run build      # gera o site estático em out/
```

## Estrutura

| Caminho | Conteúdo |
|---|---|
| `src/lib/wis.ts` | algoritmo: ordenação, p(j), M, reconstrução |
| `src/lib/passos.ts` | transforma a execução em passos para a tela |
| `src/lib/festas.ts` | tipo `Festa`, exemplo inicial e validação |
| `src/lib/tempo.ts` | conversão e formatação de horários |
| `src/components/` | lista, formulário, linha do tempo, tabela M, controles, painel e resultado |
| `docs/` | brief, spec, plano e direção visual |

Os testes de `wis.ts` conferem o exemplo clássico de Kleinberg e Tardos (seção 6.1) e comparam o resultado com uma busca por força bruta em 200 casos aleatórios.

## Deploy

O build é estático (`output: 'export'`), então pode ser publicado sem custo na Vercel (o `vercel.json` já define os cabeçalhos de segurança) ou no GitHub Pages.

## Referência

J. Kleinberg e É. Tardos. *Algorithm Design*, capítulo 6.1: Weighted Interval Scheduling.
