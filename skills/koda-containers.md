---
title: koda-containers
slug: koda-containers
category: engenharia-e-plataforma
owner: kodaros
status: disponivel
source_families:
  - docker
  - agent-stack
  - wsl2
  - microsandbox
tags:
  - infraestrutura
  - isolamento
  - containers
  - operacao
---

## Visão geral

koda-containers é o serviço de infraestrutura local da Kodaros para executar agentes e ferramentas de apoio. Sobe, para, inspeciona e diagnostica serviços em container, com opção de microVM quando o código a executar não é confiável. Entrega ambiente reprodutível e registro do que foi iniciado, sem deixar processo órfão.

## Quando usar

Use para subir busca local, isolar execução de código recebido de terceiros, reproduzir um ambiente em outra máquina ou diagnosticar consumo de memória. Não substitui orquestração de produção nem serviço gerenciado.

## Entradas

Lista de serviços necessários. Portas e volumes. Limite de memória por serviço. Modo de isolamento, container ou microVM. Sistema host e versão disponível.

## Saídas

Ambiente ativo com endpoints declarados. Relatório de saúde por serviço. Medição de consumo observada. Comando de parada e limpeza. Nota sobre decisões de isolamento.

## Fluxo de execução

1. Inventariar host, runtime e portas já ocupadas.
2. Escolher modo de isolamento conforme a confiança no código.
3. Subir os serviços com limites explícitos.
4. Checar saúde e abrir as URLs declaradas.
5. Medir consumo em repouso e em uso.
6. Ajustar limites e repetir a checagem.
7. Parar serviços e confirmar que nada ficou preso.

## Ferramentas e integrações

Compose, runtime de container, subsistema Linux, microVM local, buscador interno e CLI de status. Integra com koda-browser para testar interfaces servidas localmente e com koda-prompt quando o serviço envolve avaliação de prompts.

## Limites e proprietabilidade

A origem reúne regras de stack com dono externo, incluindo decisões sobre quais serviços de observabilidade permanecem. A versão koda-containers substitui essa versão com dono externo. Não inventa endpoint, credencial ou limite que não tenha sido observado no host.

## Entregável

Arquivo de compose, notas de operação e comando único de desligamento. Cada serviço entra com porta e limite documentados.

## Exemplo de uso

Um agente precisa avaliar código enviado por usuário. O serviço sobe o buscador local em container e executa o código em microVM separada, com limite de memória e registro do que foi consumido.

## Critério de aceite

Todo serviço responde na URL declarada. Consumo foi medido, não estimado. Nenhuma credencial foi escrita em arquivo versionado. O desligamento deixa portas livres e sem processo residual.

## Origem

Fusão das famílias docker, agent-stack, wsl2 e microsandbox em uma entrada Kodaros.
