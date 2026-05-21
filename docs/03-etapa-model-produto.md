# Etapa 3 - Model de Produto

## Objetivo

Mapear a tabela de produtos para uma classe Sequelize.

## Arquivo

- `src/models/Produto.js`

## Passo a passo

1. Importar Sequelize e conexao do banco.
2. Criar classe que herda de `Model`.
3. Definir campos da tabela (`codigo`, `descricao`, `dataCriacao`, `dataAtualizacao`).
4. Chamar `init` com configuracao da conexao e nome da tabela/model.
5. Exportar model.

## Exemplo didatico

```js
const { Model, DataTypes } = require("sequelize");
const database = require("../db");

class Produto extends Model {}

Produto.init(
  {
    codigo: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      allowNull: false,
      primaryKey: true,
    },
    descricao: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    dataCriacao: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    dataAtualizacao: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize: database,
    modelName: "tbProduto",
  },
);

module.exports = Produto;
```

## Pontos de atencao para aula

- Diferenca entre `Model` e instancia de objeto.
- Campos obrigatorios vs opcionais.
- Chave primaria e auto incremento.

## Checkpoint da aula

- Model carregando sem erro.
- Tabela criada/sincronizada corretamente.
