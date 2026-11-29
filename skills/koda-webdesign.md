---
title: koda-webdesign
slug: koda-webdesign
category: design-e-interface
owner: kodaros
status: disponivel
source_families:
  - web-design-workflow
  - web-design-principles
  - design-md
  - design-token-workflow
tags:
  - design-system
  - direcao
  - tokens
  - composicao
---

## Visão geral

koda-webdesign é o serviço de direção e sistema de design web da Kodaros. Transforma brief em um documento de estilo que vira fonte única para todas as telas. Paleta, tipografia, espaçamento, composição e voz ficam escritos antes da implementação, com tokens nomeados e regras de uso. A página é construída depois, a partir desse documento.

## Quando usar

Use antes de construir site, ao criar ou rever design system, quando telas divergem ou quando uma referência visual precisa virar direção escrita. Não substitui pesquisa com usuário nem decisão sobre o que o produto oferece.

## Entradas

Brief com produto, público e tom. Referências visuais aprovadas com a razão de cada uma. Restrição de plataforma e de navegador. Estado atual do sistema de tokens, se existir.

## Saídas

Documento de estilo com identidade, paleta, tipografia, escala de espaçamento e voz. Biblioteca de tokens com nome e uso. Regras de composição por tipo de página. Nota com as decisões e o que ficou em aberto.

## Fluxo de execução

1. Ouvir o proprietário e registrar identidade e tom.
2. Escolher paleta e tipografia com razão escrita.
3. Fechar escala de espaçamento e pesos de fonte.
4. Escrever tokens com nome e uso previsto.
5. Definir composição para os tipos de página do produto.
6. Validar contraste e comportamento em largura estreita.
7. Publicar documento e tokens com versão.

## Ferramentas e integrações

Gerador de documento de estilo, validador de token, comparador de contraste e inspetor de referência. Entrega a direção para koda-frontend e koda-landing, e recebe achados de koda-ux.

## Limites e proprietabilidade

A origem segue modelo de design system com dono externo. A versão koda-webdesign substitui essa versão com dono externo. Não copia identidade de marca alheia nem inventa métrica de adoção. Referência é insumo, nunca produto final.

## Entregável

Documento de estilo versionado, biblioteca de tokens e nota de decisões. Cada escolha relevante traz uma linha de justificativa.

## Exemplo de uso

Um serviço de agentes recebe direção sóbria, com um único acento de cor, escala tipográfica fechada e regra explícita de quando usar superfície elevada. As telas seguem esse documento sem cor avulsa.

## Critério de aceite

Todo token tem nome e uso escritos. Contraste foi verificado nos pares reais. Nenhuma cor fora da paleta aparece nas telas. Documento e tokens estão versionados juntos.

## Origem

Fusão das famílias web-design-workflow, web-design-principles, design-md e design-token-workflow em uma entrada Kodaros.
