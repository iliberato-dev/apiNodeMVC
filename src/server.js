const express = require('express');

const api = express();

const routes = require('./routes/route');

api.use(express.json());
api.use(routes);

api.listen(4200, () => {
    console.log('Server is running on port 4200')
    console.log(`Listar produtos: http://localhost:4200/List`);
    console.log(`Criar produto: http://localhost:4200/Create`);
    console.log(`Atualizar produto: http://localhost:4200/Update`);
    console.log(`Obter produto: http://localhost:4200/GetOne`);
    console.log(`Excluir produto: http://localhost:4200/Delete`);
});