# Etapa 1 - Setup do projeto

## Objetivo

Criar a base do projeto Node com as bibliotecas necessarias para API.

## Passo a passo

1. Criar pasta do projeto.
2. Inicializar o Node:

```bash
npm init -y
```

3. Instalar dependencias de runtime:

```bash
npm i express sequelize mysql2
```

4. Instalar dependencia de desenvolvimento:

```bash
npm i -D nodemon
```

5. Conferir `package.json`.

## Scripts sugeridos

No `package.json`, adicione:

```json
"scripts": {
  "dev": "nodemon src/server.js",
  "start": "node src/server.js"
}
```

## Estrutura de pastas sugerida

```txt
src/
  db.js
  server.js
  controllers/
    ProdutoController.js
  models/
    Produto.js
  routes/
    route.js
```

## Checkpoint da aula

- Projeto inicializado.
- Dependencias instaladas.
- Estrutura de pastas criada.
