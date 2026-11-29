---
title: koda-data
slug: koda-data
category: engenharia-e-plataforma
owner: kodaros
status: disponivel
source_families:
  - supabase
  - supabase-postgres-best-practices
tags:
  - banco
  - postgres
  - migracao
  - seguranca
---

## Visão geral

koda-data é o serviço de dados da Kodaros sobre Postgres gerenciado. Cobre schema, migração, política de acesso por linha, índice, função, fila e restauração. Toda alteração de banco precisa ser reversível e testada com os papéis que realmente consomem os dados.

## Quando usar

Use para criar tabela, alterar coluna, escrever migração, configurar acesso por linha, diagnosticar consulta lenta ou restaurar dump. Não use sem definir antes quem pode ler e escrever cada linha.

## Entradas

Objetivo da mudança. Modelo de acesso por papel. Volume aproximado quando conhecido. Janela de aplicação e requisito de reversibilidade. Estrutura atual do banco.

## Saídas

Migração reversível. Política de acesso com teste por papel. Índice com justificativa. Plano de verificação antes e depois da aplicação.

## Fluxo de execução

1. Identificar quem acessa os dados e com qual papel.
2. Escolher tipo de coluna e restrição conforme o uso real.
3. Escrever migração com caminho de volta.
4. Definir política por linha antes de liberar leitura.
5. Testar cada papel contra linhas de outros papéis.
6. Medir plano da consulta e ajustar índice.
7. Aplicar em ambiente controlado e registrar rollback.

## Ferramentas e integrações

CLI de banco, executor de migração, analisador de plano de consulta e testador de política. Integra com koda-gitflow na revisão da migração e com koda-qa na verificação antes de aplicar.

## Limites e proprietabilidade

A origem está ligada a plataforma externa com dono próprio e regras de uso específicas. A versão koda-data substitui essa versão com dono externo. Não inventa dado, contagem de linha nem plano de hospedagem.

## Entregável

Migração, teste de acesso e nota de rollback. A nota diz o que executar se a aplicação precisar ser desfeita.

## Exemplo de uso

Uma tabela de tarefas é criada com acesso separado por organização. Dois papéis são testados, e nenhum consegue ler linha do outro antes da liberação.

## Critério de aceite

Nenhum papel vê linha fora do seu escopo. Rollback foi executado em ambiente de teste. Todo índice tem razão escrita. A migração não destrói dado sem caminho de recuperação.

## Origem

Fusão das famílias supabase e supabase-postgres-best-practices em uma entrada Kodaros.
