---
title: koda-diagram
slug: koda-diagram
category: design-e-interface
owner: kodaros
status: disponivel
source_families:
  - diagram-design
  - concept-diagrams
  - excalidraw
tags:
  - diagramas
  - svg
  - arquitetura
  - acessibilidade
---

## Visão geral

koda-diagram produz diagramas técnicos e conceituais da Kodaros em SVG editável. Cobre arquitetura, fluxo, sequência, estado, modelo de dados, organograma, linha do tempo e comparações. A densidade é controlada: diagrama com muitos nós é dividido antes de virar confusão. A saída inclui sempre uma descrição textual que substitui a imagem quando ela não pode ser vista.

## Quando usar

Use para explicar sistema, responsabilidade entre agentes, fluxo de decisão ou estrutura de dados. Não use quando uma frase resolve. Diagrama existe para mostrar relação espacial que texto não mostra com clareza.

## Entradas

Descrição do sistema ou conceito. Tipo de diagrama desejado. Público e nível de detalhe. Formato de saída, SVG ou formato editável de quadro. Restrições de cor ou identidade, quando existirem.

## Saídas

Arquivo SVG com nós, ligações e rótulos. Arquivo em formato de quadro quando solicitado. Descrição em uma frase sobre o conteúdo, não sobre a geometria. Nota sobre o que ficou de fora e por quê.

## Fluxo de execução

1. Escolher o tipo de diagrama a partir da relação a mostrar.
2. Listar entidades e ligações reais.
3. Definir densidade e dividir se passar do limite confortável.
4. Compor a estrutura antes de aplicar estilo.
5. Aplicar a identidade visual da Kodaros.
6. Verificar legibilidade e contraste dos rótulos.
7. Exportar e escrever a descrição acessível.

## Ferramentas e integrações

Biblioteca de tipos de diagrama, gerador de SVG, conversor para quadros editáveis e validador de contraste. Integra com koda-docs na publicação e com koda-frontend quando o diagrama entra em uma interface.

## Limites e proprietabilidade

A origem vem com licença externa e regras de autoria próprias. A versão koda-diagram substitui essa versão com dono externo. Não reproduz diagramas de terceiros nem reaproveita estilo de marca alheia. Toda a identidade visual vem da Kodaros.

## Entregável

Arquivo editável e descrição acessível. O arquivo abre sem dependência externa e pode ser ajustado pelo time.

## Exemplo de uso

Um serviço de agentes precisa mostrar quem chama quem. O diagrama separa recebimento, roteamento, execução e resposta em quatro nós, com uma seta de retorno para erro, e descreve o fluxo em uma frase.

## Critério de aceite

O diagrama pode ser entendido sem legenda extensa. Rótulos têm contraste suficiente. A descrição fala do conteúdo, não da posição dos elementos. Nenhum nó foi inventado para preencher espaço.

## Origem

Fusão das famílias diagram-design, concept-diagrams e excalidraw em uma entrada Kodaros.
