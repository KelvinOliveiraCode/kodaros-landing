---
title: koda-brainstorm
slug: koda-brainstorm
category: estrategia-e-pesquisa
owner: kodaros
status: disponivel
source_families:
  - brainstorming
  - creative-ideation
tags:
  - descoberta
  - requisitos
  - ideacao
  - especificacao
---

## Visão geral

koda-brainstorm é o serviço de exploração da Kodaros antes de qualquer especificação. Transforma um pedido vago em intenção, requisitos e fronteiras. Separa o que o cliente disse do que o time assumiu. O resultado não é uma lista de ideias soltas, mas um conjunto de opções decidíveis com premissas explícitas e uma recomendação escrita.

## Quando usar

Use no início de uma funcionalidade, antes de mudar comportamento existente, diante de uma decisão de arquitetura ou quando o pedido chega como substantivo sem ação. Não substitui pesquisa de mercado nem validação com usuário. Serviços de execução entram depois que a intenção estiver acordada.

## Entradas

Pedido original do cliente. Restrições conhecidas de prazo, plataforma e integração. Contexto do produto e do público. Decisões já tomadas que não devem ser reabertas.

## Saídas

Declaração de intenção em verbo. Perguntas em aberto. Opções com custo e risco descritos. Premissas marcadas como confirmadas, inferidas ou assumidas. Especificação em linguagem simples e, se couber, proposta de protótipo visual.

## Fluxo de execução

1. Ouvir e separar afirmações de interpretações.
2. Reescrever o pedido como verbo e resultado observável.
3. Escolher um método de ideação adequado ao tipo de problema.
4. Levantar opções e registrar o que cada uma entrega.
5. Apresentar opções ao proprietário e registrar a escolha.
6. Escrever a especificação com premissas e fora de escopo.
7. Oferecer protótipo visual como etapa separada, nunca como decisão automática.

## Ferramentas e integrações

Catálogo de métodos de ideação, quadro de premissas, modelo de especificação e apoio visual opcional. Conecta a koda-research quando a decisão depende de evidência externa.

## Limites e proprietabilidade

A origem impede aprovar artefatos que ainda não existem e reserva ao dono do produto a decisão de escopo. A versão koda-brainstorm substitui essa versão com dono externo. Não aprova o que não foi construído e não decide no lugar do proprietário.

## Entregável

Especificação curta, lista de premissas e quadro de opções. Cada opção traz o que muda no produto e o que fica de fora.

## Exemplo de uso

Um pedido por painel para operadores vira intenção de reduzir o tempo até a decisão. O serviço levanta três formatos, marca premissas sobre volume de dados e entrega uma especificação com o formato escolhido pelo proprietário.

## Critério de aceite

A intenção está escrita como verbo. Toda premissa tem classificação. Nenhuma decisão de escopo foi tomada sem o proprietário. A especificação pode ser lida sem conhecer a implementação. Protótipo, quando existir, foi oferecido e aceito de forma explícita.

## Origem

Fusão das famílias brainstorming e creative-ideation em uma entrada Kodaros.
