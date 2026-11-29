---
title: koda-motion
slug: koda-motion
category: design-e-interface
owner: kodaros
status: disponivel
source_families:
  - motion-design
  - motion-design-remotion
  - remotion-motion-graphics
  - animate-text
  - kinetic-typography
tags:
  - animacao
  - timing
  - video
  - easing
---

## Visão geral

koda-motion é o serviço de movimento da Kodaros para interface e para vídeo. Cobre princípios de tempo, easing, coreografia e texto animado, com implementação em CSS, animação por script ou motor de renderização conforme a saída. Movimento entra para explicar mudança de estado ou guiar atenção, nunca para ocupar tela.

## Quando usar

Use ao animar tela, transição, indicador de carregamento, título ou sequência de vídeo. Não use quando a mudança pode ser entendida sem movimento. Nesse caso, o estado estático é a entrega correta.

## Entradas

Objetivo do movimento em uma frase. Plataforma de destino e formato de saída. Duração disponível. Preferência de movimento declarada pelo usuário. Materiais visuais já aprovados.

## Saídas

Especificação com tempos, curvas e ordem de entrada. Implementação executável. Prévia renderizada para conferência. Nota sobre comportamento quando o usuário pede menos movimento.

## Fluxo de execução

1. Escrever o que o movimento precisa comunicar.
2. Escolher a plataforma de renderização.
3. Compor a sequência com um foco por quadro.
4. Aplicar princípios de antecipação, acompanhamento e ritmo.
5. Renderizar prévia e rever quadro por quadro.
6. Ajustar o que competiu com o conteúdo.
7. Garantir alternativa para quem reduz movimento.

## Ferramentas e integrações

Motor de animação, renderizador de quadros, gerador de especificação e editor de linha do tempo. Integra com koda-frontend na interface e com koda-diagram quando a sequência explica um fluxo.

## Limites e proprietabilidade

A origem reúne skills de vídeo sob licença externa e com donos distintos. A versão koda-motion substitui a versão com dono externo e consolida a prática em um serviço Kodaros. Não inventa duração ideal genérica nem métrica de engajamento.

## Entregável

Especificação de movimento, arquivo executável e prévia. A especificação permite reimplementar a sequência sem assistir ao vídeo.

## Exemplo de uso

Uma abertura de apresentação recebe título, subtítulo e três marcos. Cada elemento entra em ordem, com um único acento de cor no marco final, e a versão sem movimento mostra tudo pronto.

## Critério de aceite

Cada movimento tem propósito escrito. Não há loop sem gatilho. A preferência por menos movimento foi respeitada. A prévia foi conferida quadro a quadro. Nenhum elemento se move só por hábito.

## Origem

Fusão das famílias motion-design, motion-design-remotion, remotion-motion-graphics, animate-text e kinetic-typography em uma entrada Kodaros.
