# Fluxo geral da criacao da API

Este material mostra o fluxo completo da API de produtos deste projeto, da configuracao inicial ate os testes.

## Objetivo da API

Construir uma API REST simples para CRUD de produtos usando:

- Node.js
- Express
- Sequelize
- MySQL

## Fluxo macro

1. Configurar projeto Node e dependencias.
2. Criar conexao com banco em `src/db.js`.
3. Definir model em `src/models/Produto.js`.
4. Criar regras de negocio no controller em `src/controllers/ProdutoController.js`.
5. Expor endpoints nas rotas em `src/routes/route.js`.
6. Subir servidor em `src/server.js`.
7. Testar endpoints com cliente HTTP (Postman, Insomnia ou Thunder Client).

## Fluxo de uma requisicao

```mermaid
flowchart LR
A[Cliente HTTP] --> B[server.js]
B --> C[route.js]
C --> D[ProdutoController.js]
D --> E[Produto.js]
E --> F[(MySQL)]
F --> E --> D --> C --> B --> A
```

## Ordem recomendada para ensinar

1. Setup do projeto
2. Banco e conexao
3. Model
4. Controller
5. Rotas
6. Servidor
7. Testes e depuracao

## Resultado esperado

Ao final, o aluno deve conseguir:

- Explicar o caminho da requisicao da rota ate o banco.
- Criar um endpoint CRUD novo seguindo o mesmo padrao.
- Testar e interpretar respostas HTTP (200, 201, 404, 500).
