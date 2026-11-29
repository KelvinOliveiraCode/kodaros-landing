---
title: koda-tdd
slug: koda-tdd
category: testes-e-verificacao
owner: kodaros
status: disponivel
source_families:
  - tdd-patterns
  - test-driven-development
  - ecc-tdd-workflow
  - testing-strategies
tags:
  - tdd
  - testes
  - refactor
  - regressao
---

## Visão geral

koda-tdd é o serviço de desenvolvimento orientado a teste da Kodaros. Escreve um teste que falha pelo motivo certo antes da implementação, implementa o mínimo necessário e refatora com a suíte verde. Também define onde cada camada de teste entra, para que teste de unidade, de integração e de ponta a ponta não façam o mesmo trabalho.

## Quando usar

Use em nova funcionalidade, correção de defeito, refactor ou mudança de contrato. Não use como desculpa para atrasar entrega de núcleo simples. O teste acompanha o comportamento, não a forma do código.

## Entradas

Comportamento esperado em linguagem simples. Trecho de código afetado. Camada de teste adequada. Restrição de dependência externa e de ambiente.

## Saídas

Teste que falha antes da mudança. Implementação mínima. Refactor com suíte verde. Relatório do que ficou sem cobertura e por quê.

## Fluxo de execução

1. Escrever caso que expressa o comportamento esperado.
2. Rodar e confirmar que a falha tem o motivo previsto.
3. Implementar apenas o que faz o caso passar.
4. Rodar de novo e confirmar verde.
5. Refatorar sem mudar comportamento.
6. Repetir para o próximo caso.
7. Registrar lacuna de cobertura em texto.

## Ferramentas e integrações

Executor de teste, gerador de fixture, verificador de cobertura e ambiente isolado. Conecta a koda-browser no teste de ponta a ponta e a koda-gitflow no commit da mudança.

## Limites e proprietabilidade

A origem possui dono externo e regras próprias de cobertura. A versão koda-tdd substitui essa versão com dono externo. Não inventa percentual de cobertura nem afirma que teste passou sem tê-lo executado.

## Entregável

Teste, código e nota de cobertura real. A nota separa o que foi executado do que ficou planejado.

## Exemplo de uso

Um defeito de repetição de chamada recebe um teste que reproduz a falha. Só depois da falha confirmada é que a correção entra, e o teste permanece como guarda contra regressão.

## Critério de aceite

O teste falhou antes da implementação. Nenhum teste foi enfraquecido para passar. A suíte está verde no momento da entrega. Toda lacuna foi declarada.

## Origem

Fusão das famílias tdd-patterns, test-driven-development, ecc-tdd-workflow e testing-strategies em uma entrada Kodaros.
