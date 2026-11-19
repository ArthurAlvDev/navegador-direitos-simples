# Navegador de Direitos Simples: Guia Offline de Elegibilidade e Documentação para Benefícios Públicos em Linguagem Simples

**Autor:** Ferreira, A. A.
**Versão:** 1.0 · **Data:** 19/11/2026
**Licença do texto:** CC BY 4.0 · **Licença do software:** MIT
**Tipo de recurso (Zenodo):** Preprint · **Idioma:** Português (Brasil)

## Resumo
O acesso a benefícios sociais no Brasil enfrenta barreiras de linguagem técnica e fragmentação de requisitos. Este trabalho apresenta o **Navegador de Direitos Simples**, uma aplicação web estática e offline-first que traduz critérios de renda per capita e documentação do BPC/LOAS, Bolsa Família, Tarifa Social de Energia e ID Jovem em linguagem simples, executando 100% no navegador sem coleta de dados pessoais.

## Método e Arquitetura
A ferramenta implementa cálculo determinístico de renda per capita em módulo JavaScript puro (`app.js`), interface acessível em HTML5 semântico e armazenamento zero em servidor.

## Validação
A suíte automatizada (`npm test`) executou 3 testes unitários cobrindo cálculo de renda per capita, verificação de CadÚnico e tratamento de entradas inválidas, com 100% de aprovação.

## Disponibilidade
- Repositório público (MIT): `https://github.com/ArthurAlvDev/navegador-direitos-simples`

## Nota sobre publicação
Pré-print interno preparado para depósito futuro no Zenodo (substituir esta linha pelo DOI após o depósito).
