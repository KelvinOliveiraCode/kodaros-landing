---
title: koda-prompt
slug: koda-prompt
category: engenharia-e-plataforma
owner: kodaros
status: disponivel
source_families:
  - ecc-prompt-optimizer
  - promptfoo
  - prompts-workflow
  - ai-prompt-research
tags:
  - prompts
  - avaliacao
  - regressao
  - red-team
---

## Visão geral

koda-prompt é o serviço de engenharia de prompt da Kodaros. Transforma intenção em prompt testável, com caso de teste, avaliação repetível e tentativa ativa de quebra. Não entrega prompt escrito de memória como se fosse acabado. Toda versão aceita vem acompanhada do conjunto de casos que a sustentam.

## Quando usar

Use ao criar prompt de agente, comparar modelos, detectar regressão após mudança, testar resistência a instrução injetada ou documentar prompt em produção. Não substitui definição de critério de sucesso pelo dono do produto.

## Entradas

Tarefa do agente em uma frase. Critério de sucesso observável. Exemplos bons e ruins de saída. Modelos e ferramentas disponíveis. Restrição de formato e de idioma.

## Saídas

Prompt versionado. Conjunto de casos com expectativa explícita. Relatório de avaliação por caso. Matriz de falhas com causa provável. Prompt final com notas do que mudou em cada versão.

## Fluxo de execução

1. Declarar intenção e critério antes de escrever texto.
2. Produzir primeira versão mínima.
3. Criar casos normais e casos de limite.
4. Rodar a mesma suíte em cada versão e modelo.
5. Revisar falhas e separar problema de prompt de problema de ferramenta.
6. Atacar o prompt com entrada adversarial.
7. Registrar versão aceita e critério usado.

## Ferramentas e integrações

Executor de avaliação, comparador de modelos, gerador de casos e registrador de versões. Integra com koda-gitflow no versionamento e com koda-containers quando a avaliação roda isolada.

## Limites e proprietabilidade

A origem depende de serviço externo com dono e de chave de acesso própria. A versão koda-prompt substitui essa versão com dono externo e guarda os casos no repositório do projeto. Não inventa pontuação nem taxa de acerto.

## Entregável

Prompt versionado, suíte de casos e relatório de avaliação. Cada falha vira caso novo antes de virar conclusão.

## Exemplo de uso

Um prompt de triagem recebe três casos de limite e uma tentativa de instrução injetada no texto do ticket. A versão aceita é a que mantém o formato exigido em todos os casos registrados.

## Critério de aceite

Todo caso tem expectativa escrita. Falha gera caso novo. Nenhum número de acerto foi inventado. A versão entregue é a que passou pela última suíte executada.

## Origem

Fusão das famílias ecc-prompt-optimizer, promptfoo, prompts-workflow e ai-prompt-research em uma entrada Kodaros.
