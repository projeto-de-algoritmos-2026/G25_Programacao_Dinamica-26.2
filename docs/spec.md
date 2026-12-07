# Spec: Role Otimo (modo lite)

Exemplo didatico do Weighted Interval Scheduling (Kleinberg e Tardos, secao 6.1) com festas universitarias.

## 1. Requisitos funcionais

| id | historia | MoSCoW |
|---|---|---|
| RF01 | Como estudante, quero ver uma lista inicial de festas com nome, inicio, fim e valor, para ter um exemplo pronto | Must |
| RF02 | Como estudante, quero adicionar e remover festas, para testar meus proprios casos | Must |
| RF03 | Como estudante, quero ver as festas ordenadas por horario de fim e o p(j) de cada uma, para entender a preparacao do algoritmo | Must |
| RF04 | Como estudante, quero avancar, voltar, reiniciar e pular para o fim da execucao, para seguir no meu ritmo | Must |
| RF05 | Como estudante, quero ler em cada passo a comparacao v_j + M[p(j)] contra M[j-1], para entender a recorrencia | Must |
| RF06 | Como estudante, quero ver a tabela M e a linha do tempo destacando o passo atual | Must |
| RF07 | Como estudante, quero ver a reconstrucao da solucao e as festas escolhidas com o valor total | Must |
| RF08 | Como estudante, quero restaurar o exemplo original | Should |

### Criterios de aceite

```gherkin
Funcionalidade: RF02 adicionar festa
  Cenario: festa valida
    Dado o formulario preenchido com nome "Churras da Atletica", inicio 15:00, fim 19:00, valor 6
    Quando clico em "Adicionar festa"
    Entao a festa aparece na lista e a execucao volta ao passo 1
  Cenario: festa invalida
    Dado o nome vazio ou o horario faltando
    Quando clico em "Adicionar festa"
    Entao vejo uma mensagem de erro junto ao campo e nada e adicionado

Funcionalidade: RF03 e RF05 passos
  Cenario: calculo de M[j]
    Dado as festas ordenadas por fim
    Quando chego ao passo de M[j]
    Entao vejo "incluir = v_j + M[p(j)]" e "pular = M[j-1]" com os numeros e qual venceu

Funcionalidade: RF07 resultado
  Cenario: solucao otima
    Dado qualquer lista de festas
    Quando chego ao ultimo passo
    Entao o valor total e igual ao da busca por forca bruta e nenhuma festa escolhida se sobrepoe
```

Regras do dominio:
- Valor inteiro de 1 a 20, escolhido em uma barra deslizante.
- Horarios em minutos. A noite vai de 12:00 ate 11:59 do dia seguinte: horario antes do meio-dia conta como madrugada (+24h). Fim precisa ser depois do inicio.
- Duas festas sao compativeis quando fim_i <= inicio_j (pode sair de uma e entrar na outra no mesmo minuto).
- Ordenacao por fim; empate por inicio, depois por nome.
- p(j) = maior i < j com fim_i <= inicio_j (busca binaria), 0 se nao existir.
- M[0] = 0; M[j] = max(v_j + M[p(j)], M[j-1]). Empate: incluir.

## 2. Requisitos nao funcionais

| id | atributo | criterio |
|---|---|---|
| RNF01 | desempenho | pagina estatica; LCP < 2,5 s; calculo O(n log n) |
| RNF02 | acessibilidade | WCAG 2.2 AA: contraste >= 4.5:1, navegacao por teclado, estado nunca so por cor, `aria-live` na explicacao do passo, `prefers-reduced-motion` |
| RNF03 | corretude | testes de unidade comparam com forca bruta em 200 casos aleatorios |
| RNF04 | seguranca | sem backend, sem dados pessoais; entradas validadas; sem `dangerouslySetInnerHTML` |
| RNF05 | manutencao | logica do algoritmo em funcoes puras separadas da UI |

## 3. Arquitetura

```mermaid
flowchart LR
  aluno[Estudante] -->|navegador| site[Site estatico Next.js]
  site --> ui[Componentes React]
  ui --> wis[lib/wis.ts funcoes puras]
```

Estrutura:
- `src/lib/tempo.ts`: conversao e formatacao de horarios.
- `src/lib/festas.ts`: tipo `Festa` e exemplo inicial.
- `src/lib/wis.ts`: `ordenarPorFim`, `calcularP`, `calcularM`, `reconstruir`, `gerarPassos`.
- `src/components/`: `FormularioFesta`, `ListaFestas`, `LinhaDoTempo`, `TabelaM`, `PainelPasso`, `Controles`.
- `src/app/page.tsx`: componente cliente que guarda festas e indice do passo.

Dados (em memoria, sem persistencia):

```mermaid
erDiagram
  FESTA { string id string nome int inicio int fim int valor }
  PASSO { string tipo int j string explicacao }
```

Mini-ADRs:
- ADR-1 Export estatico. Motivo: nao ha servidor nem dados. Descartado: SSR na Vercel (sem ganho).
- ADR-2 Passos pre-calculados em lista (`gerarPassos`). Motivo: avancar e voltar viram so mudar um indice. Descartado: executar o algoritmo incrementalmente com estado mutavel.
- ADR-3 CSS Modules + tokens. Motivo: zero dependencias de UI. Descartado: Tailwind.

## 4. UX

Tela unica, de cima para baixo:
1. Cabecalho: titulo "Role Otimo", uma linha explicando o problema.
2. Festas: tabela editavel + formulario de adicionar (botao com icone +) + icone de recarregar para restaurar o exemplo. Acoes usam icones com aria-label e title.
3. Execucao: controles (Reiniciar, Voltar, Avancar, Ir para o fim, contador "Passo x de y"), painel com a explicacao do passo, linha do tempo e tabela M lado a lado (empilhados no celular).
4. Resultado: festas escolhidas e valor total (visivel no passo final).

Estados:
- Lista vazia: "Nenhuma festa na lista. Adicione uma ou restaure o exemplo." Controles desabilitados.
- Erro de formulario: mensagem por campo, `aria-invalid`.
- Passo atual: festa j em ciano, p(j) em amarelo, escolhidas em verde, descartadas em vermelho, sempre com rotulo textual.

Tokens: `docs/design/tokens.css`. Direcao: `docs/design/direcao.md`.

## 5. Riscos e ameacas

| STRIDE | Risco | Mitigacao |
|---|---|---|
| Tampering | entrada maliciosa no nome da festa | React escapa texto; limite de 40 caracteres |
| DoS (local) | muitas festas travando a UI | limite de 20 festas |
| Info disclosure | nenhum dado pessoal coletado | sem armazenamento; LGPD nao se aplica |

Cadeia de suprimentos: apenas `next`, `react`, `react-dom`, `typescript`, `vitest` e tipos; verificados antes de instalar.
