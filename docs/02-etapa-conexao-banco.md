# Etapa 2 - Conexao com banco

## Objetivo

Criar a conexao com MySQL e deixar o Sequelize pronto para uso.

## Arquivo

- `src/db.js`

## Passo a passo

1. Importar Sequelize.
2. Criar instancia de conexao com host, porta, usuario, senha e banco.
3. Chamar `database.sync()` para sincronizar tabelas.
4. Exportar a conexao.

## Exemplo didatico

```js
const { Sequelize } = require("sequelize");

const database = new Sequelize("BaseNodeAula", "root", "admin123", {
  host: "127.0.0.1",
  port: 3306,
  dialect: "mysql",
});

database.sync();

module.exports = database;
```

## Boas praticas para ensinar

- Evitar senha fixa no codigo em producao; usar variaveis de ambiente.
- Explicar o que `sync()` faz (cria/ajusta estrutura).
- Testar conexao antes de avancar para model.

## Checkpoint da aula

- Conexao com MySQL criada.
- Export funcionando para uso no model.
