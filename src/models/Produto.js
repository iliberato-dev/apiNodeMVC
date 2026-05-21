const sequelize = require('sequelize');
const database = require('../db');
const schema = "";

class Produto extends sequelize.Model{};

Produto.init(
    
    {
        codigo:{
            type: sequelize.INTEGER,
            autoIncrement: true,
            allowNull: false,
            primaryKey: true
        },
        descricao: {
            type: sequelize.STRING(100),
            allowNull: true
        },
        dataCriacao: {
            type: sequelize.DATE,
            allowNull: false
        },
        dataAtualizacao: {
            type: sequelize.DATE,
            allowNull: true
        }

    },{
        sequelize: database,
        modelName: 'tbProduto',
        schema: schema,
    }
);

module.exports = Produto;
