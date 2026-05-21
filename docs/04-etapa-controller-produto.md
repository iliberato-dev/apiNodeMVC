# Etapa 4 - Controller de Produto

## Objetivo

Implementar as regras de negocio para CRUD.

## Arquivo

- `src/controllers/ProdutoController.js`

## Metodos do CRUD

- `List`: lista todos os produtos.
- `Create`: cria um produto.
- `Update`: atualiza um produto.
- `GetOne`: busca um produto por codigo.
- `Delete`: remove um produto por codigo.

## Passo a passo de implementacao

1. Importar model de produto.
2. Criar objeto com metodos assincronos.
3. Usar `try/catch` em todos os metodos.
4. Retornar status HTTP corretos.
5. Exportar o objeto.

## Padrao de resposta recomendado

- Sucesso:
  - `200` para leitura/atualizacao/delecao.
  - `201` para criacao.
- Erro:
  - `404` quando nao encontrar registro.
  - `500` para erro interno.

## Exercicio sugerido para alunos

Adicionar validacao para nao criar produto com descricao vazia:

- Se vier vazio, retornar `400`.
- Se vier preenchido, continuar fluxo normal.

## Checkpoint da aula

- Todos os metodos CRUD implementados.
- Tratamento de erro padronizado.
