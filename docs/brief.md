# Brief: Role Otimo

## Objetivo
Pagina unica que ensina o algoritmo Weighted Interval Scheduling (programacao dinamica) com um exemplo de festas universitarias: escolher festas sem conflito de horario que somem o maior valor possivel.

## Publico
Estudantes da disciplina Projeto de Algoritmos (UnB, 2026.2).

## O que faz
- Lista inicial de 8 festas (nome, inicio, fim, valor), editavel: adicionar e remover festas.
- Ordena as festas por horario de fim, calcula p(j) e preenche M[j] = max(v_j + M[p(j)], M[j-1]).
- Execucao passo a passo (avancar, voltar, reiniciar, executar tudo), com explicacao textual de cada passo.
- Linha do tempo das festas e tabela M destacando o passo atual.
- Reconstrucao da solucao (backtracking) mostrando as festas escolhidas e o valor total.

## O que nao faz
Login, banco de dados, backend, persistencia entre visitas.

## Criterio de sucesso
O aluno consegue seguir cada passo e o resultado bate com a solucao otima (verificado por testes contra forca bruta).

## Decisoes do intake
- Dados: lista fixa de exemplo + edicao.
- Visual: "Balada neon" (ver `docs/design/direcao.md`).
- Idioma: pt-BR. Desktop e mobile.
- Commits: Conventional Commits, ate 40 caracteres, co-autoria de camposs04 (noreply do GitHub), minimo 8 commits.
