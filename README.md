# Laboratorio Interativo de Flip-Flops

Aplicacao web educativa para estudar Circuitos Sequenciais e praticar diagramas de tempo de flip-flops RS, JK, T, D, JK com Preset/Clear e JK Mestre-Escravo.

## Links

- Aplicacao publicada: https://laboratorio-interativo-flip-flops.vercel.app
- Repositorio: https://github.com/matheuschrys/laboratorio-interativo-flip-flops

## Objetivo

O projeto ensina o aluno a identificar bordas ativas do clock, ler entradas no instante correto, usar tabelas de estado, atualizar Q, interpretar Q barrado e resolver exercicios com correcao automatica e explicacao passo a passo.

## Como instalar

```bash
npm install
```

## Como rodar

```bash
npm run dev
```

Depois abra a URL exibida pelo Vite no navegador.

## Build de producao

```bash
npm run build
```

## Estrutura

```text
src/
  components/       Componentes reutilizaveis da interface
  data/             Licoes, exercicios e quiz
  logic/            Motor de calculo e utilitarios de forma de onda
  pages/            Paginas da aplicacao
  types/            Tipos TypeScript compartilhados
```

## Materiais de referencia

A pasta `docs/` pode conter o PDF da aula e fotos de exercicios reais usados apenas como referencia teorica, pedagogica e visual durante o desenvolvimento.

Esses arquivos brutos ficam ignorados pelo Git por meio de `docs/.gitignore`; apenas a explicacao da pasta e versionada.

Os diagramas exibidos na aplicacao foram recriados de forma limpa e didatica com React, CSS e SVG, sem copiar diretamente as imagens originais.
