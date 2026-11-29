---
title: koda-browser
slug: koda-browser
category: engenharia-e-plataforma
owner: kodaros
status: disponivel
source_families:
  - playwright-cli
  - playwright-mcp
  - agent-browser
tags:
  - navegador
  - teste
  - automacao
  - depuracao
---

## Visão geral

koda-browser é o serviço de automação de navegador da Kodaros. Navega, preenche, clica, captura e extrai dados de página local ou externa, com foco em teste de interface e depuração controlada. Cada sessão termina com registro do que foi feito e do estado observado.

## Quando usar

Use para testar fluxo, reproduzir defeito, preencher formulário, tirar captura, levantar seletor ou conferir prévia local. Não use para ação externa irreversível sem autorização do proprietário.

## Entradas

Endereço da página. Fluxo desejado passo a passo. Credenciais de teste fornecidas pelo proprietário, quando necessárias. Critério de sucesso e larguras de tela a conferir.

## Saídas

Registro de passos com resultado. Capturas de tela. Seletores e dados extraídos. Relatório de falha com o estado observado no momento da falha.

## Fluxo de execução

1. Abrir a página e aguardar estado estável.
2. Mapear elementos pelo que aparece, não por seletor frágil.
3. Executar os passos do fluxo.
4. Capturar estado antes e depois de cada ação relevante.
5. Verificar o critério de sucesso.
6. Repetir em outra largura de tela.
7. Encerrar sessão e limpar dados de teste.

## Ferramentas e integrações

Executor de navegador, interface de automação, inspetor de seletores e gerador de captura. Integra com koda-frontend na validação visual e com koda-qa na suíte de testes.

## Limites e proprietabilidade

A origem possui modos de uso e dono externo. A versão koda-browser substitui essa versão com dono externo. Não grava credencial em log nem realiza envio, compra ou publicação sem confirmação.

## Entregável

Roteiro de execução, capturas e relatório de resultado. O roteiro pode ser repetido por outra pessoa sem reconstruir os passos.

## Exemplo de uso

Um formulário de contato é testado com campo vazio, com dados válidos e em largura de telefone. O relatório mostra que a validação aparece antes do envio e que o campo não fica coberto pelo teclado.

## Critério de aceite

Todo passo é reproduzível. Nenhuma credencial aparece no registro. Falha vem acompanhada do estado visto. A conferência cobre mais de uma largura de tela.

## Origem

Fusão das famílias playwright-cli, playwright-mcp e agent-browser em uma entrada Kodaros.
