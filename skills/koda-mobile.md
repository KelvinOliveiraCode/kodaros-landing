---
title: koda-mobile
slug: koda-mobile
category: engenharia-e-plataforma
owner: kodaros
status: disponivel
source_families:
  - expo-overview
  - expo-router
  - expo-ui
  - expo-design-system
  - expo-data-fetching
  - expo-animation
  - eas-update
  - eas-app-stores
tags:
  - mobile
  - expo
  - navegacao
  - publicacao
---

## Visão geral

koda-mobile é o serviço da Kodaros para construir e publicar aplicativos móveis. Reúne em uma entrada o que antes estava espalhado por roteamento, componentes nativos, tema, dados, animação, build e distribuição. A decisão de estrutura vem antes de qualquer tela, e cada módulo nativo entra apenas quando o produto precisa dele.

## Quando usar

Use para iniciar app novo, adicionar tela, definir navegação, configurar atualização remota, preparar build ou migrar interface existente para nativo. Não use para descrever app sem intenção de publicar.

## Entradas

Requisitos de produto e plataformas alvo. Versão de SDK definida no projeto. Assets e ícones fornecidos. Contas de build já existentes e identificadores configurados.

## Saídas

Projeto com estrutura de rotas e tema. Telas implementadas com componentes nativos quando cabíveis. Plano de build e publicação. Checklist de validação por plataforma.

## Fluxo de execução

1. Confirmar SDK e dependências no lockfile.
2. Definir estrutura de pastas e rotas.
3. Montar tema com tokens da Kodaros.
4. Implementar telas e estados de dados.
5. Validar gestos e animação em dispositivo ou simulador.
6. Configurar build e atualização remota.
7. Preparar submissão e conferir metadados.

## Ferramentas e integrações

Roteador de arquivos, componentes nativos, biblioteca de animação, CLI de build e simuladores remotos. Conecta a koda-antislop na revisão visual e a koda-gitflow no controle de mudanças.

## Limites e proprietabilidade

A origem é composta por muitos módulos sob licença externa e com donos distintos. A versão koda-mobile substitui a versão com dono externo e consolida esses módulos em um único serviço Kodaros. Não inventa identificador de pacote, conta de loja ou certificado.

## Entregável

Projeto que compila, plano de publicação e checklist de validação assinado por quem executa o build.

## Exemplo de uso

Um app de campo para operadores recebe lista de tarefas com funcionamento offline, navegação por abas e tema único. O build é preparado para as duas plataformas sem segredo no repositório.

## Critério de aceite

Build executa do zero. Rotas têm nome e destino. Nenhuma credencial ou certificado aparece no repositório. Tema permanece consistente em todas as telas entregues.

## Origem

Fusão de toda a família Expo e das etapas de build, atualização e submissão em uma entrada Kodaros.
