---
title: koda-qa
slug: koda-qa
category: testes-e-verificacao
owner: kodaros
status: em_breve
source_families:
  - test-automator
  - verification-planning
  - verification-before-completion
  - verify-and-stop
  - qa-expert
tags:
  - qualidade
  - verificacao
  - evidencia
  - release
---

## Visão geral

koda-qa é o serviço de garantia de qualidade da Kodaros. Planeja verificação antes da implementação e só declara trabalho pronto quando há evidência de um juiz externo ao executor. Separa o que foi executado do que foi presumido, e tenta derrubar a própria conclusão antes de entregar.

## Quando usar

Use antes de release, após mudança em vários arquivos, em tarefa de risco ou sempre que alguém dissem pronto sem prova. Não substitui teste automatizado escrito durante o desenvolvimento.

## Entradas

Mudança entregue. Critério de aceite original. Ambiente disponível para execução. Lista de riscos conhecidos. Restrição de acesso a produção.

## Saídas

Plano de verificação. Evidência de cada checagem executada. Lista de defeitos com prioridade. Parecer de pronto ou não pronto com lacunas explícitas.

## Fluxo de execução

1. Declarar o que pode falhar nesta mudança.
2. Escolher um juiz externo, como build, teste ou conferência em navegador.
3. Executar as checagens e guardar a saída.
4. Tentar refutar a conclusão com contraexemplo.
5. Classificar achados por prioridade.
6. Reexecutar após correção.
7. Emitir parecer com o que ficou sem verificação.

## Ferramentas e integrações

Executor de teste, navegador, validador de esquema, comparador de saída e verificador de build. Integra com koda-browser, koda-tdd e koda-gitflow no gate anterior ao merge.

## Limites e proprietabilidade

A origem reúne agente e skills de verificação com dono externo. A versão koda-qa substitui essa versão com dono externo. Não inventa resultado de teste nem percentual de sucesso. Ação em produção exige confirmação.

## Entregável

Plano, evidência e parecer. Cada item do parecer aponta a checagem que o sustenta.

## Exemplo de uso

Uma mudança em três arquivos recebe build, suíte de teste e conferência de fluxo no navegador. O parecer registra o que passou e a lacuna deixada por um cenário que não pôde ser reproduzido.

## Critério de aceite

Todo pronto tem evidência anexada. Nenhum resultado foi conjecturado. A tentativa de refutação está registrada. Lacuna aparece em texto, nunca como silêncio.

## Origem

Fusão das famílias test-automator, verification-planning, verification-before-completion, verify-and-stop e qa-expert em uma entrada Kodaros.
