const sequelize = require('sequelize');

const database = new sequelize('BaseNodeAula', 'root', "admin123", {
    host: '127.0.0.1',
    port: 3306,
    dialect: 'mysql',
});

database.sync();

module.exports = database;