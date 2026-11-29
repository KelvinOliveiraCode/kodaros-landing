---
title: koda-docs
slug: koda-docs
category: conteudo-e-qualidade
owner: kodaros
status: disponivel
source_families:
  - writing-skills
  - technical-writer
  - rea-changelog-update
tags:
  - documentacao
  - api
  - guia
  - changelog
---

## Visão geral

koda-docs é o serviço de documentação técnica da Kodaros. Escreve referência de API, guia de início, README, changelog e plano de execução a partir da mesma fonte de verdade do código. Exemplo publicado precisa executar, e toda versão citada precisa existir no histórico.

## Quando usar

Use ao documentar interface pública, escrever guia de integração, registrar mudança entre versões ou descrever plano de implementação. Não use para inventar intenção de produto. Se o comportamento não existe, a documentação espera.

## Entradas

Código original e comportamento observado. Público do documento. Versão atual e histórico de mudanças. O que mudou desde a versão anterior. Restrição de formato de saída.

## Saídas

Documento publicável com índice. Exemplos executados. Referência de parâmetros e erros. Nota de versão ligada ao histórico real.

## Fluxo de execução

1. Ler código e observar comportamento antes de escrever.
2. Definir o que o leitor precisa fazer ao terminar.
3. Montar estrutura com o mínimo de seções.
4. Escrever exemplos e executar cada um.
5. Conferir cada afirmação contra a fonte.
6. Revisar linguagem e remover explicação que repete o óbvio.
7. Publicar com versão e data do que foi lido.

## Ferramentas e integrações

Gerador de referência, executor de exemplo, validador de link e comparador de versão. Integra com koda-gitflow para ler histórico e com koda-antislop na revisão da prosa.

## Limites e proprietabilidade

A origem inclui um processo de autoria com dono externo e changelog atrelado a histórico alheio. A versão koda-docs substitui essa versão com dono externo. Não inventa data, autor, número de versão ou certificação.

## Entregável

Documento, exemplos validados e índice. Cada exemplo traz o comando ou chamada que foi executado.

## Exemplo de uso

Uma API de agente recebe guia de início com uma chamada real, tabela de erros lida do código e nota de versão gerada a partir do histórico do repositório.

## Critério de aceite

Todo exemplo executa. Nenhum fato aparece sem fonte no código. Links foram conferidos. A nota de versão corresponde ao histórico lido.

## Origem

Fusão das famílias writing-skills, technical-writer e rea-changelog-update em uma entrada Kodaros.
