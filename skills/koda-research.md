---
title: koda-research
slug: koda-research
category: estrategia-e-pesquisa
owner: kodaros
status: disponivel
source_families:
  - deerflow-deep-research
  - deerflow-github-deep-research
  - deerflow-systematic-literature-review
  - web-research-workflow
tags:
  - pesquisa
  - evidencia
  - citacao
  - repositorios
---

## Visão geral

koda-research é o serviço de investigação da Kodaros. Conduz buscas em várias frentes, web, repositórios de código e literatura, e devolve uma síntese com fonte por afirmação. Distingue achado confirmado de hipótese em aberto. Não preenche lacuna com palpite e não transforma uma amostra em conclusão de mercado.

## Quando usar

Use para entender um mercado, comparar implementações, fundamentar decisão técnica ou revisar literatura sobre um tema. Não serve para validar-opinião sem fonte. Quando a pergunta exige número, ele só entra se a origem for verificável.

## Entradas

Pergunta delimitada. Escopo geográfico e temporal. Tipos de fonte permitidos. Nível de profundidade e prazo. Lista de fontes já conhecidas, se houver.

## Saídas

Brief com achados organizados por frente. Lista de fontes consultadas. Separação entre confirmado, inferido e em aberto. Recomendação com o que a evidência sustenta e o que ainda não sustenta.

## Fluxo de execução

1. Decompor a pergunta em subperguntas independentes.
2. Buscar em paralelo nas frentes permitidas.
3. Avaliar cada fonte por autoria, data e escopo.
4. Extrair apenas o trecho que responde à subpergunta.
5. Cruzar achados e marcar divergências.
6. Sintetizar com fonte ao lado de cada afirmação.
7. Listar incertezas e o que seria preciso para fechar cada uma.

## Ferramentas e integrações

Buscador, leitor de páginas, leitor de repositório, extrator de artigos e índice de citações. Conecta a koda-context para detalhes de API e a koda-keywords quando a pesquisa vira estratégia de conteúdo.

## Limites e proprietabilidade

Parte da origem grava contexto em sistema externo com dono e exige chamadas a esse sistema. A versão koda-research substitui essa versão com dono externo e mantém o registro na Kodaros. Não inventa citação, autoria ou data.

## Entregável

Relatório curto com achados, fontes e incertezas. Cada afirmação relevante traz a fonte que a sustenta.

## Exemplo de uso

Antes de escolher um runtime para agentes, o serviço compara repositórios ativos, lê documentação de versão e levanta artigos sobre limites de execução. Entrega um brief com três opções e uma lista do que não foi possível confirmar.

## Critério de aceite

Toda afirmação tem fonte consultada. Fonte inexistente aparece como incerteza. Nenhum número foi inventado. A recomendação não vai além da evidência apresentada.

## Origem

Fusão das famílias deerflow-deep-research, deerflow-github-deep-research, deerflow-systematic-literature-review e web-research-workflow em uma entrada Kodaros.
