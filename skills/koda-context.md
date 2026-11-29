---
title: koda-context
slug: koda-context
category: estrategia-e-pesquisa
owner: kodaros
status: disponivel
source_families:
  - context7
tags:
  - documentacao
  - apis
  - versoes
  - integracao
---

## Visão geral

koda-context é o serviço da Kodaros para consultar documentação atualizada antes de escrever código contra uma biblioteca. Ele reduz erro de assinatura desatualizada, exemplo inventado e migração mal informada. A resposta sempre identifica a versão consultada e distingue o que a documentação diz do que foi adaptado ao projeto.

## Quando usar

Use ao integrar um SDK, migrar versão, responder dúvida de sintaxe ou antes de gerar código que dependa de API externa. Não substitui leitura do código instalado quando a biblioteca é interna. Em projeto sem lockfile, a versão precisa ser confirmada antes da consulta.

## Entradas

Nome da biblioteca. Versão instalada ou desejada. Pergunta específica sobre API, configuração ou migração. Trecho de código onde a resposta será aplicada, quando houver.

## Saídas

Trechos de documentação vinculados à versão consultada. Exemplos adaptados ao projeto. Notas de migração e avisos de recursos removidos. Identificação clara do que veio da documentação e do que foi alterado localmente.

## Fluxo de execução

1. Confirmar a versão no lockfile ou na configuração do projeto.
2. Resolver a biblioteca no índice de documentação.
3. Buscar o tópico com termos da API, não com termos gerais.
4. Ler o trecho e verificar compatibilidade com a versão.
5. Adaptar o exemplo ao código existente.
6. Registrar a fonte ao lado do trecho aplicado.
7. Sinalizar quando a documentação não cobre a pergunta.

## Ferramentas e integrações

Índice de documentação de bibliotecas, resolvedor de versão e cache local de consultas. Integra com koda-gitflow na revisão de mudanças que introduzem dependência nova.

## Limites e proprietabilidade

A origem depende de um serviço externo com dono e de um índice mantido fora da Kodaros. A versão koda-context substitui essa versão com dono externo e mantém o registro das consultas no projeto. Não inventa assinatura, parâmetro ou exemplo quando a documentação não traz.

## Entregável

Nota técnica curta com trechos citados, exemplo aplicado e versão consultada.

## Exemplo de uso

Uma integração de pagamento usa uma chamada que mudou de nome na versão instalada. O serviço consulta a doc da versão exata, mostra a assinatura atual e reescreve apenas a chamada afetada, com a fonte registrada no commit.

## Critério de aceite

Versão conferida antes da consulta. Exemplo executável no projeto. Nenhuma assinatura ou parâmetro inventado. Ausência de documentação foi declarada, não preenchida com suposição.

## Origem

Entrada Kodaros baseada na família context7, reescrita como serviço interno de consulta versionada.
