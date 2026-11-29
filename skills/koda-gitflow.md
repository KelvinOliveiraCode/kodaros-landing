---
title: koda-gitflow
slug: koda-gitflow
category: engenharia-e-plataforma
owner: kodaros
status: disponivel
source_families:
  - github-pr-workflow
  - github-issue-to-pr
  - github-code-review
  - github-repo-management
  - github-auth
  - using-git-worktrees
  - worktrees
  - finishing-a-development-branch
tags:
  - git
  - pull-request
  - revisao
  - integracao
---

## Visão geral

koda-gitflow é o serviço da Kodaros para conduzir mudança de código da issue ao merge. Padroniza branch isolada, commit com intenção, pull request ligado ao pedido original, revisão com resposta ponto a ponto e decisão de integração. Termina com o ambiente limpo.

## Quando usar

Use ao iniciar trabalho que precisa de isolamento, abrir pull request, responder revisão, fechar issue ou preparar release. Não assume integração automática em produção sem confirmação do proprietário.

## Entradas

Issue ou descrição da mudança. Repositório e política de branch. Critérios de integração contínua. Lista de arquivos que podem ser alterados.

## Saídas

Branch isolada. Commits com mensagem que explica o porquê. Pull request com descrição e ligação à issue. Relatório de revisão. Decisão de integração com o que foi conferido.

## Fluxo de execução

1. Ler a issue e confirmar o resultado esperado.
2. Criar worktree isolado a partir da base correta.
3. Implementar com commits pequenos e verificáveis.
4. Abrir pull request ligado à issue original.
5. Checar integração contínua e corrigir falhas.
6. Responder cada comentário de revisão com mudança ou justificativa.
7. Integrar após confirmação e remover o worktree.

## Ferramentas e integrações

Git, worktrees, CLI de repositório, leitor de diff e validadores de integração contínua. Conecta a koda-context ao introduzir dependência e a koda-tdd quando a mudança exige teste novo.

## Limites e proprietabilidade

A origem reúne regras sob licença externa e fluxos de autenticação com dono próprio. A versão koda-gitflow substitui essa versão com dono externo. Não grava token nem segredo no repositório e não integra sem autorização explícita.

## Entregável

Pull request pronto, histórico de revisão e registro da decisão de integração.

## Exemplo de uso

Uma issue descreve falha de roteamento. O serviço abre worktree, implementa correção com teste, abre pull request ligado à issue e responde cada comentário com uma mudança concreta.

## Critério de aceite

Pull request ligado à issue. Integração contínua verde. Nenhum segredo no histórico. Worktree removido após a integração. Nenhuma mudança fora do escopo declarado.

## Origem

Fusão das famílias github-pr-workflow, github-issue-to-pr, github-code-review, github-repo-management, github-auth, using-git-worktrees, worktrees e finishing-a-development-branch em uma entrada Kodaros.
