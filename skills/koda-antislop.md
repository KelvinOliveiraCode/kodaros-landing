---
title: koda-antislop
slug: koda-antislop
category: conteudo-e-qualidade
owner: kodaros
status: disponivel
source_families:
  - antislop
  - antislop-ui
  - antislop-copywriting
  - antislop-human
  - antislop-code
  - antislop-layoutmobile
  - unslop-ui
  - no-ai-slop
  - humanizer
tags:
  - qualidade
  - interface
  - texto
  - acessibilidade
---

## Visão geral

koda-antislop é o filtro de qualidade da Kodaros para interface e linguagem. Remove padrões genéricos de produção automática sem apagar a identidade do produto. Avalia cor, composição, cópia, comentários de código, layout responsivo e acessibilidade com um critério único: cada decisão precisa de uma razão escrita em uma linha. Sem razão, a peça é reescrita ou retirada.

## Quando usar

Use ao entregar uma página, uma tela de produto, um texto comercial, um README ou um conjunto de comentários. Serve também para auditar uma interface pronta antes da publicação. Não cria identidade visual. Sem direção de estilo, sinaliza a ausência e trabalha como rascunho, sem apresentar o resultado como definitivo.

## Entradas

Direção de estilo escrita com identidade, tom, cores e tipografia. Material a revisar, como arquivos de interface, texto ou código. Contexto de uso com público e canal. Amostra de voz do autor, quando existir, entra como referência e prevalece sobre regras gerais.

## Saídas

Relatório de achados com severidade. Material revisado. Lista de decisões mantidas com a razão de cada uma. Parecer final de aptidão com os pontos que dependem de decisão do proprietário do produto.

## Fluxo de execução

1. Ler a direção de estilo e fixar energia, ritmo e movimento.
2. Percorrer o material e marcar cada padrão genérico.
3. Perguntar que necessidade cada marca atende. Sem resposta, classificar como ruído.
4. Reescrever texto e ajustar interface com a menor alteração útil.
5. Conferir contraste, teclado e estados vazios, de carregamento e de erro.
6. Rodar o portão final e emitir parecer com evidência por item.

## Ferramentas e integrações

Comparador de contraste, contador de padrões, renderizador de tela e validadores de markup. Integra com koda-landing e koda-docs na revisão anterior à publicação.

## Limites e proprietabilidade

A família de origem define instalação, modo de uso e direção fora da Kodaros, com dono externo. A versão koda-antislop substitui essa versão com dono externo. Não reproduz assistente de instalação nem depende de preferências salvas em sistema alheio. Direção, vocabulário e critérios ficam sob controle da Kodaros.

## Entregável

Pacote com material revisado, relatório de achados e parecer. Cada item cita a regra aplicada e a razão da mudança.

## Exemplo de uso

Uma landing chega com seções repetidas, selos decorativos e chamadas vagas. O serviço retira o que não informa, reescreve os títulos com fatos do serviço, confere o contraste dos textos e devolve a página com uma explicação curta por alteração.

## Critério de aceite

Toda decisão visual e textual tem razão escrita. Nenhum número ou afirmação de confiança aparece sem origem. Não resta ornamento sem função. A interface passa por teclado e pelos três estados de dados. O parecer não contém item sem evidência.

## Origem

Fusão das famílias antislop, antislop-ui, antislop-copywriting, antislop-human, antislop-code, antislop-layoutmobile, unslop-ui, no-ai-slop e humanizer em uma única entrada Kodaros.
